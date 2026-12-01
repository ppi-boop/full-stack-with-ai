# Project 1: OpsBoard (Admin Dashboard)

> Project repo: `/Users/tagline/Documents/opsboard` (its own git repo; local only until pushed). Workflow: the AI writes the code and explains each concept, the user reviews; every milestone ends with a review gate. Installed versions at the start: Next.js 16.4.6, React 19.3.0, Vitest 4.1.x. Version-matched Next.js docs live in `node_modules/next/dist/docs/` (the scaffold's `AGENTS.md` says to use them).

---

# M0: Setup

### 1. Real-Time Example: a new laptop
```text
1. git clone opsboard              -> code arrives
2. npm install                     -> package.json + package-lock.json give the SAME versions everywhere
3. cp .env.example .env.local      -> .env.example lists which secrets are needed (names only)
4. npm run dev                     -> app runs on localhost:3000
5. npm run typecheck / lint / test:run / build   -> four separate checks (CI runs them separately, Phase 5 Topic 9)
```

### 2. What was done and why
1. `npx create-next-app@latest opsboard --yes` (TypeScript, ESLint, Tailwind, App Router, Turbopack; `cacheComponents: true` and `partialPrefetching: true` come on by default).
2. **`.gitignore` trap:** the scaffold ignores `.env*`, which also ignores `.env.example`. Fixed with `!.env.example`. `.env.local` stays ignored.
3. **`typecheck` = `next typegen && tsc --noEmit`.** Tested: on a fresh checkout plain `tsc` fails with `Cannot find name 'LayoutProps'`, because Next.js generates that type into `.next/` (gitignored).
4. **Vitest** set up from the Next.js docs (`vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/dom`). The `vite-tsconfig-paths` plugin was removed in favour of Vite's native `resolve.tsconfigPaths: true`. **Vitest cannot test async Server Components** (per the docs); those need E2E tests (matters for M4 and M5).
5. **`lib/utils.ts`:** `cn()` (clsx + tailwind-merge, the last Tailwind class wins) and `formatCurrency(cents)`. Money is **integer cents** everywhere; non-integers throw. Why: `0.1 + 0.2 = 0.30000000000000004` and `1.15 * 100 = 114.99999999999999`; also passing rupees (19.99) instead of cents would silently show Rs 0.20.
6. `title: { default: "OpsBoard", template: "%s | OpsBoard" }` in the root layout (Topic 7).
7. `SECURITY_CHECKLIST.md` (applied every milestone) with an honest "known gaps" list; `README.md` skeleton.

### 3. File map
* **Your code:** `app/` (pages, layout, `globals.css`), `lib/`, `tests/`, `public/`.
* **Settings:** `next.config.ts`, `tsconfig.json` (`strict`, `@/*` alias), `eslint.config.mjs`, `vitest.config.mts`.
* **Packages:** `package.json`, `package-lock.json` (exact versions; never edit by hand), `node_modules/`.
* **Docs and rules:** `README.md`, `SECURITY_CHECKLIST.md`, `AGENTS.md`.
* **Secrets and git:** `.env.example` (committed, names only), `.env.local` (never committed), `.gitignore`.
* **Generated (do not touch):** `.next/`, `next-env.d.ts`, `tsconfig.tsbuildinfo`.

### 4. Verified vs not verified (at the end of M0)
Verified by running: typecheck, lint, 5 unit tests, `npm audit` (0 vulnerabilities), production build, dev server (home 200, unknown URL 404, title "OpsBoard"). Not verified: how the page looks in a browser, Lighthouse.

### 5. Review Gate (passed on the second attempt)
* **G1** (`NEXT_PUBLIC_SESSION_SECRET=` in `.env.example`): first answer blamed `.gitignore` (wrong reason). Correct: `.env.example` SHOULD be committed (names only); the real mistake is the `NEXT_PUBLIC_` prefix, which ships the value to the browser for every visitor. Second answer correct.
* **G2** (why plain `tsc` fails on a fresh clone): not understood the first time. Explained with the missing generated type (`LayoutProps`, made by Next.js into the gitignored `.next/`). Second answer gave the cause (`.next` is not in git) but not the consequence (`tsc` cannot find the type, so `typegen` runs first).
* **G3** (why integer cents): first answer "saves memory" was wrong (JS numbers are all 64-bit floats). Correct: exact arithmetic and a loud error on a rupees/cents mix-up. Second answer: exact, correct calculations.

---
