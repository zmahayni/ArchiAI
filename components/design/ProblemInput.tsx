// Problem input component for design mode

'use client'

interface ProblemInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  isLoading: boolean
}

export default function ProblemInput({ value, onChange, onSubmit, isLoading }: ProblemInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.metaKey && !isLoading && value.trim()) {
      onSubmit()
    }
  }

  return (
    <div
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '1.5rem',
        marginBottom: '1.5rem',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--accent)' }}>
        Describe Your System Design Problem
      </h3>
      <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        Describe the system you want to design. Be specific about requirements, scale, and constraints.
      </p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Example: Design a URL shortening service like bit.ly that can handle 100M URLs and 1B redirects per day..."
        disabled={isLoading}
        style={{
          width: '100%',
          minHeight: '150px',
          padding: '1rem',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          background: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          fontSize: '1rem',
          lineHeight: '1.6',
          resize: 'vertical',
          fontFamily: 'inherit',
        }}
      />
      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Cmd+Enter to submit
        </span>
        <button
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          style={{
            padding: '0.75rem 2rem',
            background: isLoading || !value.trim() ? 'var(--border)' : 'var(--accent)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: isLoading || !value.trim() ? 'not-allowed' : 'pointer',
          }}
        >
          {isLoading ? 'Synthesizing...' : 'Generate Design'}
        </button>
      </div>
    </div>
  )
}
