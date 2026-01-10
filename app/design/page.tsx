'use client'

import { useState } from 'react'
import { synthesizeDesign } from '@/lib/api'
import type { DesignSynthesizeResponse } from '@/lib/types'
import ProblemInput from '@/components/design/ProblemInput'
import SynthesisPanel from '@/components/design/SynthesisPanel'
import ExampleDiagram from '@/components/design/ExampleDiagram'
import ErrorBanner from '@/components/shared/ErrorBanner'

export default function DesignPage() {
  const [problem, setProblem] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<DesignSynthesizeResponse | null>(null)

  const handleSynthesize = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await synthesizeDesign({ problem })
      setResult(response)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to synthesize design')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setProblem('')
    setResult(null)
    setError(null)
  }

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>Design Mode</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Generate reference architectures for your system design problems
          </p>
        </div>
        {result && (
          <button
            onClick={handleReset}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'var(--accent)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            New Design
          </button>
        )}
      </div>

      {error && (
        <ErrorBanner
          message={error}
          onRetry={handleSynthesize}
        />
      )}

      {!result && (
        <ProblemInput
          value={problem}
          onChange={setProblem}
          onSubmit={handleSynthesize}
          isLoading={isLoading}
        />
      )}

      {isLoading && (
        <div className="fade-in" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto' }} />
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
            Synthesizing design... This may take 30-60 seconds
          </p>
        </div>
      )}

      {result && !isLoading && (
        <>
          <SynthesisPanel
            architecture={result.architecture}
            patternRationale={result.patternRationale}
            tradeoffs={result.tradeoffs}
          />
          <ExampleDiagram diagramPlantUml={result.diagramPlantUml} />
        </>
      )}
    </main>
  )
}
