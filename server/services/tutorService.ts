import { retrieveTopK } from '../rag/retriever'
import { generateCompletion } from '../llm/client'
import { buildTutorPrompt } from '../llm/prompts/tutor'
import { tutorOutputSchema, type TutorOutput } from '../llm/schemas/tutorOutput'

export async function analyzeTutorAnswer(
  question: string,
  userAnswer: string
): Promise<TutorOutput> {
  // Step 1: Retrieve relevant context
  const retrievedDocs = await retrieveTopK(`${question}\n\n${userAnswer}`, 10, {
    types: ['pattern', 'real_world', 'diagram'],
  })

  const context = retrievedDocs
    .map(doc => `[${doc.type}] ${doc.content}`)
    .join('\n\n---\n\n')

  // Step 2: Build prompt and generate completion
  const prompt = buildTutorPrompt(question, userAnswer, context)
  const rawResponse = await generateCompletion(prompt, { format: 'json' })

  // Step 3: Parse and validate JSON
  let parsed: any
  try {
    parsed = JSON.parse(rawResponse)
  } catch (error) {
    // Retry with repair prompt
    const repairPrompt = `The following output is invalid JSON. Fix it and return ONLY valid JSON:\n\n${rawResponse}`
    const repairedResponse = await generateCompletion(repairPrompt, { format: 'json' })
    try {
      parsed = JSON.parse(repairedResponse)
    } catch (retryError) {
      throw new Error(`LLM failed to return valid JSON after retry. Raw response: ${rawResponse.substring(0, 200)}...`)
    }
  }

  // Step 4: Validate with Zod
  const validated = tutorOutputSchema.parse(parsed)

  return validated
}
