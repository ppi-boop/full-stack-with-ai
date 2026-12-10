// Phase 6, Topic 1: one waiter, many tables.
// Run:  node practice/phase_06/01_event_loop.mjs
import { createServer } from "node:http";

createServer((req, res) => {
  // WAIT: the waiter gives the order to the kitchen and stays free.
  if (req.url === "/wait") {
    setTimeout(() => res.end("wait: done after 5 seconds\n"), 5000);
    return;
  }

  // COOK: the waiter cooks the dish personally. Nobody else is served for 5 seconds.
  if (req.url === "/cook") {
    const stopAt = Date.now() + 5000;
    while (Date.now() < stopAt) {}
    res.end("cook: done after 5 seconds\n");
    return;
  }

  res.end("fast: here you go\n");
}).listen(4500, () => console.log("Open http://localhost:4500/fast"));
