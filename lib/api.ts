// Typed client for calling Next.js API routes

export interface TutorAnalyzeRequest {
  question: string
  userAnswer: string
}

export interface TutorAnalyzeResponse {
  feedback: {
    strengths: string[]
    weaknesses: string[]
    missingComponents: string[]
    scalingConcerns: string[]
    reliabilityConcerns: string[]
    tradeoffDiscussion: string
  }
  followUpQuestions: string[]
  exampleSolution: string
  diagramPlantUml: string
  referencesUsed: string[]
}

export interface DesignSynthesizeRequest {
  problem: string
}

export interface DesignSynthesizeResponse {
  architecture: string
  patternRationale: string
  tradeoffs: string
  diagramPlantUml: string
  referencesUsed: string[]
}

export async function analyzeTutorAnswer(
  data: TutorAnalyzeRequest
): Promise<TutorAnalyzeResponse> {
  const response = await fetch('/api/tutor/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to analyze answer')
  }

  return response.json()
}

export async function synthesizeDesign(
  data: DesignSynthesizeRequest
): Promise<DesignSynthesizeResponse> {
  const response = await fetch('/api/design/synthesize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to synthesize design')
  }

  return response.json()
}
