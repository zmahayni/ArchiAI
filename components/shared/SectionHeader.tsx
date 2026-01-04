// Section header component

interface SectionHeaderProps {
  children: React.ReactNode
}

export default function SectionHeader({ children }: SectionHeaderProps) {
  return (
    <h2
      style={{
        fontSize: '1.5rem',
        marginBottom: '1rem',
        borderBottom: '1px solid var(--border)',
        paddingBottom: '0.5rem',
      }}
    >
      {children}
    </h2>
  )
}
