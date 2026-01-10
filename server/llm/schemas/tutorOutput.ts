import { z } from 'zod'

// Helper to coerce any value to string (LLMs are inconsistent with types)
const coerceToString = z.any().transform((val) => {
  if (typeof val === 'string') return val
  if (Array.isArray(val)) return val.join('\n')
  if (typeof val === 'object' && val !== null) return JSON.stringify(val, null, 2)
  return String(val)
})

export const tutorOutputSchema = z.object({
  feedback: z.object({
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    missingComponents: z.array(z.string()),
    scalingConcerns: z.array(z.string()),
    reliabilityConcerns: z.array(z.string()),
    tradeoffDiscussion: coerceToString,
  }),
  followUpQuestions: z.array(z.string()).max(3),
  exampleSolution: coerceToString,
  diagramPlantUml: coerceToString,
  referencesUsed: z.array(z.string()),
})

export type TutorOutput = z.infer<typeof tutorOutputSchema>
