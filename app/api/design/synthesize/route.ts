import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { synthesizeDesign } from '@/server/services/designService'

const requestSchema = z.object({
  problem: z.string().min(1),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { problem } = requestSchema.parse(body)

    const result = await synthesizeDesign(problem)

    return NextResponse.json(result)
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Zod validation error:', JSON.stringify(error.errors, null, 2))
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error synthesizing design:', error)
    return NextResponse.json(
      { error: 'Failed to synthesize design' },
      { status: 500 }
    )
  }
}
