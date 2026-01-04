// Backend-only types

export type DocumentType = 'problem' | 'pattern' | 'real_world' | 'diagram'

export type Difficulty = 'junior' | 'mid' | 'senior' | null

export interface DocumentMetadata {
  type: DocumentType
  tags: string[]
  source: string
  difficulty: Difficulty
}

export interface DocumentChunk {
  id: string
  content: string
  embedding?: number[]
  metadata: DocumentMetadata
}

export interface RetrievalResult {
  content: string
  metadata: DocumentMetadata
  similarity: number
}
