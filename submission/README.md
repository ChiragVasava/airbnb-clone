# Airbnb Listing Page Clone — Take-Home Submission Package

**Developer**: Chirag Vasava  
**Live Deployed Application**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)  
**GitHub Repository**: [https://github.com/ChiragVasava/airbnb-clone](https://github.com/ChiragVasava/airbnb-clone)

---

## Deliverables Index

```
submission/
├── Architecture/
│   ├── Architecture_Diagram.mmd    # Mermaid source for Codebase-Grounded Production Architecture
│   └── ARCHITECTURE_SPEC.md        # Technical specification document covering scaling strategies
├── ARCHITECTURE_MASTER_PROMPT.md   # Master generator prompt grounded in Chirag's codebase
├── ALL_PROMPTS_MASTER.md           # Chronological AI prompts & execution log
├── AI_WORKFLOW_SPECS.md            # Agent governance & code quality specs
└── README.md                       # Submission package index
```

---

## 1. Implemented Client Codebase Matrix (`src/`)

- **Root Layout & Page (`src/app/`)**: `layout.tsx`, `page.tsx`, `not-found.tsx` (custom 404 page for clean static generation).
- **Navigation (`src/components/navbar/`)**: `Navbar.tsx`, `Logo.tsx`, `SearchBar.tsx`, `UserMenu.tsx` (official SVG vectors, search pill `Anywhere | Any week | Add guests`, and dropdown state).
- **Listing Content Sections (`src/components/listing/`)**: `TitleSection.tsx`, `HeroGallery.tsx` (5-photo lead grid), `HostSection.tsx` (superhost bio & custom A/C and Key SVGs), `DescriptionSection.tsx`, `SleepingSection.tsx` (room cover cards), `AmenitiesSection.tsx`, `ReviewsSection.tsx` (4.94 rating & category breakdown), `CalendarSection.tsx`, `MapSection.tsx`, `ThingsToKnowSection.tsx`, `BookingCard.tsx` (sticky checkout widget).
- **Interactive Modals (`src/components/modals/`)**: `PhotoTourModal.tsx` (8 room categories displaying 23 high-res photos), `LightboxModal.tsx` (single-photo viewer with `ArrowLeft`/`ArrowRight`/`Escape` keyboard shortcuts and index counter `1 / 23`), `AmenitiesModal.tsx` (all 50 amenities categorized into 12 groups with matched SVG icons and strikethrough styling for unavailable safety items), `AuthModal.tsx`, `HelpModal.tsx`, `SavedModal.tsx`, `ShareModal.tsx`.
- **Client State (`src/context/AppContext.tsx`)**: Centralized React Context governing modal states, user authentication object, wishlists, and toast notifications.
- **Data Dataset (`src/lib/mockData.ts`)**: Structured mock dataset representing the production API schema.

---

## 2. Production Architecture & Scaling Summary

The production architecture specification in [`submission/Architecture/ARCHITECTURE_SPEC.md`](file:///c:/Users/Chirag%20Vasava/Downloads/Personal%20Projects/Airbnb/submission/Architecture/ARCHITECTURE_SPEC.md) details how this implemented frontend connects to a venture-scale backend:

- **Frontend**: Next.js 15 ISR on Vercel Edge / Cloudflare CDN (<20ms TTFB).
- **Backend Microservices**: Domain-driven Kubernetes EKS pods (Listings, Amenities, Reservation, Payments, Reviews, Search) auto-scaled via HPA and Apache Kafka event bus.
- **Data & Storage**: Sharded PostgreSQL + Redis Cluster (hot cache & Redlock distributed locking for race-condition-free reservations) + AWS S3 Image CDN.
- **Search Engine**: Elasticsearch cluster with Geo-spatial bounding box indexing fed by Debezium CDC on Postgres WAL.
