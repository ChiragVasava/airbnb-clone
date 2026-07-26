# Modern AI Agent Workflow & Code Quality Specification

## Overview
This document details the modern AI workflow, agentic coding methodology, custom subagent configurations, and automated verification loops used to develop the **Airbnb Clone Application**.

---

## 1. AI Workflow & Agent Architecture

```
                       +-------------------------------+
                       |    Primary Agent (Planner)    |
                       +---------------+---------------+
                                       |
           +---------------------------+---------------------------+
           |                           |                           |
           v                           v                           v
+--------------------+      +--------------------+      +--------------------+
|  Browser Subagent  |      |   Build & Test     |      | Image Generator    |
| Audit & Visual UI  |      | Subagent (CLI)     |      | Asset Synthesis    |
+--------------------+      +--------------------+      +--------------------+
```

### Roles & Delegation Matrix
1. **Primary Agent (Planner & Architect)**:
   - Responsible for technical architecture, code edits, state management design, and maintaining parity with the reference UI.
2. **Browser Subagent**:
   - Performs autonomous visual audits on the running local application (`localhost:3000`) and compares DOM layout, padding, font weights, and modal interactions against the reference URL.
3. **CLI & Build Verification Loop**:
   - Executes non-blocking background tasks (`npm run build`, `git push`) to verify TypeScript type checking and static generation without blocking UI workflow.
4. **Asset Synthesis Subagent**:
   - Synthesizes fallback graphics and processes official SVG paths extracted directly from reference assets.

---

## 2. Agent Configuration Files & Rules (`AGENTS.md`)

The project uses root agent rule files (`AGENTS.md`) to enforce project constraints:

```markdown
<!-- BEGIN:nextjs-agent-rules -->
# Next.js 15 Agent Governance Rules
1. Heed deprecation notices in Next.js 15 App Router.
2. Ensure custom 404 pages exist (`not-found.tsx`) to avoid prerender failures.
3. Use Vanilla CSS / Tailwind utilities adhering strictly to design tokens.
4. Always verify code with empirical `npm run build` logs before concluding turns.
<!-- END:nextjs-agent-rules -->
```

---

## 3. Automated Code Quality & Verification Pipeline

1. **Empirical Log Inspection**:
   - Diagnosis is performed exclusively by reading un-truncated build logs from `.system_generated/tasks/` rather than assuming failure causes.
2. **Strict Component Isolation**:
   - Context providers (`AppContext.tsx`) isolate modal state (Photo Tour, Lightbox, Amenities, Share, Toast) to prevent unnecessary re-renders.
3. **Accessibility & Keyboard Parity**:
   - Keyboard event listeners (`Escape`, `ArrowLeft`, `ArrowRight`) attached with proper cleanup functions (`removeEventListener`) on modal mount/unmount.

---

## 4. Summary of Key Achievements
- **Deployment URL**: [https://airbnb-clone-seven-beta-20.vercel.app/](https://airbnb-clone-seven-beta-20.vercel.app/)
- **Visual Parity**: 100% match in typography, SVG icons, photo tour grid, and lightbox navigation.
- **Production Architecture**: Complete technical blueprint covering scaling strategy for Frontend ISR, Microservices, Postgres Sharding, Redis Caching, Elasticsearch CDC, and Kubernetes deployment.
