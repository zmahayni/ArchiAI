# Migration Patterns – Practical Overview

This document explains **migration patterns** used in real-world systems to move from an old implementation to a new one **safely and incrementally**.

Migration patterns are not about *how to build a feature*, but *how to change a system that is already running in production*.

---

## What is a Migration Pattern?

A **migration pattern** is a strategy for transitioning from:

* an old system → a new system
* an old schema → a new schema
* an old algorithm → a new algorithm

while:

* keeping the system live
* avoiding downtime
* minimizing risk
* allowing rollback

> **Core principle:** Never do a big-bang rewrite in production.

---

## 1. Strangler Fig Pattern

### Concept

Gradually replace a legacy system by routing traffic to a new system **one piece at a time**.

The old system is not shut off immediately. Instead, it is slowly "strangled" as more traffic moves to the new implementation.

### When to use

* Migrating a monolith to services
* Rewriting a legacy backend
* Replacing endpoints incrementally

### Diagram

```plantuml
@startuml
title Example Reference Architecture — Strangler Fig Migration

actor Client

rectangle "API Gateway" as gateway
rectangle "Legacy System" as legacy
rectangle "New System" as new_system

Client --> gateway
gateway --> legacy : Old routes
gateway --> new_system : New routes

@enduml
```

### Key idea

* New features go to the new system
* Old features stay on the old system
* Over time, old routes disappear

---

## 2. Expand–Contract Pattern (Database Migrations)

### Concept

Change a database schema **without breaking existing code** by splitting the migration into phases.

### Phases

1. **Expand** – Add new fields or tables
2. **Migrate** – Backfill data and update reads/writes
3. **Contract** – Remove old fields

### Example

Renaming `users.name` → `users.first_name` + `users.last_name`

### Diagram

```plantuml
@startuml

rectangle "Phase 1: Expand" {
  entity users {
    id
    name
    first_name
    last_name
  }
}

rectangle "Phase 2: Migrate" {
  entity users {
    id
    name (deprecated)
    first_name
    last_name
  }
}

rectangle "Phase 3: Contract" {
  entity users {
    id
    first_name
    last_name
  }
}

@enduml
```

### Key idea

* Old and new code work simultaneously
* No breaking deploys

---

## 3. Parallel Run (Dual Write / Dual Read)

### Concept

Run old and new systems **at the same time**.

### Variants

* **Dual Write**: write to both systems
* **Dual Read**: read from new, fallback to old

### When to use

* Migrating databases
* Replacing critical services
* Changing storage engines

### Diagram

```plantuml
@startuml
title Example Reference Architecture — Dual Write Pattern

actor Client

rectangle "Application" as app
database "Old Database" as old_db
database "New Database" as new_db

Client --> app
app --> old_db : write
app --> new_db : write

@enduml
```

### Tradeoffs

* Higher complexity
* Higher cost
* Very safe

---

## 4. Feature Flag Migration

### Concept

Control which implementation runs using **feature flags**.

### Example

```ts
if (flags.useNewEvaluator) {
  return newEvaluator()
}
return oldEvaluator()
```

### Diagram

```plantuml
@startuml

rectangle "Application" {
}

rectangle "Feature Flag Service" {
}

rectangle "Old Logic" {
}

rectangle "New Logic" {
}

"Application" --> "Feature Flag Service"
"Application" --> "Old Logic" : flag OFF
"Application" --> "New Logic" : flag ON

@enduml
```

### Key idea

* Gradual rollout
* Easy rollback
* Great for experimentation

---

## 5. Shadow Mode (Dark Launch)

### Concept

Run the new system in the background **without affecting users**.

* Old system serves responses
* New system processes the same input
* Outputs are logged and compared

### When to use

* High-risk changes
* ML / LLM evaluation changes
* Scoring or ranking updates

### Diagram

```plantuml
@startuml

actor Client

rectangle "Old System (Source of Truth)" {
}

rectangle "New System (Shadow)" {
}

Client --> "Old System"
Client --> "New System" : mirrored request

"New System" --> "Logs / Metrics"

@enduml
```

---

## Choosing the Right Migration Pattern

| Scenario           | Recommended Pattern |
| ------------------ | ------------------- |
| Rewriting backend  | Strangler Fig       |
| Changing DB schema | Expand–Contract     |
| Replacing DB       | Parallel Run        |
| Risky logic change | Shadow Mode         |
| Gradual rollout    | Feature Flags       |

---

## Final Takeaway

Migration patterns exist to **reduce fear in production changes**.

> The best migrations are boring, slow, and reversible.

If a migration feels scary, it probably needs a pattern.

---

**End of document**
