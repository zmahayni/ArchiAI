# Load Balancing

## Overview
Load balancing is the practice of distributing incoming network traffic across multiple backend servers to ensure no single server becomes overloaded. A load balancer sits between clients and servers and routes requests in a way that improves availability, scalability, security, and performance.

Modern applications rely on load balancing to handle high request volumes and provide fast, reliable responses to users.

---

## Why Load Balancing Is Needed
Without load balancing:
- Individual servers can become overloaded
- Failures cause downtime
- Scaling becomes difficult

Load balancing enables:
- Fault tolerance
- Horizontal scalability
- Predictable performance under load

---

## Core Benefits

### Availability
Load balancers improve fault tolerance by:
- Detecting unhealthy servers
- Redirecting traffic away from failed instances
- Allowing maintenance without downtime

### Scalability
Load balancing:
- Prevents traffic bottlenecks
- Enables horizontal scaling
- Allows dynamic addition and removal of servers

### Security
Load balancers can:
- Absorb and distribute DDoS traffic
- Filter malicious requests
- Route traffic through firewalls or TLS termination

### Performance
Load balancers:
- Reduce response latency
- Route users to geographically closer servers
- Improve overall system throughput

---

## Load Balancing Algorithms

### Static Algorithms
Static algorithms do not consider current server state.

- **Round-robin**: Requests are distributed evenly in order.
- **Weighted round-robin**: Servers receive traffic based on assigned capacity.
- **IP hash**: Client IP is hashed to consistently route to the same server.

### Dynamic Algorithms
Dynamic algorithms consider real-time server conditions.

- **Least connections**: Routes to server with fewest active connections.
- **Weighted least connections**: Considers server capacity.
- **Least response time**: Routes based on response latency.
- **Resource-based**: Uses CPU/memory metrics from agents on servers.

---

## How Load Balancing Works
1. Client sends a request
2. Request hits the load balancer
3. Load balancer selects a backend server
4. Request is forwarded to that server
5. Response is returned to the client

This abstraction hides backend complexity from users.

---

## Types of Load Balancing

### Application Load Balancing (Layer 7)
- Routes based on HTTP headers, paths, cookies
- Suitable for microservices and content-based routing

### Network Load Balancing (Layer 4)
- Routes based on IP and port
- Extremely fast and protocol-agnostic

### Global Load Balancing
- Routes traffic across regions
- Improves latency and disaster recovery

### DNS Load Balancing
- Uses DNS responses to distribute traffic
- Simple but limited control and health awareness

---

## Load Balancer Implementations

### Hardware Load Balancers
- High performance appliances
- Expensive and less flexible
- Common in legacy data centers

### Software Load Balancers
- Cloud-native and flexible
- Easier to scale
- Lower operational cost
- Common in modern architectures

---

## Tradeoffs
- Adds an additional network hop
- Can become a bottleneck if not scaled
- Requires health checks and monitoring
- More infrastructure complexity

---

## Common Pitfalls
- Single load balancer without redundancy
- Poor health check configuration
- Ignoring regional latency
- Over-reliance on DNS-based balancing

---

## Metadata (for RAG)
- Type: pattern
- Tags: load-balancing, scalability, availability, networking

