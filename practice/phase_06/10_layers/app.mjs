// Joins the three layers. Still no listen(), so tests can use it.
import express from "express";
import { createOrdersRepository } from "./orders.repository.mjs";
import { createOrdersRouter } from "./orders.routes.mjs";
import { createOrdersService } from "./orders.service.mjs";

export function createApp(orders) {
  const repository = createOrdersRepository(orders);
  const service = createOrdersService({ repository });

  const app = express();
  app.use("/orders", createOrdersRouter({ service }));
  return app;
}
