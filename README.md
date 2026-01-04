# ArchiAI

A local, portfolio-focused System Design Intelligence Platform for interview preparation.

## Overview

ArchiAI helps prepare for system design interviews by providing:
- **Tutor Mode**: Practice with curated questions and receive qualitative feedback
- **Design Mode**: Generate reference architectures for custom design problems

All processing happens locally using Ollama for LLM inference and PostgreSQL with pgvector for RAG.

## Prerequisites

1. **Node.js** (v18 or higher)
2. **PostgreSQL** (v14 or higher with pgvector extension)
3. **Ollama** installed and running locally
   - Install from: https://ollama.ai
   - Pull the default model: `ollama pull llama3.3:70b`
   - Pull the embedding model: `ollama pull nomic-embed-text`

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the environment template and configure:

```bash
cp .env.local.template .env.local
```

Edit `.env.local` with your local database URL and preferences:

```env
DATABASE_URL=postgresql://localhost:5432/archiai
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.3:70b
EMBEDDING_MODEL=nomic-embed-text
```

### 3. Set Up Database

Create the PostgreSQL database:

```bash
createdb archiai
```

Run migrations:

```bash
npm run db:migrate
```

### 4. Prepare RAG Data (Optional)

Add your curated content to `data/sources/`:
- `patterns/` - System design patterns
- `reference_designs/` - Canonical solutions
- `real_world/` - Real-world architecture notes
- `diagram_templates/` - PlantUML examples

Then run ingestion:

```bash
npm run db:seed
```

## Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Ingest RAG data into database
- `npm run db:reset` - Clear all data from database

## Architecture

### Tech Stack
- **Frontend**: Next.js 14 (App Router, TypeScript, React)
- **Backend**: Next.js API Routes + server/ directory
- **LLM**: Ollama (local inference, default: LLaMA 3.3 70B)
- **RAG**: PostgreSQL + pgvector
- **Diagrams**: PlantUML

### Directory Structure

```
archiai/
├── app/              # Next.js pages and API routes
├── components/       # React components
├── lib/              # Frontend utilities
├── server/           # Backend logic (framework-agnostic)
│   ├── config/       # Environment configuration
│   ├── llm/          # Ollama client, prompts, schemas
│   ├── rag/          # Embeddings and retrieval
│   ├── db/           # Database connection and queries
│   ├── diagram/      # PlantUML utilities
│   └── services/     # Business logic orchestration
├── data/
│   ├── sources/      # Curated RAG content
│   └── processed/    # Generated chunks (gitignored)
├── scripts/          # Database and data management scripts
└── docs/             # Documentation (PRD, architecture)
```

## Key Principles

- **Local-only**: No external API calls, no cloud services
- **Portfolio project**: Optimized for demonstration, not production
- **Two modes only**: Tutor and Design
- **Retrieval-first**: RAG happens before LLM generation
- **JSON outputs**: All LLM responses validated with Zod schemas
- **Thin API routes**: Business logic lives in `server/services/`

## Documentation

- Full PRD: `docs/ArchiAI_PRD.md`
- Claude Code guidance: `CLAUDE.md`

## License

Private portfolio project
