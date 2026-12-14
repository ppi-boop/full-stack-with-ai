// Phase 6, Topic 16: security headers, notes the server sends with every answer.
// Run:  cd practice/phase_06 && npm install && node 15_headers.mjs
// It starts two servers (one plain, one with helmet), compares their answers, then stops.
import express from "express";
import helmet from "helmet";

// ---------- SERVERS ----------

const plain = express();
const safe = express();
safe.use(helmet()); // one line: sets a set of safe headers and removes the "powered by" one

for (const app of [plain, safe]) {
  app.get("/menu", (req, res) => res.json(["chai", "samosa"]));
}

// ---------- VISITOR ----------

const WATCH = [
  "x-powered-by",
  "x-content-type-options",
  "strict-transport-security",
  "x-frame-options",
  "referrer-policy",
];

async function show(label, app) {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const response = await fetch(`http://127.0.0.1:${server.address().port}/menu`);

  console.log(label);
  for (const name of WATCH) {
    console.log(`   ${name.padEnd(27)}`, response.headers.get(name) ?? "(not sent)");
  }
  console.log();
  server.close();
}

await show("PLAIN Express", plain);
await show("Express + helmet()", safe);
