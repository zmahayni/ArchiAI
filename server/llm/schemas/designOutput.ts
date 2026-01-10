import { z } from 'zod'

// Helper to coerce any value to string (LLMs are inconsistent with types)
const coerceToString = z.any().transform((val) => {
  if (typeof val === 'string') return val
  if (Array.isArray(val)) return val.join('\n')
  if (typeof val === 'object' && val !== null) return JSON.stringify(val, null, 2)
  return String(val)
})

export const designOutputSchema = z.object({
  architecture: coerceToString,
  patternRationale: coerceToString,
  tradeoffs: coerceToString,
  diagramPlantUml: coerceToString,
  referencesUsed: z.array(z.string()),
})

export type DesignOutput = z.infer<typeof designOutputSchema>
