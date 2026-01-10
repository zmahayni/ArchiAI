import Link from 'next/link'

export default function HomePage() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem' }} className="fade-in">
      <h1 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>ArchiAI</h1>
      <p style={{ marginBottom: '3rem', color: 'var(--text-secondary)' }}>
        System Design Intelligence Platform
      </p>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <Link
          href="/tutor"
          className="card"
          style={{
            padding: '2rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            textDecoration: 'none',
            color: 'inherit',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h2 style={{ marginBottom: '0.5rem' }}>Tutor Mode</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Practice with curated system design questions and receive detailed feedback
          </p>
        </Link>

        <Link
          href="/design"
          className="card"
          style={{
            padding: '2rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            textDecoration: 'none',
            color: 'inherit',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h2 style={{ marginBottom: '0.5rem' }}>Design Mode</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Get reference architectures for your system design problems
          </p>
        </Link>
      </div>
    </main>
  )
}
