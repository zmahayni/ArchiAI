import { retrieveTopK } from '../rag/retriever'
import { generateCompletion } from '../llm/client'
import { buildDesignPrompt } from '../llm/prompts/design'
import { designOutputSchema, type DesignOutput } from '../llm/schemas/designOutput'

export async function synthesizeDesign(problem: string): Promise<DesignOutput> {
  // Step 1: Retrieve relevant context
  const retrievedDocs = await retrieveTopK(problem, 10, {
    types: ['pattern', 'real_world', 'diagram'],
  })

  const context = retrievedDocs
    .map(doc => `[${doc.metadata.type}] ${doc.content}`)
    .join('\n\n---\n\n')

  // Step 2: Build prompt and generate completion
  const prompt = buildDesignPrompt(problem, context)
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
  const validated = designOutputSchema.parse(parsed)

  return validated
}
