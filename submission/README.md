# Airbnb Listing Page Clone — Take-Home Submission Package

**Developer**: Chirag Vasava  
**Live Deployed Application**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)  
**GitHub Repository**: [https://github.com/ChiragVasava/airbnb-clone](https://github.com/ChiragVasava/airbnb-clone)

---

## Deliverables Index

```
submission/
├── Architecture/
│   ├── Architecture_Diagram.mmd    # Mermaid source for 9-layer C4 Production Architecture
│   └── ARCHITECTURE_SPEC.md        # Technical specification document covering scaling strategies
├── ARCHITECTURE_MASTER_PROMPT.md   # Master generator prompt for production architecture
├── ALL_PROMPTS_MASTER.md           # Chronological AI prompts & execution log
├── AI_WORKFLOW_SPECS.md            # Agent governance & code quality specs
└── README.md                       # Submission package index
```

---

## 1. Application Highlights
- **Visual & Behavioral Parity**: Pixel-perfect reproduction of layout, typography, HSL color tokens, micro-animations, and official SVG icons.
- **Hero Photo Gallery & Photo Tour**: 5-image lead gallery opening a multi-category full-screen Photo Tour overlay.
- **Single-Photo Lightbox**: Keyboard-navigable (`ArrowLeft`, `ArrowRight`, `Escape`) lightbox with live photo index counter (`1 / 23`).
- **Complete 50-Amenity Modal**: Category-ordered breakdown of all 50 amenities with matched SVG icons and strikethrough styling for unavailable items.
- **Next.js 15 App Router**: ISR pre-rendering, custom 404 page, and 0-error static build pipeline hosted on Vercel Edge.

---

## 2. High-Level Production Architecture Summary
The production architecture specification in [`submission/Architecture/ARCHITECTURE_SPEC.md`](file:///c:/Users/Chirag%20Vasava/Downloads/Personal/Final%20Projects/Airbnb/submission/Architecture/ARCHITECTURE_SPEC.md) details how the seed application scales to **100M+ users** and **1,000,000+ RPS**:
- **Frontend**: Next.js 15 ISR on Vercel Edge / Cloudflare CDN (<20ms TTFB).
- **Backend Microservices**: Domain-driven Kubernetes EKS pods (Listings, Search, Reservation, Payments, Reviews, Media) auto-scaled via HPA and Apache Kafka event bus.
- **Data & Storage**: Sharded PostgreSQL + Redis Cluster (hot cache & Redlock distributed locking for race-condition-free reservations) + S3 / Cloudinary Image CDN.
- **Search Engine**: Elasticsearch cluster with Geo-spatial bounding box indexing fed by Debezium CDC on Postgres WAL.
