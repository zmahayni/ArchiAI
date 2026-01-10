import { JSON_OUTPUT_RULES, DIAGRAM_CONVENTIONS } from './shared'

export function buildDesignPrompt(
  problem: string,
  retrievedContext: string
): string {
  return `
You are an expert system designer synthesizing a reference architecture.

DESIGN PROBLEM:
${problem}

RETRIEVED CONTEXT (patterns, reference designs, real-world examples):
${retrievedContext}

YOUR TASK:
1. Synthesize a coherent reference architecture
2. Explain why specific patterns were chosen
3. Discuss key tradeoffs and alternatives
4. Generate a PlantUML diagram for the proposed solution

${JSON_OUTPUT_RULES}

${DIAGRAM_CONVENTIONS}

IMPORTANT: The diagram title MUST include the actual system name from the problem (e.g., "URL Shortener", "Chat System", "Rate Limiter"), NOT generic "System Name".

REQUIRED JSON SCHEMA:
{
  "architecture": string,      // Human-readable prose describing the architecture (NOT an object)
  "patternRationale": string,  // Human-readable explanation of pattern choices (NOT an object)
  "tradeoffs": string,         // Human-readable discussion of tradeoffs (NOT an object)
  "diagramPlantUml": string,
  "referencesUsed": string[]
}

CRITICAL: "architecture", "patternRationale", and "tradeoffs" MUST be prose text strings, NOT JSON objects. Write them as readable paragraphs.

Return ONLY the JSON, nothing else.
`.trim()
}
