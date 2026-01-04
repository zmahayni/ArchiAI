import { JSON_OUTPUT_RULES, DIAGRAM_CONVENTIONS } from './shared'

export function buildTutorPrompt(
  question: string,
  userAnswer: string,
  retrievedContext: string
): string {
  return `
You are an expert system design interviewer providing qualitative feedback.

QUESTION:
${question}

USER'S ANSWER:
${userAnswer}

RETRIEVED CONTEXT (patterns, reference designs, real-world examples):
${retrievedContext}

YOUR TASK:
1. Provide structured qualitative feedback on the user's answer
2. Generate up to 3 interviewer-style follow-up questions
3. Create an improved example reference solution
4. Generate a PlantUML diagram for the example solution

${JSON_OUTPUT_RULES}

${DIAGRAM_CONVENTIONS}

REQUIRED JSON SCHEMA:
{
  "feedback": {
    "strengths": string[],
    "weaknesses": string[],
    "missingComponents": string[],
    "scalingConcerns": string[],
    "reliabilityConcerns": string[],
    "tradeoffDiscussion": string
  },
  "followUpQuestions": string[],  // max 3
  "exampleSolution": string,
  "diagramPlantUml": string,
  "referencesUsed": string[]
}

Return ONLY the JSON, nothing else.
`.trim()
}
