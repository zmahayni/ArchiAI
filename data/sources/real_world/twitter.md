# Twitter (X) – Real-World System Design Example

## Overview
Twitter is a large-scale microblogging platform that supports posting short messages, following users, and viewing a personalized timeline. The system prioritizes low-latency reads, high availability, and horizontal scalability.

This document summarizes a canonical interview-style architecture inspired by real-world Twitter design discussions.

---

## Core Functional Requirements
- Users can create, edit, and delete tweets
- Users can follow other users
- Users can view a home timeline of followed users
- Users can like, reply, and retweet
- Users can search for tweets

---

## Non-Functional Requirements
- Support hundreds of millions of daily active users
- Extremely low latency for reads (timeline, tweets)
- High availability (≈99.99%)
- High write throughput
- Strong security and abuse prevention

---

## High-Level Architecture
Clients (Web + Mobile) communicate with backend services via a Layer 7 load balancer and API Gateway in a microservices architecture.

Core services:
- Tweet Service
- Reply Service
- Timeline Service
- Search Service
- Profile Service
- Auth Service

---

## Tweet Service
Handles creating, editing, deleting tweets, likes, and retweets.

### Storage
- NoSQL document database (e.g., MongoDB)
- Tweet stored as a single JSON document
- Media stored separately in object storage (e.g., S3)

### Optimizations
- Read-heavy optimization
- Cache hot tweets using Redis or Memcached
- CDN used to serve static content and popular tweets

### Abuse Protection
- Rate limiting on tweet creation
- IP-based rate limiting at API Gateway

---

## Reply Service
Replies are stored separately from tweets to improve scalability.

### Design Rationale
- Prevent tweet documents from growing unbounded
- Allow independent scaling for viral replies
- Faster tweet reads without loading all replies

### Storage
- NoSQL document database
- Indexed by tweet_id for fast lookup

---

## Search Service
Provides full-text search over tweets, users, and hashtags.

### Storage
- Elasticsearch
- Reverse indexes on tweet content, usernames, hashtags

### Data Sync
- Change Data Capture (CDC) propagates updates from Tweet DB to Elasticsearch

---

## Timeline Service
Responsible for generating the home feed.

### Strategy: Hybrid Fan-Out
- **Fan-out-on-write** for normal users
- **Fan-out-on-read** for users with massive follower counts (celebrities)

### Flow (Fan-out-on-write)
1. New tweet published to message queue
2. Fan-out workers fetch followers
3. Workers prepend tweet to followers’ timeline caches
4. Timeline reads are fast and cache-backed

### Storage
- Timeline cache (Redis)
- Persistent feed storage (optional)

---

## Profile & Social Graph
Manages user accounts and follower relationships.

### Storage
- SQL database for user profiles (ACID guarantees)
- Graph database for follower relationships

### Auth
- Separate Auth Service for authentication and authorization
- Improves security and service isolation

---

## Reliability & Scaling
- Message queues buffer writes and fan-out operations
- Services are stateless and horizontally scalable
- Replication used for read-heavy data
- Cache failures fall back to databases gracefully

---

## Security Considerations
- HTTPS for data in transit
- Encryption at rest for databases
- Rate limiting to prevent abuse and DDoS
- Input validation against injection and XSS
- Centralized authentication and authorization

---

## Monitoring & Observability
- Metrics via Prometheus
- Dashboards via Grafana
- Centralized logging (ELK stack)
- Alerting via PagerDuty or Alertmanager

---

## Key System Design Takeaways
- Read latency dominates UX for social feeds
- Asynchronous processing is essential at scale
- Hybrid fan-out balances read performance and write cost
- Separation of concerns enables independent scaling

---

## Metadata (for RAG)
- Type: real_world_example
- Tags: twitter, news-feed, fan-out, microservices, scalability
