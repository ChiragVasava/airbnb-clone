# Frontend Master Prompt & AI Engineering Methodology

**Project:** Airbnb Listing Page Clone  
**Developer:** Chirag Vasava  
**Technology Stack:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS, React Context

---

# Purpose

This document details the prompt engineering methodology, architectural constraints, and subagent prompt templates used to build this codebase.

Rather than relying on unguided, single-pass AI code generation ("build an Airbnb clone"), development was directed through an iterative prompt engineering workflow. A **Master Frontend Prompt** established baseline engineering contracts (Next.js 15 App Router rules, TypeScript strict typing, `AppContext` isolation, `mockData.ts` dataset mapping), while specialized prompts governed individual component construction, visual refinement, accessibility compliance, and bug remediation.

---

# Prompt Engineering Workflow Lifecycle

```
                           ┌───────────────────────────────┐
                           │    1. Master Frontend Prompt  │
                           │  (Global Constraints & Rules) │
                           └───────────────┬───────────────┘
                                           │
                                           ▼
                           ┌───────────────────────────────┐
                           │ 2. Component Development Prompt│
                           │  (Grounded Data & Prop Rules) │
                           └───────────────┬───────────────┘
                                           │
                                           ▼
                           ┌───────────────────────────────┐
                           │    3. Component Generation    │
                           │    (Isolated React Component) │
                           └───────────────┬───────────────┘
                                           │
                                           ▼
┌───────────────────┐      ┌───────────────────────────────┐      ┌───────────────────┐
│5. Accessibility   │◄─────┤     4. Code Review Prompt     ├─────►│6. Responsive      │
│   Audit Prompt    │      │ (Type Safety & Reusability)   │      │   Design Prompt   │
└─────────┬─────────┘      └───────────────┬───────────────┘      └─────────┬─────────┘
          │                                │                                │
          └───────────────────┬────────────┴────────────┬───────────────────┘
                              │                         │
                              ▼                         ▼
                   ┌────────────────────┐    ┌────────────────────┐
                   │7. Refactoring      │    │ 8. Bug Fix Prompt  │
                   │   Prompt (DRY)     │    │(Root-Cause Focused)│
                   └──────────┬─────────┘    └──────────┬─────────┘
                              │                         │
                              └────────────┬────────────┘
                                           │
                                           ▼
                           ┌───────────────────────────────┐
                           │   9. Final Developer Review   │
                           │  & Static Build Verification  │
                           └───────────────────────────────┘
```

---

# 1. Grounded Master Frontend Prompt

The master prompt establishes global engineering rules that every AI response must adhere to:

```text
You are a Senior Staff Frontend Engineer assisting with Chirag Vasava's existing Airbnb Listing Page codebase.

========================================================
PROJECT CONTEXT & REPOSITORY CONTRACTS
========================================================
- Stack: Next.js 15 (App Router), React 19, TypeScript (strict mode enabled), Tailwind CSS.
- Page Assembly: `src/app/page.tsx` renders all listing sections and overlays within `AppProvider`.
- Global State: `src/context/AppContext.tsx` governs modal states (`tourOpen`, `lightboxOpen`, `amenitiesModalOpen`, `shareModalOpen`), date selections (`checkIn`, `checkOut`), guest counts (`adults`, `children`, `infants`, `pets`), wishlist (`isSaved`), and toast alerts (`toasts`).
- Static Data: `src/lib/mockData.ts` provides property metadata, 43 photos across 9 room categories, 44 amenities across 12 groups, host bio, and reviews.

========================================================
MANDATORY CODING RULES
========================================================
1. Grounding: Never hallucinate external packages or backend APIs. Work strictly with the existing codebase symbols.
2. Architecture: Keep components small, reusable, and single-responsibility in `src/components/listing`, `src/components/navbar`, or `src/components/modals`.
3. Type Safety: All props and state interfaces must be explicitly typed without using `any`.
4. Hydration Safety: Ensure client-only state (e.g. `localStorage` reads) is wrapped in `useEffect` or `useCallback` to prevent SSR/CSR hydration mismatches.
5. Accessibility: Use semantic HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`), explicit ARIA attributes, and keyboard focus rings.
6. Styling: Use utility-first Tailwind CSS classes with custom HSL design tokens. Maintain max-width constraints (`max-w-[1280px]`).

Before writing code:
- Explain your technical approach.
- Identify existing components to reuse.
- Confirm prop types and context dependencies.
```

---

# 2. Component Development Prompts

Feature-specific prompts map exact data structures and context requirements for individual components.

---

## A. Header & Navigation Component

```text
Using the Master Frontend Prompt, implement `Header.tsx`, `Logo.tsx`, `SearchBar.tsx`, and `UserMenu.tsx` under `src/components/navbar/`.

Requirements:
- Sticky header container (`sticky top-0 z-40 bg-white border-b border-neutral-200`).
- Logo: Render official SVG brand path in `Logo.tsx`.
- SearchBar: Three-part pill button (`Anywhere | Any week | Add guests`) with hover drop-shadow (`hover:shadow-md`).
- UserMenu: Globe icon, host registration link, and dropdown toggle for user actions.
- Do not modify unrelated page components.
```

---

## B. Hero Photo Gallery Component

```text
Using the Master Frontend Prompt, implement `HeroGallery.tsx` under `src/components/listing/`.

Requirements:
- Render a 5-photo grid: 1 large lead image (left) + 4 stacked sub-images (right) with rounded outer corners.
- Apply hover scale transitions (`transition-transform duration-300 hover:scale-105 overflow-hidden`).
- Position a "Show all photos" action button at bottom-right of grid.
- Clicking any photo or action button calls `openPhotoTour(index)` from `AppContext`.
```

---

## C. Sticky Reservation Card Component

```text
Using the Master Frontend Prompt, implement `StickyReserveCard.tsx` under `src/components/listing/`.

Requirements:
- Sticky positioning (`sticky top-28`).
- Connect to `AppContext` to read `checkIn`, `checkOut`, `guests`, and `showToast`.
- Dynamically calculate total night stay cost (`pricePerNight * stayDays`), cleaning fee, and service fee.
- Include guest selector dropdown (`adults`, `children`, `infants`, `pets`).
- Reserve button triggers `showToast("Reservation request sent!")`.
```

---

## D. Photo Tour Modal Overlay Component

```text
Using the Master Frontend Prompt, implement `PhotoTourModal.tsx` under `src/components/modals/`.

Requirements:
- Full-screen fixed overlay (`fixed inset-0 z-50 bg-white`).
- Group `listingData.photos` (43 photos) across 9 room categories (Living room 1, Living room 2, Full kitchen, Bedroom, Full bathroom, Gym, Exterior, Pool, Additional photos).
- Sticky top bar with back navigation, category title, share, and save buttons.
- Clicking any photo opens `LightboxModal` at that specific index.
- Add keyboard event listener for `Escape` to close modal when active.
```

---

## E. Categorized Amenities Modal Component

```text
Using the Master Frontend Prompt, implement `AmenitiesModal.tsx` under `src/components/modals/`.

Requirements:
- Render all 44 property amenities grouped into 12 categories (Bathroom, Bedroom & laundry, Entertainment, Family, Heating & cooling, Home safety, Internet & office, Kitchen & dining, Location features, Outdoor, Parking & facilities, Services).
- Map specific inline SVG icons for each amenity item.
- Apply strikethrough styling (`line-through text-neutral-400`) for unavailable safety items (e.g. Smoke alarm, Carbon monoxide alarm).
```

---

# 3. Code Review & Refactoring Prompts

---

## Code Review Prompt

```text
Perform an engineering review of the following component code:

Verify:
1. TypeScript Strictness: Are all props, events, and state typed without `any`?
2. Reusability & DRY: Is there duplicate markup or hardcoded inline styles?
3. Component Isolation: Does the component rely on clean props or context hooks without side effects?
4. Performance: Are event handlers wrapped in `useCallback` where appropriate?

Provide refactored code and an itemized summary of improvements.
```

---

## Accessibility (a11y) & Keyboard Navigation Prompt

```text
Audit the following component for WCAG 2.1 AA accessibility compliance:

Requirements:
1. Keyboard Trap & Focus: Ensure modals trap focus and support `Escape` closing.
2. Carousel Navigation: Add `ArrowLeft` and `ArrowRight` key listeners for single-photo lightbox overlays.
3. ARIA Roles: Verify `role="dialog"`, `aria-modal="true"`, `aria-label`, and `aria-hidden` attributes.
4. Focus Rings: Ensure buttons feature visible focus indicators (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black`).

Maintain existing visual design while updating semantic markup.
```

---

## Bug Fix & Root-Cause Analysis Prompt

```text
The following component exhibits unexpected runtime behavior: [DESCRIBE ISSUE].

Instructions:
1. Trace the root cause (e.g. state timing issue, event bubbling, SSR/CSR hydration mismatch).
2. Explain why the bug occurred.
3. Provide the minimal code edit required to fix the issue.
4. Do not rewrite unrelated component logic.
```

---

# 4. Real-World Execution Case Study: Hydration Mismatch Resolution

To demonstrate prompt execution in practice, below is a real case study encountered during development:

### Problem Scenario
When implementing the wishlist toggle (`isSaved`) in `AppContext.tsx`, reading `localStorage` directly during initial state definition caused a Next.js SSR/client hydration mismatch warning.

### Applied Bug Fix Prompt
```text
In `src/context/AppContext.tsx`, initializing `isSaved` directly from `localStorage.getItem()` causes a server/client hydration mismatch error during Next.js static generation. 

Fix the issue by initializing `isSaved` to `false` by default, then syncing state from `localStorage` inside a client-side `useEffect` hook after mount.
```

### Applied Code Fix (`src/context/AppContext.tsx`)
```typescript
const [isSaved, setIsSaved] = useState<boolean>(false);

// Sync with localStorage post-mount (prevents SSR hydration mismatch)
useEffect(() => {
  const saved = localStorage.getItem("saved_listing_mirashya") === "true";
  setTimeout(() => setIsSaved(saved), 0);
}, []);
```

### Outcome
Hydration mismatch eliminated; Next.js static build (`npm run build`) pre-rendered 4 static routes with zero warnings.

---

# 5. Developer Quality Verification Checklist

Every AI-generated contribution was validated against the following checklist:

- [x] **Repository Parity**: Component folder location matches `src/components/listing`, `navbar`, or `modals`.
- [x] **Strict Typing**: Zero usage of `any`; all props and events fully typed.
- [x] **No Hallucinated Packages**: Uses native React 19 hooks and existing Lucide / SVG icons.
- [x] **Hydration Safety**: Zero SSR/CSR state mismatches during page load.
- [x] **Keyboard Navigation**: `Escape` key closes modals; `ArrowLeft`/`ArrowRight` cycle gallery photos.
- [x] **Build Validation**: Verified clean static build (`npm run build`).

---

# 6. Technical Discussion & Interview Guide

When discussing this document during a technical interview, key points to emphasize include:

1. **Why prompt templates over single-pass generation?**
   - *Answer*: Single-pass generation produces monolithic, unmaintainable code with hallucinated dependencies. Using modular, grounded prompt templates enforced strict project architecture and component isolation.

2. **How was type safety enforced through prompts?**
   - *Answer*: The Master Prompt mandated strict TypeScript contracts (`strict: true`) and required all prop interfaces (`src/types/listing.ts`) to be defined before component implementation.

3. **How did you handle client-side vs. server-side state?**
   - *Answer*: Page layout (`src/app/page.tsx`) handles static rendering, while dynamic UI interactions (modals, wishlist, date selection) are scoped cleanly inside `AppContext.tsx`.

---

# Summary

This prompt engineering specification demonstrates disciplined engineering control over AI coding tools. By establishing a grounded Master Prompt and executing structured component lifecycle prompts, the codebase achieved modularity, strict typing, accessibility compliance, and production build readiness.