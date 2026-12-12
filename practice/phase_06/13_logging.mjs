// Phase 6, Topic 14: logs that help you find a problem and leak nothing.
// Run:  cd practice/phase_06 && node 13_logging.mjs
// It starts the server, sends three requests, then stops. Watch the log lines.
import { randomUUID } from "node:crypto";
import express from "express";

// ---------- SERVER ----------

// One line per request, written AFTER the answer is sent, so it knows the status and the time.
// It logs the path only: a query string can hold an email, a phone number or a reset token.
// It never logs the body, the headers or cookies: they hold passwords and tokens.
function logRequests(req, res, next) {
  const startedAt = performance.now();
  const requestId = randomUUID();
  res.setHeader("x-request-id", requestId); // the user can quote this when they report a problem

  res.on("finish", () => {
    console.log(
      JSON.stringify({
        requestId,
        method: req.method,
        path: req.path,
        status: res.statusCode,
        ms: Math.round(performance.now() - startedAt),
      }),
    );
  });
  next();
}

const app = express();
app.use(logRequests);
app.use(express.json());

app.post("/login", (req, res) => {
  res.status(401).json({ error: "Wrong email or password" });
});

// THE MISTAKE, shown on purpose. Never do this.
app.post("/login-bad", (req, res) => {
  console.log("BAD LOG:", req.body);
  res.status(401).json({ error: "Wrong email or password" });
});

// ---------- VISITORS ----------

const server = app.listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const login = (route) =>
  fetch(`${base}${route}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "ravi@shop.test", password: "chai123" }),
  });

await login("/login");
await login("/login-bad");
await fetch(`${base}/nowhere?email=ravi@shop.test`);

server.close();
