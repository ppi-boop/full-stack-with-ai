// Phase 6, Topic 4: check everything the user sends, before saving it.
// Run:  cd practice/phase_06 && npm install && node 04_validation.mjs
import express from "express";
import { z } from "zod";

const app = express();
const orders = [];

// A ready-made middleware: reads the JSON the user sent and puts it in req.body.
app.use(express.json());

// The only shape we accept. "strict" means any extra field is refused.
const newOrder = z.strictObject({
  city: z.string().trim().min(2),
  amount: z.number().int().positive(),
});

app.post("/orders", (req, res) => {
  const result = newOrder.safeParse(req.body);
  if (!result.success) {
    const problems = result.error.issues.map((issue) => `${issue.path.join(".")} ${issue.message}`.trim());
    return res.status(422).json({ error: "Wrong data", problems });
  }

  // Save only the checked data (result.data), never req.body itself.
  const order = { id: orders.length + 1, ...result.data };
  orders.push(order);
  res.status(201).json(order);
});

app.listen(4602, "127.0.0.1", () => console.log("Ready on http://localhost:4602"));
