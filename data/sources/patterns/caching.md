# Caching

## Overview
Caching is a technique used to improve system performance by storing frequently accessed or expensive-to-compute data in a fast-access storage layer, typically in memory (RAM). By serving repeated requests from the cache instead of the primary data store, systems can significantly reduce latency, increase throughput, and lower infrastructure costs.

Caches trade durability and completeness for speed, storing only a subset of data transiently, unlike primary databases which are designed to be complete and durable.

---

## Where Caching Is Used
Caching can be applied at multiple layers of a system:
- Client-side (browser cache)
- Edge / CDN (static assets, API responses)
- Application layer (in-memory or distributed cache)
- Database layer (query/result caching)
- System-level (OS page cache, DNS)

It is especially effective for read-heavy workloads such as social media feeds, Q&A platforms, gaming leaderboards, and media delivery systems.

---

## Common Caching Strategies
- **Read-through cache**: Cache automatically loads data from the data store on a miss.
- **Write-through cache**: Writes go to cache and data store simultaneously.
- **Write-back (write-behind)**: Writes go to cache first and are persisted later.
- **Cache-aside (lazy loading)**: Application explicitly manages cache reads and writes.

---

## Benefits
- **Low latency**: In-memory access is typically sub-millisecond.
- **High throughput**: A single cache instance can handle hundreds of thousands of requests per second.
- **Cost reduction**: Reduces load on primary databases.
- **Load smoothing**: Helps absorb traffic spikes (e.g., Black Friday).
- **Hotspot mitigation**: Prevents overloading databases due to frequently accessed keys.

---

## Distributed Caching
In distributed systems, caches are often deployed as a shared, centralized layer (e.g., Redis, Memcached). This allows:
- Independent scaling of application and cache layers
- Shared cache benefits across multiple application instances
- More predictable performance than local per-node caches

---

## Cache Invalidation & Consistency
Key considerations include:
- Cache hit vs miss rates
- TTL (Time To Live) for expiration
- Invalidation strategies on data updates
- Eventual consistency tradeoffs

Cache invalidation is one of the hardest problems in system design and must be handled carefully.

---

## Reliability Considerations
- Caches are typically not the source of truth
- Systems must tolerate cache failures gracefully
- Highly available in-memory stores often use replication
- If used as primary storage, RPO and RTO must be clearly defined

---

## Tradeoffs
- Increased system complexity
- Risk of serving stale data
- Memory is more expensive than disk
- Requires careful tuning and monitoring

---

## When to Use Caching
Caching is most effective when:
- Data is read frequently
- Latency requirements are strict
- The same data is requested repeatedly
- Database load or cost is a bottleneck

---

## Common Pitfalls
- Treating cache as a source of truth
- Poor invalidation logic
- Over-caching low-value data
- Ignoring cache failure modes

---

## Metadata (for RAG)
- Type: pattern
- Tags: caching, performance, latency, scaling, read-heavy

