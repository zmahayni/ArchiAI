import { getPool } from '../connection'
import type { DocumentChunk } from '../../types'

export async function insertDocument(chunk: DocumentChunk): Promise<void> {
  const pool = getPool()

  await pool.query(
    `INSERT INTO documents (content, embedding, type, tags, source)
     VALUES ($1, $2, $3, $4, $5)`,
    [chunk.content, JSON.stringify(chunk.embedding), chunk.type, chunk.tags, chunk.source]
  )
}

export async function insertDocuments(chunks: DocumentChunk[]): Promise<void> {
  const pool = getPool()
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
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export async function clearDocuments(): Promise<void> {
  const pool = getPool()
  await pool.query('TRUNCATE TABLE documents')
}
