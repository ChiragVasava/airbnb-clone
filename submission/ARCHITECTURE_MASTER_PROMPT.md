# Master Architecture Generator Prompt — Codebase-Accurate Edition
**Target App**: Chirag Vasava's Airbnb Listing Page Clone  
**Live Vercel Application**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)

---

## Codebase Analysis & Grounding Matrix

This prompt grounds the production architecture directly in the **actual frontend codebase components**:

1. **Client Architecture (`src/app/page.tsx` & `src/components/`)**:
   - `Navbar`, `Logo`, `SearchBar`, `UserMenu`: Header with official SVG vectors, interactive search pill (`Anywhere | Any week | Add guests`), and dropdown state.
   - `TitleSection`, `HeroGallery`: 5-photo grid lead gallery with hover state overlays.
   - `HostSection`, `DescriptionSection`, `SleepingSection`, `AmenitiesSection`, `ReviewsSection`, `CalendarSection`, `MapSection`, `ThingsToKnowSection`, `BookingCard`: Full listing section breakdown.
   - Modals (`PhotoTourModal`, `LightboxModal`, `AmenitiesModal`, `AuthModal`, `HelpModal`, `SavedModal`, `ShareModal`): Client-side interactive overlays.
2. **State & Data Tier (`src/context/AppContext.tsx` & `src/lib/mockData.ts`)**:
   - `AppContext`: Manages active states for all 7 modals, user authentication state, saved wishlists, and toast notifications.
   - `mockData.ts`: Holds listing details, 23 high-resolution photos across 8 room categories, and 50 amenities across 12 categories.
3. **Deployment**: Hosted on Vercel Edge Network (`https://airbnb-clone-seven-beta-20.vercel.app/`) with Next.js 15 App Router static generation.

---

## The Grounded Master Prompt

```text
You are a Principal Solutions Architect evaluating Chirag Vasava's Airbnb Listing Page Clone codebase (Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, AppContext state management, deployed live on Vercel at https://airbnb-clone-seven-beta-20.vercel.app/).

The submitted codebase is a high-fidelity, client-side frontend implementation matching the Airbnb reference listing page. It manages UI state in `src/context/AppContext.tsx` (modals, auth state, wishlists, toast alerts) and renders static listing data from `src/lib/mockData.ts` (23 high-res photos, 8 room categories, 50 amenities across 12 categories, rating score breakdowns, interactive date calendar, and sticky checkout card).

Using Chirag's EXACT frontend component hierarchy as the client root, construct a 100% accurate Production Systems Architecture and Scaling Specification explaining how this frontend seed connects to a venture-scale backend.

Produce two complete sections:

================================================================================
PART 1 — CODEBASE-GROUNDED MERMAID ARCHITECTURE DIAGRAM
================================================================================

Design a valid Mermaid.js graph TD diagram structured into 5 clear swimlanes:
1. CLIENT-SIDE FRONTEND (ACTUAL IMPLEMENTED CODEBASE):
   - Next.js 15 App Router (`src/app/page.tsx`) & Vercel Edge CDN Network.
   - Top Header Components (`Navbar`, `Logo`, `SearchBar`, `UserMenu`).
   - Listing Core Sections (`TitleSection`, `HeroGallery`, `HostSection`, `DescriptionSection`, `SleepingSection`, `AmenitiesSection`, `ReviewsSection`, `CalendarSection`, `MapSection`, `ThingsToKnowSection`, `BookingCard`).
   - Client State Provider (`AppContext` managing `PhotoTourModal`, `LightboxModal`, `AmenitiesModal`, `AuthModal`, `HelpModal`, `SavedModal`, `ShareModal`, `Toast`).
   - Data Source (`src/lib/mockData.ts` mapping 23 photos across 8 categories and 50 amenities across 12 categories).

2. EDGE & API GATEWAY TIER:
   - Vercel Edge Cache / Cloudflare CDN handling ISR static HTML revalidation (`revalidate = 3600`).
   - API Gateway / Envoy Ingress replacing local `mockData.ts` with real API routes (`GET /api/listings/[id]`, `GET /api/amenities`, `POST /api/reserve`).
   - Edge Image CDN (AVIF/WebP srcset processing) serving listing photos from AWS S3.

3. DOMAIN MICROSERVICES TIER:
   - Listings Service (serves listing details, host bio, sleeping arrangements).
   - Search & Discovery Service (geo-spatial queries & amenity filtering).
   - Reservation Service (handles date range availability locks & checkout sagas).
   - Pricing Engine (seasonal pricing & currency conversion).
   - Payments Service (PCI-isolated tokenized card processing).
   - Reviews & Ratings Service (category score aggregations).

4. DATA & PERSISTENCE TIER:
   - PostgreSQL Primary & Read Replicas (sharded by region, replacing `mockData.ts`).
   - Redis Cluster (hot listing cache, session storage, distributed Redlock locks for booking dates).
   - Object Storage AWS S3 (storing 23 listing photos).

5. SEARCH & EVENT BACKBONE:
   - Elasticsearch / OpenSearch cluster for geo-spatial map queries.
   - Debezium Change Data Capture (CDC) streaming Postgres Write-Ahead Logs to Apache Kafka.

================================================================================
PART 2 — ACCURATE PRODUCTION SCALING SPECIFICATION
================================================================================

For each of the 5 core submission criteria (Frontend Scaling, Backend Scaling, Storage Scaling, Search Scaling, Deployment Scaling):
a) Map the exact frontend components (`src/components/...`, `AppContext`) involved.
b) Describe the bottleneck at 10x (100k RPS) vs 100x (1M RPS) scale.
c) Explain how replacing client mock data (`mockData.ts`) with production services (ISR, Redis, Postgres, Elasticsearch, Kafka) resolves the bottleneck.
d) State explicit engineering trade-offs accepted.
e) Provide a Monolith-First Migration Roadmap (Month 1 frontend + basic API vs microservice split triggers).
```
