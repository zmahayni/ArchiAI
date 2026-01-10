# Database Sharding

## Overview
Database sharding is a horizontal scaling technique where a large database is split into smaller, independent partitions called *shards*, each stored on a separate database server. Each shard contains a subset of the total data, while all shards share the same schema.

Sharding allows databases to scale beyond the storage and throughput limits of a single machine by distributing data and load across multiple nodes.

---

## Why Sharding Is Important
As applications grow, both data volume and request rates increase. A single database server can become a bottleneck, leading to higher latency and degraded user experience.

Sharding addresses this by:
- Enabling parallel query execution across shards
- Reducing the amount of data each database instance must manage
- Allowing horizontal scaling by adding more shards

---

## Benefits

### Improved Performance
Each shard contains fewer rows than the full dataset, reducing query scan time and improving read and write latency.

### Fault Isolation
If one shard becomes unavailable, the entire system does not necessarily go down. Other shards can continue serving requests. Sharding is often combined with replication to further improve resilience.

### Horizontal Scalability
New shards can be added as data grows, allowing systems to scale without downtime or vertical hardware upgrades.

---

## How Sharding Works
- A dataset is split into logical partitions called **logical shards**
- Logical shards are stored on **physical shards** (database nodes)
- Each shard operates independently in a **shared-nothing architecture**
- A routing layer (application code or database middleware) directs requests to the correct shard

---

## Shard Keys
A **shard key** determines how rows are distributed across shards. It is typically derived from one or more columns in the dataset.

Good shard key selection is critical for:
- Even data distribution
- Avoiding performance hotspots
- Supporting efficient query patterns

---

## Sharding Strategies

### Range-Based Sharding
Data is partitioned based on value ranges (e.g., alphabetical ranges, ID ranges).

**Pros**
- Simple to implement
- Efficient for range queries

**Cons**
- Risk of uneven data distribution
- Susceptible to hotspots

---

### Hashed Sharding
A hash function is applied to the shard key to determine shard placement.

**Pros**
- Even data distribution
- Reduces hotspots

**Cons**
- Harder to rebalance when adding shards
- Poor support for range queries

---

### Directory-Based Sharding
A lookup table maps records to shards.

**Pros**
- Flexible and explicit control
- Meaningful shard grouping

**Cons**
- Lookup table becomes a dependency
- Risk of inconsistency if mappings are incorrect

---

### Geo Sharding
Data is partitioned based on geographic location.

**Pros**
- Reduced latency for geographically distributed users
- Useful when access patterns are location-based

**Cons**
- Can lead to uneven shard sizes
- Complex cross-region queries

---

## Shared-Nothing Architecture
In a shared-nothing architecture:
- Each shard has its own CPU, memory, and storage
- Shards do not coordinate directly with each other
- Coordination is handled by the application or routing layer

This improves scalability and fault isolation but increases application complexity.

---

## Sharding Optimization Considerations

### Cardinality
Shard keys should have a high number of possible values to support many shards.

### Frequency
Avoid shard keys that cluster most data into a small number of shards.

### Monotonic Keys
Monotonically increasing keys (e.g., timestamps, auto-increment IDs) can cause data to pile up on a single shard.

---

## Tradeoffs
- Increased system complexity
- More complex queries (especially joins)
- Operational challenges (resharding, rebalancing)
- Requires careful shard key selection

---

## Common Pitfalls
- Poor shard key choice
- Hot partitions
- Assuming sharding alone solves all scaling issues
- Ignoring cross-shard query complexity

---

## Metadata (for RAG)
- Type: pattern
- Tags: sharding, scalability, databases, partitioning
