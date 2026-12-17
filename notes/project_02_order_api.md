# Project 2: Order API (Express 5 and PostgreSQL)

Repo: `/Users/tagline/Documents/order-api` (own git, local only). Trimmed plan (job hunt from end of February 2027): small Project 2 first, then Postgres and pgvector basics, then a TypeScript RAG project.

## M0: skeleton (built 2026-12-16)

- One request travels in this order: request logger (gives an id), helmet, JSON reader (10 kB limit), the route, `notFound`, `errorHandler` last.
- `app.js` builds the app and never calls `listen()`, so tests can use it with no port. `server.js` reads the settings and listens.
- The id of a request is always created by the server. An id sent by the client is ignored, so nobody can plant a fake id in the logs.
- Logs keep method, path, status and time only. Node's JSON parse error quotes the text that was sent, so a 4xx error is never logged with its error object. Found because a safety test passed when it should not have, and was caught by breaking the code on purpose.
- Errors answer `{ error: { code, message, details?, requestId } }`. An unexpected error is always a plain `500`.

## M1: database (built 2026-12-17)

- PostgreSQL 18 was already on the laptop (password forgotten), so Project 2 has its own private server: `npm run db:setup/start/stop/status`, data in `~/.order-api`, port 5433, app login `order_api` (not a superuser), databases `order_api_dev` and `order_api_test`. Local only; production uses a managed PostgreSQL, a different `DATABASE_URL` and `npm run migrate`.
- A migration is a numbered SQL file (`migrations/`). The database remembers which ones have run. Never edit one that already ran; add a new file.
- `users` table: uuid primary key (ids cannot be guessed), `UNIQUE` lower-case email, `password_hash NOT NULL`, role limited to `admin` or `staff`. The lower-case rule is in the database because someone can write to it directly.
- A pool keeps 10 connections open and lends one to each query (10 ms against 0.2 ms per tiny query here).
- `withTransaction` uses ONE connection for BEGIN, the work and COMMIT or ROLLBACK. A query sent through the pool instead of that connection runs outside the transaction and is not undone.
- Tests use a real test database. A helper refuses any database whose name does not end with `_test`.

## Review gate (M0 and M1 together, 2026-12-17): 2 of 4

| Question | Answer | Result |
|---|---|---|
| M0 bug: `notFound` placed before a later router | `notFound` must be last, routes after it are never reached | correct |
| M0 prediction: client sends `x-request-id: abc` | don't know | explained: the server makes its own id |
| M1 why: lower-case email rule in the database | someone writing to the database directly would make two accounts | correct |
| M1 bug: `pool.query` inside a transaction | don't know | explained, then shown by running it |

Questions asked after the gate: do all tables need files (one file per change), where is a table created (it lives in the database server, but its SQL is kept in migration files in the code), what is a pool for (shown with timings).

To recheck in M2 and M5: one connection per transaction; the server never trusts an id or a value sent by the client.
