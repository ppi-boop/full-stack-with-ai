// Run:  cd practice/phase_06 && npm test
import { randomBytes } from "node:crypto";
import { SignJWT } from "jose";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "./09_orders_app.mjs";

const secret = randomBytes(32);
let roles;
let orders;
let app;

// Every test starts from the same known state.
beforeEach(() => {
  roles = new Map([
    ["aman", "admin"],
    ["ravi", "viewer"],
  ]);
  orders = new Set(["1", "2"]);
  app = createApp({ secret, roles, orders });
});

async function bearer(name) {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(name)
    .setExpirationTime("15m")
    .sign(secret);
  return `Bearer ${token}`;
}

describe("DELETE /orders/:id", () => {
  it("refuses a visitor with no token, and the order stays", async () => {
    await request(app).delete("/orders/1").expect(401);
    expect(orders.has("1")).toBe(true);
  });

  it("refuses a viewer, and the order stays", async () => {
    await request(app).delete("/orders/1").set("authorization", await bearer("ravi")).expect(403);
    expect(orders.has("1")).toBe(true);
  });

  it("lets an admin delete it", async () => {
    await request(app).delete("/orders/1").set("authorization", await bearer("aman")).expect(200);
    expect(orders.has("1")).toBe(false);
  });

  it("refuses an admin's old token after the admin was made a viewer", async () => {
    const token = await bearer("aman");
    roles.set("aman", "viewer");
    await request(app).delete("/orders/1").set("authorization", token).expect(403);
    expect(orders.has("1")).toBe(true);
  });

  it("answers 404 for an order that does not exist", async () => {
    await request(app).delete("/orders/99").set("authorization", await bearer("aman")).expect(404);
  });
});
