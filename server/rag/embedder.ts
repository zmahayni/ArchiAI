import { generateEmbedding } from '../llm/client'

export async function embedQuery(query: string): Promise<number[]> {
  return generateEmbedding(query)
}

export async function embedDocumentChunk(content: string): Promise<number[]> {
  return generateEmbedding(content)
}
