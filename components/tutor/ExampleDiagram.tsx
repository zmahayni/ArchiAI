// Example diagram component - displays example solution and PlantUML diagram

'use client'

import { useState, useMemo } from 'react'
import plantumlEncoder from 'plantuml-encoder'
import Markdown from '../shared/Markdown'

interface ExampleDiagramProps {
  exampleSolution: string
  diagramPlantUml: string
}

export default function ExampleDiagram({ exampleSolution, diagramPlantUml }: ExampleDiagramProps) {
  const [showPlantUML, setShowPlantUML] = useState(false)
  const [copied, setCopied] = useState(false)
  const [imageError, setImageError] = useState(false)

  // Safely get diagram string
  const diagramString = typeof diagramPlantUml === 'string' ? diagramPlantUml : ''
  const solutionString = typeof exampleSolution === 'string' ? exampleSolution : ''

  const diagramUrl = useMemo(() => {
    if (!diagramString) return null
    try {
      // Clean up the PlantUML code - ensure it has proper delimiters
      let cleanedDiagram = diagramString.trim()
      if (!cleanedDiagram.includes('@startuml')) {
        cleanedDiagram = '@startuml\n' + cleanedDiagram
      }
      if (!cleanedDiagram.includes('@enduml')) {
        cleanedDiagram = cleanedDiagram + '\n@enduml'
      }
      const encoded = plantumlEncoder.encode(cleanedDiagram)
      return `https://www.plantuml.com/plantuml/svg/${encoded}`
    } catch (e) {
      console.error('PlantUML encoding error:', e)
      return null
    }
  }, [diagramString])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(diagramString)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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
      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--accent)' }}>
        Example Reference Solution
      </h3>
      <p style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
        Example reference architecture (one possible solution)
      </p>
      <div style={{ marginBottom: '2rem', lineHeight: '1.8' }}>
        <Markdown>{solutionString}</Markdown>
      </div>

      <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--accent)' }}>
        Architecture Diagram
      </h4>

      {/* Rendered Diagram */}
      {diagramUrl && !imageError ? (
        <div
          style={{
            background: 'white',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            border: '1px solid var(--border)',
            overflow: 'auto',
          }}
        >
          <img
            src={diagramUrl}
            alt="Architecture diagram"
            style={{ maxWidth: '100%', height: 'auto' }}
            onError={() => setImageError(true)}
          />
        </div>
      ) : imageError ? (
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Could not render diagram. View the PlantUML source below.
        </p>
      ) : null}

      <div style={{ marginBottom: '1rem' }}>
        <button
          onClick={() => setShowPlantUML(!showPlantUML)}
          style={{
            padding: '0.5rem 1rem',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            fontSize: '0.9rem',
            marginRight: '0.5rem',
            cursor: 'pointer',
          }}
        >
          {showPlantUML ? 'Hide Source' : 'Show PlantUML Source'}
        </button>
        <button
          onClick={copyToClipboard}
          style={{
            padding: '0.5rem 1rem',
            background: copied ? '#2d7a2d' : 'var(--bg-primary)',
            color: copied ? 'white' : 'inherit',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            fontSize: '0.9rem',
            cursor: 'pointer',
          }}
        >
          {copied ? 'Copied!' : 'Copy PlantUML'}
        </button>
      </div>

      {showPlantUML && (
        <pre
          style={{
            background: 'var(--bg-primary)',
            padding: '1rem',
            borderRadius: '8px',
            overflow: 'auto',
            fontSize: '0.9rem',
            lineHeight: '1.6',
            border: '1px solid var(--border)',
          }}
        >
          <code>{diagramString}</code>
        </pre>
      )}
    </div>
  )
}
