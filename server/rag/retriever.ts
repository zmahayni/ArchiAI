import { getPool } from '../db/connection'
import { embedQuery } from './embedder'
import type { RetrievalResult, DocumentType } from '../types'

export async function retrieveTopK(
  query: string,
  k: number = 5,
  filters?: {
    types?: DocumentType[]
    tags?: string[]
  }
): Promise<RetrievalResult[]> {
  const pool = getPool()
  const queryEmbedding = await embedQuery(query)

  // Build filter conditions
  const conditions: string[] = []
  const params: any[] = [JSON.stringify(queryEmbedding), k]
  let paramIndex = 3

  if (filters?.types && filters.types.length > 0) {
    conditions.push(`metadata->>'type' = ANY($${paramIndex})`)
    params.push(filters.types)
    paramIndex++
  }

  if (filters?.tags && filters.tags.length > 0) {
    conditions.push(`metadata->'tags' ?| $${paramIndex}`)
    params.push(filters.tags)
    paramIndex++
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  const query_sql = `
    SELECT
      content,
      metadata,
      1 - (embedding <=> $1::vector) as similarity
    FROM documents
    ${whereClause}
    ORDER BY embedding <=> $1::vector
    LIMIT $2
  `

  const result = await pool.query(query_sql, params)

  return result.rows.map(row => ({
    content: row.content,
    metadata: row.metadata,
    similarity: row.similarity,
  }))
}
