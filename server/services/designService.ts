import { retrieveTopK } from '../rag/retriever'
import { generateCompletion } from '../llm/client'
import { buildDesignPrompt } from '../llm/prompts/design'
import { designOutputSchema, type DesignOutput } from '../llm/schemas/designOutput'

export async function synthesizeDesign(problem: string): Promise<DesignOutput> {
  console.log('=== Design Synthesis Debug ===')
  console.log('User problem:', problem)

  // Step 1: Retrieve relevant context
  const retrievedDocs = await retrieveTopK(problem, 10, {
    types: ['pattern', 'real_world', 'diagram'],
  })

  console.log('Retrieved docs count:', retrievedDocs.length)
  console.log('Retrieved doc types:', retrievedDocs.map(d => d.type))
  console.log('Retrieved doc snippets:', retrievedDocs.map(d => d.content.substring(0, 100)))

  const context = retrievedDocs
    .map(doc => `[${doc.type}] ${doc.content}`)
    .join('\n\n---\n\n')

  // Step 2: Build prompt and generate completion
  const prompt = buildDesignPrompt(problem, context)
  const rawResponse = await generateCompletion(prompt, { format: 'json' })
  console.log('LLM response (first 300 chars):', rawResponse.substring(0, 300))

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
  const validated = designOutputSchema.parse(parsed)

  return validated
}
