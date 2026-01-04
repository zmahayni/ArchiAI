import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ArchiAI - System Design Intelligence Platform',
  description: 'Local system design interview preparation tool',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
