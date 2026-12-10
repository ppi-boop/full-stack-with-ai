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

# M1a: App Shell (sidebar, header, mobile menu)

Commit `afac7df` in the opsboard repo.

### 1. Real-Time Example
```text
 DESKTOP (1280px)                                MOBILE (360px)
 +----------+-------------------------+         +------------------------------+
 | OpsBoard | (header, empty)         |         | [Menu] OpsBoard              |
 | Dashboard|-------------------------|         |------------------------------|
 |[Orders]  | Orders                  |         | Orders                       |
 | Customers| (page content)          |         | (page content)               |
 | Products |                         |         |  "Menu" opens a drawer       |
 +----------+-------------------------+         +------------------------------+
```
One shell (`app/(app)/layout.tsx`) for both; the screen size decides sidebar or drawer.

### 2. Concepts (all appear in the code)
* **Route group `(app)`**: the folder name is not in the URL (`/orders`, not `/app/orders`). Dashboard pages share one shell; login will live in a separate `(auth)` group with no shell.
* **Server/Client split**: only `NavLinks` (`usePathname`) and `MobileNav` (`useRef`, `onClick`, `dialog.showModal()`) are `"use client"`. `Sidebar`, `Header`, `PageHeader` and the pages are Server Components.
* **`NavList` has no hooks**, so it renders from the server (as the Suspense fallback) and from the client. `NavLinks` only reads `usePathname()` and hands it down.
* **`<Suspense>` around the nav links.** With Cache Components, `usePathname()` suspends on a dynamic route (`/orders/[id]`), because the URL is unknown at build time. Tested: with Suspense the route builds as `◐ (Partial Prerender)`; **without it the build fails** with "Next.js encountered URL data `usePathname()` in a Client Component outside of `<Suspense>`" (fixes offered: wrap in Suspense, or `export const instant = false`, which makes the route blocking). The fallback is `<NavList />` (the same links, no highlight) so the sidebar is never empty.
* **Native `<dialog>` drawer with a `ref`.** `showModal()` is a method (not a prop) that gives the backdrop, focus trap and Escape for free. `<dialog open>` is non-modal (no backdrop, no focus lock). With `useState` only, you would lose those or need an `onClose` handler to keep state in sync when Escape closes it. `useRef` here is the imperative use from Phase 4 Topic 5.
* **`isActive()`**: `startsWith(href + "/")` so `/orders` does not match `/orders-archive` (4 tests).
* **Accessibility:** skip link, `aria-current="page"`, `<nav aria-label>`, `min-w-0` so a wide table scrolls inside `<main>`.
* Small things: `/` redirects to `/dashboard`; `title.template` gives "Orders | OpsBoard"; the scaffold's `font-family: Arial` was overriding Geist and was removed.

### 3. Verified vs not verified
Verified by running: typecheck, lint, 12 tests, production build (6 static routes). Verified in a real browser (Playwright): 360px has no horizontal scroll; Menu opens the drawer and focus lands on "Close"; clicking "Orders" closes it and navigates; Escape closes it and focus returns to "Menu"; at 1280px the sidebar shows, "Menu" hides and "Orders" is highlighted. Not verified: dark mode, Safari/Firefox, a screen reader. `dialog` cannot be unit-tested in jsdom (E2E later).

### 4. Review Gate (passed)
* **H1** (why `NavLinks` and `MobileNav` are client components): concept right (hooks need the browser) but he said `MobileNav` uses `usePathname`; it actually uses `useRef`, `onClick` and `showModal()`. Retry R2 correct: `useRef` and `onClick`.
* **H2** (`startsWith` without `/`): correct, `/orders` would match `/orders-archive`.
* **H3** (remove Suspense, then build `/orders/[id]`): "don't know". Ran the experiment (above). Retry R1 correct: the build fails, and the fallback is `NavList` so all links show until the URL is known.
* **Doubts asked:** "what does the Suspense snippet do" (explained with the build-time timeline and the printed-menu/today's-special analogy); "why a `ref` for the dialog instead of `useState`" (explained, see the dialog bullet).

---

# M1b: UI Primitives

Commits `1779e37` (components) and `ed81d20` (`/dev/ui` preview) in the opsboard repo. Built: `Button`, `Input`, `Select`, `Badge`, `Skeleton`, `Table` (+ `Th`, `Td`), `Pagination` in `components/ui/`.

### 1. Real-Time Example: where they will be used
```text
 [Search orders........] [All statuses v]        Input, Select          (M4)
 +--------+----------+-----------+--------+
 | Number | Customer | Status    | Total  |        Table, Th, Td, Badge
 +--------+----------+-----------+--------+
 [Previous]      Page 2 of 5       [Next]         Pagination (URL state, Topic 8)
 While loading: grey bars                         Skeleton
 Save / Delete                                    Button (primary / danger)
```

### 2. Concepts
1. **`Button` defaults to `type="button"`.** In an HTML form a `<button>` with no type is a submit button. Demo (jsdom): a typeless "Show password" button submitted the form; `type="button"` did not. Real submit buttons write `type="submit"`.
2. **Variants and sizes are lookup objects** (`variants[variant]`), not nested ternaries.
3. **`buttonClasses()`** lets a `<Link>` look like a button (Pagination uses it).
4. **React 19: no `forwardRef`**; `ref` is a normal prop. `ComponentProps<"button">` brings every native prop.
5. **`className` override** works through `cn()` (tailwind-merge): `px-8` beats `px-4` (tested).
6. **`aria-invalid` drives the red border**, and tells screen readers the field is wrong.
7. **`Badge` has text, not only colour.** Colour is a hint, never the only signal.
8. **`Skeleton` is `aria-hidden`** and stops pulsing under `prefers-reduced-motion`.
9. **`Table` scrolls inside its own box.** The wrapper has `role="region"`, `aria-label` and `tabIndex={0}`; `Th` has `scope="col"`. Keyboard-only users can only reach the hidden right-hand columns if the box is focusable.
10. **`Pagination` uses links, not buttons** (Topic 8): the page lives in the URL, so refresh, back and sharing work, it works without JavaScript, and "open in new tab" works. `buildHref` keeps the other params. At the first or last page it shows a disabled label, not a dead link.
* **Not built on purpose:** `Dialog` and a `Field` (label + error) component. They arrive with M3 and M6 when they are first used.

### 3. `/dev/ui` preview page
The components were not on any page, so nothing showed in the browser. `app/(app)/dev/ui/page.tsx` shows every primitive (like a tiny Storybook). It calls `notFound()` when `NODE_ENV === "production"`. Tested: production build serves it as 404 (and `/orders` as 200); dev serves it as 200.

### 4. Verified vs not verified
Verified by running: typecheck, lint, 21 tests (9 new), production build, `npm audit` (0 vulnerabilities), and a real browser at 360px (table scrolls in its box, invalid border, badges, pagination). Gotcha found: deleting a route after the dev server ran left stale types in `.next/dev/types` and `typecheck` failed; deleting `.next` fixed it (a cache problem, not a code bug). Not verified: dark mode, keyboard-scrolling the table (only attributes were checked), contrast ratios with a tool.

### 5. Review Gate (passed, with weak spots)
* **J1** (why default `type="button"`): first answer "I don't understand what 'without type' means"; after the demo the second answer ("a button is for hide/show/calculate tasks") described what such buttons do but **did not state the reason in his own words** (a typeless button submits its form). **Recheck in M3**: the login form will have a show-password button.
* **J2** (why `<Link>` and not `<button onClick>` in Pagination): "don't know". Explained (URL state: refresh, back, share, no-JS). **Not re-asked; recheck in M4** when pagination is wired to the orders table.
* **J3** (remove `tabIndex={0}` from the Table wrapper): first answer "for scrolling" (partial); second answer correct: keyboard-only users cannot scroll the table.
* **Doubts asked:** "where do the buttons show in the UI?" (they were on no page; fixed with `/dev/ui`); "can we keep our rules in a file for every future project?" (yes: `CLAUDE.md`, `.claude/rules/`, imports, user-level files; see the next section).

---

# Rules file for future projects (`CLAUDE.md`)

* **Idea (the user's):** keep the rules and security lessons in a file that every future project includes, so whoever writes the code follows them.
* **How Claude Code supports it** (from a docs-reading agent; not read by me directly): `CLAUDE.md` in the project root; `.claude/rules/*.md` for several files (optionally scoped with `paths:` frontmatter); `@file` imports inside `CLAUDE.md`; user-level `~/.claude/CLAUDE.md` and `~/.claude/rules/` for all projects; plugins for sharing. If a `CLAUDE.md` exists, `AGENTS.md` is only read when imported with `@AGENTS.md`. The docs suggest keeping `CLAUDE.md` under about 200 lines.
* **Honest limit:** `CLAUDE.md` is context, not enforcement. Real enforcement comes from tests, lint, CI and hooks. The rules file reminds the AI; it cannot force it.
* **The user's refinement:** put only rules that do not expire (HTML standards, accessibility, security principles) in the file. Version-specific API details are not copied in; the file points to the installed version's docs and says the docs win.
* **Done (v1):** `CLAUDE.md` in the opsboard repo with only rules that do not expire.
* **Made reusable (the user asked to copy the same files into any future project):** `ai-rules-kit/` in the roadmap repo is the master copy: `CLAUDE.md` (generic, same in every project, with a "Project-specific notes" section to fill in), `.claude/rules/` with **one folder per technology** (`security/`, `data/` and `testing/` always load; `web/`, `typescript/`, `react/` and `nextjs/` are scoped with `paths:` to matching files), a generic `SECURITY_CHECKLIST.md` template, and a `README.md` with the install commands. The user asked for per-technology folders and for this to be done before M2a. Folders for Node/Express, databases, Python/FastAPI and AI/LLM are added only when those technologies are learned and used, not guessed in advance. The kit contains no project-specific words (checked with grep). Opsboard was installed from the kit with the README's own commands; the generic part of opsboard's `CLAUDE.md` and the three rules files are byte-identical to the kit (checked with diff). Opsboard keeps its own milestone `SECURITY_CHECKLIST.md` and its own project-specific section (imports `@AGENTS.md`).
* **Gotcha:** on macOS `cp -n` exits with code 1 when it skips an existing file; nothing is damaged.
* **Not verified:** that Claude Code actually loads `.claude/rules/**/*.md` (subfolders and the `paths:` scoping) and the `@` imports. That is only visible in a new session; the kit README tells you to ask "which project rules can you see?" in a new project.
* **GitHub:** the user said opsboard goes to GitHub later.
* **Later:** after M3, split into `.claude/rules/` files; after Project 1, move the reusable part to `~/.claude/rules/` or a shared repo/plugin; add Node/Express (Phase 6) and Python/FastAPI (Phase 9) rules then. An optional dated `version-notes.md` for version-specific traps was offered but not created.

---

# M2a: Schemas, Status Rules and Seed Data

Commit `a35a9d3` in the opsboard repo.

### 1. Real-Time Example: one order's journey
```text
Customer "Asha Patel" buys 2 sarees (Rs 1,299 each) and 1 earbuds (Rs 999)
  order ORD-1050, total = 2 x 129900 + 99900 = 359700 paise      (all integers, no floats)
  status: pending
    manager marks it paid     -> history event: pending -> paid   (who, when)
    then shipped              -> event: paid -> shipped
    shipped is final: nothing can change the status any more
```

### 2. Concepts
1. **Status rules are plain functions** (`lib/orders/status.ts`): `canTransition`, `nextStatuses`. pending -> paid or cancelled; paid -> shipped or cancelled; shipped and cancelled are final. The API enforces them and the UI shows only the valid next buttons.
2. **One schema gives both the type and the validation** (`z.infer`), so they cannot drift apart.
3. **`staffUserPublicSchema` drops `passwordHash`**: `z.object` strips keys it does not list. The browser only ever gets this shape (DTO).
4. **Money is integer paise**: `priceCents` is `.int()`, so 1299.5 is rejected.
5. **The status event schema has `.refine(canTransition)`**: an event that breaks the rules is invalid data.
6. **The change-status body holds only `status`.** The current status is never taken from the client; the server loads it from the database.
7. **Two query schemas:** `orderQuerySchema` is strict (the API answers an error on a bad value); `orderQueryLenientSchema` is lenient (pages fall back to defaults and keep the valid parts). `sort` is a whitelist, `pageSize` max is 50, numbers are coerced from strings.
8. **Seed data is deterministic** (a seeded generator, mulberry32, and dates relative to `now`): the same input always gives the same data, so tests are stable and bugs are reproducible. `Math.random()` would change the data on every start.
9. **Passwords only as bcrypt hashes** (3 demo staff: admin, manager, viewer; the demo password is in the README, labelled demo-only).
10. **`import "server-only"` in `seed.ts`** because it holds password hashes.

### 3. Verified vs not verified
Verified by running: typecheck, lint, 74 tests (53 new), build, `npm audit` (0). **Mutation check:** three deliberate bugs (allow pending -> shipped, total ignoring quantity, page-size cap 50 -> 500) were all caught. It also exposed a weak test: the "page size cap" test used the `MAX_PAGE_SIZE` constant itself, so changing the constant changed the test too; it now uses the literal 50 and 51. **`server-only` was tested for real:** a temporary client component importing the seed made the production build fail and printed the import trace. Not verified: edge cases such as very long unicode strings; the bcrypt 72-byte limit is a TODO for M3 (in the checklist).

### 4. Incident (my mistake)
`rm -rf .next` while the owner's `npm run dev` was running deleted files that the dev server keeps in `.next/dev`, so it started returning 500 and had to be restarted. Rule now in the project's `CLAUDE.md`: never delete `.next` while a dev server runs; `next build` and `next typegen` are safe.

### 5. Plan change for the rest of M2
* **M2b** is now the **orders data layer** (in-memory store, list/search/sort/paginate, order detail, change status with the rules). No HTTP yet.
* **M3 (auth) comes before the HTTP handlers.** The handlers and the typed client come right after M3, so no endpoint ever exists without an auth check, not even temporarily.
* Customers and products data functions and their API are built in M6, when they are first needed (the same "only what the current milestone needs" rule).

### 6. Review Gate (passed on the second attempt)
* **K1** (strict vs lenient query schema): correct. Strict is for the API (a mistake is an error); lenient is for pages (a hand-edited URL still shows a page).
* **K2** (copy the price onto the order item): "don't get it"; demo: with a lookup the old order's total changed after a price rise (Rs 2,598 -> Rs 2,998). Retry correct: the total would differ over time, so the price is copied.
* **K3** (client-sent `from` in the change-status body): first answer wrong ("status and from are the same, so nothing updates"). Demo: an attacker sends `{status: "shipped", from: "paid"}` for a pending order and gets it shipped without payment if the server trusts `from`. Retry correct: never trust it; use the status from the database. Either ignore `from` or only compare it with the database value to detect a stale page.
* **K4** (seeded generator vs `Math.random()`): "don't get it"; demo (two runs differ with `Math.random()`, are identical when seeded). Retry correct: tests run on the same data.
* **Pattern to watch:** thinking like an attacker is the recurring gap (K3, Topic 4's unvalidated id, Topic 6's proxy matcher). Before accepting any client-supplied field, ask "what if this is a lie?".

---

# M2b: Orders Data Layer

Commit `0cab5a4` in the opsboard repo. No HTTP yet: plain functions over an in-memory store (the plan change is in the M2a section: auth comes before the handlers).

### 1. Real-Time Example
```text
Admin searches "pate", filters status "shipped", sorts by total, asks for page 2
  listOrders(store, { q: "pate", status: "shipped", sort: "-totalCents", page: 2 })
    1. keep orders with status "shipped"
    2. keep those whose order number or customer name contains "pate"
    3. sort by total, biggest first (ties broken by id, so the order never changes)
    4. cut into groups of 10, return page 2  ->  { items, total, page, pageSize }
```

### 2. What was built
* `lib/mock/store.ts`: the mock database as arrays on `globalThis` (survives hot reload; resets on restart; each serverless instance has its own copy, a listed known gap).
* `lib/mock/orders.ts`: `listOrders`, `getOrderDetail`, `changeOrderStatus`.

### 3. Concepts
1. **Search uses `includes()`, never a regex.** As a regex, `.*` matches everyone (wrong result), `(` throws a SyntaxError (a 500), and a pattern like `(a+)+$` on a long text can hang the server (ReDoS; measured 346 ms at 22 letters and 1559 ms at 27, roughly doubling per letter). `includes()` took 0 ms on the same text. `%20` is a different thing: URL decoding, done by the framework before our code sees the text.
2. **Sort has an id tie-break**, so equal values always come out in the same order and pages never overlap, even if the storage order changes.
3. **`changeOrderStatus` reads the real status from the store**; it has no `from` parameter (K3).
4. **Expected failures are values**: `{ ok: false, code }` (ORDER_NOT_FOUND, ACTOR_NOT_FOUND, INVALID_TRANSITION). A handler turns the code into 404 or 409 later.
5. **A rejected change changes nothing** (status, `updatedAt` and event count are tested).
6. **History exposes only the staff name** (DTO); the test searches the whole JSON for `passwordHash` and the staff email domain.
7. **Results are copies**, so a caller cannot edit the store through them.
8. **Broken data throws** (an order pointing to a missing customer) instead of being hidden.

### 4. Verified vs not verified
Verified by running: typecheck, lint, 98 tests (24 new), build, `npm audit` (0). **Mutation check, 7 deliberate bugs:** transition check removed, status filter ignored, sort reversed, search as regex, staff email leaked, unknown-staff check removed, id tie-break removed. The first six were caught; the tie-break one was NOT, because JavaScript's sort is stable and nothing differs while the storage order is the same. A new test makes every total equal and reverses the stored rows; now all seven are caught. Not verified: speed on large data (a linear scan over 200 rows; a real database needs indexes, Phase 7) and concurrent writes (Node is single-threaded, so the mock has no problem; a real database needs transactions).

### 5. Review Gate (passed on the second attempt)
* **L1** (why `changeOrderStatus` has no `from`): correct. A client could send a wrong `from` and cause a wrong update.
* **L2** (why `includes` and not a regex): first answer drifted to special characters being "converted" and `%20`. After the demo, the retry was correct: a regex can crash the search and can return wrong results (`.*`).
* **L3** (why the check inside `changeOrderStatus` when the schema already checks the status): the first answer covered only what the schema does (type and enum). Missing half: the schema only knows the shape of the request, not the order's current status, so only the data layer can judge "can this order go from pending to shipped?". Retry correct: the real status lives in the database; the page may be stale or changed.
* **L4** (why an empty page, not an error, past the last page): "don't know". Example: a bookmarked `?status=shipped&page=5` after the data shrank. Retry correct: data changes, so page 21 may no longer exist; that is not the user's mistake.

---

# M3a: Session Token, Env Check and Login Logic

Commit `c6a20cd` in the opsboard repo. No UI yet.

### 1. Real-Time Example
```text
Asha types email + password
  authenticate(store, { email, password })
    1. check the input (email shape, password 1 to 72 bytes)
    2. find the staff member by email
    3. bcrypt compare  (unknown email: compare against a dummy hash anyway)
    4. correct -> return the public shape only (no passwordHash)
  createSessionToken({ userId, role })  -> signed token, 7 days
Every later request: verifySessionToken(token) -> { userId, role } or null
```

### 2. Concepts
1. **Env check on first use** (`lib/env.ts`), not on import, because `next build` imports server modules without secrets. The error never prints the value.
2. **The token holds only `sub`, `role`, `iat`, `exp`.** It is signed, not encrypted: anyone can read it.
3. **The verifier is strict:** only HS256, `exp` and `sub` required, role checked by Zod, and a failure is just `null`.
4. **`requiredClaims` is a second layer.** An outsider cannot forge a token without the secret either way. The risk is a token signed by our own secret without `exp` (a bug, another script): without the check it is accepted forever (demo: accepted 10 years later).
5. **Logout does not kill a copied token.** It only removes the cookie from that browser. A stateless token works until `exp` (demo: thief's copy accepted on day 1 and 6, rejected on day 8). Stronger options: short expiry, a server-side session list, or changing the secret (logs everyone out).
6. **`httpOnly`** stops a script from reading the token (theft). It does not stop XSS: the script can still send requests from the open page.
7. **Same answer and same time** for unknown email and wrong password (65 ms and 65 ms; 0 ms without the dummy compare), so nobody can find out which emails have accounts.
8. **72-byte limit:** bcrypt ignores the rest, so longer passwords are refused. Bytes, not characters.

### 3. Verified vs not verified
Verified by running: typecheck, lint, 125 tests (27 new), build, `npm audit` (0). **Mutation check, 8 deliberate bugs** (algorithm pin, requiredClaims, role check, expiry time, `httpOnly`, 72-byte limit, distinct failure answer, hash leak): all caught. Two problems found on the way: jsdom's own `Uint8Array` broke `jose` (server tests now run in Node; component tests opt into jsdom), and a "changed signature" test edited the last base64 character, whose spare bits decode to the same bytes (it now edits the first). Not verified: `getEnv()` reading the real `process.env`, the cookie in a real browser (M3b). Known gap: no rate limiting or lockout.

### 4. Review Gate (passed after demos)
* **M3-1** (why only id and role in the token): correct (personal data must not leak; a token can be read).
* **M3-2** (why compare even for an unknown email): idea correct (stops finding out which emails exist through timing).
* **M3-3** (removing `requiredClaims`): "don't know". After the demo, **R1** was first answered "until logout or removal" (wrong). After the logout demo, **R3** was correct: the stolen copy is accepted on day 5 despite logout on day 3, and rejected on day 9.
* **M3-4 / R2** (`httpOnly` vs `localStorage`): "don't know" first, correct on retry: a script can read `localStorage` but not an `HttpOnly` cookie.
* **Pattern to watch:** the attacker questions were again the ones missed. Ask: "I am the thief, what do I hold, and what do I do with it?" Recheck at M3b logout.

# M3b: Login, Logout, Data Access Layer, Proxy

Commit `1df7780` in the opsboard repo.

### 1. Real-Time Example
```text
Open /orders signed out        -> proxy.ts: no token -> /login
Email + password -> Sign in    -> Server Function login()
    wrong  -> "Email or password is incorrect." (email stays, password does not)
    right  -> HttpOnly cookie set -> /dashboard
Header -> UserMenu -> verifySession() -> "Asha Admin [admin] Log out"
Log out -> logout() deletes the cookie -> /login
```

### 2. Concepts
1. **Server Function with `useActionState`:** the form posts to a function on the server; what it returns becomes the form state. Every such function is a public endpoint.
2. **`proxy.ts` is an early redirect** that only reads the token. **`lib/dal.ts` is the real check**, next to the data: it looks the user up, so a removed user's genuine token passes the proxy and is stopped by the DAL.
3. **The role comes from the store on every request.** Taking it from the token would keep a demoted user a manager until the token expires (up to 7 days).
4. **`requireRole()`** returns `FORBIDDEN` as a value for a signed-in user with the wrong role. No write uses it yet (M5).
5. **The proxy does not bounce a signed-in visitor away from `/login`**, because for a removed user that would loop with the DAL.
6. **Open redirect:** never send the user to whatever `?next=` says. A link starts on the real site and ends on the thief's copy, which asks for the password again. `startsWith("/")` is not enough (`//evil.example` is another site). Use a fixed destination (our code: `/dashboard`) or an allow list.
7. **Buttons:** the "Show password" button is `type="button"`; as `submit` it would send the form. Logout is a form (POST), not a link.
8. **`<Suspense>` around the user menu**, because the cookie exists only at request time.

### 3. Verified vs not verified
Verified by running: typecheck, lint, 151 tests, build, `npm audit` (0). On a production build over HTTP: signed-out redirect, identical error for wrong password and unknown email, cookie flags, a login with a foreign `Origin` aborted (CSRF check), a removed user's token stopped by the DAL, and a copied cookie still working after logout. In a browser: login, show/hide, logout, empty `document.cookie`, no console errors. On the running dev server: `?next=http://127.0.0.1:4502/` still lands on `/dashboard`. Mutation check, 9 deliberate bugs: all caught. **Two bugs found and fixed:** a `new Date()` prerender error visible only in the server log (fixed with `connection()`), and the user's name cut to "A." on a 360px screen. Not verified: Safari, screen reader, deployment. Missing: login rate limiting (M3c).

### 4. Review Gate (passed after demos)
* **B1** (why `type="button"` on Show password): correct, in own words (J1 from M1b is now closed).
* **B2** (why check again in the DAL): partial ("more secure"); the concrete reason is the removed user's token that passes the proxy.
* **B3 / C1** (open redirect): "don't get" twice; understood after a clickable two-site demo (D1, D2 correct; "I understood such fraud can happen").
* **B4 / C2** (demoted user with an old token): correct on retry: the token does not change, so a role read from it stays old (until expiry, up to 7 days).
* **Not answered, recheck later:** E2, how to allow "return to the same page" safely (allow list).
* **What worked:** a demo the user can click beats another written question. Attacker questions remain the gap.

# M3c: Login Rate Limiting

Commit `f19f531` in the opsboard repo. This closes M3 (auth).

### 1. Real-Time Example (like an ATM blocking a card)
```text
40 wrong passwords for one email, sent at the same moment
  each try -> guard.attempt(): address under 30? email under 5?
      yes -> count it, THEN check the password
      no  -> "Too many sign-in attempts"  (no password check)
Measured on a production build: 5 "incorrect", 35 "blocked"; the correct password was then refused too.
A successful login clears that email's counter.
```

### 2. Concepts
1. **Count the try before the password check.** Counting after a failure lets simultaneous requests all pass the check while the counter is still 0.
2. **Two limits:** per email (5) stops guessing one account; per address (30) stops one machine trying many accounts. Both in 15 minutes. Email case and spaces are ignored.
3. **Unknown emails are limited the same way**, or the "too many attempts" message would reveal which accounts exist.
4. **The list of counters is capped** (10,000), because its keys come from strangers.
5. **A lock can be turned against the owner:** 5 wrong tries lock a known email without knowing the password. A longer lock helps the attacker and hurts the real user. Products soften this with CAPTCHA, an unlock link or device checks.
6. **`x-forwarded-for` is trustworthy only behind a proxy that sets it itself.**

### 3. Verified vs not verified
Verified by running: typecheck, lint, 173 tests (22 new), build; the burst above on a production server with no server-log errors. Mutation check, 10 deliberate bugs: all caught. One test of mine was wrong (the "blocked address" filler reused one email, so the address was never blocked). Not verified: the message in a browser, several server instances, a real proxy. Known gaps: counters are in memory; fixed windows allow a double burst at the edge.

### 4. Review Gate (passed on the second attempt)
* **N1** (why count before the check): correct.
* **N2** (limit only real accounts): correct, it reveals valid accounts.
* **N3** (use the limiter to lock the admin out): "try different accounts" (that is a way around a per-email limit, not a way to lock someone). After the ATM-card explanation, **N5** (24-hour lock) was correct: the attacker gains, the admin loses.
* **N4** (why the cap): correct, so memory does not fill up.

# M2c: Orders API (the first request the user wrote)

Commit `ffde612` in the opsboard repo. This closes M2.

### 1. The request, in the user's words
See the orders list and detail and change a status; admin and manager may do every action, a viewer only reads, a signed-out visitor is told to log in; wrong input gets an appropriate error; no secret or sensitive values in a response.

### 2. Real-Time Example
```text
GET   /api/orders              -> who are you? -> query checked -> list
GET   /api/orders/:id          -> who are you? -> one order, or 404
PATCH /api/orders/:id/status   -> who are you? -> may you? -> from our site?
                               -> JSON? -> value valid? -> status rule -> save
```

### 3. Concepts
| Code | Meaning | Example here |
| --- | --- | --- |
| 400 | the request is broken | body is not valid JSON |
| 401 | who are you? | signed out |
| 403 | you may not | viewer changes a status; request from another site |
| 404 | not found | unknown order id |
| 409 | the value is fine, the current state refuses it | cancel a `shipped` order |
| 415 | wrong content type | not JSON |
| 422 | the value itself is invalid | status `flying` |

1. **"Who did it" comes from the session, never from the request.** Demo: with the id read from the body, a manager cancelled an order and the history blamed the admin.
2. **CSRF:** the browser attaches the cookie by itself, so a request started by another site's page looks like the signed-in user's. The `Origin` header says which site's page sent it. Demo on a copy of the route: with the check 403 and the order stayed `pending`; without it 200 and `cancelled`. Server Functions get this check from Next; Route Handlers do not. The `SameSite=Lax` cookie is a first lock, this is the second.
3. **One error shape:** `{ error: { code, message, fields? } }`; an unexpected error is a generic 500.
4. **Responses are parsed by a schema**, which drops unlisted fields (DTO), and are sent with `Cache-Control: private, no-store`.
5. **Pages do not call this API.** Server Components read the data layer directly; the typed HTTP client moved to Project 2.

### 4. Verified vs not verified
Verified by running: typecheck, lint, 189 tests, build; on a production server 200, 400, 401, 403, 404, 405, 409 and 422 (415 only in tests), with no secret fields in responses. Mutation check, 11 deliberate bugs: all caught. Not verified: a real cross-site attack from a browser, deployment. Known gaps: no API rate limit or body size limit; a request with no `Origin` header is allowed (it still needs the cookie).

### 5. Review Gate (passed after demos)
* **P1** (cancel a shipped order): knew it must be refused, said 422; it is 409. **Recheck in M5.**
* **P2** (admin id sent in the body): "don't get"; correct after the demo ("always session").
* **P3** (request from a thief's page): first "unauthorized user checking", then "the concept itself is not clear". Understood after restarting with one idea per message (a peon who attaches your ID card to any letter; a WhatsApp message sent from your phone), then the `Origin` check. Final answers correct.
* **What worked:** one everyday story carried through, no code, two tiny checks per message.

# M4: Orders List (URL-driven table)

Commit `d342ef8` in the opsboard repo.

### 1. The request, in the user's words
See orders, filter them and keep the filter in the URL, paginate, sort each field up or down; only signed-in people (others get a login); the same view after a refresh or from a link; a bad URL goes to page 1 or shows an empty table; a fallback while loading and a "no data" message.

### 2. Real-Time Example (like a train ticket that carries your seat)
```text
type "pat" -> wait 300 ms -> URL: /orders?q=pat -> server reads the URL -> table
click "Total"   -> /orders?q=pat&sort=-totalCents
refresh / back / shared link -> same URL -> same view
```

### 3. Concepts
1. **The URL is the only truth** for search, status, sort and page. The two boxes write to it and copy from it.
2. **Link or button:** a link has an address (hover shows it; open in a new tab, copy, share, works before JavaScript). A button does something right here. Pagination and sort headers are links.
3. **Debounce:** wait until typing pauses, then `router.replace`, so there is not one history entry per letter.
4. **A new filter or sort goes back to page 1**, because the old page may not exist in the new results.
5. **Lenient schema for pages, strict for the API:** `?page=abc` shows page 1; `?page=999` shows an empty row with "Go to page 1".
6. **The session check sits next to the data** (`getOrdersPage()` calls `verifySession()`), although `proxy.ts` already redirects.
7. **`<Suspense>`** around the toolbar and the results: the heading is sent first, a skeleton shows while orders load.

### 4. Decisions that differ from the request
* A signed-out visitor goes to the login page, not a popup.
* **Open limitation:** after logging in they land on `/dashboard`, so a shared filter link loses its filter. A safe return page needs an allow list (open redirect).

### 5. Verified vs not verified
Verified by running: typecheck, lint, 217 tests, build; in a browser on a production build: signed-out redirect, search, filter, sort, paging, refresh, back, bad URLs, a 360px screen, no console errors. Mutation check, 14 deliberate bugs: all caught. Not verified: Safari, screen reader, slow network, deployment; the error screen only in a component test.

### 6. Review Gate (passed after demos)
* **G1** (why a link for "Next"): "don't know"; correct after hovering over "Next" and "Log out" in the browser. J2 from M1b is now closed.
* **G2** (page number after a new search): correct, page 1 (reason added by me).
* **G3** (delete `verifySession()` because the proxy exists): "don't know"; correct after the gate-guard and record-room story (a removed staff member still holds a valid card).
* **What worked:** something to see in the browser, or one story with two tiny checks.

---

# M5: Order Detail and Status Change

Commit `65cb920` in the opsboard repo.

### 1. The request, in the user's words
Show an order's details without sensitive data such as database ids; only admin and manager may change it, a viewer only sees; a confirmation popup after pressing a button; the server cross-checks the order's status; an unknown order gets a "no data" screen.

### 2. Real-Time Example: two tabs, one order
```text
Tab 1 and Tab 2 both show ORD-1199 as "pending"
Tab 1: Mark as paid  -> saved, status is now "paid"
Tab 2: Cancel order  -> sends "I saw pending" -> server has "paid" -> nothing saved
```
`paid -> cancelled` is allowed by the status rules, so the rules alone would have cancelled it.

### 3. Concepts
1. **"Is what I saw still true?"** The form sends the status that was on screen. It can only make the server refuse, never allow more.
2. **Hiding a button is not security.** The Server Action calls `requireRole()` itself, because its request can be sent without the button.
3. **409 vs 422:** ask "could this request ever work?" No: 422. Yes, but not in the current state: 409.
4. **DTO allow list:** the page is given only the fields it shows. Order numbers instead of ids is tidiness, not security.
5. **`useActionState` + `revalidatePath`:** the action returns a message, then the list and the detail page are refreshed, also after a refusal.
6. **Native `<dialog>`:** "Go back" has the focus, so an accidental Enter changes nothing.

### 4. Verified vs not verified
Verified by running: typecheck, lint, 235 tests, build; in a browser on a production build: status change and history, the two-tab conflict, a viewer's replayed request refused, a request from another origin refused, unknown order, a 360px screen, no console errors. Mutation check, 13 deliberate bugs: all caught. Not verified: Safari, screen reader, slow network, deployment, concurrency on a real database.

**Known gaps:** the out-of-date check is only in the page's Server Function, not in `PATCH /api/orders/:id/status`; every role, viewer included, sees customer email, phone and city.

### 5. Review Gate (passed after one story)
* **G1** (two tabs): correct, stays paid. The reason was half: it is the "status seen on screen" check that saves it, not the status rules.
* **G2** (remove `requireRole` because the viewer has no button): correct, no, the request can be sent directly.
* **G3** (409 vs 422): swapped, the second time. After the courier-counter story, both new checks were correct (no reason written). Recheck in the final viva.

---

# M6a: Products CRUD

Commit `0d2e6ec` in the opsboard repo.

### 1. The request, in the user's words
List, add, edit and delete products (name, price, stock, plus fields that let us learn different actions); admin and manager can do everything, a viewer only sees; every wrong value gets a proper error; a product in an old order is not deleted, because totals might mismatch; an old order shows the old price.

### 2. Real-Time Example: the rate board and the printed bill
```text
order placed      -> item copies name, SKU, price
product renamed,
price changed     -> the product changes, the old order does not
delete product    -> in an order? refused, archive it instead
```
**Correction to the request:** deleting would not change totals (the item holds its own price). The real harm is an order pointing at a product that no longer exists.

### 3. Concepts
1. **Snapshot on the order item:** name and SKU are now copied too; before M6a a rename rewrote old orders.
2. **Allow list for writes (against mass assignment):** the schema drops unknown fields and the data layer copies fields one by one, so an added `id` or `status` does nothing.
3. **Version number on edit:** the form sends every field, so saving an old form would silently undo someone else's change.
4. **Form text to numbers:** rupees are read as digits into integer paise (`19.99 * 100` is `1998.9999999999998`); `Number("")` is `0`, so check the pattern first.
5. **Field errors:** the action returns one message per field and the typed text; `aria-invalid` and `aria-describedby` tie each message to its box.
6. **Archive instead of delete:** can be undone, and old orders keep their link.
7. **Shared pieces once a second user appears:** `FilterToolbar`, `SortHeader`, `Field`, `ConfirmDialog`.

### 4. Verified vs not verified
Verified by running: typecheck, lint, 287 tests, build; in a browser on a production build: add, edit, delete, archive, wrong values, duplicate SKU, two-tab conflict, an old order unchanged after a rename and price change, a viewer's replayed request refused, a request from another origin refused, 360px, no console errors. Mutation check, 15 deliberate bugs: all caught. Found and fixed: page overflow on a narrow screen from `sr-only` text in a scrolling table. Not verified: Safari, screen reader, slow network, deployment, a real database.

**Known gaps:** archive and delete take no version number; no record of who changed a product; "Saved." is still shown on returning to the page; no products API.

### 5. Review Gate (passed after a story)
* **G1** (two tabs editing one product): half, "same as the order case"; the outcome and reason were not stated (the old form also carries the old stock).
* **G2** (save every form field onto the record): "don't know"; both checks correct after the "Ramu the clerk copies every line" story: verify the fields, take nothing extra.
* **G3** (409 vs 422): both correct. First time without a story.

---

# M6b: Customers CRUD

Commit `c4226ac` in the opsboard repo.

### 1. The request, in the user's words
List, add, edit and delete customers (name, email, phone, city and their orders); a viewer does not see contact details; a customer with orders cannot be deleted; a confirmation popup before deleting; an order shows the customer's new details.

### 2. Real-Time Example: the receptionist who only says yes or no
```text
"Does the number start with 98?"   -> yes
"With 987?"                        -> no
"With 989?"                        -> yes     ...digit by digit, the whole number
```
She never "told" the number. A search over phone or email does the same, so a viewer's search looks only at name and city.

### 3. Concepts
1. **Don't send it, don't just hide it:** email and phone are left out on the server for a viewer (pages, search, `GET /api/orders/:id`). CSS hiding still delivers them to the browser.
2. **One rule, one place:** `contactFor(user, customer)` decides; use it wherever customer data is returned.
3. **Search is a leak channel:** a hidden field must not be searchable or sortable.
4. **React Hook Form with the same Zod schema on both sides:** the browser check is for convenience, the server check is the protection.
5. **Unique email:** refused when adding or editing, checked on the server.
6. **Product snapshot vs customer link:** an order keeps the price and product name as sold, but shows the customer's current contact details.

### 4. Verified vs not verified
Verified by running: typecheck, lint, 331 tests, build, `npm audit` with 0 vulnerabilities; in a browser on a production build: add, edit, delete, form errors without a request, duplicate email, two-tab conflict, a viewer's page and API answers contain no email or phone, a viewer's email search finds nothing, a viewer's replayed request refused, a request from another origin refused, 360px. Mutation check, 15 deliberate bugs: all caught. Found and fixed (there since M3): saving with an expired session showed "could not be loaded" instead of the login page. Not verified: Safari, screen reader, slow network, deployment, a real database, submitting without JavaScript (unit test only).

**Known gaps:** a searched email or phone appears in the URL, history and logs; no record of who changed a customer.

### 5. Review Gate (passed)
* **G1** (hide the phone with CSS): correct, it can still be read through inspect or the response.
* **G2** (drop the server check because the form already checks): correct, a hacker can send the request directly.
* **G3** (a viewer searches a phone number): prediction correct (no result), reason "don't know". After the receptionist story both checks were correct: yes/no answers still reveal the marks, and "this email is not registered" tells a thief which emails have accounts. G1 and G2 were answered from the attacker's side, a gap until now.

---

# M7: Dashboard and Caching

Commit `e72f22a` in the opsboard repo.

### 1. The request, in the user's words
A dashboard with overall profit or loss, total orders, products and customers, best and least selling products and priority work; a sale means a shipped order; low stock means 5; only the admin sees profit; numbers change at once.

### 2. Real-Time Example: the shop noticeboard
Real server log (`NEXT_PRIVATE_DEBUG_CACHE=1`, shortened):
```text
open dashboard    get ... not found          -> function runs (48 to ship) -> set ... done
refresh           get ... found, tags: ['dashboard']    -> function does NOT run
ship an order     updateTags ['dashboard', ...]         -> the entry is marked old
open dashboard    get ... had expired tag    -> function runs again (47)   -> set ... done
```

### 3. Concepts
1. **`"use cache"`:** the function's result is kept in the server's memory (not the browser, not the database) and reused. A restart empties it.
2. **`cacheTag("dashboard")`** puts a name on that result.
3. **`updateTag("dashboard")`** marks everything with that name as old. It does not recount; the next visitor does. In a Route Handler: `revalidateTag("dashboard", { expire: 0 })`.
4. **`cacheLife("minutes")`:** a safety net, it recounts after about a minute even if a change forgot the tag.
5. **Cache only what is the same for everyone.** Shop counts are cached; profit is worked out on each request, after the role check.
6. **Cost price is as secret as profit** (one gives the other), and an order item keeps its own copy of the cost.

### 4. Verified vs not verified
Verified by running: typecheck, lint, 377 tests, build; in a browser on a production build: all three roles, a count changing at once after a status change, a product edit and an API call, a manager's added `cost` field ignored, no cost or profit in the responses a manager or viewer gets, 360px, no console errors. Mutation check, 16 deliberate bugs: all caught. Found and fixed: the orders API would have sent the new cost field to everyone (it listed fields with `omit`; now `pick`). Not verified: Safari, screen reader, slow network, deployment, a real database, several server instances.

**Known gaps:** sales totals can be added up by anyone who sees orders; the cache is per server instance; a manager cannot enter a cost.

### 5. Review Gate (passed after one explanation)
* **G1** (the `updateTag` line is removed): answered 47, the reason given pointed to the old number. The retry (pens on the board) was correct: the old number.
* **G2** (put profit in the shared cache): "don't know"; correct after the noticeboard explanation (only what is the same for everyone goes on it).
* **G3** (does a new cost change last month's profit): correct, no, the order keeps its own copy.

---

# M8: Keyboard, Accessibility and Checks

Commit `d0f14cc` in the opsboard repo.

### 1. The request, in the user's words
Laptop first (no deploy yet); a keyboard-only user can do everything; an interviewer gets the viewer login.

### 2. Real-Time Example: the keyboard user's finger
```text
presses "Mark as paid"
  before: the button became disabled -> focus lost -> the user is nowhere
  after:  focus moves to the message "ORD-1199 is now paid"
```

### 3. Concepts
1. **Focus** is where a keyboard user is on the page. Tab moves it.
2. **`disabled` drops the focus.** A busy button uses `aria-disabled` and ignores clicks.
3. **After an action, put the focus where it is needed:** the wrong field, or the result message.
4. **Test both themes:** a half-done dark mode made white text on white.
5. **A scanner (axe, Lighthouse) finds some problems; walking the app with only the keyboard finds others.** The lost focus did not show in the scan.
6. **CI:** the same checks run automatically on every push (`npm run check` does it locally).

### 4. Verified vs not verified
Verified by running: lint, typecheck, 386 tests, build, `npm audit` with 0 vulnerabilities, the CI steps in a clean copy; in a browser on a production build: every main task with the keyboard only, an axe scan of every page with no violations, Lighthouse accessibility 100 on five pages; no secret or password hash in the files sent to browsers. Not verified: a real screen reader, Safari, Firefox, the CI file on GitHub, deployment.

**Known gaps:** not deployed; the three demo accounts share one password (must be fixed before deploying); no security headers.

### 5. Review Gate (passed)
* **G1** (why give the viewer login): correct, so no data can be changed.
* **G2** (how the viewer becomes admin): correct, the credentials are in the README; added: the same password works after changing only the email.
* **G3** (where the focus goes with an empty name): correct, the name field, so the user sees what is wrong.

---

# Final Viva: 9.5 / 10

No code, one question at a time.

| # | Question | Result | The line to say in an interview |
|---|---|---|---|
| 1 | A viewer sends "delete product" without the button | correct | Hiding a button is convenience; the server checks the role. |
| 2 | Cancel a shipped order vs status "banana": 409 or 422 | correct, reason when asked | 409: the request is fine but the current state refuses it. 422: the value itself is wrong. |
| 3 | A manager adds "cost price = 1" to the request | correct | Mass assignment: the server takes only the fields this user may set. |
| 4 | Another website sends a delete with your cookie | correct | CSRF: the server checks the Origin, which the browser sets. |
| 5 | Search by a phone number the viewer cannot see | correct | A searchable hidden field leaks through yes/no answers. |
| 6 | Put profit in the shared cache | correct | A cache is shared, so only cache what is the same for everyone. |
| 7 | `updateTag` forgotten after a change | correct (48) | Without expiring the tag, the old value is served. |
| 8 | Logout after a token was copied | very good | Logout only deletes our cookie. Expiry inside the token limits the damage; a server-side session list ends it at once. |
| 9 | Two people edit one product | correct | The edit carries a version; an old version is refused. |
| 10 | Why the filter is in the URL | half: URL right, "Redux would work too" wrong | `useState` and Redux are lost on refresh; the URL survives and can be shared. |

**To revise:** Redux is memory too. Add the "because" without being asked (2, 6).
