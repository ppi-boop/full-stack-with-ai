// Run:  cd practice/phase_06 && npm test
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "./app.mjs";
import { createOrdersRepository } from "./orders.repository.mjs";
import { createOrdersService } from "./orders.service.mjs";

let orders;

beforeEach(() => {
  orders = new Map([
    ["1", { id: "1", status: "paid" }],
    ["2", { id: "2", status: "shipped" }],
  ]);
});

describe("the chef (service), tested with no HTTP at all", () => {
  const chef = () => createOrdersService({ repository: createOrdersRepository(orders) });

  it("removes a paid order", () => {
    expect(chef().deleteOrder("1")).toEqual({ ok: true });
    expect(orders.has("1")).toBe(false);
  });

  it("refuses a shipped order and keeps it", () => {
    expect(chef().deleteOrder("2")).toEqual({ ok: false, reason: "already_shipped" });
    expect(orders.has("2")).toBe(true);
  });

  it("says when the order does not exist", () => {
    expect(chef().deleteOrder("99")).toEqual({ ok: false, reason: "not_found" });
  });
});

describe("the waiter (route) turns the chef's answer into a status code", () => {
  it("200 and the order is gone", async () => {
    await request(createApp(orders)).delete("/orders/1").expect(200);
    expect(orders.has("1")).toBe(false);
  });

  it("409 for a shipped order, which stays", async () => {
    await request(createApp(orders)).delete("/orders/2").expect(409);
    expect(orders.has("2")).toBe(true);
  });

  it("404 for a missing order", async () => {
    await request(createApp(orders)).delete("/orders/99").expect(404);
  });
});
