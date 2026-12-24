# Full-Stack to AI Engineer — Progress Tracker

> **Purpose:** Use this file to seamlessly switch between working at the **Office** and at **Home**. Whenever you start a session in a new location, tell the AI to check this file and continue from where you left off.

---

## 📍 Current Status

* **Current Active Phase:** **Short PostgreSQL block (Phase 7: JOIN, GROUP BY, indexes and `EXPLAIN`), 23 to 28 December; then Corrected Plan Step 2: Python and FastAPI from 29 December.** Step 1 (publishing the two projects) was dropped by the user on 2026-12-23.
* **Current Progress:** **Phases 0 to 6 complete** (overview only: Phase 4 Topics 11-12; Phase 6 file uploads, WebSockets/SSE and queues). **Project 1 (OpsBoard) built and gated, final viva 9.5/10. Project 2 (order-api) finished 2026-12-21, 291 tests. Both projects are local only: no GitHub remote, no live link.**
* **Last Completed Topic:** **Project 2 (order-api), last milestone and review gate, 2026-12-21** (notes in `notes/project_02_order_api.md`). Then a market review of the whole roadmap on 2026-12-22 (report in `reports/Fullstack AI roadmap market review.md`, easy Hinglish PDF in `reports/Roadmap review aur sahi path.pdf`). Then a secrets check of both project repos (2026-12-22 and 23), just before the user dropped publishing.
* **Next Topic to Resume:** ➡️ **PostgreSQL from the start (Step 1b), Topic 5: indexes and `EXPLAIN`** (Topics 1 to 4 done; Topic 4 GROUP BY finished 2026-12-24, `practice/phase_07/04_group_by.sql`). On 2026-12-23 the user asked to restart PostgreSQL from the beginning ("vps se start karo postgres"). Order: (1) SELECT; (2) INSERT, UPDATE, DELETE; (3) JOIN (`03_joins.sql`, taught once on 2026-12-22, its checks were never answered); (4) GROUP BY and totals; (5) indexes and `EXPLAIN`. Compare each with MongoDB. **Then Python Topic 1** (prepared: `practice/python/01_basics.py`, `notes/phase_08_python.md`), around 29 December.
* **Publishing (Step 1) dropped on 2026-12-23; facts kept for later:** OpsBoard and order-api stay local, and nothing is pushed anywhere (this roadmap repo included) until the user asks. Local roadmap commits therefore do not reach the home laptop until a push. If the projects are ever published: the secrets check of both histories was clean (no `.env` ever committed, real secret values in 0 commits); they go to the user's GitHub account `ppi-boop`, commits keep the current name and email (GitHub already links it to `ppi-boop`); push over HTTPS with the `ppi-boop` login saved on the office Mac, never with the other people's keys in `~/.ssh`; before deploying OpsBoard, give admin and manager their own passwords (the README prints one password for all three demo accounts). This roadmap repo is public at `ppi-boop/full-stack-with-ai`; the user said its visibility can stay as it is.
* **History and setup notes (kept from earlier sessions; where they describe a plan, the Corrected Plan below replaces it):** Phase 6 concept topics 1 to 17 are done; **Project 2 (Business Order Management API)** is in repo `/Users/tagline/Documents/order-api` (own git, **local only**). **M0 (skeleton) is built and committed; its review gate is pending.** **Shortcut accepted 2026-12-16** (job hunting from end February 2027); **replaced on 2026-12-22 by the Corrected Plan below.** Small Project 2: M1 PostgreSQL, M2 register/login/token (no refresh rotation), M3 roles (admin, staff) with products, M4 orders and stock in one transaction, M5 pagination and filters, login rate limit, CORS, README. Dropped: customer login, customers CRUD (seeded data only), refresh rotation. Old target dates (superseded): Project 2 by end of December; Postgres and pgvector basics to 10 January; TypeScript RAG flagship to 10 February; then deploy, GitHub and interview prep; Python later. Database: an existing PostgreSQL 18 (EDB installer, port 5432, postgres password forgotten, left untouched) is on this Intel macOS 12 laptop, and Homebrew has no bottle for it. Project 2 uses its own private server instead: `npm run db:setup/start/stop/status` in order-api, data in `~/.order-api`, port 5433, app login `order_api` (not a superuser), databases `order_api_dev` and `order_api_test`. Committed as M1 prep; **M1 is built and committed in order-api (pool, SQL migrations, users table, withTransaction, DB health check, 39 tests against a real test database); the M0 and M1 review gate was answered 2 of 4 (the two misses, request id and `pool.query` inside a transaction, were explained and demonstrated); notes in `notes/project_02_order_api.md`. The user's doubts about migrations, tables, the pool and request ids were answered (migration files are never edited once run; add a new file with ALTER TABLE; `npm run migrate` is separate from `npm run dev`; the user knows some MongoDB, so compare with it). **M2 (register, login, token) is built and committed in order-api (commit `f68a6e3`, 100 tests, 16 deliberate breaks each caught); its review gate was answered (2 clear misses, token signature and the `is_active` check, both explained with demos; notes in `notes/project_02_order_api.md`). **M3 (roles and products) is built and committed in order-api (commit `987766f`, 159 tests, 20 deliberate breaks each caught; first admin via `npm run create-admin`); its review gate was answered (notes in `notes/project_02_order_api.md`). **M4 (customers, orders and stock in one transaction) is built and committed in order-api (commit `a8cdc59`, 198 tests; 20 parallel real requests for 5 units gave 5 orders and 15 refusals); its review gate was answered (the `pool` inside a transaction gap from M1 is now understood, shown with a real hang). **The last milestone (pages and filters, rate limits, CORS, README, checklist) is built and committed in order-api (commit `1c27caa`, 291 tests; real server checked for CORS, pagination and a login lockout); its review gate was answered. **Project 2 is finished on 2026-12-21 (local only, not deployed).** Next: see the Corrected Plan below (the old order, pgvector basics and then a TypeScript RAG project, is superseded).** The order-api DB password was shown once in a tool error and was rotated.** The user asked for a plain-language explanation of PostgreSQL first (what it is, why it is preferred, local setup vs production) and was given one; their weak spot: confused local `db:setup` with production (production = managed PostgreSQL + a different DATABASE_URL + migrations). For the pgvector week, remember pgvector is not bundled with this PostgreSQL and may need building from source.** Topics 1 to 17 are done (event loop, routes, middleware, validation, errors, password hashing, login token, roles, REST design, API tests, project organization, rate limiting, environment settings, logging, CORS, security headers, Next.js alone vs a separate backend); notes in `notes/phase_06_node.md`. Still to cover before Project 2 (suggested order): none left except the security headers topic; overview only for file uploads, WebSockets/SSE and queues. Recheck in Project 2: test the state and not only the status code; why each test starts from fresh data. The user chose Phase 6 after Project 1 (final viva 9.5/10); they asked for a walkthrough of the project's routing and files first, done. Revise: Redux state is also lost on refresh. Deployment later, when the user asks: fix the shared demo password first (see opsboard README, "Before deploying"). The user writes each feature request first.** Recheck: open limitation from M4 (return to the filtered page after login, via an allow list); thinking like an attacker throughout. (M0 to M8 are done and gated, deployment pending. The opsboard repo now has `CLAUDE.md` with the non-expiring rules. GitHub repo for opsboard: the user said later. Reusable rules kit: `ai-rules-kit/` in this repo (copy it into any new project; see its README).) Project repo: `/Users/tagline/Documents/opsboard` (its own git repo, **local only, no remote yet**, so it is not available on another machine until it is pushed). Practise the Phase 4 and Phase 5 weak spots below there. Note: the roadmap's AI SDK snippet in `parts/p02_phases4-5_project1.md` shows the older API; use Topic 10 in `notes/phase_05_nextjs.md` (current docs, read 2026-12-01) instead. (Optional warm-up of rewriting `useLocalStorage` / `useDebounce` from memory was skipped by choice; reference code is in the Phase 4 Topic 9 notes.) Recheck in Project 1: only `(parentheses)` folders vanish from the URL.
* **Weak spots to revisit:** (1) "Stale snapshot / closures" improved: predicted the stale `useCallback` correctly in Topic 6. (2) "A new reference every render defeats `React.memo`" was not solved in Topic 6 (V1). Seen again in Topic 7 (C2): fixed by moving state down; and Topic 8 (A2: `use(fetch())` in render, not self-solved, same root cause: side effect + new reference in render). Recheck in the mini React project. (3) Phase 5: answers are correct but come without a one-line "why" (Topics 3-5; started giving reasons in Topic 6, keep it up); interviews ask for the reason, so practise adding it. Also in Topic 4 the unvalidated `id` / ownership check (IDOR) was missed in the bug-hunt; recheck in Project 1. (4) Topic 5: a "Delete order" button was first answered as a Server Component call; rule is reading = Server Component, changing data from a click = Server Action. Webhooks have no logged-in user: verify the signature, not a user session. (5) Topic 6: the first many-terms lesson did not land ("nothing understood"); the one-idea-at-a-time wristband version worked. Slips to recheck in Project 1: for an unprotected `/api` route he proposed extending the proxy matcher instead of adding `verifySession()` inside the Route Handler, and he did not state the server-side fix for UI-only role hiding. Rule: the real auth check lives next to the data (page, Server Action, Route Handler); `proxy.ts` is only a quick guard. (10) Project 1 M1b: J1 (a typeless `<button>` submits its form) was not stated in his own words even after a demo, so recheck in M3 (login form with a show-password button); J2 (Link vs button in Pagination, URL state) was explained but not re-asked, so recheck in M4. (11) Project 1 M2a: thinking like an attacker is the recurring gap: K3 (a client-sent `from` status), Topic 4 (unvalidated `id`), Topic 6 (extend the proxy instead of checking in the handler). Before accepting any client-supplied field, ask "what if this is a lie?". K2 and K4 needed a demo before they landed. (12) Project 1 M3a: token expiry and logout needed demos; first answer was that a stolen token stops working at logout (it works until `exp`). Recheck at M3b logout. (13) Project 1 M3b: open redirect needed a clickable demo; recheck how to allow a safe return page (allow list). (14) Project 1 M2c: 409 (the current state refuses it) was answered as 422 (invalid value), swapped again in the M5 gate, correct after a courier-counter story, recheck in the final viva; CSRF only landed after restarting with one everyday story and no code, recheck in the final viva. (15) Project 1 M6a: mass assignment (saving every field a client sends) was "don't know", clear after the clerk story; same attacker-thinking gap as (11), recheck in the final viva. 409 vs 422 was answered correctly here. (16) Project 1 M6b: search as a leak channel needed the receptionist story; hiding with CSS and keeping server validation were answered correctly from the attacker's side. Recheck search leaks in the final viva. (17) Project 1 M7: what a cache returns after a change without `updateTag`, and why a role-only value must not be in a shared cache, needed a second try; recheck in the final viva. (6) Topic 7: the `<img>` answer was partial: the real problem is layout shift (CLS) because no space is reserved, and the fix is `next/image` with `width`/`height`. Also a leaked `NEXT_PUBLIC_` secret must be rotated, not just renamed. One-line reasons were missing again in V1 (present in V2). (7) Topic 8: W2(b) said a `useState` filter would survive a refresh; wrong, state lives in browser memory and resets on refresh, only URL state survives (the fix in (c), "put the filter in the URL params", was right). The reason for resetting `page` to 1 on a filter change was not written. (8) Topic 9: X2 skipped the "find waterfalls (sequential awaits)" step, the most common cause of slow pages (he got the same idea right in Topic 3 R2); X1 did not mention reading the Vercel build/runtime logs first (read the real error before guessing). (9) Topic 10: both answers correct (key leak + someone else running up the bill; Stop saves tokens); Y2 did not name the mechanism (`stop()` aborts the request via `AbortController`). Check the current AI SDK docs before building the chat in Project 1.
* **Planned:** The standalone mini React project was skipped. Fold it into **Project 1 (Admin Dashboard)** in Phase 5: practise hooks, memoization, forms (RHF + Zod), composition, error boundaries and testing (RTL + Vitest) there.
* **Teaching Persona Active:** Direct and honest teacher, but practical (changed at Phase 4 Topic 2). Explain with a simple real-time example first (what happens step by step when a user opens a page, using everyday analogies), then only the essentials: a short definition, one code example, common mistakes, and 2 practice questions per topic (about 30-45 min). Deep internals go in an optional "Later" section, not the main lesson. Target: finish Phase 4 in 2-3 weeks and start a small real React project around Topic 6-7. **Project workflow (agreed 2026-12-01):** the AI writes the code and explains each concept as it appears (real-time example first); the user reviews. Code quality is senior-level and security-first (see `SECURITY_CHECKLIST.md` in the project). Every milestone ends with: checks run (typecheck, lint, tests, build), an honest "verified / not verified" list, and a review gate (one-line "why", a bug-hunt, a prediction). From mid-project the user writes the feature request themselves. A final viva of 10 questions, with no code in front, is the real grade.

---

## 🧭 Corrected Plan (decided 2026-12-22)

**Why the plan changed:** A market review on 2026-12-22 found four problems: AI work came after the job hunt, nothing was public, the AI wrote all the project code, and Python had been pushed to after the hunt. Full report: `reports/Fullstack AI roadmap market review.md`. Easy Hinglish PDF: `reports/Roadmap review aur sahi path.pdf`.

**The user's decision (2026-12-22): Python and FastAPI come before the job hunt.** The review data supports this for AI roles: Python is named in 78% of Indian AI-titled postings (and in 30% of full-stack postings). This replaces the 2026-12-16 shortcut (TypeScript RAG flagship, Python later). The flagship now has a FastAPI backend and a Next.js frontend.

**Second decision (2026-12-22): generative AI, RAG and agentic AI all come before the interviews.** Generative AI and RAG were already in Step 3. The new part is agentic AI, which moves in from March to May. The review data supports it: agents are named in 77% of Indian AI-titled postings and RAG in 55%. So the flagship is now built in three parts (3a, 3b, 3c), and all three finish by 22 February, before the first applications go out.

**Time budget:** 22 December 2026 to 28 February 2027 is about 10 weeks, so 80 to 100 hours at 8 to 10 hours a week. The job hunt starts at the end of February 2027.

| Step | Dates | Hours | Work | Done when |
|---|---|---|---|---|
| 1 | 22–28 Dec 2026 | 8–10 | **Dropped on 2026-12-23 by the user (see the checklist below).** Original plan: **Publish Projects 1 and 2.** Secrets check of code and git history first (OpsBoard: fix the shared demo password, see its README "Before deploying"). Push both to GitHub. README for each: what it does, how to run it, security decisions, what you would change. Deploy both. Record a 3-minute demo of each. Add links to CV and LinkedIn. | Two repositories, two live links, two short videos |
| 1b | 23–28 Dec 2026 | 6–8 | **Short PostgreSQL block, from the start** (added 2026-12-23, because the user asked to continue PostgreSQL and then to restart it from the beginning). Topic 1 SELECT, WHERE, ORDER BY, LIMIT; Topic 2 INSERT, UPDATE, DELETE; Topic 3 JOIN (INNER vs LEFT); Topic 4 GROUP BY and totals; Topic 5 indexes and `EXPLAIN`. Practice database `sql_practice`, files in `practice/phase_07/`. Compare with MongoDB. pgvector stays in Step 3b; SQLAlchemy and Alembic stay in Step 2 week 3. | The user writes a JOIN and a GROUP BY by hand and can say why a query is slow from its `EXPLAIN` |
| 2 | 29 Dec 2026 – 18 Jan 2027 | 25–30 | **Python from scratch and FastAPI.** Week 1: Python core for a JavaScript developer (types, lists, dicts, sets, comprehensions, functions, classes and dataclasses, exceptions, modules, virtual environments with uv, type hints, pytest). Week 2: async, HTTP calls, then FastAPI (routes, Pydantic models, dependencies, settings, error handling, OpenAPI docs). Week 3: FastAPI with PostgreSQL (SQLAlchemy 2.0, one Alembic migration), login and per-user access, pytest API tests. The Week 3 work is the backend skeleton of the flagship, and it is deployed. Teach every topic by comparing with JavaScript. | A deployed FastAPI skeleton with login, a users table and tests. The user can write small Python functions by hand, without AI |
| 3a | 19–25 Jan 2027 | 8–10 | **Generative AI (flagship part 1).** How a model works in practice: tokens, context window, why answers vary, made-up answers, cost per token. One current model API called from Python. System prompt and clear instructions. Structured output checked with Pydantic. Streaming to the Next.js page. One tool call. Timeouts and retries for rate limits. Cost and response time logged for every call. Flagship: FastAPI backend + Next.js frontend, in a new domain (not orders). | A deployed chat endpoint that streams, returns checked structured output and logs cost |
| 3b | 26 Jan – 8 Feb 2027 | 16–18 | **RAG (flagship part 2).** Embeddings and chunking. pgvector on the same PostgreSQL. Search given to the model as a tool, not one fixed pipeline. Citations. Per-user document access. A small eval set run by pytest in GitHub Actions on every change. One test that tries to read another user's document. | Live demo that answers from uploaded documents with citations. Eval score in the README |
| 3c | 9–22 Feb 2027 | 16–18 | **Agentic AI (flagship part 3).** An agent loop written by hand, no framework: the model chooses tools over several steps. Two or three tools: search, one read tool, one action that changes data. A step limit and a cost limit. Human approval before the action that changes data. An audit log of every tool call. Agent evals: right tool, right final answer, stops when it should. Tracing of each step. One prompt-injection test through a document. Last, and first to cut: one small MCP server (current spec) that exposes two of the flagship's tools. LangGraph at concept level only: what it adds and when to pick it. | Live agent demo. README with eval score, cost, speed and known failures. A 5-minute recorded walk-through |
| 4 | 23–28 Feb 2027, then March | 8–10 | **Interview prep and first applications.** Six spoken stories about the projects (the recorded walk-throughs from each milestone are the first drafts). One mock interview with a person. Short spoken answers to the common questions on generative AI, RAG and agents. Target list across Surat and Ahmedabad product companies, metro startups and India-remote roles. First applications this week. The second mock interview and more practice continue in the first two weeks of March, alongside applying. | CV and LinkedIn updated with links. First applications sent |

- [~] Step 1: **dropped on 2026-12-23 by the user's decision** ("abhi kahi push mat karo... abhi learning pe dhyan dete hain"). Projects 1 and 2 stay local; no push anywhere until the user asks. The portfolio will be the 1-2 new projects with an AI agent and FastAPI (the Step 3 flagship). Done before the drop: secrets check of both repos (clean).
- [ ] Step 1b: short PostgreSQL block from the start (SELECT; INSERT, UPDATE, DELETE; JOIN; GROUP BY; indexes and `EXPLAIN`)
- [ ] Step 2: Python and FastAPI, deployed backend skeleton
- [ ] Step 3a: generative AI, deployed chat endpoint
- [ ] Step 3b: RAG live with citations and evals
- [ ] Step 3c: agent live with approval, step limit and agent evals
- [ ] Step 4: first applications sent, interview prep continuing in March

**Honest cost of these choices:** the plan now needs 81 to 96 hours out of 80 to 100, so there is no spare week. Python from zero, FastAPI, generative AI, RAG and agents in about 90 hours means one working, explainable build for each topic, not depth. Interview prep before the first applications drops from two weeks to one, and the rest continues in March. If a week slips, cut in this order: the MCP server (keep it at concept level), then reranking, UI polish and extra document types (keep plain text or PDF only). Never cut these: deployment, evals, the user's own debugging time, and the agent's step limit and human approval. If the plan slips by more than a week, move the first applications by up to two weeks. Do not start the hunt with a flagship that is not deployed.

**Working method for every milestone** (recommended in the review; it adds to the 2026-12-01 project workflow, where the AI writes the code and explains it):
- [ ] The user writes one core piece by hand first. In the Python weeks: small exercises by hand in every session.
- [ ] The user changes or breaks one thing and fixes it without AI.
- [ ] One hour a week of debugging with no AI.
- [ ] A 5-minute spoken walk-through in English, recorded.
- [ ] An "attacker pass": list how the feature could be abused (this is the recurring weak spot).
- [ ] A short log of AI mistakes the user caught.

**After the job hunt starts:**
- **March to May 2027:** apply every week. Go deeper in FastAPI (Alembic, background tasks, async database access, tests the user can explain). Second mock interview in the first two weeks. Go deeper in agents: rebuild the flagship's loop in LangGraph, an MCP server on the current spec with auth, and connect an agent to the order API (the handbook's Project 6). Add Docker and one cloud deployment.
- **From June 2027:** long-running agents (queues, retries), evals built from real traces, agent security. Kubernetes and fine-tuning only when a job asks. System design near three years of experience.
- **Outside the study plan:** ask the current employer for AI feature work or client-facing work. Paid experience counts more than a fourth study project.

**Changed from the handbook:** MongoDB re-study is skipped. Projects 3 and 4 are not separate portfolio projects; Python and FastAPI are learned through exercises and the flagship backend. Deep reranking, heavy DSA and system design wait. Handbook model names are dated (Claude 3.7, o1, o3-mini are retired), so check the current official docs before every AI topic.

**FDE (Forward Deployed Engineer):** a later target, realistic at about 2 to 4 years of experience with client-facing delivery. It uses this same path plus: client calls and one delivery owned end to end at work, one project for a real outside user, and regular practice explaining work aloud in English.

---

## 🚀 Fast Resume Prompt (Copy & Paste this at Home or Office)

When you open Antigravity / your AI assistant at home or office, simply paste this one sentence:

```text
Please check PROGRESS_TRACKER.md and continue where we left off. Phases 0 to 6 are done. Project 1 (OpsBoard) and Project 2 (order-api) are finished and stay local: publishing was dropped on 2026-12-23, and nothing is pushed anywhere until I ask. Path: (1b) a short PostgreSQL block, 23 to 28 Dec: JOIN, GROUP BY, indexes and EXPLAIN on the sql_practice database; (2) Python from scratch and FastAPI, 29 Dec to 18 Jan; (3) the AI flagship with a FastAPI backend and a Next.js frontend, in three parts: 3a generative AI (19 to 25 Jan), 3b RAG with pgvector (26 Jan to 8 Feb), 3c agentic AI with a hand-written agent loop (9 to 22 Feb); (4) interview prep and first applications (23 to 28 Feb, continuing in March). The AI writes the code and explains each concept, I review, and I write small pieces by hand. Teach in Hinglish with a real example first, essentials only, 2 checks per topic; compare SQL with MongoDB and Python with JavaScript.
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
- [x] **Phase 5: Next.js App Router & Vercel AI SDK** *(Topics 1-10 done; Project 1 built; local only, publishing dropped on 2026-12-23)*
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
  - [ ] **Project 1:** OpsBoard Admin Dashboard (practise Phase 4 weak spots, forms, memoization, testing) *(built and gated, final viva 9.5/10; local only, publishing dropped on 2026-12-23; repo `/Users/tagline/Documents/opsboard`)*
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
    - [x] **Final viva:** 10 questions, no code in front *(9.5/10)*
- [x] **Phase 6: Node.js, Express, Auth, RBAC & API Architecture** *(Topics 1-17 done; file uploads, WebSockets/SSE and queues overview only)*
  - [ ] **Project 2:** Business Order Management API *(finished 2026-12-21, 291 tests, all gates answered; local only, publishing dropped on 2026-12-23; repo `/Users/tagline/Documents/order-api`)*
- [ ] **Phase 7: PostgreSQL & MongoDB Architecture** *(IN PROGRESS: short block, Corrected Plan Step 1b, 23 to 28 Dec. Already used in Project 2: migrations, transactions, connection pool. pgvector comes in Step 3b; MongoDB re-study skipped, compared along the way)*
  - [x] **Topic 1:** Reading data: table, row, column, `SELECT`, `WHERE`, `ORDER BY`, `LIMIT` (MongoDB `find`, `sort`, `limit`) *(taught 2026-12-23; `practice/phase_07/01_select.sql`)*
  - [x] **Topic 2:** Changing data: `INSERT`, `UPDATE`, `DELETE`, and why `UPDATE` without `WHERE` is dangerous (MongoDB `insertOne`, `updateMany`)
  - [x] **Topic 3:** JOIN, INNER vs LEFT, finding rows with no match *(done 2026-12-24; `practice/phase_07/03_joins.sql`)*
  - [x] **Topic 4:** GROUP BY, COUNT, SUM, HAVING (MongoDB `$group`) *(done 2026-12-24; `practice/phase_07/04_group_by.sql`)*
  - [ ] **Topic 5:** Indexes and `EXPLAIN`: why a query is slow (MongoDB `COLLSCAN` vs `IXSCAN`)

### Tier 3: Taught from Scratch (AI Engineering & Cloud)
> **Order changed on 2026-12-22.** Follow the Corrected Plan above: Python and FastAPI first, then the AI flagship in three parts (generative AI, RAG, agentic AI), all before the job hunt.
- [ ] **Phase 8 & 9: Python from Scratch & FastAPI Backend** *(NEXT after the PostgreSQL block: Corrected Plan Step 2, 29 Dec to 18 Jan; Topic 1 already prepared in `notes/phase_08_python.md`; Projects 3 and 4 are replaced by exercises and the flagship backend)*
- [ ] **Phase 10 & 11: AI Foundations, LLM APIs, Reasoning Models & Prompt Caching** *(Corrected Plan Step 3a, 19 to 25 Jan; check current docs, the handbook's model names are dated)*
- [ ] **Phase 12: Production Hybrid RAG & Vector Databases** *(Corrected Plan Step 3b, 26 Jan to 8 Feb: the flagship, FastAPI + Next.js, search as a tool; deep reranking waits)*
- [ ] **Phase 13: Agentic AI, Model Context Protocol (MCP) & LangGraph** *(Corrected Plan Step 3c, 9 to 22 Feb: hand-written agent loop in the flagship, human approval, agent evals, a small MCP server; LangGraph at concept level before the hunt. Hands-on LangGraph and Project 6, the Refund Agent on the order API, come March to May 2027)*
- [ ] **Phase 14 & 15: Security, Testing, Docker & AWS Deployment** *(security is an "attacker pass" in every milestone now; simple deployment starts in Step 2 with the FastAPI skeleton; Docker and one cloud after the hunt starts)*
- [ ] **Phase 16 & 17: Production AI Engineering & Capstone Portfolio** *(Project 7; evals, tracing and cost are pulled forward into the flagship; interview practice is Step 4; heavy DSA and system design wait)*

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
* 📄 **Phase 5 (Next.js App Router & Vercel AI SDK — Complete):**
  * Markdown: [notes/phase_05_nextjs.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_05_nextjs.md)
* 📄 **Phase 6 (Node.js and Express):** [notes/phase_06_node.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_06_node.md)
* 📄 **Projects 1 and 2:** [notes/project_01_opsboard.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/project_01_opsboard.md), [notes/project_02_order_api.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/project_02_order_api.md)
* 📄 **Phase 7 (PostgreSQL, in progress):** practice files in `practice/phase_07/` (run `./psql.sh -f 01_select.sql`; the database runs with `npm run db:start` in order-api)
* 📄 **Phase 8 (Python, prepared):** [notes/phase_08_python.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/notes/phase_08_python.md), practice in `practice/python/`
* 📄 **Market review and Corrected Plan (2026-12-22):**
  * Full report with sources: [reports/Fullstack AI roadmap market review.md](file:///Users/tagline/Documents/fullstack-ai-roadmap/reports/Fullstack%20AI%20roadmap%20market%20review.md)
  * Easy Hinglish PDF: [reports/Roadmap review aur sahi path.pdf](file:///Users/tagline/Documents/fullstack-ai-roadmap/reports/Roadmap%20review%20aur%20sahi%20path.pdf)
