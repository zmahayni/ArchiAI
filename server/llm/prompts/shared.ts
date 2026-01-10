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
PlantUML SYNTAX RULES (CRITICAL - MUST FOLLOW EXACTLY):
- Use @startuml and @enduml
- ALWAYS use component diagram syntax with square brackets
- Component names with spaces MUST use square brackets: [API Gateway]
- For arrows: use -> or --> only, NEVER use ->>
- DO NOT use if/then/else/endif
- Keep it simple: 5-8 components maximum
- Title MUST use the actual system name (e.g., "URL Shortener", "Chat System")

EXAMPLE FORMAT (replace "URL Shortener" with your actual system name):
@startuml
title Example Reference Architecture — URL Shortener

[Client] -> [Load Balancer] : request
[Load Balancer] -> [API Gateway] : route
[API Gateway] -> [App Server] : process
[App Server] -> [Cache] : check
[App Server] -> [Database] : query

@enduml
`.trim()
