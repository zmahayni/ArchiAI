'use client'

import ReactMarkdown from 'react-markdown'

interface MarkdownProps {
  children: string
  inline?: boolean
}

export default function Markdown({ children, inline = false }: MarkdownProps) {
  // Safety check for undefined/null children
  if (!children || typeof children !== 'string') {
    return null
  }

  return (
    <ReactMarkdown
      components={{
        p: ({ children }) => inline ? <span>{children}</span> : <p style={{ marginBottom: '0.75rem' }}>{children}</p>,
        strong: ({ children }) => <strong style={{ fontWeight: 600 }}>{children}</strong>,
        em: ({ children }) => <em>{children}</em>,
        code: ({ children }) => (
          <code
            style={{
              background: 'var(--bg-primary)',
              padding: '0.15rem 0.3rem',
              borderRadius: '4px',
              fontSize: '0.9em',
            }}
          >
            {children}
          </code>
        ),
        ul: ({ children }) => <ul style={{ paddingLeft: '1.5rem', marginBottom: '0.75rem' }}>{children}</ul>,
        ol: ({ children }) => <ol style={{ paddingLeft: '1.5rem', marginBottom: '0.75rem' }}>{children}</ol>,
        li: ({ children }) => <li style={{ marginBottom: '0.25rem' }}>{children}</li>,
        h1: ({ children }) => <h1 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.75rem' }}>{children}</h1>,
        h2: ({ children }) => <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>{children}</h2>,
        h3: ({ children }) => <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{children}</h3>,
      }}
    >
      {children}
    </ReactMarkdown>
  )
}
