# Modern AI Workflow & Subagent Governance Specification (Codebase-Grounded)

## Overview
This document specifies the AI-native workflow, subagent configurations, and automated verification loops used to construct Chirag Vasava's Airbnb Clone application.

---

## 1. Multi-Agent Coordination Pipeline

```
                       +-------------------------------+
                       |    Primary Agent (Planner)    |
                       +---------------+---------------+
                                       |
           +---------------------------+---------------------------+
           |                           |                           |
           v                           v                           v
+--------------------+      +--------------------+      +--------------------+
|  Browser Subagent  |      |   CLI & Build      |      | Image & SVG Asset  |
|  DOM Visual Audit  |      | Verification Loop  |      | Synthesis Subagent |
+--------------------+      +--------------------+      +--------------------+
```

1. **Planner Agent**: Manages React component architecture, `AppContext` state isolation, and design token integration.
2. **Browser Subagent**: Conducts visual DOM audits on `localhost:3000` comparing padding, typography, hover effects, and modal transitions against the reference site (`https://airbnb-clone-umber-two.vercel.app`).
3. **CLI Verification Loop**: Executes non-blocking background builds (`npm run build`) and git sync tasks without interrupting UI workflows.

---

## 2. Code Quality & Agent Governance Rules

Governed by `AGENTS.md` project rules:
- Next.js 15 App Router conventions & explicit custom 404 page handling (`not-found.tsx`).
- Zero superficial symptom patching (no swallowing exceptions or returning fake fallbacks).
- Mandatory empirical log inspection prior to diagnosing errors.
