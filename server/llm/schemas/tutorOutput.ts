import { z } from 'zod'

export const tutorOutputSchema = z.object({
  feedback: z.object({
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    missingComponents: z.array(z.string()),
    scalingConcerns: z.array(z.string()),
    reliabilityConcerns: z.array(z.string()),
    tradeoffDiscussion: z.string(),
  }),
  followUpQuestions: z.array(z.string()).max(3),
  exampleSolution: z.string(),
  diagramPlantUml: z.string(),
  referencesUsed: z.array(z.string()),
})

export type TutorOutput = z.infer<typeof tutorOutputSchema>
