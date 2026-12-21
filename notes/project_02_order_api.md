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

## Migrations (doubts answered 2026-12-17 and 2026-12-18)

- Flow: write a migration file, run `npm run migrate`, then `npm run dev`. `migrate` and `dev` are separate programs; starting the server never changes a table (nothing in `src/` mentions migrations).
- `migrate` does three things: list the files in `migrations/`, read the names saved in the `pgmigrations` table, run only the files whose name is not saved yet. It never reads what is inside a file that already ran, so editing an old file changes nothing in the database (shown with a 20-line copy of the logic).
- To change a table that has data, add a NEW file with `ALTER TABLE ... ADD COLUMN`. The old rows stay and get `NULL`, or the `DEFAULT`. `ADD COLUMN x NOT NULL` with no default fails when rows already exist (shown).
- Compare MongoDB: there a field appears on the first write and old documents keep the old shape. In PostgreSQL one `ALTER TABLE` changes every row, and the rules live inside the database.
- Request id: the server makes it, puts it in the `x-request-id` header, in the error body and in the log line, so a customer can quote it and we find the log. An id sent by the client is ignored.

## M2: register, login, token (built 2026-12-18, commit `f68a6e3` in order-api)

- Register always makes a `staff` user. The schema is `strictObject`, so a `role` in the body is a 422 (mass assignment).
- Login gives one fixed 401 for wrong email, wrong password and a switched-off account. An unknown email still runs one full bcrypt check against a decoy hash (255 ms against 254 ms at cost 12).
- The token is HS256 and holds only the user id, issuer, audience and expiry (15 minutes). It can be read by anyone, so it never holds a secret. It cannot be edited: a changed payload or a token signed with another secret fails the signature check (401).
- `authenticate` reads the user from the database on every request, so a switched-off account or a new role works at once. Cost: one query per request, and a database that is down means 500 even for a good token.
- If `JWT_SECRET` leaks, anyone can sign a token for any user id. Fix: change the secret; everybody logs in again.
- Not built, on purpose: login attempt limit (M5), logout and refresh tokens, mail confirmation. A DB password was printed once by a script error and rotated.
- 100 tests; 17 deliberate breaks each made a test fail (two of my own break scripts were wrong and were fixed).

## Review gate (M2, 2026-12-18)

| Question | Answer | Result |
|---|---|---|
| Why the role is not in the token | "the user can put a wrong role" | wrong: a signed token cannot be edited. Real reason: role and account state change after the token is made |
| Bug: no `is_active` check in `authenticate` | don't get | explained with a demo (token still valid after the account is switched off) |
| Prediction: a token signed without the real secret | 401 and the FE logs out | 401 right; the missing "because the signature does not match" was added; logging out is the FE's job |
| If `JWT_SECRET` leaks | "match a random token with the secret" | half: the attacker signs his own token. Fix: change the secret |
| Why no password in a token | anyone can decode it | correct |
| Staff user hits an admin route | 403, logged in but no permission | correct |

Recurring gap: the one-line "because" is often missing. Recheck in M3: 401 against 403, and the guard order (`authenticate` first, then the role check).

## M3: roles and products (built 2026-12-18, commit `987766f` in order-api)

- Order on a protected route: `authenticate` (who are you, 401) -> `requireRole` (may you, 403) -> body check (422). A staff user with a broken body gets 403, so the 422 field hints are not shown to someone who may not call the route anyway.
- `requireRole` fails closed: if nobody is logged in (`req.user` missing, for example `authenticate` was forgotten) it answers 401, so a mistake locks people out instead of letting them in. It also refuses to be created with a typo like `"admn"`.
- Money is a whole number (`priceCents: 12900` is 129.00). Product rules live in the app (clear 422 messages) and in the database (`CHECK`), so a missed app check is still stopped, though the client then sees a plain 500.
- Admins are made only by `npm run create-admin` (typed hidden password, run on the server). No endpoint creates an admin, and register accepts no role.
- A repository must be safe on its own: the update builds column names only from a fixed list. A test calls the repository directly because the routes' strict schema hid this gap.
- 159 tests; 20 deliberate breaks each made a test fail.

## Review gate (M3, 2026-12-18)

| Question | Answer | Result |
|---|---|---|
| Staff with a broken body gets 403, not 422 | "role is checked first" | correct (the reason beyond order: no field hints for someone who may not call it) |
| `authenticate` removed from the products router | 401, "the token is checked and the role comes from the user id" | 401 right, reason wrong: without `authenticate` nobody reads the token, so even an admin with a good token gets 401 (the guard fails closed) |
| `stock: -5` | "three checks: FE, BE, then the database" | idea right (database is the last line); missing: the app answers 422 first, and if the app check is missed the database error reaches the client as a plain 500 |

Recheck in M4: the guard order, and "what does the client see when only the database stops it".

## M4 and M5 (README numbering): customers, orders and stock (built 2026-12-19, commit `a8cdc59` in order-api)

- Placing an order is ONE transaction: lock the product rows (`SELECT ... FOR UPDATE`, sorted by id), check the stock, lower it, save the order and its lines. Any failure rolls back all of it, so there is never "stock lowered but no order" or "order saved but stock not lowered".
- Row lock: a second order for the same product waits, then sees the new stock. Two people ordering the last unit: one gets 201, the other 409 `INSUFFICIENT_STOCK` (with requested and available). 20 parallel real requests for 5 units gave 5 orders and 15 refusals, stock 0, no server errors.
- Inside a transaction every query uses `db`, the transaction's one connection, never `pool`. Using `pool` inside made a test hang until it timed out: the lock is held by the transaction's connection, and the pool's connection waits for that lock while the transaction waits for the pool's query.
- Lock order: products are locked in id order so two orders that list the same products in opposite order cannot deadlock. Locking one by one in the client's order was a real bug that a test caught.
- The server works out price and total from the locked rows. The client sends only the customer and the lines (a strict schema). The order keeps the price of that moment. The owner comes from the token.
- Object-level rule: staff see only their own orders; another person's order answers 404 (the same as a missing one), not 403, so existence is not confirmed.
- RESTRICT foreign keys: a product in an order cannot be deleted (409). The database reports ON DELETE RESTRICT as code 23001, not 23503 (found by reading the real code, after a wrong guess).
- Not built: idempotency key (same order sent twice makes two orders), cancel, edit, returns. 198 tests.

## Review gate (M4, 2026-12-19)

| Question | Answer | Result |
|---|---|---|
| Why stock lowering and order saving are one transaction | "if an issue comes in the order we can roll back and fix the stock" | right idea; the missing "because": otherwise stock lost without an order, or an order without lowered stock. The rollback is automatic |
| `pool.query` inside the transaction | don't get | explained with a bank-counter picture and a real hang (test timed out) |
| Two staff order the last unit | "one gets the order, the other sees an error" | right; add 201 and 409 and the row lock as the reason |
| Which one inside a transaction: pool or db | "DB" | right (the transaction's connection), the "because" is missing |
| Failure after the stock was lowered | "rolls back, the stock goes up again" | right |

Recurring gap: the "because". The earlier recheck items (one connection per transaction, never trust a client value) are now answered.

## Last milestone: pages, filters, rate limits, CORS (built 2026-12-21, commit `1c27caa` in order-api)

- Lists take `page`, `limit` (max 100), `search`, `inStock`, `sort`, and for orders `customerId`, `from`, `to`. A query string is checked like a body: unknown names, bad values and sort names that are not on a fixed list answer 422. The sort column and ASC/DESC come from fixed lists; values go in as parameters; `%`, `_` and `\` in a search are escaped. The id at the end of `ORDER BY` keeps pages stable; no test can show its absence on a small table.
- Rate limits (in this process's memory): whole API per IP, register per IP, login per IP and per email, failed attempts only. The health check is never limited. A per-email limit lets someone lock out another person's login for one window on purpose.
- `TRUST_PROXY_HOPS`: with 0 the X-Forwarded-For header is ignored, so nobody can fake an IP. Behind a real proxy it must be set (1 for one proxy), otherwise everybody shares the proxy's IP and one attacker's failures block honest people (shown: honest visitor got 429 with 0, 401 with 1). The rate-limit library prints its own warning when it sees the header with trust proxy off.
- CORS: exact origins from `CORS_ORIGINS`, no `*`, no credentials. It tells the BROWSER whether a page from another site may read an answer. It is not a lock: curl and Postman ignore it, and a simple request still reaches the server. For a request with an Authorization header and JSON the browser first sends a preflight (OPTIONS); with no permission the real request is not sent.
- 291 tests; 28 deliberate breaks, 27 caught. `npm audit`: 0. Real server checked: CORS headers, pages, a login lockout (12 wrong passwords, then the right one gave 429 with Retry-After).

## Review gate (last milestone, 2026-12-21)

| Question | Answer | Result |
|---|---|---|
| Why only failed logins use up the login allowance | "people who typed the right username and password must be able to log in" | half: right idea. The limit exists to stop guessing, and guesses are failures; an honest person with a good password must not lose their allowance |
| Proxy in front but `TRUST_PROXY_HOPS=0` | don't know | explained with a demo: everybody shares the proxy's IP, so an attacker's failures block honest users |
| A request from `https://evil.example` when only `https://app.example.com` is allowed | misread the question ("what if CORS is set for evil.example") | not answered; explained: a simple request still reaches the server, the browser hides the answer; with an Authorization header the preflight gets no permission and the browser does not send the real request; curl ignores CORS either way |

Recurring gap: reading the question's setup carefully, and the "because".

## Project 2 closed (2026-12-21)

Order API is finished as a local project: login, roles, products, customers, orders and stock in one transaction, pages and filters, rate limits, CORS. Not done: deployment, HTTPS, backups, shared rate-limit store, refresh tokens, idempotency keys, CI, GitHub. Next in the plan: Postgres and pgvector basics (to 10 January), then the TypeScript RAG project.

## Doubts after the last gate: login limit, CORS, Postman (2026-12-21)

- After the login limit is reached, even the RIGHT password gets 429 until the window ends (shown on the real server, with `Retry-After`). Why: the server cannot tell the owner from a guesser; if a right password got through, the limit would only slow wrong guesses and the guesser would still learn right from wrong. Like an ATM card after 3 wrong PINs. Price: a real user may wait up to 15 minutes.
- Only failed logins use up the allowance, because guessing is failing; honest logins must not lock a person out.
- `Origin` is the address of the PAGE that sends the request (written by the browser, not by the page's JavaScript), not the bank's address. The server answers every request; CORS is one response header, `Access-Control-Allow-Origin`, sent only for allowed websites. The browser compares it with the page's address and gives the page's JavaScript the answer only if they match. A missing header is the same as "not allowed" (guest list: no list means no entry). Data arrives at the user's BROWSER, never at the attacker's computer; the attacker only wrote JavaScript that runs inside it.
- The browser cannot know the permission before the answer. A simple request is sent first and the answer is withheld (so the action may still happen, which is why cookie sites also need SameSite cookies and CSRF tokens). A request with an Authorization header or JSON first sends a preflight (OPTIONS); with no permission the real request is never sent.
- Postman and curl do not enforce CORS (no Origin header unless typed by hand). Anyone can call any reachable API; what protects it is the server: token (401), role (403), ownership (404), input check (422), rate limit (429). Hiding a button in the front end is not security.
- Authentication (who are you, 401) is not authorization (may you, 403): a staff user with a valid token calling `DELETE /v1/products/:id` gets 403 and the product stays.
- Own answers: "a token that is right means delete works" (wrong, mixed up the two checks); "staff gets the product list" (right); after explanation understood that the role decides.
