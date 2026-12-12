// Phase 6, Topic 10: the app is built by a function and never calls listen().
// So a test can use it without opening a port, and every test gets a fresh copy.
import express from "express";
import { jwtVerify } from "jose";

export function createApp({ secret, roles, orders }) {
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

  // Guard 2: are you allowed?  (403). The role is read now, not from the token.
  function onlyRole(role) {
    return (req, res, next) => {
      if (roles.get(req.userName) !== role) {
        return res.status(403).json({ error: "Not allowed" });
      }
      next();
    };
  }

  app.get("/orders/:id", checkToken, (req, res) => {
    if (!orders.has(req.params.id)) return res.status(404).json({ error: "Order not found" });
    res.json({ id: req.params.id });
  });

  app.delete("/orders/:id", checkToken, onlyRole("admin"), (req, res) => {
    if (!orders.delete(req.params.id)) return res.status(404).json({ error: "Order not found" });
    res.json({ deleted: req.params.id });
  });

  return app;
}
