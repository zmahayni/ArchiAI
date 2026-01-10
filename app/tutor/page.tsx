'use client'

import { useState, useEffect } from 'react'
import { TUTOR_QUESTIONS } from '@/lib/constants'
import { analyzeTutorAnswer } from '@/lib/api'
import type { TutorAnalyzeResponse } from '@/lib/types'
import QuestionCard from '@/components/tutor/QuestionCard'
import AnswerEditor from '@/components/tutor/AnswerEditor'
import FeedbackPanel from '@/components/tutor/FeedbackPanel'
import FollowUpsPanel from '@/components/tutor/FollowUpsPanel'
import ExampleDiagram from '@/components/tutor/ExampleDiagram'
import ErrorBanner from '@/components/shared/ErrorBanner'

export default function TutorPage() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<TutorAnalyzeResponse | null>(null)

  // Pick a random question on mount
  useEffect(() => {
    const randomQuestion = TUTOR_QUESTIONS[Math.floor(Math.random() * TUTOR_QUESTIONS.length)]
    setQuestion(randomQuestion)
  }, [])

  const handleNewQuestion = () => {
    const randomQuestion = TUTOR_QUESTIONS[Math.floor(Math.random() * TUTOR_QUESTIONS.length)]
    setQuestion(randomQuestion)
    setAnswer('')
    setResult(null)
    setError(null)
  }

  const handleAnalyze = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await analyzeTutorAnswer({ question, userAnswer: answer })
      setResult(response)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze answer')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>Tutor Mode</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Practice system design with AI feedback
          </p>
        </div>
        <button
          onClick={handleNewQuestion}
          disabled={isLoading}
          style={{
            padding: '0.75rem 1.5rem',
            background: 'var(--accent)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '0.95rem',
            fontWeight: '600',
          }}
        >
          🎲 New Question
        </button>
      </div>

      {error && (
        <ErrorBanner
          message={error}
          onRetry={handleAnalyze}
        />
      )}

      {question && <QuestionCard question={question} />}

      <AnswerEditor
        value={answer}
        onChange={setAnswer}
        onSubmit={handleAnalyze}
        isLoading={isLoading}
      />

      {isLoading && (
        <div className="fade-in" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto' }} />
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
            Analyzing your answer... This may take 10-30 seconds
          </p>
        </div>
      )}

      {result && !isLoading && (
        <>
          <FeedbackPanel feedback={result.feedback} />
          <FollowUpsPanel questions={result.followUpQuestions} />
          <ExampleDiagram
            exampleSolution={result.exampleSolution}
            diagramPlantUml={result.diagramPlantUml}
          />
        </>
      )}
    </main>
  )
}
