// Backend-only types

export type DocumentType = 'problem' | 'pattern' | 'real_world' | 'diagram'

export interface DocumentChunk {
  id: string
  content: string
  embedding?: number[]
  type: DocumentType
  tags: string[]
  source: string
}

export interface RetrievalResult {
  content: string
  type: DocumentType
  tags: string[]
  source: string
  similarity: number
}
