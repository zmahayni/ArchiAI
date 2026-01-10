#!/usr/bin/env tsx
import { config as dotenvConfig } from 'dotenv'
import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'
import { Pool } from 'pg'
import { Ollama } from 'ollama'

// Load .env.local FIRST
dotenvConfig({ path: join(__dirname, '../.env.local') })

// Import only modules that don't depend on config
import { chunkDocument } from '../server/rag/chunker'
import type { DocumentChunk } from '../server/types'

// Create Ollama client directly
const ollama = new Ollama({ host: process.env.OLLAMA_BASE_URL || 'http://localhost:11434' })

async function embedDocumentChunk(content: string): Promise<number[]> {
  const response = await ollama.embeddings({
    model: process.env.EMBEDDING_MODEL || 'nomic-embed-text',
    prompt: content,
  })
  return response.embedding
}

async function ingestData() {
  console.log('Starting data ingestion...')

  const sourcesDir = join(__dirname, '../data/sources')
  const chunks: DocumentChunk[] = []

  // Process each document type directory
  const typeMap: Record<string, any> = {
    'patterns': 'pattern',
    'reference_designs': 'real_world',
    'real_world': 'real_world',
    'diagram_templates': 'diagram',
  }

  for (const [dirName, docType] of Object.entries(typeMap)) {
    const typeDir = join(sourcesDir, dirName)

    try {
      const files = readdirSync(typeDir).filter(f => f.endsWith('.md') || f.endsWith('.txt'))

      for (const file of files) {
        const filePath = join(typeDir, file)
        const content = readFileSync(filePath, 'utf-8')

        const documentChunks = chunkDocument(content, docType, file, [])
        chunks.push(...documentChunks)
      }

      console.log(`✓ Processed ${files.length} files from ${dirName}`)
    } catch (error) {
      console.log(`- No files in ${dirName}`)
    }
  }

  console.log(`\nGenerating embeddings for ${chunks.length} chunks...`)

  // Generate embeddings for all chunks
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i]
    chunk.embedding = await embedDocumentChunk(chunk.content)

    if ((i + 1) % 10 === 0) {
      console.log(`  ${i + 1}/${chunks.length} embeddings generated`)
    }
  }

  console.log(`✓ All embeddings generated\n`)

  // Insert into database
  console.log('Inserting chunks into database...')

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    for (const chunk of chunks) {
      await client.query(
        `INSERT INTO documents (content, embedding, type, tags, source)
         VALUES ($1, $2, $3, $4, $5)`,
        [chunk.content, JSON.stringify(chunk.embedding), chunk.type, chunk.tags, chunk.source]
      )
    }

    await client.query('COMMIT')
    console.log(`✓ Inserted ${chunks.length} chunks into database\n`)
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
    await pool.end()
  }

  console.log('Data ingestion completed successfully!')
}

ingestData().catch(error => {
  console.error('Ingestion failed:', error)
  process.exit(1)
})
