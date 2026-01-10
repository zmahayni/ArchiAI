// Synthesis panel component - displays the generated architecture

'use client'

import Markdown from '../shared/Markdown'

interface SynthesisPanelProps {
  architecture: string
  patternRationale: string
  tradeoffs: string
}

export default function SynthesisPanel({ architecture, patternRationale, tradeoffs }: SynthesisPanelProps) {
  return (
    <div
      className="fade-in"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.5rem',
        marginBottom: '1.5rem',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--accent)' }}>
        Reference Architecture
      </h3>
      <p style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
        Example reference architecture (one possible solution)
      </p>

      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: 'var(--text-primary)' }}>
          Architecture Overview
        </h4>
        <div style={{ lineHeight: '1.8' }}>
          <Markdown>{architecture}</Markdown>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: 'var(--text-primary)' }}>
          Pattern Rationale
        </h4>
        <div style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
          <Markdown>{patternRationale}</Markdown>
        </div>
      </div>

      <div>
        <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: 'var(--text-primary)' }}>
          Tradeoffs & Alternatives
        </h4>
        <div style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
          <Markdown>{tradeoffs}</Markdown>
        </div>
      </div>
    </div>
  )
}
