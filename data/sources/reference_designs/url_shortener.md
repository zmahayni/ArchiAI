# URL Shortener Reference Design

## Architecture Overview
This system provides short URL generation and fast redirection. It is optimized for extremely high read traffic and low-latency redirects.

---

## Core Components
- Client
- Load Balancer
- URL API Service
- Redis Cache
- URL Database (sharded)
- ID Generation Service

---

## Data Model
- short_id (primary key)
- long_url
- created_at
- optional expiration

---

## Write Flow
1. Client submits a long URL
2. API Service requests a new unique ID
3. ID is encoded using Base62 to generate short_id
4. Mapping is stored in the database
5. Mapping is cached
6. Short URL is returned to client

---

## Read Flow
1. Client requests short URL
2. Load balancer routes request to API Service
3. Cache lookup for short_id
4. Cache hit → immediate redirect
5. Cache miss → fetch from DB → update cache → redirect

---

## Scaling Strategy
- Cache all hot URLs
- Shard database by short_id
- Use replication for read scaling
- Use CDN for global redirect latency reduction

---

## Reliability & Failure Handling
- Cache is treated as non-authoritative
- Database replication enables failover
- Cache misses gracefully fall back to DB

---

## Tradeoffs
- Sequential ID generation simplifies lookup but leaks usage patterns
- Hash-based IDs reduce predictability but complicate collision handling
- Strong consistency not required for redirects

---

## Example Architecture Diagram (Description)
Client → Load Balancer → API Service → Cache → Database
