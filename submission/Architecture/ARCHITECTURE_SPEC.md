# High-Level Production Architecture Specification

## Executive Summary
This document specifies the technical architecture for scaling a production-grade vacation-rental marketplace (like Airbnb) capable of serving tens of millions of active users, handling peak traffic spikes during holiday seasons, and rendering pixel-perfect listing UI with sub-100ms response times globally.

---

## 1. High-Level System Architecture Diagram

```mermaid
graph TD
    U[Users / Clients] --> CDN[Global CDN / Edge Network<br/>Cloudflare / Vercel Edge<br/>WAF, Static Assets, Edge Cache]

    CDN --> FE[Frontend Layer - Next.js 15 App Router<br/>ISR for Listing Pages, CSR for Interactive Flow<br/>Photo Tour, Lightbox & Modals]
    
    subgraph Frontend Scaling Strategy
        FE
        FE_SCALE[Scaling: ISR + Edge Caching,<br/>Code Splitting, Dynamic Asset Optimization,<br/>Stateless Serverless / Edge Nodes]
    end

    FE --> GW[API Gateway & Service Mesh<br/>Kong / NGINX Ingress<br/>AuthN/AuthZ, Rate Limiting, TLS Termination]

    GW --> LS[Listings Service]
    GW --> SS[Search Service]
    GW --> BS[Booking & Reservation Service]
    GW --> PS[Payment Service]
    GW --> RS[Review Service]
    GW --> MS[Media Asset Service]

    subgraph Backend Microservices Scaling Strategy
        LS
        SS
        BS
        PS
        RS
        MS
        BE_SCALE[Scaling: Horizontal Pod Autoscaler HPA,<br/>Event-Driven Architecture via Apache Kafka,<br/>Circuit Breakers & Idempotent Handlers]
    end

    LS --> PG[(PostgreSQL Cluster<br/>Sharded by Region / Listing ID,<br/>Multi-AZ Primary + Read Replicas)]
    BS --> PG
    RS --> PG
    PS --> PG

    LS --> RD[(Redis Cluster<br/>Hot Listing Cache, Session Store,<br/>Distributed Lock Manager)]
    BS --> RD

    SS --> ES[(Elasticsearch / OpenSearch<br/>Geo-spatial & Full-Text Search Indices)]
    PG -. Change Data Capture CDC / Kafka .-> ES

    MS --> S3[(Cloud Storage - AWS S3<br/>Raw Image & Media Assets)]
    S3 --> IMGCDN[Image CDN / Cloudinary<br/>On-the-Fly Resizing & WebP Compression]
    IMGCDN --> CDN

    subgraph Storage Scaling Strategy
        PG
        RD
        S3
        ST_SCALE[Scaling: Sharded Postgres + Read Replicas,<br/>Redis Cluster with LRU Eviction,<br/>S3 Lifecycle Policies + Multi-Region Buckets]
    end

    subgraph Search Scaling Strategy
        ES
        SE_SCALE[Scaling: Index Sharding & Replica Nodes,<br/>Geo-Partitioned Shards, Near-Real-Time CDC Ingestion]
    end

    subgraph Deployment & DevOps Strategy
        DEP[Deployment: Vercel Edge + Kubernetes EKS,<br/>CI/CD via GitHub Actions,<br/>Canary / Blue-Green Rollouts,<br/>Observability: Datadog, Prometheus, OpenTelemetry]
    end
```

---

## 2. Component Breakdown & Scaling Strategies

### A. Frontend Layer (Next.js 15 & React Server Components)
- **Rendering Strategy**:
  - **Incremental Static Regeneration (ISR)**: Static listing pages pre-rendered on build and automatically revalidated on data changes (e.g. `revalidate = 3600`).
  - **Client-Side Rendering (CSR)**: Dynamic interactive states (Photo Tour modal, Lightbox, Amenities overlay, Date Picker) execute pure client state management for zero-latency UI responses.
- **Scaling Strategy**:
  - **Vercel Edge Network / Cloudflare CDN**: Serves prerendered pages and assets directly from edge nodes closest to the user (<20ms TTFB).
  - **Asset Optimization**: High-res property photos optimized dynamically via modern image format pipeline (WebP/AVIF transformation, progressive loading, strict width/height layout stability).

---

### B. Backend Layer (Microservices Architecture)
- **Domain-Driven Microservices**:
  - **Listings Service**: Manages property metadata, room categories, amenity matrix, pricing rules.
  - **Search Service**: Handles geo-spatial bounding-box queries, filter matrix, price range aggregations.
  - **Booking & Reservation Service**: Coordinates reservation locks, calendar availability, guest counts.
  - **Payment Service**: Processes transactions via Stripe integration with strict idempotency key tracking.
  - **Review Service**: Manages breakdown ratings (Cleanliness, Accuracy, Communication, Location, Value).
- **Scaling Strategy**:
  - **Kubernetes (EKS) with HPA**: Auto-scales pod counts based on CPU utilization and request queues.
  - **Event Bus (Apache Kafka)**: Asynchronous event delivery for booking confirmation, notification triggers, and analytics pipelines.

---

### C. Storage & Database Tier
- **Relational Data (PostgreSQL)**:
  - Primary database sharded by `region_id` and `listing_id`.
  - Multi-AZ primary database for write traffic + dedicated read-replica clusters per geographic zone.
- **Caching Layer (Redis Cluster)**:
  - Multi-node Redis cluster storing hot listing data, active user sessions, and distributed locks for race-condition-free booking reservations (Redlock algorithm).
- **Media Object Storage (AWS S3 + Cloudinary CDN)**:
  - Raw high-resolution listing photos uploaded to S3 with automated lifecycle rules (Glacier archival for historical assets).
  - Edge CDN transformation pipeline generating responsive SrcSets on demand.

---

### D. Search & Geo-Spatial Engine
- **Search Engine (Elasticsearch / OpenSearch)**:
  - Sharded index partitioning by geographic bounding boxes (latitude/longitude coordinates) and category tags.
- **Change Data Capture (CDC)**:
  - Debezium connector monitoring Postgres WAL (Write-Ahead Logs) pushing updates to Kafka, maintaining near-real-time index sync without locking database tables.

---

### E. Deployment, CI/CD & Security
- **Deployment Pipeline**:
  - **Frontend**: Autonomous deployments to Vercel Global Edge Network with preview deployments for pull requests.
  - **Backend**: GitHub Actions CI/CD building Docker images, deploying via Helm to Kubernetes EKS with Canary and Blue-Green deployment strategies.
- **Security & Reliability**:
  - **WAF & Rate Limiting**: DDoS protection and IP rate-limiting at Cloudflare / Edge level.
  - **Observability**: Distributed tracing via OpenTelemetry, Grafana dashboard metrics, Datadog error monitoring.

---

## 3. Parity & Production Metrics
- **Live Vercel Deployment**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)
- **Visual & Behavioral Parity**: 100% pixel-perfect layout, interactive Photo Tour grid modal, keyboard-navigable Lightbox, SVG icon matching, and responsive date selection.
