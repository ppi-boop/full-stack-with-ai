// Phase 6, Topic 15: CORS. It is the BROWSER's rule, not a lock on your server.
// Run:  cd practice/phase_06 && npm install && node 14_cors.mjs
// It starts the server, sends three requests, then stops.
import http from "node:http";
import cors from "cors";
import express from "express";

// ---------- SERVER ----------

const app = express();

// Allow list: the browser may hand answers to pages from OUR website only.
app.use(cors({ origin: ["https://shop.example"] }));

app.get("/menu", (req, res) => {
  res.json(["chai", "samosa"]); // public on purpose, to keep the demo about CORS
});

// ---------- VISITORS ----------

const server = app.listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const { port } = server.address();

// "origin" is the website the request says it comes from. A browser fills it in by itself.
function ask(label, origin) {
  return new Promise((resolve) => {
    const headers = origin ? { origin } : {};
    http.get({ host: "127.0.0.1", port, path: "/menu", headers }, (response) => {
      let body = "";
      response.on("data", (chunk) => (body += chunk));
      response.on("end", () => {
        console.log(label);
        console.log("   status:", response.statusCode);
        console.log("   access-control-allow-origin:", response.headers["access-control-allow-origin"] ?? "(not sent)");
        console.log("   body the server sent:", body, "\n");
        resolve();
      });
    });
  });
}

await ask("1. A page from our own website (https://shop.example)", "https://shop.example");
await ask("2. A page from a bad website (https://evil.test)", "https://evil.test");
await ask("3. No website at all (curl, Postman, another server)");

server.close();
