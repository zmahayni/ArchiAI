// Follow-ups panel component - displays interviewer follow-up questions

interface FollowUpsPanelProps {
  questions: string[]
}

export default function FollowUpsPanel({ questions }: FollowUpsPanelProps) {
  if (questions.length === 0) return null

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
        🤔 Follow-Up Questions
      </h3>
      <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
        Consider these interviewer-style follow-up questions to deepen your answer:
      </p>
      <ol style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
        {questions.map((question, i) => (
          <li key={i} style={{ marginBottom: '1rem', fontSize: '1.05rem' }}>
            {question}
          </li>
        ))}
      </ol>
    </div>
  )
}
