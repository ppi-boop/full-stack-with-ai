// Phase 6, Topic 5: one place that handles every error.
// Run:                 node 05_errors.mjs
// See the leak first:  SHOW_LEAK=1 node 05_errors.mjs
import express from "express";

const app = express();

// Pretend the database is down.
app.get("/orders", async () => {
  throw new Error("Cannot connect to database at 10.0.0.5 as user admin");
});

// Catches every error. Express knows it is the error handler because it takes FOUR arguments.
function errorHandler(err, req, res, next) {
  console.error(err.message); // details stay in our terminal
  res.status(500).json({ error: "Something went wrong" }); // the user sees only this
}

// It goes after all the routes. SHOW_LEAK leaves it out, to show what happens without it.
if (!process.env.SHOW_LEAK) {
  app.use(errorHandler);
}

app.listen(4603, "127.0.0.1", () => console.log("Open http://localhost:4603/orders"));
