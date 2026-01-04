#!/usr/bin/env tsx
import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'
import { chunkDocument } from '../server/rag/chunker'
import { embedDocumentChunk } from '../server/rag/embedder'
import { insertDocuments } from '../server/db/queries/documents'
import { closePool } from '../server/db/connection'
import type { DocumentChunk, DocumentMetadata } from '../server/types'

async function ingestData() {
  console.log('Starting data ingestion...')

  const sourcesDir = join(__dirname, '../data/sources')
  const chunks: DocumentChunk[] = []

  // Process each document type directory
  const types = ['patterns', 'reference_designs', 'real_world', 'diagram_templates']

  for (const type of types) {
    const typeDir = join(sourcesDir, type)

    try {
      const files = readdirSync(typeDir).filter(f => f.endsWith('.md') || f.endsWith('.txt'))

      for (const file of files) {
        const filePath = join(typeDir, file)
        const content = readFileSync(filePath, 'utf-8')

        const metadata: DocumentMetadata = {
          type: type === 'diagram_templates' ? 'diagram' : type.slice(0, -1) as any,
          tags: [],
          source: file,
          difficulty: null,
        }

        const documentChunks = chunkDocument(content, metadata)
        chunks.push(...documentChunks)
      }

      console.log(`✓ Processed ${files.length} files from ${type}`)
    } catch (error) {
      console.log(`- No files in ${type}`)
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
  await insertDocuments(chunks)
  console.log(`✓ Inserted ${chunks.length} chunks into database\n`)

  console.log('Data ingestion completed successfully!')

  await closePool()
}

ingestData().catch(error => {
  console.error('Ingestion failed:', error)
  process.exit(1)
})
