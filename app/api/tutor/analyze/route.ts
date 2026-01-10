import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { analyzeTutorAnswer } from '@/server/services/tutorService'

const requestSchema = z.object({
  question: z.string().min(1),
  userAnswer: z.string().min(1),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { question, userAnswer } = requestSchema.parse(body)

    const result = await analyzeTutorAnswer(question, userAnswer)

    return NextResponse.json(result)
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Zod validation error:', JSON.stringify(error.errors, null, 2))
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error analyzing tutor answer:', error)
    return NextResponse.json(
      { error: 'Failed to analyze answer' },
      { status: 500 }
    )
  }
}
