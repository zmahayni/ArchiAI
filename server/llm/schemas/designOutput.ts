import { z } from 'zod'

export const designOutputSchema = z.object({
  architecture: z.string(),
  patternRationale: z.string(),
  tradeoffs: z.string(),
  diagramPlantUml: z.string(),
  referencesUsed: z.array(z.string()),
})

export type DesignOutput = z.infer<typeof designOutputSchema>
