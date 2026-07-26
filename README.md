# Airbnb Listing Page Clone

**Developer**: Chirag Vasava  
**Live Application**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)  
**GitHub Repository**: [https://github.com/ChiragVasava/airbnb-clone](https://github.com/ChiragVasava/airbnb-clone)

---

## 📌 Project Overview

This repository contains a high-fidelity, production-grade clone of an Airbnb listing page built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **React Context**.

The application recreates the visual aesthetic, layout proportions, micro-animations, and interactive user flows of the reference Airbnb listing page. It operates on client-side React Context state and structured typed static data (`mockData.ts`), isolating frontend engineering excellence from backend dependencies.

---

## ✨ Key Features & User Experience

- **Header & Navigation**: Sticky header with official SVG brand logo, interactive search bar pill (`Anywhere | Any week | Add guests`), globe selector, and dropdown user profile menu.
- **Hero Photo Gallery**: 5-photo lead gallery grid with hover zoom transitions (`scale-105`) and action button opening the full-screen photo tour.
- **Interactive Photo Tour Overlay**: Full-screen overlay displaying **43 high-resolution photos categorized across 9 room categories** (Living room 1, Living room 2, Full kitchen, Bedroom, Full bathroom, Gym, Exterior, Pool, Additional photos) with dynamic scroll-spy section tracking.
- **Single-Photo Lightbox Viewer**: Keyboard-navigable image viewer supporting `ArrowLeft`, `ArrowRight`, and `Escape` shortcuts with photo index counter (`1 / 43`).
- **Complete 44-Amenity Modal**: Category-ordered modal displaying all **44 property amenities across 12 groups** (Bathroom, Bedroom & laundry, Entertainment, Family, Heating & cooling, Home safety, Internet & office, Kitchen & dining, Location features, Outdoor, Parking & facilities, Services) with matched SVG icons and strikethrough styling for unavailable safety items.
- **Sticky Reservation Card**: Floating pricing calculator (`sticky top-28`) dynamically computing night rates, cleaning fees, and service fees based on selected check-in/out dates and guest counts (`adults`, `children`, `infants`, `pets`), launching slide-up toast notification alerts on action.
- **Listing Content Sections**:
  - `TitleSection`: Listing header, Superhost guest favorite badge, social share, and wishlist toggle.
  - `HostSection`: Host profile highlights and quick feature cards.
  - `WhereYouSleep`: Bedroom bed arrangements and room cover cards.
  - `AmenitiesSection`: 10 key highlight amenities with full modal launcher.
  - `CalendarSection`: Interactive check-in and check-out date picker.
  - `ReviewsSection`: Overall 4.95 score badge, 6 rating category breakdowns (Cleanliness 5.0, Accuracy 5.0, Check-in 5.0, Communication 5.0, Location 4.8, Value 4.8), and user review cards.
  - `LocationMap`: Interactive Mapbox container rendering exact property coordinates in Candolim, Goa.
  - `MeetHostSection`: Host biography, superhost status badges, co-host list, and message launcher.
  - `ThingsToKnow`: House rules, safety features, and cancellation policy grid.
  - `NearbyStays`: 5 recommended nearby property cards with image carousels.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 15 (App Router) | React framework, routing, layout assembly |
| **UI Library** | React 19 | Component-based UI rendering |
| **Language** | TypeScript | Strict static type checking (`strict: true`) |
| **Styling** | Tailwind CSS | Utility-first styling & HSL design tokens |
| **State Tier** | React Context (`AppContext`) | Client state (dates, guests, modals, wishlist, toasts) |
| **Icons & Vectors** | Official Airbnb SVGs + Lucide | Vector icon assets |
| **Dataset** | Static Typed `mockData.ts` | Property details, 43 photos, 44 amenities, reviews |
| **Deployment** | Vercel Platform | Production Edge hosting & static pre-rendering |

---

## 📁 Repository & Submission Structure

All evaluation and architecture deliverables are organized inside the [`Submission2/`](file:///c:/Users/Chirag%20Vasava/Downloads/Personal/Final%20Projects/Airbnb/Submission2) directory:

```text
airbnb-clone/
├── public/                        # Static assets (43 property photos, icons, fonts)
├── src/                           # Client source code
│   ├── app/                       # Next.js 15 App Router pages & layout
│   │   ├── globals.css            # Tailwind CSS directives & HSL tokens
│   │   ├── layout.tsx             # Root layout & font configuration
│   │   ├── not-found.tsx          # Custom static 404 error page
│   │   └── page.tsx               # Main listing page assembly
│   ├── components/                # Modular React UI components
│   │   ├── listing/               # Listing page section components
│   │   ├── modals/                # Full-screen interactive modal overlays
│   │   └── navbar/                # Header & search navigation components
│   ├── context/                   # Global React state management
│   │   └── AppContext.tsx          # Shared state provider (modals, dates, wishlist, toast)
│   ├── lib/                       # Static mock data & dataset providers
│   │   └── mockData.ts             # Typed dataset (43 photos, 44 amenities)
│   └── types/                     # TypeScript definitions
│       └── listing.ts              # Listing data interfaces & types
├── Submission2/                   # PlayPower Evaluation Deliverables
│   ├── Architecture_Diagram.mmd    # Mermaid flowchart TB diagram
│   ├── ARCHITECTURE_DECISIONS.md   # Architectural trade-off analysis & decisions
│   ├── ARCHITECTURE_MASTER_PROMPT.md # Production architecture generator prompts
│   ├── ARCHITECTURE_SPEC.md        # Technical specification for production scaling
│   ├── FRONTEND_AI_WORKFLOW.md     # Step-by-step AI development workflow & verification
│   ├── FRONTEND_MASTER_PROMPT.md   # Primary prompts used during frontend development
│   └── README.md                   # Submission index & deliverable summary
├── next.config.ts                 # Next.js compiler configuration
├── package.json                   # Project dependencies & build scripts
└── tsconfig.json                  # TypeScript configuration
```

---

## 🏗️ Implemented vs. Future Production Evolution

This project maintains strict engineering honesty:

- **IMPLEMENTED IN REPOSITORY**: The codebase in `src/` is a client-side frontend implementation built with Next.js 15, React 19, TypeScript, Tailwind CSS, `AppContext` state provider, and structured static `mockData.ts`, deployed live on Vercel.
- **FUTURE PRODUCTION EVOLUTION**: Technologies described in [`Submission2/ARCHITECTURE_SPEC.md`](file:///c:/Users/Chirag%20Vasava/Downloads/Personal/Final%20Projects/Airbnb/Submission2/ARCHITECTURE_SPEC.md) (such as REST API / GraphQL Gateway, PostgreSQL relational database, Redis Cluster/Redlock concurrency locks, AWS S3 object storage, and Elasticsearch geo-spatial search) represent future production enhancements and are **not** implemented in this repository.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 18.17 or higher
- npm 9.0 or higher

### Installation & Development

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

4. **Open application in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

5. **Build for production**:
   ```bash
   npm run build
   ```
