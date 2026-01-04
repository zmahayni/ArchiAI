-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Documents table with vector embeddings
CREATE TABLE IF NOT EXISTS documents (
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  embedding vector(768),  -- Dimension depends on embedding model
  metadata JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Index for vector similarity search
CREATE INDEX IF NOT EXISTS documents_embedding_idx
  ON documents
  USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);

-- Index for metadata filtering
CREATE INDEX IF NOT EXISTS documents_metadata_type_idx
  ON documents ((metadata->>'type'));

CREATE INDEX IF NOT EXISTS documents_metadata_tags_idx
  ON documents USING gin ((metadata->'tags'));
