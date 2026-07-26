# Airbnb Listing Page Clone - Take-Home Submission

**Live Deployed URL**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)  
**GitHub Repository**: [https://github.com/ChiragVasava/airbnb-clone](https://github.com/ChiragVasava/airbnb-clone)

---

## 📌 Project Overview
This repository contains a pixel-perfect, production-grade clone of an Airbnb listing page built with **Next.js 15 (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

### Key Features:
- **Pixel-Perfect UI & Motion**: Identical layout, typography, HSL color tokens, micro-animations, and official Airbnb SVG vectors.
- **Hero Photo Gallery & Photo Tour**: 5-tile lead grid opening a multi-category full-screen Photo Tour overlay.
- **Single-Photo Lightbox**: Keyboard-navigable (`ArrowLeft`, `ArrowRight`, `Escape`) lightbox with live photo index counter (`1 / 23`).
- **Complete 50-Amenity Modal**: Category-ordered breakdown of all 50 amenities with matched SVG icons and strikethrough styling for unavailable items.
- **Production Architecture Spec**: Comprehensive system design blueprint illustrating scaling strategies across Frontend ISR, Microservices, Postgres Sharding, Redis Caching, Elasticsearch CDC, and Kubernetes EKS.

---

## 📁 Submission Deliverables Structure

All evaluation deliverables are organized inside the `submission/` directory:

```
submission/
├── Architecture/
│   ├── Architecture_Diagram.mmd    # Mermaid diagram for High-Level Production Architecture
│   └── ARCHITECTURE_SPEC.md        # Technical specification document covering scaling strategies
├── ALL_PROMPTS_MASTER.md           # Chronological record of AI prompts & agent development log
├── AI_WORKFLOW_SPECS.md            # Modern AI workflow, subagent configs & code quality specs
└── README.md                       # Submission overview document
```

---

## 🛠️ Getting Started Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ChiragVasava/airbnb-clone.git
   cd airbnb-clone
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production**:
   ```bash
   npm run build
   ```
