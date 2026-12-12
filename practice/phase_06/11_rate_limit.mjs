// Phase 6, Topic 12: rate limiting, so nobody can guess passwords all day.
// Run:  cd practice/phase_06 && npm install && node 11_rate_limit.mjs
// It starts the server, plays one thief and one visitor against it, then stops.
import bcrypt from "bcryptjs";
import express from "express";
import { rateLimit } from "express-rate-limit";

// ---------- SERVER ----------

const passwordHash = await bcrypt.hash("chai123", 12);

// 5 wrong tries per minute from one IP address. Successful logins are not counted.
// Practice only: the count lives in this server's memory. It is lost on restart, and
// each copy of a server counts on its own. A real app keeps the count in Redis.
// Behind a proxy (Vercel, nginx) set "trust proxy", or every user shares the proxy's IP.
const loginLimiter = rateLimit({
  windowMs: 60_000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many tries. Wait a minute." },
});

const app = express();
app.use(express.json());

app.post("/login", loginLimiter, async (req, res) => {
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!(await bcrypt.compare(password, passwordHash))) {
    return res.status(401).json({ error: "Wrong email or password" });
  }
  res.json({ ok: true });
});

// ---------- VISITORS ----------

const server = app.listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

async function tryPassword(password) {
  const response = await fetch(`${base}/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password }),
  });
  const wait = response.headers.get("retry-after");
  return `${response.status}${wait ? `  (try again after ${wait} seconds)` : ""}`;
}

console.log("A thief guesses passwords:");
const guesses = ["1234", "password", "admin", "qwerty", "letmein", "chai12", "chai124"];
for (const [index, guess] of guesses.entries()) {
  console.log(`  try ${index + 1}: ${guess.padEnd(9)} ->`, await tryPassword(guess));
}

console.log("\nNow the real owner, with the right password ->", await tryPassword("chai123"));

server.close();
