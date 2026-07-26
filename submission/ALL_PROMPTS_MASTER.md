# AI Development Master Prompt Sequence & Execution Log (Codebase-Grounded)
**Project**: Airbnb Listing Page Pixel-Perfect Clone  
**Developer**: Chirag Vasava  
**Live Application**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)  
**GitHub Repository**: [https://github.com/ChiragVasava/airbnb-clone](https://github.com/ChiragVasava/airbnb-clone)

---

## Codebase Component Summary (`src/`)
- **Root Layout & Page (`src/app/`)**: `layout.tsx`, `page.tsx`, `not-found.tsx` (custom 404 page for clean Next.js 15 static generation).
- **Navigation (`src/components/navbar/`)**: `Navbar.tsx`, `Logo.tsx`, `SearchBar.tsx`, `UserMenu.tsx` (handles official SVG vectors, search pill `Anywhere | Any week | Add guests`, and dropdown state).
- **Listing Content Sections (`src/components/listing/`)**: `TitleSection.tsx`, `HeroGallery.tsx` (5-photo lead grid), `HostSection.tsx` (superhost bio & custom A/C and Key SVGs), `DescriptionSection.tsx`, `SleepingSection.tsx` (room cover cards), `AmenitiesSection.tsx`, `ReviewsSection.tsx` (4.94 rating & breakdown ratings), `CalendarSection.tsx`, `MapSection.tsx`, `ThingsToKnowSection.tsx`, `BookingCard.tsx` (sticky checkout widget).
- **Interactive Modals (`src/components/modals/`)**: `PhotoTourModal.tsx` (8 room categories displaying 23 high-res photos), `LightboxModal.tsx` (single-photo viewer with `ArrowLeft`/`ArrowRight`/`Escape` keyboard shortcuts and index counter `1 / 23`), `AmenitiesModal.tsx` (all 50 amenities categorized into 12 groups with matched SVG icons and strikethrough styling for unavailable safety items), `AuthModal.tsx`, `HelpModal.tsx`, `SavedModal.tsx`, `ShareModal.tsx`.
- **Client State (`src/context/AppContext.tsx`)**: Centralized React Context governing modal states, user authentication object, wishlists, and toast notifications.
- **Data Dataset (`src/lib/mockData.ts`)**: Structured mock dataset representing the production API schema.

---

## Chronological Prompts Sequence

### Phase 1: Stack Selection & Component Hierarchy Initialization
> **User Prompt**:
> *"Initialize a Next.js 15 App Router project with React 19, TypeScript, and Tailwind CSS. Setup isolated component directories for navbar, listing sections, modals, context providers, and data models matching the reference Airbnb listing page."*
>
> **Execution Summary**:
> - Built directory tree: `src/app`, `src/components/navbar`, `src/components/listing`, `src/components/modals`, `src/context`, and `src/lib`.
> - Defined HSL design tokens, Inter font typography, and `AppContext.tsx` state provider.

### Phase 2: Navbar, Hero Gallery & SVG Vector Extraction
> **User Prompt**:
> *"Refine Navbar layout, search bar pills (Anywhere | Any week | Add guests), and user menu dropdown. Replace generic icons with official Airbnb SVG vectors (`svgexport-1` through `svgexport-74`). Build the 5-photo Hero Gallery grid with hover overlay effects."*
>
> **Execution Summary**:
> - Implemented `Navbar.tsx`, `Logo.tsx`, `SearchBar.tsx`, `UserMenu.tsx` with official SVG paths.
> - Built `HeroGallery.tsx` rendering 1 lead photo + 4 grid tiles with hover states.

### Phase 3: Interactive Overlays (Photo Tour, Lightbox, Amenities Modal)
> **User Prompt**:
> *"Implement PhotoTourModal displaying 23 photos across 8 room categories. Build single-photo LightboxModal with keyboard arrow navigation (`ArrowLeft`, `ArrowRight`, `Escape`) and counter (`1 / 23`). Build AmenitiesModal rendering all 50 amenities in exact category order with matching SVG icons and strikethrough unavailable safety items."*
>
> **Execution Summary**:
> - Built `PhotoTourModal.tsx`, `LightboxModal.tsx`, and `AmenitiesModal.tsx`.
> - Wired keyboard event listeners and category scroll spy navigation.

### Phase 4: Cleaning & Vercel Deployment
> **User Prompt**:
> *"Remove non-frontend external redirections and replace them with user toast alerts. Create custom 404 page (`not-found.tsx`), run clean `npm run build`, and deploy to Vercel."*
>
> **Execution Summary**:
> - Added inline toast notification system (`showToast`).
> - Deployed live application to Vercel: `https://airbnb-clone-seven-beta-20.vercel.app/`.
