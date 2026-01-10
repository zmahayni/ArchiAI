# Chat System Reference Design

## Architecture Overview
This system enables real-time messaging between users with low latency and reliable message delivery, supporting both online and offline users.

---

## Core Components
- Client
- Load Balancer
- WebSocket Gateway
- Message Service
- Message Queue
- Message Database
- Cache

---

## Data Model
- message_id
- conversation_id
- sender_id
- content
- timestamp
- delivery_status

---

## Write Flow
1. Sender sends message via WebSocket
2. Message Service persists message to DB
3. Message event published to queue
4. Online recipients receive message instantly
5. Offline recipients retrieve messages later

---

## Read Flow
1. Client connects via WebSocket
2. Message Service fetches undelivered messages
3. Messages streamed to client
4. Delivery acknowledgements update status

---

## Scaling Strategy
- Partition messages by conversation_id
- Use queues for fan-out
- Replicate message storage
- Cache recent conversations

---

## Reliability & Failure Handling
- At-least-once delivery
- Idempotent message processing
- Queue prevents message loss during failures

---

## Tradeoffs
- Message ordering increases complexity
- Strong consistency traded for availability
- WebSocket connection management overhead

---

## Example Architecture Diagram (Description)
Client ↔ WebSocket Gateway → Message Service → DB  
Message Service → Queue → Recipient Delivery
