// Phase 6, Topic 8: roles. Being logged in is not enough.
// Run:  cd practice/phase_06 && npm install && node 08_roles.mjs
// It starts the server, plays four visitors against it, then stops.
import { randomBytes } from "node:crypto";
import express from "express";
import { SignJWT, jwtVerify } from "jose";

// ---------- SERVER ----------

const secret = randomBytes(32);

// Pretend database.
const roles = new Map([
  ["aman", "admin"],
  ["ravi", "viewer"],
]);
const orders = new Set(["1", "2"]);

const app = express();

// Guard 1: who are you?  (401)
async function checkToken(req, res, next) {
  const token = req.get("authorization")?.replace("Bearer ", "") ?? "";
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    req.userName = payload.sub;
    next();
  } catch {
    res.status(401).json({ error: "Please log in" });
  }
}

// Guard 2: are you allowed?  (403)
function onlyRole(role) {
  return (req, res, next) => {
    // The role is read from the database now, because it may have changed since login.
    if (roles.get(req.userName) !== role) {
      return res.status(403).json({ error: "Not allowed" });
    }
    next();
  };
}

// The order matters: first who, then allowed, then do the work.
app.delete("/orders/:id", checkToken, onlyRole("admin"), (req, res) => {
  if (!orders.delete(req.params.id)) return res.status(404).json({ error: "Order not found" });
  res.json({ deleted: req.params.id });
});

// ---------- VISITORS (this part plays the browser) ----------

const server = app.listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

// Stands in for logging in (see 07_login.mjs).
const tokenFor = (name) =>
  new SignJWT({}).setProtectedHeader({ alg: "HS256" }).setSubject(name).setExpirationTime("15m").sign(secret);

async function deleteOrder(id, token) {
  const response = await fetch(`${base}/orders/${id}`, {
    method: "DELETE",
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
  return `${response.status} ${await response.text()}`;
}

const aman = await tokenFor("aman");
const ravi = await tokenFor("ravi");

console.log("1. No token                 ->", await deleteOrder("1"));
console.log("2. Ravi (viewer) deletes    ->", await deleteOrder("1", ravi));
console.log("3. Aman (admin) deletes     ->", await deleteOrder("1", aman));

roles.set("aman", "viewer");
console.log("4. Aman made viewer, same token ->", await deleteOrder("2", aman));

server.close();
