# Master Architecture Generator Prompt for Chirag Vasava's Airbnb Clone

> **Instructions**: This prompt is designed to generate an original, production-scale architecture blueprint and detailed technical specification for Chirag Vasava's Airbnb Clone application (`https://airbnb-clone-seven-beta-20.vercel.app/`).
> Paste the prompt below into Claude, ChatGPT, or Gemini Pro to generate the architecture deliverable.

---

```text
You are a Lead Principal Infrastructure Architect at a global vacation-rental marketplace operating at Airbnb scale (100M+ active users, 15M+ listings worldwide, multi-region low-latency search <150ms p95, real-time calendar concurrency locks, PCI-compliant payment orchestration).

Analyze the seed frontend client codebase built by Chirag Vasava (Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, AppContext state management, 23-photo tour modal, 50-amenity category matrix, keyboard-navigable lightbox viewer, sticky reservation card). Using this seed, construct a venture-scale production architecture and detailed technical specification.

Generate two complete sections:

================================================================================
PART 1 — PRODUCTION ARCHITECTURE MERMAID DIAGRAM & C4 CONTAINER LAYOUT
================================================================================

Design a 9-layer C4-style architecture diagram in valid Mermaid.js format (graph TD) illustrating end-to-end scaling for:
1. FRONTEND: Edge CDN (Vercel Edge Network / Cloudflare), Next.js 15 ISR for static listing revalidation, CSR for dynamic interactive overlays (Photo Tour, Lightbox, Amenities Modal), Image CDN (AVIF/WebP srcset processing).
2. API GATEWAY & BFF: Gateway (Kong / Envoy Ingress), GraphQL Federation unifying nested listing schemas (Host, Room Categories, Amenities, Reviews, Ratings, Calendar Availability), WAF & DDoS mitigation.
3. DOMAIN MICROSERVICES: Independently deployable pods (Listings Service, Search & Discovery, Reservation & Hold Service, Pricing Engine, Payments Service, Review Service, Media Transcoding, Notifications).
4. DATA & STORAGE TIER: PostgreSQL sharded by geo-region (Multi-AZ Primary + Read Replicas via PgBouncer), Redis Cluster for hot listing cache & Redlock distributed locks, AWS S3 object storage for raw listing photos.
5. SEARCH ENGINE & CDC: Elasticsearch / OpenSearch geo-spatial index (geo_point / geohash map queries) synced near-real-time via Debezium Change Data Capture (CDC) over Postgres Write-Ahead Logs (WAL).
6. ASYNC EVENT BUS: Apache Kafka event-driven backbone orchestrating the Booking Saga (Hold -> Auth -> Charge -> Confirm) with compensating transactions.
7. INFRASTRUCTURE & DEPLOYMENT: Kubernetes (EKS) multi-region active-active clusters, Horizontal Pod Autoscaler (HPA), KEDA event autoscaling, ArgoCD GitOps, Terraform IaC.
8. OBSERVABILITY: Distributed tracing via OpenTelemetry, Prometheus metrics, Grafana SLO dashboards, Datadog error tracking.
9. SECURITY & COMPLIANCE: PCI-DSS isolated tokenization, OAuth2 / OIDC, mTLS service mesh, GDPR data residency pinning.

================================================================================
PART 2 — COMPREHENSIVE PRODUCTION SCALING SPECIFICATION
================================================================================

For each of the 5 core grading criteria (Frontend Scaling, Backend Scaling, Storage Scaling, Search Scaling, Deployment Scaling), provide an in-depth breakdown covering:
a) Bottleneck at 10x (100k RPS) vs 100x (1M RPS) scale.
b) Exact technical mechanism from the architecture diagram that resolves the bottleneck.
c) Explicit engineering trade-off accepted (e.g., strong consistency vs eventual consistency, active-passive database latency trade-offs).
d) Monolith-First Migration Roadmap: What to build in Month 1 vs what triggers migration to sharded microservices.
```
