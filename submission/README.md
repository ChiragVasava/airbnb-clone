# Airbnb Listing Page Clone - Take-Home Submission

**Developer**: Chirag Vasava  
**Live Deployed Application**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)  
**GitHub Repository**: [https://github.com/ChiragVasava/airbnb-clone](https://github.com/ChiragVasava/airbnb-clone)

---

## Deliverables & Submission Overview

This submission contains all required deliverables for the **Playpower Labs Airbnb-Clone Assignment**:

```
submission/
├── Architecture/
│   ├── Architecture_Diagram.mmd    # Mermaid source for High-Level Production Architecture
│   └── ARCHITECTURE_SPEC.md        # Technical specification document covering scaling strategies
├── ALL_PROMPTS_MASTER.md           # Chronological record of AI prompts & agent development log
├── AI_WORKFLOW_SPECS.md            # Modern AI workflow, subagent configs & code quality specs
└── README.md                       # This submission overview document
```

---

## 1. Live Application Highlights

- **Pixel-Perfect Visual & Behavioral Parity**: Reproduces the reference Airbnb listing page visually and behaviorally across layout, spacing, typography, HSL color tokens, and SVG icons.
- **Hero Photo Gallery & Photo Tour Overlay**: 5-tile lead gallery opening a multi-category full-screen Photo Tour overlay.
- **Single-Photo Lightbox Viewer**: Keyboard-navigable (`ArrowLeft`, `ArrowRight`, `Escape`) lightbox with live photo counter (`1 / 23`).
- **Complete 50-Amenity Modal**: Category-ordered breakdown of all 50 amenities with matched SVG icons and strikethrough styling for unavailable safety items.
- **Clean Next.js 15 App Router**: ISR pre-rendering, custom 404 page, and 0-error static build pipeline hosted on Vercel Edge.

---

## 2. High-Level Production Architecture Summary

The production architecture illustrates how this vacation-rental marketplace scales to handle global traffic:

- **Frontend**: Next.js 15 ISR on Vercel Edge / Cloudflare CDN (<20ms TTFB globally).
- **Backend Microservices**: Domain-driven Kubernetes EKS pods (Listings, Search, Booking, Payments, Reviews, Media) auto-scaled via HPA.
- **Storage**: Sharded PostgreSQL + Redis Cluster (hot cache & Redlock distributed locking for race-condition-free reservations) + S3 / Cloudinary Image CDN.
- **Search**: Elasticsearch cluster with Geo-spatial bounding box indexing fed by Debezium CDC on Postgres WAL.
- **DevOps & Security**: GitHub Actions CI/CD with Canary rollouts, Cloudflare WAF, and OpenTelemetry observability.

For full architectural details and the diagram, see [`submission/Architecture/ARCHITECTURE_SPEC.md`](file:///c:/Users/Chirag%20Vasava/Downloads/Personal/Final%20Projects/Airbnb/submission/Architecture/ARCHITECTURE_SPEC.md).

---

## 3. AI-Assisted Workflow

Built using modern AI agentic workflows (Planner, Browser Subagent for visual DOM audits, CLI background verification loops). See [`submission/AI_WORKFLOW_SPECS.md`](file:///c:/Users/Chirag%20Vasava/Downloads/Personal/Final%20Projects/Airbnb/submission/AI_WORKFLOW_SPECS.md) and [`submission/ALL_PROMPTS_MASTER.md`](file:///c:/Users/Chirag%20Vasava/Downloads/Personal/Final%20Projects/Airbnb/submission/ALL_PROMPTS_MASTER.md).
