// Phase 6, Topic 3: middleware (the guard between the request and the route).
// Run:  cd practice/phase_06 && node 03_middleware.mjs
import express from "express";

const app = express();

// Guard 1: runs for every request. Writes it down, then lets it go ahead.
app.use((req, res, next) => {
  console.log("Request aayi:", req.method, req.url);
  next();
});

// Guard 2: no pass, no entry.
// Practice only: a real app checks a signed session token, like OpsBoard does.
function checkPass(req, res, next) {
  if (req.get("x-pass") !== "chai123") {
    return res.status(401).json({ error: "Please log in" });
  }
  next();
}

// Anyone may see the menu.
app.get("/menu", (req, res) => {
  res.json(["chai", "samosa"]);
});

// Orders are private: checkPass runs first.
app.get("/orders", checkPass, (req, res) => {
  res.json([{ id: 1, amount: 500 }]);
});

app.listen(4601, "127.0.0.1", () => console.log("Open http://localhost:4601/menu"));
