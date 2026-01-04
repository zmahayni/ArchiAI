You are working on a project called ArchiAI.

ArchiAI is a local, portfolio-focused System Design Intelligence Platform.
It is NOT a production system and does NOT need to scale.

The full Product Requirements Document lives at:
- docs/PRD.md

You MUST follow that document when implementing features.

--------------------------------------------------
TECH STACK (LOCKED)
--------------------------------------------------
- Frontend: Next.js (TypeScript, App Router)
- Backend: Local-only
- LLM: Local inference via Ollama
  - Default model: LLaMA 3.3 70B
  - Model must be swappable via configuration
- RAG: PostgreSQL + pgvector (local)
- Diagrams: PlantUML
  - Diagrams are example reference architectures ONLY

--------------------------------------------------
CORE PRODUCT RULES (NON-NEGOTIABLE)
--------------------------------------------------
There are exactly TWO modes:

1) Tutor Mode
- Supports ONLY full system design questions
- Questions are curated and provided by the app
- Retrieval (RAG) MUST happen BEFORE feedback
- Feedback is qualitative only (NO numeric scoring)
- Always generates:
  - structured feedback
  - up to 3 interviewer-style follow-up questions
  - ONE example reference architecture
  - ONE PlantUML diagram for that example
- Diagrams are NOT generated from raw user answers

2) Design Mode
- User provides the system design problem
- Output is ONE reasonable reference architecture
- Must retrieve patterns + references before synthesis
- Always generates ONE example PlantUML diagram

Diagrams are ALWAYS labeled as:
"Example reference architecture (one possible solution)"

--------------------------------------------------
ARCHITECTURE RULES
--------------------------------------------------
- All business logic lives in /server
- Next.js API routes MUST be thin
  - validate input
  - call server/services
  - return response
- No business logic in API route files
- No logic in React components beyond UI concerns

--------------------------------------------------
LLM OUTPUT RULES
--------------------------------------------------
- ALL LLM outputs must be valid JSON
- Outputs MUST be validated with Zod schemas
- PlantUML code must be returned in a field named:
  - diagramPlantUml
- If LLM output fails validation:
  - retry ONCE with a repair prompt
  - then return an error

--------------------------------------------------
RAG RULES
--------------------------------------------------
- Use a single Postgres table with pgvector
- Documents are distinguished by metadata, not separate DBs
- Supported document types:
  - problem
  - pattern
  - real_world
  - diagram
- Retrieval must support metadata filtering

--------------------------------------------------
SCOPE CONSTRAINTS
--------------------------------------------------
- Local-only execution
- No auth, no users, no persistence of user data
- No public deployment
- No performance or scaling optimizations
- Long response times are acceptable

--------------------------------------------------
IMPLEMENTATION GUIDANCE
--------------------------------------------------
- When unsure, REFER TO docs/PRD.md
- Do NOT invent features not listed in the PRD
- Prefer clarity and correctness over cleverness
- Keep the code easy to explain in interviews
