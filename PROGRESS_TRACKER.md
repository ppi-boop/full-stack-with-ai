# Full-Stack to AI Engineer — Progress Tracker

> **Purpose:** Use this file to seamlessly switch between working at the **Office** and at **Home**. Whenever you start a session in a new location, tell the AI to check this file and continue from where you left off.

---

## 📍 Current Status

* **Current Active Phase:** **Phase 5 — Next.js App Router & Vercel AI SDK** (Project 1: Admin Dashboard)
* **Current Progress:** **Phase 5 in progress — Topics 1-10 complete (10/10); Project 1 (OpsBoard) in progress, M0 to M8 done except deployment. Phase 4 complete (12/12; Topics 11-12 overview only)**
* **Last Completed Topic:** **Phase 5, Topic 10: Vercel AI SDK & Streaming UI**. Then **Project 1, M0 to M8**: done and gated except deployment; last was M8 (keyboard and accessibility) (notes in `notes/project_01_opsboard.md`).
* **Next Topic to Resume:** ➡️ **Phase 6 (Node.js and Express), Phase 6 concept topics 1 to 17 are done; next is **Project 2 (Business Order Management API)**, repo `/Users/tagline/Documents/order-api` (own git, **local only**). **M0 (skeleton) is built and committed; its review gate is pending.** **Shortcut accepted 2026-12-16** (job hunting from end February 2027). Small Project 2: M1 PostgreSQL, M2 register/login/token (no refresh rotation), M3 roles (admin, staff) with products, M4 orders and stock in one transaction, M5 pagination and filters, login rate limit, CORS, README. Dropped: customer login, customers CRUD (seeded data only), refresh rotation. Target dates: Project 2 by end of December; Postgres and pgvector basics to 10 January; TypeScript RAG flagship to 10 February; then deploy, GitHub and interview prep. Python later. Database: an existing PostgreSQL 18 (EDB installer, port 5432, postgres password forgotten, left untouched) is on this Intel macOS 12 laptop, and Homebrew has no bottle for it. Project 2 uses its own private server instead: `npm run db:setup/start/stop/status` in order-api, data in `~/.order-api`, port 5433, app login `order_api` (not a superuser), databases `order_api_dev` and `order_api_test`. Committed as M1 prep; **M1 is built and committed in order-api (pool, SQL migrations, users table, withTransaction, DB health check, 39 tests against a real test database); the M0 and M1 review gate was answered 2 of 4 (the two misses, request id and `pool.query` inside a transaction, were explained and demonstrated); notes in `notes/project_02_order_api.md`. The user's doubts about migrations, tables, the pool and request ids were answered (migration files are never edited once run; add a new file with ALTER TABLE; `npm run migrate` is separate from `npm run dev`; the user knows some MongoDB, so compare with it). **M2 (register, login, token) is built and committed in order-api (commit `f68a6e3`, 100 tests, 16 deliberate breaks each caught); its review gate was answered (2 clear misses, token signature and the `is_active` check, both explained with demos; notes in `notes/project_02_order_api.md`). **M3 (roles and products) is built and committed in order-api (commit `987766f`, 159 tests, 20 deliberate breaks each caught; first admin via `npm run create-admin`); its review gate was answered (notes in `notes/project_02_order_api.md`). **M4 (customers, orders and stock in one transaction) is built and committed in order-api (commit `a8cdc59`, 198 tests; 20 parallel real requests for 5 units gave 5 orders and 15 refusals); its review gate was answered (the `pool` inside a transaction gap from M1 is now understood, shown with a real hang). **The last milestone (pages and filters, rate limits, CORS, README, checklist) is built and committed in order-api (commit `1c27caa`, 291 tests; real server checked for CORS, pagination and a login lockout); its review gate was answered. **Project 2 is finished on 2026-12-21 (local only, not deployed).** Next in the plan: Postgres and pgvector basics (to 10 January), then the TypeScript RAG project (to 10 February).** The order-api DB password was shown once in a tool error and was rotated.** The user asked for a plain-language explanation of PostgreSQL first (what it is, why it is preferred, local setup vs production) and was given one; their weak spot: confused local `db:setup` with production (production = managed PostgreSQL + a different DATABASE_URL + migrations). For the pgvector week, remember pgvector is not bundled with this PostgreSQL and may need building from source.** Topics 1 to 17 are done (event loop, routes, middleware, validation, errors, password hashing, login token, roles, REST design, API tests, project organization, rate limiting, environment settings, logging, CORS, security headers, Next.js alone vs a separate backend); notes in `notes/phase_06_node.md`. Still to cover before Project 2 (suggested order): none left except the security headers topic; overview only for file uploads, WebSockets/SSE and queues. Recheck in Project 2: test the state and not only the status code; why each test starts from fresh data. The user chose Phase 6 after Project 1 (final viva 9.5/10); they asked for a walkthrough of the project's routing and files first, done. Revise: Redux state is also lost on refresh. Deployment later, when the user asks: fix the shared demo password first (see opsboard README, "Before deploying"). The user writes each feature request first.** Recheck: open limitation from M4 (return to the filtered page after login, via an allow list); thinking like an attacker throughout. (M0 to M8 are done and gated, deployment pending. The opsboard repo now has `CLAUDE.md` with the non-expiring rules. GitHub repo for opsboard: the user said later. Reusable rules kit: `ai-rules-kit/` in this repo (copy it into any new project; see its README).) Project repo: `/Users/tagline/Documents/opsboard` (its own git repo, **local only, no remote yet**, so it is not available on another machine until it is pushed). Practise the Phase 4 and Phase 5 weak spots below there. Note: the roadmap's AI SDK snippet in `parts/p02_phases4-5_project1.md` shows the older API; use Topic 10 in `notes/phase_05_nextjs.md` (current docs, read 2026-12-01) instead. (Optional warm-up of rewriting `useLocalStorage` / `useDebounce` from memory was skipped by choice; reference code is in the Phase 4 Topic 9 notes.) Recheck in Project 1: only `(parentheses)` folders vanish from the URL.
* **Weak spots to revisit:** (1) "Stale snapshot / closures" improved: predicted the stale `useCallback` correctly in Topic 6. (2) "A new reference every render defeats `React.memo`" was not solved in Topic 6 (V1). Seen again in Topic 7 (C2): fixed by moving state down; and Topic 8 (A2: `use(fetch())` in render, not self-solved, same root cause: side effect + new reference in render). Recheck in the mini React project. (3) Phase 5: answers are correct but come without a one-line "why" (Topics 3-5; started giving reasons in Topic 6, keep it up); interviews ask for the reason, so practise adding it. Also in Topic 4 the unvalidated `id` / ownership check (IDOR) was missed in the bug-hunt; recheck in Project 1. (4) Topic 5: a "Delete order" button was first answered as a Server Component call; rule is reading = Server Component, changing data from a click = Server Action. Webhooks have no logged-in user: verify the signature, not a user session. (5) Topic 6: the first many-terms lesson did not land ("nothing understood"); the one-idea-at-a-time wristband version worked. Slips to recheck in Project 1: for an unprotected `/api` route he proposed extending the proxy matcher instead of adding `verifySession()` inside the Route Handler, and he did not state the server-side fix for UI-only role hiding. Rule: the real auth check lives next to the data (page, Server Action, Route Handler); `proxy.ts` is only a quick guard. (10) Project 1 M1b: J1 (a typeless `<button>` submits its form) was not stated in his own words even after a demo, so recheck in M3 (login form with a show-password button); J2 (Link vs button in Pagination, URL state) was explained but not re-asked, so recheck in M4. (11) Project 1 M2a: thinking like an attacker is the recurring gap: K3 (a client-sent `from` status), Topic 4 (unvalidated `id`), Topic 6 (extend the proxy instead of checking in the handler). Before accepting any client-supplied field, ask "what if this is a lie?". K2 and K4 needed a demo before they landed. (12) Project 1 M3a: token expiry and logout needed demos; first answer was that a stolen token stops working at logout (it works until `exp`). Recheck at M3b logout. (13) Project 1 M3b: open redirect needed a clickable demo; recheck how to allow a safe return page (allow list). (14) Project 1 M2c: 409 (the current state refuses it) was answered as 422 (invalid value), swapped again in the M5 gate, correct after a courier-counter story, recheck in the final viva; CSRF only landed after restarting with one everyday story and no code, recheck in the final viva. (15) Project 1 M6a: mass assignment (saving every field a client sends) was "don't know", clear after the clerk story; same attacker-thinking gap as (11), recheck in the final viva. 409 vs 422 was answered correctly here. (16) Project 1 M6b: search as a leak channel needed the receptionist story; hiding with CSS and keeping server validation were answered correctly from the attacker's side. Recheck search leaks in the final viva. (17) Project 1 M7: what a cache returns after a change without `updateTag`, and why a role-only value must not be in a shared cache, needed a second try; recheck in the final viva. (6) Topic 7: the `<img>` answer was partial: the real problem is layout shift (CLS) because no space is reserved, and the fix is `next/image` with `width`/`height`. Also a leaked `NEXT_PUBLIC_` secret must be rotated, not just renamed. One-line reasons were missing again in V1 (present in V2). (7) Topic 8: W2(b) said a `useState` filter would survive a refresh; wrong, state lives in browser memory and resets on refresh, only URL state survives (the fix in (c), "put the filter in the URL params", was right). The reason for resetting `page` to 1 on a filter change was not written. (8) Topic 9: X2 skipped the "find waterfalls (sequential awaits)" step, the most common cause of slow pages (he got the same idea right in Topic 3 R2); X1 did not mention reading the Vercel build/runtime logs first (read the real error before guessing). (9) Topic 10: both answers correct (key leak + someone else running up the bill; Stop saves tokens); Y2 did not name the mechanism (`stop()` aborts the request via `AbortController`). Check the current AI SDK docs before building the chat in Project 1.
* **Planned:** The standalone mini React project was skipped. Fold it into **Project 1 (Admin Dashboard)** in Phase 5: practise hooks, memoization, forms (RHF + Zod), composition, error boundaries and testing (RTL + Vitest) there.
* **Teaching Persona Active:** Direct and honest teacher, but practical (changed at Phase 4 Topic 2). Explain with a simple real-time example first (what happens step by step when a user opens a page, using everyday analogies), then only the essentials: a short definition, one code example, common mistakes, and 2 practice questions per topic (about 30-45 min). Deep internals go in an optional "Later" section, not the main lesson. Target: finish Phase 4 in 2-3 weeks and start a small real React project around Topic 6-7. **Project workflow (agreed 2026-12-01):** the AI writes the code and explains each concept as it appears (real-time example first); the user reviews. Code quality is senior-level and security-first (see `SECURITY_CHECKLIST.md` in the project). Every milestone ends with: checks run (typecheck, lint, tests, build), an honest "verified / not verified" list, and a review gate (one-line "why", a bug-hunt, a prediction). From mid-project the user writes the feature request themselves. A final viva of 10 questions, with no code in front, is the real grade.

---

## 🚀 Fast Resume Prompt (Copy & Paste this at Home or Office)

When you open Antigravity / your AI assistant at home or office, simply paste this one sentence:

```text
Please check PROGRESS_TRACKER.md and continue teaching where we left off. Phase 4 React Core is complete (Topics 11 and 12 were overview only). We are in Phase 5 Next.js App Router & Vercel AI SDK (Topics 1-10 done). Project 1 OpsBoard is in progress at /Users/tagline/Documents/opsboard (M0 to M8 done and gated, final viva passed 9.5/10, not deployed yet; local repo only). Phase 6 has started: Topic 1, Node event loop. The AI writes the code and explains each concept, the user reviews, and every milestone ends with a review gate. Use the practical teacher persona (essentials only, 2 practice questions per topic).
```

---

## 🗺️ Roadmap Master Checklist

### Tier 1: Revision & Gap-Fill (Foundations)
- [x] **Phase 0: Developer Foundations & Setup** *(100% Completed)*
  - [x] How the Web Works, DNS, TCP, TLS, HTTP request/response
  - [x] REST API architecture, HTTP status codes, ports & EADDRINUSE
  - [x] CORS under the hood & why it has no HTTP status code
  - [x] HTTPS (Encryption, Integrity, Identity) & localhost exceptions
  - [x] Terminal navigation, paths (Absolute vs Relative), `chmod` permissions
  - [x] `npm` vs `npx` vs Python `venv`
  - [x] Git staging, commits, branches, merges, merge conflicts, `.gitignore`
  - [x] Secret management (`.env`, `.env.example`, `NEXT_PUBLIC_` security)
  - [x] Debugging production bugs, `PATH` variable, `git rm --cached`
- [x] **Phase 1: JavaScript Fundamentals** *(100% Completed 🎉)*
  - [x] **Topic 1:** `let`, `const`, `var`, Hoisting & Temporal Dead Zone (TDZ)
  - [x] **Topic 2:** Primitives vs References, Stack vs Heap, `NaN`, `0.1 + 0.2`, `structuredClone`
  - [x] **Topic 3:** Operators, Type Coercion, Truthy/Falsy & `||` vs `??`
  - [x] **Topic 4:** Loops & Iteration (`for...of` vs `for...in`, async `forEach` trap)
  - [x] **Topic 5:** Functions: Declarations, Expressions, Arrows, default parameters
  - [x] **Topic 6:** Arrays, Objects, `Map`, `Set`, Mutating vs Immutable methods
  - [x] **Topic 7:** Destructuring, Spread, Rest & Optional Chaining (`?.`)
  - [x] **Topic 8:** Functional Array Methods (`map`, `filter`, `reduce`, `find`, `some`, `every`)
  - [x] **Topic 9:** Callbacks, Higher-Order Functions, Closures & React Stale Closures
  - [x] **Topic 10:** The `this` Keyword, `.call()`, `.apply()`, `.bind()`, Prototypes & Classes
  - [x] **Topic 11:** Modules: ES Modules (ESM) vs CommonJS (CJS)
  - [x] **Topic 12:** Error Handling: `try/catch/finally` & Custom Error classes
  - [x] **Topic 13:** Promises, Async/Await & Promise Chaining
  - [x] **Topic 14:** The Event Loop, Call Stack, Microtasks vs Macrotasks
  - [x] **Topic 15:** Concurrency: `Promise.all`, `allSettled`, `race`, and `any`
  - [x] **Topic 16:** Fetch API, `AbortController`, Timeouts & Memory Leaks
- [x] **Phase 2: TypeScript** *(100% Completed 🎉)*
  - [x] **Topic 1:** TypeScript Mental Model (Compile-Time vs Runtime, Structural Typing & Type Inference)
  - [x] **Topic 2:** Primitive, Array, Tuple, Object & Function Types
  - [x] **Topic 3:** Interfaces vs Type Aliases; Optional (`?`) and `readonly`
  - [x] **Topic 4:** Union, Intersection, Literal Types & Discriminated Unions
  - [x] **Topic 5:** Narrowing & Type Guards (`typeof`, `instanceof`, `in`, `value is T`)
  - [x] **Topic 6:** Generics (Type parameters `<T>`, constraints `K extends keyof T`)
  - [x] **Topic 7:** Utility Types (`Partial`, `Pick`, `Omit`, `Record`, `ReturnType`, `Awaited`, etc.)
  - [x] **Topic 8:** Enums vs Object Literals (`as const`)
  - [x] **Topic 9:** `unknown`, `any`, `never`, `void` & Null Safety (`strictNullChecks`)
  - [x] **Topic 10:** Typing API Responses & The Trust Boundary (Zod)
  - [x] **Topic 11:** Typing React (Props, State, Events, Hooks)
  - [x] **Topic 12:** `tsconfig.json` & Compiler Options (`strict`, `moduleResolution`, `paths`)
- [x] **Phase 3: HTML, CSS, Browser & Web Fundamentals** *(100% Completed)*
  - [x] **Topic 1:** Box Model, Display & Document Flow
  - [x] **Topic 2:** Flexbox — One-Dimensional Layout
  - [x] **Topic 3:** CSS Grid — Two-Dimensional Layout
  - [x] **Topic 4:** Positioning — `static`, `relative`, `absolute`, `fixed`, `sticky`
  - [x] **Topic 5:** Typography, Colors & CSS Custom Properties (Variables)
  - [x] **Topic 6:** Responsive Design — Media Queries, Viewport, `rem`/`em`/`clamp`
  - [x] **Topic 7:** Responsive Navigation, Tables, Forms & Dashboards
  - [x] **Topic 8:** CSS Animations, Transitions & Transforms
  - [x] **Topic 9:** Browser Rendering Pipeline — Critical Rendering Path, Reflow vs Repaint
  - [x] **Topic 10:** Semantic HTML, Accessibility (ARIA, focus management, `alt`)
  - [x] **Topic 11:** Web Performance — LCP, CLS, INP, `defer`/`async`, lazy loading
  - [x] **Topic 12:** Browser Storage — `localStorage`, `sessionStorage`, Cookies, IndexedDB
- [x] **Phase 4: React Core & Reconciliation** *(Completed; Topics 11 and 12 overview only)*
  - [x] **Topic 1:** React Mental Model — JSX, Virtual DOM & Reconciliation
  - [x] **Topic 2:** Props, State, "State as a Snapshot" & Batching (`useState`, updater function)
  - [x] **Topic 3:** Rendering & Re-rendering Triggers, Component Purity & Strict Mode
  - [x] **Topic 4:** Side Effects & Lifecycle (`useEffect`, cleanup, dependencies, race conditions)
  - [x] **Topic 5:** `useRef` — Escape Hatches, DOM Access & Storing Mutable Values
  - [x] **Topic 6:** Memoization & Performance (`useMemo`, `useCallback`, `React.memo`, Compiler overview)
  - [x] **Topic 7:** Context API & Prop Drilling vs State Management
  - [x] **Topic 8:** Advanced Hooks & React 19 (`useTransition`, `useOptimistic`, `useActionState`, `use`)
  - [x] **Topic 9:** Custom Hooks & Logic Extraction
  - [x] **Topic 10:** Forms & Validation (Controlled vs Uncontrolled, React Hook Form / Zod)
  - [x] **Topic 11:** React Architecture, Component Composition & Patterns *(skimmed; practise in the mini project)*
  - [x] **Topic 12:** React Testing (React Testing Library & Vitest/Jest) *(overview only; practise in Project 1 and Phase 14)*

### Tier 2: Beginner to Solid (Next.js & Backend)
- [ ] **Phase 5: Next.js App Router & Vercel AI SDK** *(In Progress; Project 1: Admin Dashboard at the end)*
  - [x] **Topic 1:** Setup, Project Structure & Routing (pages, layouts, dynamic routes, navigation, loading)
  - [x] **Topic 2:** Server Components vs Client Components
  - [x] **Topic 3:** Rendering Modes (static, dynamic, streaming) & Data Fetching / Caching
  - [x] **Topic 4:** Server Actions, Forms & Mutations
  - [x] **Topic 5:** Route Handlers & When to Use a Separate Backend
  - [x] **Topic 6:** Authentication & Protected Pages
  - [x] **Topic 7:** Error Handling, `not-found`, Env Variables, Metadata/SEO, Image Optimization *(quick)*
  - [x] **Topic 8:** URL State: Pagination, Search & Filters with Query Params
  - [x] **Topic 9:** Deployment & Troubleshooting *(quick)*
  - [x] **Topic 10:** Vercel AI SDK & Streaming UI
  - [ ] **Project 1:** OpsBoard Admin Dashboard (practise Phase 4 weak spots, forms, memoization, testing) *(IN PROGRESS; repo `/Users/tagline/Documents/opsboard`)*
    - [x] **M0:** Setup (code verified; review gate passed on 2nd attempt)
    - [x] **M1:** Shell and design system (M1a app shell and M1b `components/ui`, both gated; `/dev/ui` is a dev-only preview page)
    - [x] **M2:** Mock API and schemas *(M2a schemas, status rules and seed data (`a35a9d3`); M2b orders data layer (`0cab5a4`); M2c orders API, the user wrote the request (`ffde612`); all gated. The typed HTTP client moved to Project 2 because pages read the data layer directly)*
    - [x] **M3:** Auth (cookie session, DAL, `proxy.ts`, roles) *(DONE: M3a session token, env check and login logic done and gated (`c6a20cd`); M3b login page, logout, DAL, proxy, role check and user menu done and gated (`1df7780`); M3c login rate limiting done and committed in the opsboard repo (`f19f531`) and gated)*
    - [x] **M4:** Orders list (URL-driven table) *(built from the user's request, `d342ef8`, gated)*
    - [x] **M5:** Order detail and status change
    - [x] **M6a:** Products CRUD
    - [x] **M6b:** Customers CRUD
    - [x] **M7:** Dashboard KPIs and caching
    - [ ] **M8:** Tests, accessibility, deploy *(tests and accessibility done and gated; the user chose laptop only for now, so not deployed)*
    - [ ] **Final viva:** 10 questions, no code in front
- [ ] **Phase 6: Node.js, Express, Auth, RBAC & API Architecture** *(Project 2: Order API)*
- [ ] **Phase 7: PostgreSQL & MongoDB Architecture**

### Tier 3: Taught from Scratch (AI Engineering & Cloud)
- [ ] **Phase 8 & 9: Python from Scratch & FastAPI Backend** *(Projects 3 & 4)*
- [ ] **Phase 10 & 11: AI Foundations, LLM APIs, Reasoning Models & Prompt Caching**
- [ ] **Phase 12: Production Hybrid RAG & Vector Databases** *(Project 5: AI Document Assistant)*
- [ ] **Phase 13: Agentic AI, Model Context Protocol (MCP) & LangGraph** *(Project 6: Refund Agent)*
- [ ] **Phase 14 & 15: Security, Testing, Docker & AWS Deployment**
- [ ] **Phase 16 & 17: Production AI Engineering & Capstone Portfolio** *(Project 7)*

---

## 📚 Master Consolidated Notes Index

* 📄 **Phase 0 (Developer Foundations):**
  * Markdown: [notes/phase_00_dev_foundations.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_00_dev_foundations.md)
  * Printable PDF: [Phase_00_Developer_Foundations.pdf](file:///Users/tagline/Documents/fullstack-ai-roadmap/Phase_00_Developer_Foundations.pdf)
* 📄 **Phase 1 (JavaScript Fundamentals — 16 Topics Complete):**
  * Markdown: [notes/phase_01_javascript.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_01_javascript.md)
  * Printable PDF: [Phase_01_JavaScript_Master_Handbook.pdf](file:///Users/tagline/Documents/fullstack-ai-roadmap/Phase_01_JavaScript_Master_Handbook.pdf)
* 📄 **Phase 2 (TypeScript — 12 Topics Complete):**
  * Markdown: [notes/phase_02_typescript.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_02_typescript.md)
* 📄 **Phase 3 (HTML, CSS & Browser Fundamentals — 12 Topics Complete):**
  * Markdown: [notes/phase_03_css.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_03_css.md)
* 📄 **Phase 4 (React Core & Reconciliation — 12 Topics Complete; 11 and 12 overview only):**
  * Markdown: [notes/phase_04_react.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_04_react.md)
* 📄 **Phase 5 (Next.js App Router & Vercel AI SDK — In Progress):**
  * Markdown: [notes/phase_05_nextjs.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_05_nextjs.md)
