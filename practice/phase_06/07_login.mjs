// Phase 6, Topic 7: log in once, get a token, show the token on every request.
// Run:  cd practice/phase_06 && npm install && node 07_login.mjs
// It starts the server, plays five visitors against it, then stops.
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import express from "express";
import { SignJWT, jwtVerify } from "jose";
import { z } from "zod";

// ---------- SERVER ----------

// The server's private stamp. Practice only: a real app reads it from an env variable.
const secret = randomBytes(32);

// Pretend database: only the hash is saved.
const users = [{ email: "ravi@shop.test", passwordHash: await bcrypt.hash("chai123", 12), role: "viewer" }];
// Checked when the email is unknown, so both cases take the same time.
const fakeHash = await bcrypt.hash("nobody", 12);

const loginForm = z.strictObject({ email: z.string(), password: z.string() });

const app = express();
app.use(express.json());

// A real app also limits how many times someone may try.
app.post("/login", async (req, res) => {
  const form = loginForm.safeParse(req.body);
  if (!form.success) return res.status(422).json({ error: "Wrong data" });

  const user = users.find((u) => u.email === form.data.email);
  const passwordOk = await bcrypt.compare(form.data.password, user?.passwordHash ?? fakeHash);
  // Same message for a wrong email and a wrong password.
  if (!user || !passwordOk) return res.status(401).json({ error: "Wrong email or password" });

  const token = await new SignJWT({ role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.email)
    .setExpirationTime("15m")
    .sign(secret);
  res.json({ token });
});

// Middleware: is the token real and not expired?
async function checkToken(req, res, next) {
  const token = req.get("authorization")?.replace("Bearer ", "") ?? "";
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: "Please log in" });
  }
}

app.get("/orders", checkToken, (req, res) => {
  res.json([{ id: 1, amount: 500 }]);
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status ?? 500).json({ error: "Something went wrong" });
});

// ---------- VISITORS (this part plays the browser) ----------

const server = app.listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

async function logIn(password) {
  const response = await fetch(`${base}/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "ravi@shop.test", password }),
  });
  return { status: response.status, ...(await response.json()) };
}

async function getOrders(token) {
  const response = await fetch(`${base}/orders`, {
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
  return `${response.status} ${await response.text()}`;
}

console.log("1. Wrong password      ->", (await logIn("chai999")).status);

const { status, token } = await logIn("chai123");
console.log("2. Right password      ->", status, "token:", token.slice(0, 30) + "...");

console.log("3. Orders, no token    ->", await getOrders());
console.log("4. Orders, with token  ->", await getOrders(token));

// A thief opens the token, changes "viewer" to "admin", and sends it back.
const [header, body, signature] = token.split(".");
const claims = JSON.parse(Buffer.from(body, "base64url").toString());
const changed = Buffer.from(JSON.stringify({ ...claims, role: "admin" })).toString("base64url");
console.log("\nAnyone can read inside the token:", claims);
console.log("5. Token changed to admin ->", await getOrders(`${header}.${changed}.${signature}`));

server.close();
