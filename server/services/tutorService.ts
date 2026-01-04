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
    .map(doc => `[${doc.metadata.type}] ${doc.content}`)
    .join('\n\n---\n\n')

  // Step 2: Build prompt and generate completion
  const prompt = buildTutorPrompt(question, userAnswer, context)
  const rawResponse = await generateCompletion(prompt)

  // Step 3: Parse and validate JSON
  let parsed: any
  try {
    parsed = JSON.parse(rawResponse)
  } catch (error) {
    // Retry with repair prompt
    const repairPrompt = `The following output is invalid JSON. Fix it and return ONLY valid JSON:\n\n${rawResponse}`
    const repairedResponse = await generateCompletion(repairPrompt)
    parsed = JSON.parse(repairedResponse)
  }

  // Step 4: Validate with Zod
  const validated = tutorOutputSchema.parse(parsed)

  return validated
}
