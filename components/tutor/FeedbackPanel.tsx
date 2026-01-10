// Feedback panel component - displays AI feedback

'use client'

import Markdown from '../shared/Markdown'

interface FeedbackPanelProps {
  feedback: {
    strengths: string[]
    weaknesses: string[]
    missingComponents: string[]
    scalingConcerns: string[]
    reliabilityConcerns: string[]
    tradeoffDiscussion: string
  }
}

export default function FeedbackPanel({ feedback }: FeedbackPanelProps) {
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
        📋 Feedback
      </h3>

      {feedback.strengths.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: '#2d7a2d' }}>
            ✓ Strengths
          </h4>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {feedback.strengths.map((item, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}><Markdown inline>{item}</Markdown></li>
            ))}
          </ul>
        </div>
      )}

      {feedback.weaknesses.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: '#c74440' }}>
            ⚠ Weaknesses
          </h4>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {feedback.weaknesses.map((item, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}><Markdown inline>{item}</Markdown></li>
            ))}
          </ul>
        </div>
      )}

      {feedback.missingComponents.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: '#d97706' }}>
            🔍 Missing Components
          </h4>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {feedback.missingComponents.map((item, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}><Markdown inline>{item}</Markdown></li>
            ))}
          </ul>
        </div>
      )}

      {feedback.scalingConcerns.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: '#7c3aed' }}>
            📈 Scaling Concerns
          </h4>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {feedback.scalingConcerns.map((item, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}><Markdown inline>{item}</Markdown></li>
            ))}
          </ul>
        </div>
      )}

      {feedback.reliabilityConcerns.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: '#dc2626' }}>
            🛡 Reliability Concerns
          </h4>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {feedback.reliabilityConcerns.map((item, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}><Markdown inline>{item}</Markdown></li>
            ))}
          </ul>
        </div>
      )}

      {feedback.tradeoffDiscussion && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.75rem', fontSize: '1rem', color: 'var(--accent)' }}>
            ⚖ Trade-off Discussion
          </h4>
          <div style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            <Markdown>{feedback.tradeoffDiscussion}</Markdown>
          </div>
        </div>
      )}
    </div>
  )
}
