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

REQUIRED JSON SCHEMA:
{
  "architecture": string,
  "patternRationale": string,
  "tradeoffs": string,
  "diagramPlantUml": string,
  "referencesUsed": string[]
}

Return ONLY the JSON, nothing else.
`.trim()
}
