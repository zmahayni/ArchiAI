// PlantUML diagram conventions and validation

export function validatePlantUML(diagram: string): boolean {
  return diagram.includes('@startuml') && diagram.includes('@enduml')
}

export function formatDiagramLabel(problemName: string): string {
  return `Example Reference Architecture — ${problemName}`
}
