# Security rules

- Every server endpoint (server action, route handler, API route) is public. Re-check the session and the role inside each one. Hiding a button is not protection.
- Never trust an id sent by the client: load the record, confirm it exists, and confirm this user may touch it (IDOR).
- Parse every input (body, query, params, form data) with a schema validator. Whitelist sort and status values. Cap the page size.
- The real authentication and authorization check sits next to the data. A proxy or middleware is only a quick guard.
- Send DTOs to the browser, never whole database rows. A password hash never leaves the server.
- Secrets live in an untracked env file. A secret never gets a public-exposure prefix (such as `NEXT_PUBLIC_`). If a secret was ever exposed, rotate it; renaming is not enough.
- Session tokens go in `HttpOnly` cookies, never in `localStorage`.
- Never send raw error messages or stack traces to the client; log details on the server.
- Never put one user's data in a cache shared between users.
- The same error message for "unknown user" and "wrong password" (no user enumeration). Store passwords only as a slow hash (bcrypt, argon2).
