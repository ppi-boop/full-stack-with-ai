// The waiter: reads the request, asks the chef, writes the answer.
// Login and role guards (Topics 7 and 8) would sit here, before the handler.
import express from "express";

// The only place that turns a reason into an HTTP status.
const STATUS = { not_found: 404, already_shipped: 409 };

export function createOrdersRouter({ service }) {
  const router = express.Router();

  router.delete("/:id", (req, res) => {
    const result = service.deleteOrder(req.params.id);
    if (!result.ok) {
      return res.status(STATUS[result.reason]).json({ error: result.reason });
    }
    res.json({ deleted: req.params.id });
  });

  return router;
}
