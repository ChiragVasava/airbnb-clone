# Production Architecture Diagram & Scaling Strategy

## High-Level Vacation-Rental Marketplace Architecture

```mermaid
graph TD
    subgraph Client Layer
        WebClient["Web Client (Next.js 15 / React 19)"]
        MobileClient["Mobile Client (iOS / Android)"]
    end

    subgraph Edge & CDN Layer
        Cloudflare["Cloudflare / Edge CDN (DDoS Protection, SSL, Static Caching)"]
    end

    subgraph API Gateway & Service Mesh
        APIGateway["API Gateway (Kong / NGINX) - Auth, Rate Limiting, Routing"]
    end

    subgraph Microservices Layer
        SearchService["Search & Discovery Service (Go / Node.js)"]
        ListingService["Listing & Metadata Service"]
        BookingService["Booking & Reservation Engine (Distributed Transactions)"]
        UserService["User & Auth Service (OAuth2 / JWT)"]
        NotificationService["Notification Service (Email / SMS / WebPush)"]
    end

    subgraph Search & Caching Layer
        Elasticsearch[("Elasticsearch / OpenSearch\n(Geo-spatial Radius Indexing)")]
        RedisCache[("Redis Cluster\n(Listing Availability & Session Cache)")]
    end

    subgraph Persistent Storage Layer
        PostgreSQL[("PostgreSQL Aurora\n(Transactional Bookings, Users, Listings)")]
        S3Storage[("AWS S3 + CloudFront\n(Optimized Photo Assets & Media CDN)")]
    end

    subgraph Event & Messaging Layer
        Kafka[("Apache Kafka Event Bus\n(Async Indexing, Notification Triggers)")]
    end

    %% Connections
    WebClient --> Cloudflare
    MobileClient --> Cloudflare
    Cloudflare --> APIGateway

    APIGateway --> SearchService
    APIGateway --> ListingService
    APIGateway --> BookingService
    APIGateway --> UserService

    SearchService --> Elasticsearch
    SearchService --> RedisCache

    ListingService --> PostgreSQL
    ListingService --> S3Storage

    BookingService --> PostgreSQL
    BookingService --> RedisCache
    BookingService --> Kafka

    Kafka --> SearchService
    Kafka --> NotificationService
```

---

## Technical Scaling Strategy Breakdown

### 1. Frontend Architecture
- **Framework**: Built with **Next.js 15 App Router** and **React 19**.
- **SSR & Static Optimization**: Critical page shells, metadata, and initial layout are statically pre-rendered (ISR/SSG) and served directly from edge locations. Dynamic components (Photo Tour modal, Lightbox viewer, Date Picker) hydrate on demand on the client.
- **Media Optimization**: Image assets are compressed to WebP/AVIF formats, lazily loaded, and served via AWS CloudFront CDN with responsive image srcsets.

### 2. Search & Discovery Subsystem
- **Geo-Spatial Search**: Listings are indexed in **Elasticsearch / OpenSearch** using Geo-point data types. Queries perform spatial radius filtering (`geo_distance`) alongside full-text filters for amenities, guest counts, and price ranges.
- **Caching**: Frequently searched queries and date availability bitsets are cached in a distributed **Redis Cluster** with TTL-based invalidation.

### 3. Booking & Reservation Engine
- **Concurrency & Race Conditions**: High-demand listings employ pessimistic locking or optimistic concurrency control (`version` checks in PostgreSQL) to prevent double bookings.
- **Event-Driven Processing**: Reservation events emit messages to an **Apache Kafka** event stream, asynchronously updating search index availability and triggering notification delivery without blocking the reservation HTTP response.

### 4. Database & Storage Strategy
- **Primary Relational Store**: **PostgreSQL (AWS Aurora)** configured with Multi-AZ replication and read replicas for scalable query performance.
- **Media Infrastructure**: User and listing photos are uploaded directly to **AWS S3** via presigned URLs and distributed through **CloudFront** with automated WebP image transformation.

### 5. Deployment & AI Workflow Integration
- **CI/CD Pipeline**: GitHub Actions running automated type checking (`tsc`), ESLint validation, Next.js build verification, and deployment to Vercel/AWS ECS.
- **AI Agent Configuration**: Custom agent rules (`AGENTS.md`) and workflow scripts ensure strict adherence to UI fidelity guidelines and framework constraints.
