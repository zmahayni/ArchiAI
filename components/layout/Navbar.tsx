// Navigation bar component

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav
      style={{
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border)',
        padding: '1rem 2rem',
      }}
    >
      <Link href="/" style={{ textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }}>
        ArchiAI
      </Link>
    </nav>
  )
}
