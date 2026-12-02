---
paths:
  - "app/**/*.{ts,tsx}"
  - "src/app/**/*.{ts,tsx}"
  - "next.config.*"
---

# Next.js (architecture rules only)

Reviewed against Next.js 16.4 on 2026-12-02. Only rules that held across the App Router versions are here. Version-specific API details are not copied; check the docs for the installed version (the docs win over this file).

- Components are Server Components by default. Add `"use client"` only to the small piece that needs state, effects, event handlers or browser APIs, never to a whole page.
- Read data in Server Components by calling the data function directly. Use Server Actions only for changes the user triggers (not for reads). Use Route Handlers only for outside callers (webhooks, a mobile app, file downloads).
- Modules that touch secrets, the database or the session import `server-only`, so a client import fails the build.
- Props passed from a Server Component to a Client Component must be plain data, and only the fields the client needs (see the security rules on DTOs).
- Data that depends on the request (cookies, headers, search params) is read inside a `<Suspense>` boundary, so the rest of the page can be prerendered.
