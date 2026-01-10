// Question card component - displays the system design question

interface QuestionCardProps {
  question: string
}

export default function QuestionCard({ question }: QuestionCardProps) {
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
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
        <div
          style={{
            background: 'var(--accent)',
            color: 'white',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontWeight: 'bold',
          }}
        >
          Q
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>
            System Design Question
          </h3>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{question}</p>
        </div>
      </div>
    </div>
  )
}
