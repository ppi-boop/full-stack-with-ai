// Phase 6, Topic 2: Express routes.
// Run:  cd practice/phase_06 && npm install && node 02_express.mjs
import express from "express";

const app = express();

const orders = [
  { id: 1, city: "Surat", amount: 500 },
  { id: 2, city: "Mumbai", amount: 900 },
];

// "When someone asks for GET /orders, run this function."
app.get("/orders", (req, res) => {
  res.json(orders);
});

// ":id" is the changing part of the address. Next.js writes it as [id].
app.get("/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
});

// 127.0.0.1 = only this computer can reach the practice server.
app.listen(4600, "127.0.0.1", () => console.log("Open http://localhost:4600/orders"));
