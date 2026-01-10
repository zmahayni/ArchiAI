# News Feed Reference Design

## Architecture Overview
This system generates personalized news feeds for users at scale. It uses a hybrid fan-out strategy to balance read latency and write throughput.

---

## Core Components
- Client
- API Gateway
- Post Service
- Feed Service
- Redis Feed Cache
- Feed Database
- Message Queue
- Fan-out Workers

---

## Data Model
- user_id
- post_id
- timestamp
- feed_items (per user)

---

## Write Flow
1. User creates a post
2. Post Service stores post in DB
3. Event is published to message queue
4. Fan-out workers push post to follower feeds (fan-out-on-write)
5. Celebrity posts are handled via fan-out-on-read

---

## Read Flow
1. User requests feed
2. Feed Service fetches feed from cache
3. Cache miss → fetch from DB → populate cache
4. Feed returned to client

---

## Scaling Strategy
- Cache feeds aggressively
- Partition feed data by user_id
- Use async processing for fan-out
- Replicate feed storage for read scalability

---

## Reliability & Failure Handling
- Message queue buffers fan-out during spikes
- Feed generation is eventually consistent
- Cache failures fall back to DB

---

## Tradeoffs
- Fan-out-on-write increases write cost
- Hybrid approach adds complexity
- Eventual consistency accepted for feeds

---

## Example Architecture Diagram (Description)
Client → API Gateway → Feed Service → Cache → Feed DB  
Post Service → Message Queue → Fan-out Workers → Feed DB
