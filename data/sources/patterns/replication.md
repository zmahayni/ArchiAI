# Replication

## Overview
Replication is the practice of maintaining multiple copies of data or system components across different nodes to improve reliability, availability, and fault tolerance. By duplicating data, systems can continue operating despite failures, scale read traffic, and recover quickly from outages.

Replication is a foundational concept in distributed systems, databases, and cloud architectures.

---

## Why Replication Is Important
Replication addresses several core system design concerns:
- Prevents data loss during failures
- Improves availability during outages or maintenance
- Enables fault tolerance through failover
- Distributes read load across replicas
- Supports disaster recovery via geographic redundancy

---

## Core Benefits
- **High Availability**: Service remains accessible even if nodes fail
- **Fault Tolerance**: Replicas can take over when a primary fails
- **Read Scalability**: Read traffic can be spread across replicas
- **Disaster Recovery**: Geo-replicated data enables regional failover
- **Faster Recovery**: Systems can recover without full rebuilds

---

## Common Replication Patterns

### Primary–Replica (Master–Slave)
A single primary node handles writes, while replicas handle reads.

**Pros**
- Simple consistency model
- Good for read-heavy workloads

**Cons**
- Primary is a single point of failure
- Write throughput limited by primary

**Use cases**
- Reporting systems
- Read-heavy databases

---

### Multi-Primary (Multi-Master)
Multiple nodes accept both reads and writes.

**Pros**
- High availability
- Better write scalability

**Cons**
- Requires conflict resolution
- Increased complexity

**Use cases**
- Collaborative systems
- Multi-region write-heavy applications

---

### Quorum-Based Replication
Operations require agreement from a majority of replicas.

**Pros**
- Strong consistency
- Tolerates partial failures

**Cons**
- Higher latency
- Coordination overhead

**Use cases**
- Financial systems
- Strongly consistent databases

---

### Geo-Replication
Data is replicated across geographically distributed regions.

**Pros**
- Reduced latency for global users
- Strong disaster recovery

**Cons**
- Increased complexity
- Cross-region consistency challenges

**Use cases**
- Global applications
- E-commerce platforms

---

## Replication Techniques

### Synchronous Replication
Writes are acknowledged only after all replicas confirm.

**Pros**
- Strong consistency
- No data loss on failover

**Cons**
- High write latency

**Use cases**
- Financial transactions
- Inventory systems

---

### Asynchronous Replication
Writes are acknowledged before replicas update.

**Pros**
- Low write latency
- High throughput

**Cons**
- Risk of data loss
- Temporary inconsistency

**Use cases**
- Logging
- Analytics pipelines

---

## Consistency Models
Replication introduces consistency tradeoffs:
- **Strong consistency**: Reads always return latest write
- **Eventual consistency**: Replicas converge over time
- **Causal consistency**: Preserves causal ordering
- **Read-your-writes**: Clients see their own updates
- **Monotonic reads/writes**: Prevents regression in observed state

---

## Conflict Resolution Strategies
When concurrent updates occur:
- **Last-write-wins (LWW)**: Simple but risky
- **Version vectors**: Track causality explicitly
- **Operational Transformation (OT)**: Used in collaborative apps
- **Application-specific logic**: Business-rule-driven resolution

---

## Consensus in Replicated Systems
Consensus ensures replicas agree on system state:
- **Paxos**: Proven, fault-tolerant, complex
- **Raft**: Leader-based, easier to reason about
- **ZAB**: Used in ZooKeeper for coordination

Consensus is critical for strongly consistent replication.

---

## Tradeoffs
- Increased system complexity
- Higher storage and network costs
- Consistency vs availability tradeoffs
- Operational overhead

---

## Common Pitfalls
- Assuming replication alone ensures availability
- Ignoring conflict resolution
- Poorly chosen consistency model
- Treating replicas as independent sources of truth

---

## Metadata (for RAG)
- Type: pattern
- Tags: replication, availability, fault-tolerance, consistency, distributed-systems
