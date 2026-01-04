# ArchiAI — Product Requirements Document (PRD)

## Product Overview
ArchiAI is a **local, portfolio-focused System Design Intelligence Platform** that helps users prepare for system design interviews by generating high-quality qualitative feedback and example reference architectures. The app has **two modes**: **Tutor Mode**, where the app provides a full system design question, the user submits an answer, and ArchiAI retrieves relevant patterns/references before producing structured feedback, follow-up questions, and an example improved solution with a **PlantUML diagram**; and **Design Mode**, where the user provides a system design problem and ArchiAI retrieves relevant patterns and real-world references to synthesize a coherent reference architecture explanation plus an example PlantUML diagram. ArchiAI is implemented with **Next.js (TypeScript)** for the UI, **Ollama** for local inference (default model: **LLaMA 3.3 70B**, swappable), and **PostgreSQL + pgvector** for the local RAG knowledge base.

---

## File Structure
> Goal: keep the repo clean, predictable, and easy for Claude Code (or any agent) to navigate.

### Top-level layout
```text
archiai/
  app/
  components/
  lib/
  server/
  data/
  scripts/
  public/
  docs/
  .env.local
  package.json
  README.md
```

### `app/` — Next.js App Router pages + API routes
```text
app/
  layout.tsx
  page.tsx                       # Landing page: choose Tutor Mode or Design Mode
  tutor/
    page.tsx                     # Tutor Mode UI (question, answer editor, results)
  design/
    page.tsx                     # Design Mode UI (problem input, results)
  api/
    tutor/
      analyze/
        route.ts                 # POST /api/tutor/analyze
    design/
      synthesize/
        route.ts                 # POST /api/design/synthesize
```

**Rules**
- `app/api/**/route.ts` files stay **thin** (validate, call service, return).
- All business logic lives in `server/`.

### `components/` — UI components
```text
components/
  layout/
    Navbar.tsx
    ModeTabs.tsx
  tutor/
    QuestionCard.tsx
    AnswerEditor.tsx
    FeedbackPanel.tsx
    ReferencesPanel.tsx
    FollowUpsPanel.tsx
    ExampleDiagram.tsx
  design/
    ProblemInput.tsx
    SynthesisPanel.tsx
    ReferencesPanel.tsx
    ExampleDiagram.tsx
  shared/
    Button.tsx
    Card.tsx
    LoadingSpinner.tsx
    ErrorBanner.tsx
    SectionHeader.tsx
```

**Rules**
- Mode-specific UI stays inside `components/tutor` and `components/design`.
- Reusable primitives go into `components/shared`.

### `lib/` — shared utilities safe for frontend usage
```text
lib/
  api.ts                         # typed client for calling Next API routes
  constants.ts                   # mode labels, tutor question list, UI constants
  types.ts                       # shared TS types used by frontend
```

### `server/` — core backend logic (framework-agnostic)
```text
server/
  index.ts                       # exports service entrypoints
  config/
    env.ts                        # env var parsing/validation
  llm/
    client.ts                     # Ollama client wrapper (swappable model)
    prompts/
      shared.ts                   # shared output rules + formatting constraints
      tutor.ts                    # Tutor Mode prompts
      design.ts                   # Design Mode prompts
    schemas/
      tutorOutput.ts              # Zod schema for Tutor Mode JSON output
      designOutput.ts             # Zod schema for Design Mode JSON output
  rag/
    embedder.ts                   # embedding generation for query/docs (local)
    retriever.ts                  # pgvector retrieval (+ metadata filters)
    chunker.ts                    # chunking rules for ingestion
  db/
    connection.ts                 # Postgres pool/connection
    migrations/                   # SQL migrations (pgvector + tables + indexes)
    queries/
      documents.ts                # vector search + metadata filter queries
  diagram/
    plantuml.ts                   # diagram conventions + validation helpers
    render.ts                     # (optional) render PlantUML to image locally
  services/
    tutorService.ts               # orchestrates Tutor Mode pipeline
    designService.ts              # orchestrates Design Mode pipeline
  types/
    index.ts                      # backend-only types
```

**Rules**
- `server/services/*` orchestrate the flow (retrieval → prompt → LLM → validation).
- `server/llm/*` is the only place that knows “how to talk to Ollama.”
- All outputs from the model must be validated by Zod schemas.

### `data/` — curated RAG content (source-of-truth)
```text
data/
  sources/
    patterns/                     # curated pattern notes (your summaries)
    reference_designs/            # canonical solutions (your summaries)
    real_world/                   # company/blog architecture summaries (your summaries)
    diagram_templates/            # PlantUML templates + conventions
  processed/
    chunks.jsonl                  # generated chunks + metadata (pre-embedding)
```

### `scripts/` — local dev + ingestion scripts
```text
scripts/
  ingest.ts                       # sources -> chunk -> embed -> upsert into DB
  seed_questions.ts               # seeds tutor questions (or writes constants file)
  dev_reset_db.ts                 # reset local DB (optional)
```

### `docs/` — documentation
```text
docs/
  PRD.md                          # this document
  architecture.md                 # optional system overview
  demo_script.md                  # step-by-step demo recording plan
```

---

## Naming Patterns
### General conventions
- **Folders:** `kebab-case`
- **React components:** `PascalCase.tsx`
- **Non-component TS files:** `camelCase.ts`
- **Variables/functions:** `camelCase`
- **Types/interfaces:** `PascalCase`
- **Constants:** `SCREAMING_SNAKE_CASE` (only for true constants)
- **DB tables/columns:** `snake_case`

### Frontend conventions
- Components are nouns: `FeedbackPanel`, `QuestionCard`, `ExampleDiagram`
- Handlers: `handleSubmit`, `handleAnalyze`, `handleChange`
- Props types: `FeedbackPanelProps`, `QuestionCardProps`

### API conventions
- Endpoints are verb-based:
  - `POST /api/tutor/analyze`
  - `POST /api/design/synthesize`
- Types:
  - `TutorAnalyzeRequest`, `TutorAnalyzeResponse`
  - `DesignSynthesizeRequest`, `DesignSynthesizeResponse`

### Backend conventions
- Services:
  - `tutorService.ts` exports `analyzeTutorAnswer()`
  - `designService.ts` exports `synthesizeDesign()`
- RAG:
  - `embedQuery()`, `embedDocumentChunk()`
  - `retrieveTopK()`, `retrieveWithFilters()`

### RAG metadata standard
- `type`: `"problem" | "pattern" | "real_world" | "diagram"`
- `tags`: `string[]`
- `source`: `string`
- `difficulty`: `"junior" | "mid" | "senior" | null`

### PlantUML conventions
- JSON field name: `diagramPlantUml`
- Node IDs: short readable `snake_case` (e.g., `api_gateway`, `feed_service`)
- Diagram title format: `Example Reference Architecture — <Problem Name>`

---

## UI Design
> Goal: simple, readable demo UI. No need for heavy polish.

### Theme
- Light theme with warm neutrals (beige/white).
- “Interview notebook” vibe: structured, calm, scannable.

### Colors (rules, not strict hex)
- Background: warm off-white / beige
- Surfaces/cards: white or slightly lighter beige
- Primary text: near-black
- Secondary text: muted gray
- Borders: light neutral
- Accent: one muted accent color used sparingly (buttons/links)

### Typography
- System font stack (modern sans)
- Monospace for code + PlantUML diagram source
- Minimal type scale:
  - Page title
  - Section headers
  - Body text
  - Code blocks

### Layout
- Centered column layout, max width ~900–1100px
- Top navigation includes mode switch: Tutor / Design
- Page structure:
  - Input area (question/problem + text editor)
  - Output area (feedback + references + diagram)

### Components
- ModeTabs (Tutor / Design)
- Primary CTA:
  - Tutor: “Analyze”
  - Design: “Generate Design”
- Panels:
  - FeedbackPanel
  - ReferencesPanel
  - FollowUpsPanel
  - ExampleDiagram (rendered diagram + source + copy button)

### Diagram display
- Always label:
  - “Example reference architecture (one possible solution)”
- Provide two views:
  1) Rendered preview
  2) PlantUML source with copy button

### States
- Loading: spinner + “Generating…”
- Error: single error banner + retry
- Empty: placeholder instructions

---

## Key Features and Userflow

### Feature 1: Tutor Mode (Primary)
**Scope (v1)**
- Tutor Mode supports **only full system design questions**.
- Questions are **provided by the app** (curated list).
- No numeric scoring.

**Userflow**
1. **Question Presentation**
   - App displays a full system design question from a curated list.
2. **User Answer**
   - User writes a free-form answer and clicks **Analyze**.
3. **Retrieval First**
   - System embeds the question + user answer.
   - Retrieves relevant chunks from the vector DB (patterns, reference designs, real-world summaries, diagram templates).
4. **Analysis + Feedback**
   - LLM produces structured qualitative feedback including:
     - strengths
     - weaknesses
     - missing components
     - scaling concerns
     - reliability/fault tolerance concerns
     - tradeoff discussion gaps
5. **Follow-up Questions**
   - Generate up to **3 interviewer-style follow-up questions** derived from gaps.
   - Follow-ups are text-only (no diagrams).
6. **Example Solution + Diagram**
   - LLM generates an **improved example reference solution** (not the raw user design).
   - LLM outputs a **PlantUML diagram** representing that example solution.
   - Diagram is labeled as an example.

**Expected Outputs (Tutor Mode)**
- Feedback sections (consistent headings)
- References used (titles/sources)
- Follow-up questions (<=3)
- Example solution summary
- `diagramPlantUml` string

---

### Feature 2: Design Mode (Secondary)
**Scope (v1)**
- User provides the design problem.
- Output is one reasonable reference architecture, not “the correct answer.”

**Userflow**
1. **Problem Input**
   - User enters a full system design problem (e.g., “Design TikTok feed”).
2. **Retrieval**
   - System embeds the user problem.
   - Retrieves relevant patterns + reference designs + real-world summaries.
3. **Synthesis**
   - LLM produces:
     - high-level architecture
     - why specific patterns were chosen
     - key tradeoffs and alternatives
4. **Example Diagram**
   - LLM outputs a PlantUML diagram for the synthesized reference solution.
   - Diagram is labeled as an example.

**Expected Outputs (Design Mode)**
- Explanation (architecture + rationale + tradeoffs)
- References used
- `diagramPlantUml` string

---

## Backend

### Overview
Backend is local-only and modular. It orchestrates RAG retrieval, calls the local LLM, validates outputs, and returns structured results to the UI.

### Components
1. **API Layer (Next.js API Routes)**
   - `POST /api/tutor/analyze`
   - `POST /api/design/synthesize`
   - Validates input, calls `server/services/*`, returns JSON.

2. **LLM Layer (Ollama)**
   - Local inference via HTTP.
   - Default: **LLaMA 3.3 70B** (swappable in config).
   - Only `server/llm/client.ts` talks to Ollama.

3. **RAG Layer (Postgres + pgvector)**
   - Stores curated knowledge base as chunks with embeddings + metadata.
   - Retrieval supports metadata filters by `type` and `tags`.

4. **Prompt & Validation Layer**
   - Prompts centralized under `server/llm/prompts/*`.
   - Model outputs MUST be JSON and validated via Zod schemas.
   - If invalid: retry with repair prompt once, then return error.

5. **Diagram Layer (PlantUML)**
   - Model outputs PlantUML code for example architectures.
   - Optional local rendering step (for UI preview).

### Persistence
- No user/session storage.
- Only persistent store is the RAG vector content in Postgres.

---

## Constraints

### Scope
- Portfolio-only local demo (no public hosting).
- Two modes only: Tutor and Design.
- Tutor Mode questions are curated and app-provided.
- No scoring.
- Diagrams are examples only.

### Functional
- No accounts/auth.
- No saving/exporting/sharing.
- No editable diagrams.
- No multi-user support.

### Technical
- Single-machine local runtime.
- No scaling, HA, or performance guarantees.
- Long responses acceptable.

### Data
- Only curated RAG content is stored.
- User inputs/outputs are ephemeral.

---

## Security
Security is lightweight due to local-only usage, but basic best practices apply.

- Keep services **localhost-only**; do not expose Ollama to the network.
- Use `.env.local` for secrets/config; never commit it.
- No secrets in frontend code.
- Validate inputs (required fields + max sizes).
- Keep dependencies minimal.
- If ever exposed beyond localhost later: add rate limiting + auth at the API layer.

