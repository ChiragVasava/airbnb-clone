# Systems Architecture & Production Scaling Specification (Codebase-Grounded)

**Target Application**: Global Vacation-Rental Marketplace (Airbnb Scale)  
**Submitted Frontend Codebase**: Next.js 15 App Router | React 19 | TypeScript | Tailwind CSS  
**Live Deployed Application**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)  
**GitHub Repository**: [https://github.com/ChiragVasava/airbnb-clone](https://github.com/ChiragVasava/airbnb-clone)  
**Author**: Chirag Vasava

---

## 1. Executive Summary & Codebase Mapping

This document presents a production systems architecture specification that bridges Chirag Vasava’s implemented frontend client codebase with a venture-scale production backend. 

### Implemented Client Codebase Matrix (`src/`)
- **Page Root (`src/app/page.tsx`)**: Renders the complete listing view wrapped in `AppContext` provider.
- **Navigation & Header (`src/components/navbar/`)**: `Navbar.tsx`, `Logo.tsx`, `SearchBar.tsx`, `UserMenu.tsx` (handles official SVG rendering, search pills `Anywhere | Any week | Add guests`, and dropdown menu toggles).
- **Listing Content Sections (`src/components/listing/`)**: `TitleSection.tsx`, `HeroGallery.tsx` (5-photo lead grid), `HostSection.tsx` (superhost bio & custom SVGs), `DescriptionSection.tsx`, `SleepingSection.tsx` (room cards), `AmenitiesSection.tsx`, `ReviewsSection.tsx` (4.94 rating & breakdown ratings), `CalendarSection.tsx`, `MapSection.tsx`, `ThingsToKnowSection.tsx`, `BookingCard.tsx` (sticky reservation card computing pricing & dates).
- **Interactive Modals (`src/components/modals/`)**: `PhotoTourModal.tsx` (8 room categories displaying 23 high-res photos), `LightboxModal.tsx` (single-photo viewer with `ArrowLeft`/`ArrowRight`/`Escape` keyboard shortcuts and index counter `1 / 23`), `AmenitiesModal.tsx` (all 50 amenities categorized into 12 groups with matched SVG icons and strikethrough styling for unavailable safety items), `AuthModal.tsx`, `HelpModal.tsx`, `SavedModal.tsx`, `ShareModal.tsx`.
- **Client State Tier (`src/context/AppContext.tsx`)**: Centralized React Context governing modal visibility, wishlist persistence, user auth state, and toast notification alerts.
- **Local Data Tier (`src/lib/mockData.ts`)**: Structured mock dataset representing the production API schema for property details, photos, amenities, host bio, and reviews.

---

## 2. Production Architecture Diagram (C4 Swimlanes)

```mermaid
graph TD
    %% LAYER 1: CLIENT FRONTEND (ACTUAL IMPLEMENTED CODEBASE)
    subgraph L1["1. CLIENT-SIDE FRONTEND (IMPLEMENTED IN REPOSITORY)"]
        CLIENT["Web Browser / Client<br/>(React 19 / Next.js 15 App Router)"]
        
        subgraph LAYOUT["Page Layout (src/app/page.tsx)"]
            NAV["Navbar / Logo / SearchBar / UserMenu<br/>(src/components/navbar)"]
            HERO["HeroGallery - 5-Photo Grid<br/>(src/components/listing/HeroGallery.tsx)"]
            SECTIONS["Listing Sections:<br/>TitleSection | HostSection | DescriptionSection<br/>SleepingSection | AmenitiesSection | ReviewsSection<br/>CalendarSection | MapSection | ThingsToKnowSection"]
            BOOKING["BookingCard - Sticky Reserve Widget<br/>(src/components/listing/BookingCard.tsx)"]
        end

        subgraph CTX["Client State Provider (src/context/AppContext.tsx)"]
            STATE["AppContext State Management:<br/>- photoTourModalOpen & roomCategory<br/>- lightboxModalOpen & photoIndex<br/>- amenitiesModalOpen<br/>- authModalOpen | helpOpen | savedOpen | shareModalOpen<br/>- toast notification state"]
        end

        subgraph MODALS["Interactive Modals (src/components/modals)"]
            M_TOUR["PhotoTourModal (8 Room Categories, 23 Photos)"]
            M_LIGHTBOX["LightboxModal (ArrowLeft/ArrowRight Nav, 1/23 Counter)"]
            M_AMENITIES["AmenitiesModal (50 Items across 12 Categories + SVGs)"]
            M_OTHER["AuthModal | HelpModal | SavedModal | ShareModal"]
            TOAST_UI["Toast Notification Popup"]
        end

        DATA_SEED["Local Mock Data (src/lib/mockData.ts)<br/>Seed for Listing, 23 Photos, 50 Amenities"]
    end

    %% LAYER 2: EDGE CDN & API GATEWAY TIER (PRODUCTION ARCHITECTURE)
    subgraph L2["2. EDGE CDN & API GATEWAY TIER (PRODUCTION)"]
        VERCEL_EDGE["Vercel Edge Network / Cloudflare CDN<br/>(ISR Static Revalidation, Edge HTML Caching)"]
        IMG_CDN["Edge Image CDN (Cloudflare Images / Imgix)<br/>(AVIF/WebP Resizing for 23 Listing Photos)"]
        API_GW["API Gateway / Envoy Ingress<br/>(Rate Limiting, AuthN/Z, TLS Termination)"]
        BFF["GraphQL Federation BFF Layer<br/>(Aggregates Listing, Amenities, Reviews, Calendar)"]
    end

    %% LAYER 3: DOMAIN MICROSERVICES TIER
    subgraph L3["3. DOMAIN MICROSERVICES TIER"]
        MS_LISTING["Listings Service<br/>(Serves Title, Host, Description, Sleeping Arrays)"]
        MS_AMENITY["Amenities Service<br/>(Manages 50 Amenities across 12 Categories)"]
        MS_RESERVE["Reservation & Availability Service<br/>(Calendar Dates & Concurrency Locks)"]
        MS_REVIEW["Reviews Service<br/>(4.94 Score & Category Ratings Breakdown)"]
        MS_PAYMENT["Payments Service<br/>(PCI-DSS Vault & Stripe Tokenization)"]
        MS_SEARCH["Search & Discovery Service<br/>(Geo-Spatial Map & Filter Engine)"]
    end

    %% LAYER 4: POLYGLOT STORAGE & CACHING TIER
    subgraph L4["4. POLYGLOT STORAGE TIER"]
        PG_DB["PostgreSQL Cluster (Sharded by Region)<br/>(Replaces mockData.ts with Relational DB)"]
        REDIS_CACHE["Redis Cluster Tier<br/>(Hot Listing Cache & Redlock Distributed Locks)"]
        S3_STORAGE["AWS S3 Object Storage<br/>(Stores High-Res 23 Listing Photos)"]
    end

    %% LAYER 5: SEARCH & EVENT BACKBONE
    subgraph L5["5. SEARCH ENGINE & EVENT BACKBONE"]
        ES_SEARCH["Elasticsearch / OpenSearch Cluster<br/>(Geo-Spatial Map Bounding Box Queries)"]
        DEBEZIUM_CDC["Debezium CDC (Postgres WAL -> Kafka)"]
        KAFKA_BUS["Apache Kafka Event Backbone<br/>(Booking Saga: Hold -> Auth -> Charge -> Confirm)"]
    end

    %% DATA FLOW CONNECTORS
    CLIENT --> VERCEL_EDGE
    VERCEL_EDGE -->|ISR Page Delivery| NAV
    NAV --> HERO
    HERO --> SECTIONS
    SECTIONS --> BOOKING
    
    HERO -.->|Opens| M_TOUR
    SECTIONS -.->|Opens| M_AMENITIES
    M_TOUR -.->|Selects Photo| M_LIGHTBOX
    BOOKING -.->|Triggers Toast| TOAST_UI

    CTX -.->|Manages Visibility| MODALS
    DATA_SEED -.->|Populates Seed UI| LAYOUT
    DATA_SEED -.->|Populates Seed UI| MODALS

    VERCEL_EDGE -->|API Requests| API_GW
    API_GW --> BFF
    BFF --> MS_LISTING
    BFF --> MS_AMENITY
    BFF --> MS_RESERVE
    BFF --> MS_REVIEW
    BFF --> MS_PAYMENT
    BFF --> MS_SEARCH

    MS_LISTING --> PG_DB
    MS_LISTING --> REDIS_CACHE
    MS_RESERVE --> REDIS_CACHE
    MS_RESERVE --> PG_DB
    MS_SEARCH --> ES_SEARCH

    PG_DB -.-> DEBEZIUM_CDC
    DEBEZIUM_CDC --> KAFKA_BUS
    KAFKA_BUS --> ES_SEARCH
    IMG_CDN --> S3_STORAGE
```

---

## 3. Production Scaling Specification & Component Analysis

---

### A. Frontend Scaling Strategy

#### 1. Codebase Component Mapping
- **Components**: `src/app/page.tsx`, `HeroGallery.tsx`, `PhotoTourModal.tsx`, `LightboxModal.tsx`, `AmenitiesModal.tsx`, `BookingCard.tsx`.
- **State Provider**: `AppContext.tsx` (`photoTourModalOpen`, `lightboxModalOpen`, `amenitiesModalOpen`, `toast`).

#### 2. Bottlenecks at Scale
- **10x Scale (100,000 RPS)**: SSR server CPU exhaustion when static page generation is triggered under high concurrent user spikes.
- **100x Scale (1,000,000 RPS)**: Bandwidth saturation transferring 23 high-res photos in `PhotoTourModal.tsx`, client-side layout shift (CLS) during gallery rendering, and edge TTFB latency degradation across global geographic regions.

#### 3. Production Technical Mechanism
- **Incremental Static Regeneration (ISR)**: Next.js 15 ISR pre-renders `page.tsx` static HTML and caches it on Vercel Edge / Cloudflare nodes (`revalidate = 3600`).
- **CSR Dynamic Modal Splitting**: Interactive modals (`PhotoTourModal`, `LightboxModal`, `AmenitiesModal`) are lazily loaded via dynamic `import()`, isolating modal bundle size from the initial page payload.
- **Image CDN Transformation**: 23 property photos in `mockData.ts` are fronted by Cloudflare Images / Imgix to auto-format images into WebP/AVIF with responsive `srcSet` width attributes.

#### 4. Accepted Engineering Trade-Offs
- **Eventual Consistency on Listing Text**: Accept up to 60 seconds delay for host text modifications to reflect at the edge in exchange for 99.8% static edge cache hit ratio and <20ms TTFB.

#### 5. Monolith-First Migration Roadmap
- **Month 1 (MVP - Current Architecture)**: Pure Next.js 15 Client/Server application hosted on Vercel Edge Network with client-side React Context (`AppContext.tsx`).
- **Microservice Split Trigger**: Separate asset delivery pipeline when static image bandwidth exceeds 10 TB/month or initial page TTFB p95 exceeds 150ms.

---

### B. Backend Scaling Strategy

#### 1. Codebase Component Mapping
- **Components**: `BookingCard.tsx`, `CalendarSection.tsx`, `ReviewsSection.tsx`, `AuthModal.tsx`.
- **State & Data**: `mockData.ts` (reservation rates, rating breakdown 4.94, availability rules), `AppContext.tsx` (`openAuthModal`, `showToast`).

#### 2. Bottlenecks at Scale
- **10x Scale (100,000 RPS)**: Monolithic API thread starvation fetching listing details, host bio, 50 amenities, and reviews concurrently.
- **100x Scale (1,000,000 RPS)**: Race conditions on checkout in `BookingCard.tsx` causing double-booking of identical calendar dates during peak holiday demand.

#### 3. Production Technical Mechanism
- **GraphQL Federation BFF**: Replaces `mockData.ts` with an Apollo Router GraphQL BFF unifying downstream microservices (`Listings`, `Amenities`, `Reviews`, `Reservations`, `Payments`) in 1 client round-trip.
- **Redis Concurrency Lock (Redlock)**: `Reservation Service` locks calendar date ranges (`listing_id:2026-08-01:2026-08-07`) in Redis Cluster for 10 minutes during checkout, preventing double-booking without blocking relational database tables.
- **Booking Saga Orchestration**: Asynchronous transaction pipeline managed by Apache Kafka (Hold Reservation -> Authorize Payment -> Confirm Reservation -> Dispatch Notification).

#### 4. Accepted Engineering Trade-Offs
- **Saga Eventual Consistency vs Immediate Locks**: Short-lived Redis locks prioritize booking throughput over strict row-level database locks.

#### 5. Monolith-First Migration Roadmap
- **Month 1 (MVP - Current Architecture)**: Client-side reservation calculation in `BookingCard.tsx` with Toast user feedback.
- **Microservice Split Trigger**: Extract `Reservation Service` when double-booking lock contention exceeds 0.1% or backend CPU usage exceeds 75% on Kubernetes pods.

---

### C. Storage Scaling Strategy

#### 1. Codebase Component Mapping
- **Components**: `AmenitiesSection.tsx`, `AmenitiesModal.tsx`, `SleepingSection.tsx`, `HostSection.tsx`.
- **Data**: `mockData.ts` (50 amenities array across 12 categories, 8 room cover images, sleeping bed configurations).

#### 2. Bottlenecks at Scale
- **10x Scale (100,000 RPS)**: Relational database I/O saturation handling high-frequency read queries for listing amenities and host details.
- **100x Scale (1,000,000 RPS)**: Single-instance storage capacity limits and cross-region replication lag under global user traffic.

#### 3. Production Technical Mechanism
- **Geographic Database Sharding**: PostgreSQL database sharded by `region_id` (`us-east`, `eu-west`, `ap-south`) with PgBouncer connection pooling and multi-AZ read replicas.
- **Redis Multi-Tier Cache**: Caches hot listing payloads (amenity matrices, host profiles) with LRU eviction policies, satisfying 90%+ of read traffic.
- **AWS S3 Media Lifecycle Archival**: Raw uploads for the 23 listing photos stored in AWS S3 with S3 Glacier automated lifecycle rules.

#### 4. Accepted Engineering Trade-Offs
- **Read Replica Replication Lag**: Accept 50-100ms lag on read replicas for non-critical host bio edits and reviews.

#### 5. Monolith-First Migration Roadmap
- **Month 1 (MVP - Current Architecture)**: Typed client dataset in `mockData.ts` delivering instant zero-latency responses.
- **Microservice Split Trigger**: Migrate from single Postgres instance to geographic database sharding when database storage exceeds 2 TB or write IOPS exceed 80%.

---

### D. Search Scaling Strategy

#### 1. Codebase Component Mapping
- **Components**: `SearchBar.tsx`, `MapSection.tsx`.
- **State**: Search filter inputs (`Anywhere | Any week | Add guests`), Mapbox map container coordinates.

#### 2. Bottlenecks at Scale
- **10x Scale (100,000 RPS)**: Slow SQL polygon calculation and text pattern matching causing search query timeouts.
- **100x Scale (1,000,000 RPS)**: Search index heap memory exhaustion during peak map panning and filter adjustments.

#### 3. Production Technical Mechanism
- **Elasticsearch Geo-Spatial Indexing**: Listing documents indexed with `geo_point` and `geohash` tiles, returning map bounds search results in sub-50ms.
- **Change Data Capture (CDC)**: Debezium connector streams Postgres Write-Ahead Logs (WAL) to Kafka, keeping Elasticsearch synced in near-real-time without querying primary databases.

#### 4. Accepted Engineering Trade-Offs
- **Near-Real-Time Index Sync**: Accept 1-2 seconds delay between host listing creation and appearance in search queries to protect search cluster health.

#### 5. Monolith-First Migration Roadmap
- **Month 1 (MVP - Current Architecture)**: Fixed location coordinates in `MapSection.tsx` and header search UI in `SearchBar.tsx`.
- **Microservice Split Trigger**: Provision dedicated Elasticsearch cluster with CDC pipeline when search volume exceeds 5,000 RPS or search p95 latency exceeds 200ms.

---

### E. Deployment & Infrastructure Scaling Strategy

#### 1. Codebase Component Mapping
- **Configuration**: Next.js 15 App Router (`next.config.ts`), `src/app/not-found.tsx` (custom 404 page for clean static builds).
- **Deployment Platform**: Live Vercel Edge Network (`https://airbnb-clone-seven-beta-20.vercel.app/`).

#### 2. Bottlenecks at Scale
- **10x Scale (100,000 RPS)**: Build queue congestion during hotfix releases and single-region outage risks.
- **100x Scale (1,000,000 RPS)**: Regional network transit bottlenecks and cascading service failures across microservice dependencies.

#### 3. Production Technical Mechanism
- **Multi-Region Kubernetes EKS Active-Active Clusters**: Deployed across `us-east-1`, `eu-west-1`, and `ap-southeast-1` with Route 53 latency DNS.
- **Autoscaling & GitOps (HPA + KEDA + ArgoCD)**: Kubernetes Horizontal Pod Autoscaler scales compute pods on CPU load; KEDA scales worker pods on Kafka queue depth; ArgoCD manages zero-downtime Canary deployments.

#### 4. Accepted Engineering Trade-Offs
- **Active-Passive Payment Failover**: Run active-active compute for search and listing pages, but maintain active-passive failover for payment vaults to prevent cross-region database locks.

#### 5. Monolith-First Migration Roadmap
- **Month 1 (MVP - Current Architecture)**: Autonomous Vercel Edge deployment connected to GitHub repository CI/CD.
- **Microservice Split Trigger**: Transition to multi-region Kubernetes active-active architecture when global non-primary region traffic exceeds 35% or cloud SLA availability requirement reaches 99.99%.
