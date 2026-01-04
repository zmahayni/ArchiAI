import { getPool } from '../connection'
import type { DocumentChunk } from '../../types'

export async function insertDocument(chunk: DocumentChunk): Promise<void> {
  const pool = getPool()

  await pool.query(
    `INSERT INTO documents (content, embedding, metadata)
     VALUES ($1, $2, $3)`,
    [chunk.content, JSON.stringify(chunk.embedding), chunk.metadata]
  )
}

export async function insertDocuments(chunks: DocumentChunk[]): Promise<void> {
  const pool = getPool()
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    for (const chunk of chunks) {
      await client.query(
        `INSERT INTO documents (content, embedding, metadata)
         VALUES ($1, $2, $3)`,
        [chunk.content, JSON.stringify(chunk.embedding), chunk.metadata]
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
