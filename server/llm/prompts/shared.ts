// Shared output rules and formatting constraints

export const JSON_OUTPUT_RULES = `
CRITICAL OUTPUT RULES:
- You MUST return ONLY valid JSON
- No markdown, no code blocks, no explanations
- JSON must conform to the provided schema
- PlantUML diagrams must be in the field: "diagramPlantUml"
- All diagrams must be labeled: "Example reference architecture (one possible solution)"
`.trim()

export const DIAGRAM_CONVENTIONS = `
PlantUML CONVENTIONS:
- Use @startuml and @enduml
- Node IDs: short readable snake_case (e.g., api_gateway, feed_service)
- Diagram title format: "Example Reference Architecture — <Problem Name>"
- Keep diagrams focused and readable
`.trim()
