import { Ollama } from 'ollama'
import { config } from '../config/env'

let ollamaClient: Ollama | null = null

export function getOllamaClient(): Ollama {
  if (!ollamaClient) {
    ollamaClient = new Ollama({ host: config.OLLAMA_BASE_URL })
  }
  return ollamaClient
}

export async function generateCompletion(prompt: string, options?: { format?: 'json' }): Promise<string> {
  const client = getOllamaClient()

  const response = await client.generate({
    model: config.OLLAMA_MODEL,
    prompt,
    stream: false,
    format: options?.format,
  })

  return response.response
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const client = getOllamaClient()

  const response = await client.embeddings({
    model: config.EMBEDDING_MODEL,
    prompt: text,
  })

  return response.embedding
}
