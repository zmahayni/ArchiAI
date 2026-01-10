import type { DocumentChunk, DocumentType } from '../types'

const MAX_CHUNK_SIZE = 1000 // characters
const OVERLAP = 200 // characters

export function chunkDocument(
  content: string,
  type: DocumentType,
  source: string,
  tags: string[] = []
): DocumentChunk[] {
  const chunks: DocumentChunk[] = []

  // Simple chunking by character count with overlap
  let start = 0
  let chunkId = 0

  while (start < content.length) {
    const end = Math.min(start + MAX_CHUNK_SIZE, content.length)
    const chunkContent = content.slice(start, end)

    chunks.push({
      id: `${source}_${chunkId}`,
      content: chunkContent,
      type,
      tags,
      source,
    })

    chunkId++
    start = end - OVERLAP

    if (start >= content.length - OVERLAP) {
      break
    }
  }

  return chunks
}
