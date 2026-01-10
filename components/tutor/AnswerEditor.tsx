// Answer editor component - textarea for user's answer

'use client'

interface AnswerEditorProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  isLoading: boolean
}

export default function AnswerEditor({ value, onChange, onSubmit, isLoading }: AnswerEditorProps) {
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
            background: 'var(--text-secondary)',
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
          A
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Your Answer</h3>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Describe your system design approach here... Include components, data flow, scaling strategies, and trade-offs."
            style={{
              width: '100%',
              minHeight: '200px',
              padding: '1rem',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontSize: '1rem',
              lineHeight: '1.6',
              resize: 'vertical',
              fontFamily: 'inherit',
              marginBottom: '1rem',
              transition: 'border-color 0.2s ease-in-out',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--accent)'
              e.target.style.outline = 'none'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--border)'
            }}
            disabled={isLoading}
          />
          <button
            onClick={onSubmit}
            disabled={!value.trim() || isLoading}
            style={{
              padding: '0.75rem 2rem',
              background: isLoading || !value.trim() ? '#ccc' : 'var(--accent)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
            }}
          >
            {isLoading ? 'Analyzing...' : 'Analyze Answer'}
          </button>
        </div>
      </div>
    </div>
  )
}
