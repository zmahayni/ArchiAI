# Event-Driven Architecture Patterns

This document explains **event-driven architecture** – a pattern where services communicate through events rather than direct API calls.

Event-driven systems are used for:
* Decoupling services
* Handling async workflows
* Building scalable microservices
* Real-time data processing

---

## What is Event-Driven Architecture?

**Traditional (Synchronous)**:
```
Service A → calls → Service B → returns response
```

**Event-Driven (Asynchronous)**:
```
Service A → publishes event → Message Queue → Service B subscribes
```

### Key Difference

* **Request-Response**: Service A waits for Service B
* **Event-Driven**: Service A fires event and continues, Service B processes later

---

## Basic Event-Driven System

The simplest event-driven pattern with a message queue.

```plantuml
@startuml
title Example Reference Architecture — Basic Event-Driven System

rectangle "Producer Service" as producer
queue "Message Queue" as queue
rectangle "Consumer Service" as consumer
database "Database" as db

producer --> queue : Publish event
queue --> consumer : Subscribe to events
consumer --> db : Process and store

@enduml
```

### Components

* **Producer**: Service that generates events (e.g., Order Service creates "OrderPlaced" event)
* **Message Queue**: Kafka, RabbitMQ, AWS SQS, Redis Streams
* **Consumer**: Service that reacts to events (e.g., Email Service sends confirmation)

### Example Event

```json
{
  "eventType": "OrderPlaced",
  "orderId": "12345",
  "userId": "user_789",
  "timestamp": "2024-01-15T10:30:00Z",
  "items": [...]
}
```

---

## Pub-Sub Pattern (Multiple Consumers)

One event, many subscribers.

```plantuml
@startuml
title Example Reference Architecture — Pub-Sub Event System

rectangle "Order Service" as order_service
queue "Event Bus\n(Kafka / PubSub)" as event_bus

rectangle "Email Service" as email_service
rectangle "Inventory Service" as inventory_service
rectangle "Analytics Service" as analytics_service
rectangle "Notification Service" as notification_service

order_service --> event_bus : Publish OrderPlaced event

event_bus --> email_service : Subscribe
event_bus --> inventory_service : Subscribe
event_bus --> analytics_service : Subscribe
event_bus --> notification_service : Subscribe

@enduml
```

### Use Case: E-Commerce Order

When an order is placed:

1. **Order Service** publishes "OrderPlaced" event
2. **Email Service** sends confirmation email
3. **Inventory Service** decrements stock
4. **Analytics Service** logs the order
5. **Notification Service** sends push notification

All happen **independently** and **in parallel**.

### Benefits

* **Decoupling**: Services don't know about each other
* **Scalability**: Add new consumers without changing producer
* **Fault isolation**: One consumer failing doesn't affect others

---

## Event Sourcing Pattern

Store **all state changes as events**, not just current state.

```plantuml
@startuml
title Example Reference Architecture — Event Sourcing System

rectangle "API Server" as api
database "Event Store\n(Append-only log)" as event_store
rectangle "Projection Service" as projection
database "Read Database\n(Materialized view)" as read_db

actor User

User --> api : Command (CreateOrder)
api --> event_store : Store event
event_store --> projection : Stream events
projection --> read_db : Update view

User --> api : Query (GetOrder)
api --> read_db : Read current state

@enduml
```

### How It Works

**Traditional**:
```sql
UPDATE orders SET status = 'shipped' WHERE id = 123
```
(Old state is lost)

**Event Sourcing**:
```json
Event 1: { "type": "OrderCreated", "orderId": 123, "status": "pending" }
Event 2: { "type": "OrderPaid", "orderId": 123 }
Event 3: { "type": "OrderShipped", "orderId": 123 }
```
(All history preserved)

### Benefits

* **Full audit log**: Every state change is recorded
* **Time travel**: Rebuild state at any point in time
* **Debugging**: Replay events to reproduce bugs

### Trade-offs

* **Complexity**: Harder to implement
* **Storage**: More data stored
* **Query complexity**: Rebuilding current state requires replaying events

---

## CQRS (Command Query Responsibility Segregation)

Separate **write model** from **read model**.

```plantuml
@startuml
title Example Reference Architecture — CQRS with Event-Driven Updates

actor User

rectangle "Command API" as cmd_api
database "Write Database" as write_db
queue "Event Bus" as event_bus

rectangle "Query API" as query_api
database "Read Database" as read_db

User --> cmd_api : Write (Create, Update, Delete)
cmd_api --> write_db : Store data
cmd_api --> event_bus : Publish event

event_bus --> read_db : Update read model
User --> query_api : Read (Get, List)
query_api --> read_db : Query data

@enduml
```

### Why CQRS?

**Problem**: Writes and reads have different needs
* Writes: Need consistency, validation, transactions
* Reads: Need speed, denormalization, caching

**Solution**: Use different databases/models for each

### Example

* **Write Database**: PostgreSQL (normalized, ACID)
* **Read Database**: Elasticsearch (denormalized, fast search)

When a user creates a post:
1. Command API writes to PostgreSQL
2. Event published: "PostCreated"
3. Consumer updates Elasticsearch
4. Query API reads from Elasticsearch (fast full-text search)

---

## Real-World Examples

### Netflix

* Microservices publish events to Apache Kafka
* Services react to events (encoding, recommendations, billing)

### Uber

* Ride events: RideRequested, DriverAssigned, RideCompleted
* Multiple services consume: pricing, dispatch, analytics, fraud detection

### Airbnb

* Booking events trigger: payments, emails, calendar updates, host notifications

---

## When to Use Event-Driven Architecture

**Good for:**
* Microservices communication
* Async workflows (email, notifications)
* Real-time data pipelines
* Decoupling systems

**Not good for:**
* Simple CRUD apps
* Need for immediate consistency
* Complex transactional workflows

---

## Common Message Queue Technologies

| Technology | Use Case |
|------------|----------|
| **Kafka** | High-throughput event streaming, log aggregation |
| **RabbitMQ** | Traditional message queue, task distribution |
| **AWS SQS** | Simple managed queue, serverless workflows |
| **Redis Streams** | Lightweight streaming, low-latency pub-sub |
| **Google Pub/Sub** | GCP-native event bus |

---

## Design Principles

1. **Events are facts**: "OrderPlaced" not "PlaceOrder"
2. **Idempotent consumers**: Handle duplicate events gracefully
3. **Schema evolution**: Events must be backward compatible
4. **Dead letter queues**: Handle failed messages
5. **Monitoring**: Track event lag and consumer health

---

**End of document**
