# Phase 6: Node.js and Express

## Topic 1: Node event loop (done, 2026-12-11)

Demo: `practice/phase_06/01_event_loop.mjs`

**Idea:** Node runs your JavaScript with one waiter (one thread).

- **Waiting** (database, API call, `await`): the waiter hands the order to the kitchen and stays free. Other users are not held up.
- **Cooking** (a huge loop, heavy calculation): the waiter cooks personally. Every other user waits.

Measured with 3 users at the same moment, 5 seconds of work each:

| Work | User 1 | User 2 | User 3 |
|---|---|---|---|
| Heavy loop | 5 s | 10 s | 15 s |
| Waiting | 5 s | 5 s | 5 s |

Loop time on this laptop: 200 rounds 0.02 ms, 1 lakh 1 ms, 1 crore 18 ms, 100 crore 1.7 s. Everyday loops are fine.

**FE and BE**

- FE code runs on each user's own device. A heavy loop there freezes only that user's page.
- BE code runs on one server shared by everyone. A heavy loop there makes everyone wait.
- Normal requests need only milliseconds of JavaScript, so nobody notices the queue.

**Where work belongs:** big data, secret data, or money → backend. Let the database filter and total. Never trust a total sent by the browser; calculate it again on the server.

**Interview one-liners**

- "Node is good for I/O because it does not wait idle: it starts the work and serves others until the result is ready."
- "Node is weak for CPU-heavy work because one long calculation blocks the single JavaScript thread. Move it to a worker or a queue."
- "`async` does not mean my code runs on many threads. It means waiting does not block."

**Where I got stuck:** thought each user gets a separate server. Cleared with the one tea stall, many customers story and the 5/10/15 timing.

## Topic 2: Express routes (done, 2026-12-11)

Demo: `practice/phase_06/02_express.mjs`

A route means: "when this address is asked for, run this function."

```js
app.get("/orders", (req, res) => res.json(orders));
app.get("/orders/:id", (req, res) => { /* req.params.id */ });
```

- `req` = what the user asked for. `res` = the answer you send.
- `:id` in Express is `[id]` in Next.js.
- No such order: answer `404`.

Both checks correct.

## Topic 3: Middleware (done, 2026-12-11)

Demo: `practice/phase_06/03_middleware.mjs`

Middleware is a guard that runs between the request and the route. It either answers and stops the request, or calls `next()` to let it go ahead. If it does neither, the request hangs.

- `app.use(fn)` runs for every request. `app.get(path, fn, handler)` runs it for that route only.
- `401` = not logged in ("who are you?"). `403` = logged in but not allowed.
- Being logged in is not enough for delete: check the role too, because a viewer is logged in as well.

Both checks correct (the "why" for the role check was missing).

## Topic 4: Validation (done, 2026-12-11)

Demo: `practice/phase_06/04_validation.mjs`

Check what the user sends before saving it.

- `express.json()` is a middleware that puts the sent JSON in `req.body`.
- `z.strictObject(...)` refuses wrong types and extra fields; answer `422`. A new record answers `201`.
- Save `result.data`, never `req.body`. Otherwise someone can add `isPaid: true` and it gets saved (**mass assignment**).

Both checks correct, with reasons. Mass assignment was "don't know" in Project 1 and is now clear.

## Topic 5: Error handling (done, 2026-12-11)

Demo: `practice/phase_06/05_errors.mjs`

One error handler after all the routes. It takes four arguments `(err, req, res, next)`. Full details go to the server log; the user gets only "Something went wrong".

Without it, Express (outside production mode) sends the error message and file paths to the user.

- `4xx` = the user's mistake (`422`: wrong value, such as a minus amount).
- `5xx` = the server's mistake (`500`: database is down).

Both checks correct, with reasons.

## Topic 6: Password hashing (done, 2026-12-11)

Demo: `practice/phase_06/06_password.mjs`

Never save a password. Save its hash (`bcrypt.hash`), and at login ask whether the typed password matches it (`bcrypt.compare`). A hash cannot be turned back into the password, and the same password gives a different hash each time.

- A stolen database does not show passwords directly, but weak ones can still be guessed.
- A forgotten password cannot be told to the user. Verify the user, then let them set a new one.

Both checks correct.

## Topic 7: Login token (done, 2026-12-11)

Demo: `practice/phase_06/07_login.mjs`

Log in once, get a signed token, send it with every request (a wristband at a fair).

- Anyone can read what is inside a token, but nobody can change it: the signature stops matching. So never put a password in it.
- A stolen token works until it expires. The expiry is inside the token and the server checks it on every request.
- Use the same message for a wrong email and a wrong password.

Both checks correct. Token expiry was a weak spot in Project 1 and is now clear.

## Topic 8: Roles (done, 2026-12-11)

Demo: `practice/phase_06/08_roles.mjs`

Two guards in a row: `checkToken` (who are you? `401`) then `onlyRole("admin")` (are you allowed? `403`).

- The order matters. Swapped, even the real admin gets `403`, because the role guard runs before anyone has said who this is.
- Read the role from the database on each request. If someone's role changes, their old token must not keep the old rights.
- Record "who deleted it" only after the delete has really happened.

First guessed that the admin would still get through with the guards swapped. Cleared by running it and the "two guards and a name slip" story.

## Topic 9: REST design (done, 2026-12-12)

Every request says **what to do** (method) and **on what** (URL).

| Job | Request |
|---|---|
| list orders | `GET /orders` |
| one order | `GET /orders/5` |
| new order | `POST /orders` |
| change order | `PATCH /orders/5` |
| remove order | `DELETE /orders/5` |

- The method is one of a few fixed words, not a function name I invent. URLs hold the thing's name (plural) and its number, with no verb (`/orders/5`, not `/deleteOrder/5`).
- Filters and pages go after `?`: `GET /orders?city=Surat&page=2`.
- `GET` must never change anything. Browsers, chat-app previews and bots open `GET` links on their own. Express would let me write delete logic in a GET route; the rule is a promise to everyone who uses the web, not something Express enforces.
- Success codes: `200` ok, `201` created.

First tries wrote `deleteCustomer` / `/delete/7` (method as a function name, no thing named). Cleared by "4 fixed buttons plus what to press them on". Slip to remember: plural names and a leading `/`.

## Topic 10: API tests (done, 2026-12-12)

Demo: `practice/phase_06/09_orders_app.mjs` and `09_orders_app.test.mjs` (run `npm test` in that folder).

A test is a robot customer. It sends requests to the API and checks the answers, every time, in half a second.

- The app is built by a function and never calls `listen()`, so tests use it with supertest and no port.
- Each test starts from fresh data (`beforeEach`).
- Check the state as well as the status code: after `403`, is the order still there?
- A test only catches what it checks. With the guards swapped, 3 of 5 tests failed, but the two viewer tests still passed (they only expected `403`). So write one test per rule and per situation.
- Run the tests after each finished change, and before every commit and deploy.
- OpsBoard example: a failing test caught the orders API sending cost price to every role.

First reading of the topic ("what is it for?") did not land when shown as code. Cleared by the robot-checks-the-doors picture and breaking the guard order himself. Not yet answered: "check state, not only status" and "why fresh data for each test". Recheck both in Project 2.

## Topic 11: Project organization (done, 2026-12-12)

Demo: `practice/phase_06/10_layers/` (run `npm test` in `practice/phase_06`).

Three files, three jobs, like a restaurant:

| Layer | Job | Knows about |
|---|---|---|
| Route (waiter) | read the request, write the answer, pick the status code | HTTP |
| Service (chef) | the business rules ("a shipped order cannot be deleted") | rules only |
| Repository (store room) | read and write the data, with the database's own queries | how data is stored |

- Changing database (Map to PostgreSQL to MongoDB): only the repository changes. Its function names and what they return stay the same. One real change: database calls are async, so the service and route add `await`.
- The service returns `{ ok: false, reason: "already_shipped" }` and never touches `req`, `res` or status codes. The route maps the reason to a status (`404`, `409`).
- So the same rule also works from places with no HTTP: a night job, a script, a plain test of the service.
- The caller decides what a refusal means. A night job that is refused on one order skips it and logs it, so the other orders are still done.

Tried: repository was right at once. Said the service "does middleware work" (wrong: middleware is a guard on the request, the service holds rules) and "the request would stop" (not the real reason; the real reason is no `res` outside HTTP). The one-line "why" was missing on the last answer.

## Topic 12: Rate limiting (done, 2026-12-12)

Demo: `practice/phase_06/11_rate_limit.mjs`

A limiter is one more middleware, placed on the login route. Five wrong tries in a minute, then `429 Too Many Requests` with a `Retry-After` time.

- Without it a thief can guess passwords all day, and the flood of requests costs CPU (bcrypt is slow on purpose) and money.
- Even the right password gets `429` while blocked: the server cannot tell the owner from the thief.
- The default counts per IP address. 1000 thieves with one try each slip through. So also count per account (email), and use a gentle wait, not a hard lock, or a thief can lock out the real owner on purpose.
- The count lives in the server's memory: lost on restart, and each server copy counts alone. A real app uses a shared store such as Redis. Behind a proxy, set "trust proxy", or every user looks like one IP.

Check 1 correct (also named the bill). Check 2: first said the IP limiter would stop it (wrong), but proposed the right fix, counting per email.

## Topic 13: Environment settings (done, 2026-12-12)

Demo: `practice/phase_06/12_env.mjs`

Secrets and settings come from the environment (a `.env` file that is never committed), not from the code. Check them with Zod when the server starts, and refuse to start if one is missing or wrong.

- Failing at start means the deploy fails and the old working version keeps serving users. A silent wrong setting breaks logins later, in front of real users.
- Error messages print the setting's name, never its value: logs are read by many people and tools, and the value would be the real secret.

Both checks correct.

## Topic 14: Logging (done, 2026-12-12)

Demo: `practice/phase_06/13_logging.mjs`

Logs are the server's CCTV: one JSON line per request with `requestId`, method, path, status and time. The user can quote the request id when they report a problem.

- Never log passwords, tokens, cookies, request headers or the whole body. A stolen token lets someone act as the user without the password.
- Log the path only. The query string can hold an email, a phone number or a reset token.
- One `console.log(req.body)` leaves a password written in the log file for anyone who can read it.

Both checks correct.

## Topic 15: CORS (done, 2026-12-14)

Demo: `practice/phase_06/14_cors.mjs`

CORS is the browser's rule, not a lock on the server. The server still sends the answer to everybody. The browser only decides whether to hand it to the page that asked.

- A page from a bad website cannot read the answer in a browser. curl, Postman or another server can, because there is no browser to stop them.
- So CORS protects the user's browser, not the API. The API is protected by login, roles and validation.
- Use an allow list of origins. `*` is fine only for public data. For a logged-in user's data, never use `*`, and never copy back whatever origin arrives while also allowing cookies.

Check 1 correct, with the reason. Check 2: gave the safe case (public data, nothing secret); the dangerous case (a logged-in user's data) was added after.

## Topic 16: Security headers and helmet (done, 2026-12-14)

Demos: `practice/phase_06/15_headers.mjs` (table of headers) and `16_iframe_demo.mjs` (the one to use: open it in a browser).

A header is a note the server sends with each answer, and the browser obeys it. `helmet()` adds a set of safe notes to every answer in one line.

- `x-frame-options: SAMEORIGIN` (and `frame-ancestors 'self'`): another website cannot show my site inside its own page. Without it, a bad site can hide my "Delete my account" button under something else (clickjacking). With it, the browser itself refuses and shows an empty box.
- `x-content-type-options: nosniff`: the browser does not guess a file's type.
- `strict-transport-security`: use https only (ignored on plain http).
- `x-powered-by` is removed, so a thief is not told the tool in use.
- Headers are one layer. They never replace login, roles or validation.

First reading (a table of headers) did not land: "did not understand helmet well". Cleared by the iframe demo with a screenshot of both cases. Both checks correct (the browser refused, not the server; helmet adds security headers). In Next.js the same headers go in `headers()` in `next.config.ts` (OpsBoard "Before deploying" step 3).

## Topic 17: Next.js alone or a separate backend (done, 2026-12-15)

Next.js can hold the frontend and the backend in one project (OpsBoard did). The code still runs in two places: Server Actions and route handlers on the server, buttons and forms in the browser. So everything from Phase 6 (validation, login, roles, rate limits, layers) applies inside Next.js too.

Choose a separate backend (Express, FastAPI, NestJS) when:

- more than one client uses the API (web, mobile, partners)
- work must run on its own or for long: night jobs, long reports, WebSockets (serverless hosting is a pop-up stall: it opens per request and is time-limited; Express on a normal server is a tea stall that is always open)
- a separate team deploys the backend
- the business is big (orders, payments, stock) and needs clear modules and a versioned API
- a Python AI side will share the same API (Phase 9 onwards)
- database connections matter: many serverless functions can open too many

Stay with route handlers and Server Actions for a small product with one team and one client. A middle path is a BFF: Next.js calls a separate API through a thin server-side layer.

Interview line: "Route handlers are enough for a small single-client app. I move to a separate backend for several clients, long-running work or a separate team."

Slip: first said a job to send the menu to everyone each morning needs the always-open server "because there are many people". Many people is not the problem (serverless adds copies for that). The real reason is that nobody triggers a scheduled job. The short 0.1 second job was answered correctly. Needed a one-idea restart (tea stall and pop-up stall) after the first lesson had four new words at once.
