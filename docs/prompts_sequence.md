# Sequence of AI Prompts & Workflow Log

This document records the exact sequence of prompts and AI agent workflows used during the development, auditing, and refinement of this Airbnb Clone application.

---

## Prompt Sequence Log

### Phase 1: Planning & UI Audit
```text
PROMPT 1:
"You are acting as both a Senior Frontend Engineer and a Senior UI/UX QA Engineer.
Inspect every view, interaction, animation, spacing value, icon, transition, and layout against reference website https://airbnb-clone-umber-two.vercel.app.
Create a complete list of differences categorized as Critical, High, Medium, Minor, and fix only those differences while preserving working code."
```

```text
PROMPT 2:
"In 5 nights in Candolim (18 Oct 2026 - 23 Oct 2026), calendar is showing wrong dates in October 2026 month. Fix the starting weekday offset and highlight the in-between range dates."
```

### Phase 2: Visual Parity & Component Refinement
```text
PROMPT 3:
"Fix navbar and HeroGallery spacing to match reference screenshot. Navbar width should spread to full screen width, logo size should be properly proportioned, and HeroGallery grid should have 8px spacing between images with rounded corners."
```

```text
PROMPT 4:
"Integrate vector SVG logo, Framer Motion animated dropdown variants with spring transitions, and interactive user menu items (Sign up, Log in, Favorites, Become a host, Help Center) with click-outside and Escape key handlers."
```

```text
PROMPT 5:
"Update HeroGallery with exact 9-dot Airbnb SVG icon inside 'Show all photos' button and apply pill button border and hover styles."
```

### Phase 3: Project Cleanup & Architecture Documentation
```text
PROMPT 6:
"Analyze whole project and remove unused assets and content so the project is lean and easy to explain in interview. Generate high-level architecture diagram and prompt log sequence for final submission zip package."
```

---

## AI Agent & Subagent Configuration

The project utilizes local agent configuration files to govern code quality and framework rules:

- **`AGENTS.md`**: Defines Next.js 15 breaking changes, strict control flow rules, zero-redesign guidelines, and code preservation directives.
- **`package.json`**: Configured with Next.js 15, React 19, Tailwind CSS v4, Lucide React, and Framer Motion.
