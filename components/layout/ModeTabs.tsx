// Mode tabs component (Tutor / Design)

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function ModeTabs() {
  const pathname = usePathname()

  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
      <Link
        href="/tutor"
        style={{
          padding: '0.5rem 1rem',
          textDecoration: 'none',
          color: pathname?.startsWith('/tutor') ? 'var(--accent)' : 'inherit',
          borderBottom: pathname?.startsWith('/tutor') ? '2px solid var(--accent)' : 'none',
        }}
      >
        Tutor Mode
      </Link>
      <Link
        href="/design"
        style={{
          padding: '0.5rem 1rem',
          textDecoration: 'none',
          color: pathname?.startsWith('/design') ? 'var(--accent)' : 'inherit',
          borderBottom: pathname?.startsWith('/design') ? '2px solid var(--accent)' : 'none',
        }}
      >
        Design Mode
      </Link>
    </div>
  )
}
