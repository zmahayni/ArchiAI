// References panel component - displays sources used

'use client'

interface ReferencesPanelProps {
  references: string[]
}

export default function ReferencesPanel({ references }: ReferencesPanelProps) {
  if (!references || references.length === 0) return null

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
      <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--accent)' }}>
        References Used
      </h3>
      <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
        {references.map((ref, i) => (
          <li key={i} style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
            {ref}
          </li>
        ))}
      </ul>
    </div>
  )
}
