# Basic CRUD API Architecture

This document shows a standard **three-tier architecture** for a CRUD (Create, Read, Update, Delete) API.

This is one of the most common patterns in system design and serves as a foundation for understanding more complex architectures.

---

## Architecture Overview

A typical CRUD API consists of:

* **Client Layer** – Frontend application (web, mobile)
* **API Layer** – REST API server handling business logic
* **Data Layer** – Database for persistence
* **Cache Layer** – Optional caching for read-heavy workloads

---

## Simple CRUD API (No Cache)

This is the minimal setup for a working API.

```plantuml
@startuml
title Example Reference Architecture — Simple CRUD API

actor User

rectangle "Web Application" as webapp
rectangle "API Server" as api
database "PostgreSQL" as db

User --> webapp : HTTP requests
webapp --> api : REST API calls
api --> db : SQL queries

@enduml
```

### Components

* **Web Application**: React, Next.js, or any SPA framework
* **API Server**: Express, FastAPI, Django, Rails, etc.
* **Database**: PostgreSQL, MySQL, MongoDB

### Request Flow

1. User interacts with UI
2. Frontend makes API call (GET, POST, PUT, DELETE)
3. API validates input and queries database
4. Database returns data
5. API formats response and returns to frontend

---

## CRUD API with Caching

Adding a cache layer improves performance for read-heavy workloads.

```plantuml
@startuml
title Example Reference Architecture — CRUD API with Redis Cache

actor User

rectangle "Web App" as webapp
rectangle "API Server" as api
database "Redis Cache" as cache
database "PostgreSQL" as db

User --> webapp
webapp --> api : REST calls

api --> cache : Check cache
cache --> api : Cache hit/miss

api --> db : Query on cache miss
db --> api : Return data

api --> cache : Write to cache
api --> webapp : JSON response

@enduml
```

### Cache Strategy: Cache-Aside

1. API checks cache first
2. **Cache hit**: Return cached data (fast)
3. **Cache miss**: Query database, update cache, return data
4. Writes go directly to database and invalidate cache

### When to Add Caching

* Read-to-write ratio > 10:1
* Database queries are expensive
* Data doesn't change frequently
* Response time is critical

---

## CRUD API with Load Balancer

Scaling horizontally by adding multiple API servers.

```plantuml
@startuml
title Example Reference Architecture — Scaled CRUD API

actor User

rectangle "Web App" as webapp
rectangle "Load Balancer" as lb
rectangle "API Server 1" as api1
rectangle "API Server 2" as api2
rectangle "API Server 3" as api3
database "Redis" as cache
database "PostgreSQL Primary" as db_primary
database "PostgreSQL Replica" as db_replica

User --> webapp
webapp --> lb

lb --> api1
lb --> api2
lb --> api3

api1 --> cache
api2 --> cache
api3 --> cache

api1 --> db_primary : Writes
api2 --> db_primary : Writes
api3 --> db_primary : Writes

api1 --> db_replica : Reads
api2 --> db_replica : Reads
api3 --> db_replica : Reads

db_primary --> db_replica : Replication

@enduml
```

### Scaling Pattern

* **Load Balancer**: Nginx, HAProxy, AWS ALB
* **Multiple API Servers**: Stateless, horizontally scalable
* **Shared Cache**: Single source of truth for cached data
* **Database Replication**: Writes to primary, reads from replicas

### Key Design Decisions

1. **Stateless API servers** – No session data stored on servers
2. **Read replicas** – Offload read traffic from primary database
3. **Shared cache** – All API servers use same Redis instance

---

## Common Extensions

### Authentication

Add an authentication service:

```
User → API Gateway → Auth Service → API Server → Database
```

### File Uploads

Add object storage:

```
User → API → S3/CloudStorage (for files)
      ↓
   Database (for metadata)
```

### Message Queue

For async operations:

```
API → Message Queue → Worker Service → Database
```

---

## Real-World Examples

* **Twitter**: User timeline API fetches tweets from cache/DB
* **Instagram**: Photo upload → S3, metadata → PostgreSQL
* **Stripe**: Payment API with fraud detection and DB writes

---

## Design Principles

1. **Separation of concerns**: Frontend, backend, data layer
2. **Stateless servers**: Enable horizontal scaling
3. **Cache frequently read data**: Reduce database load
4. **Use read replicas**: Scale read capacity independently

---

**End of document**
