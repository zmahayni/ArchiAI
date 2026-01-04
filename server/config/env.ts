import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  OLLAMA_BASE_URL: z.string().url().default('http://localhost:11434'),
  OLLAMA_MODEL: z.string().default('llama3.3:70b'),
  EMBEDDING_MODEL: z.string().default('nomic-embed-text'),
  PLANTUML_SERVER_URL: z.string().url().optional(),
})

export type Env = z.infer<typeof envSchema>

function parseEnv(): Env {
  const env = {
    DATABASE_URL: process.env.DATABASE_URL,
    OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL,
    OLLAMA_MODEL: process.env.OLLAMA_MODEL,
    EMBEDDING_MODEL: process.env.EMBEDDING_MODEL,
    PLANTUML_SERVER_URL: process.env.PLANTUML_SERVER_URL,
  }

  return envSchema.parse(env)
}

export const config = parseEnv()
