// The chef: the business rules. It knows nothing about HTTP (no req, no res, no status codes).
export function createOrdersService({ repository }) {
  return {
    deleteOrder(id) {
      const order = repository.find(id);
      if (!order) return { ok: false, reason: "not_found" };
      if (order.status === "shipped") return { ok: false, reason: "already_shipped" };

      repository.remove(id);
      return { ok: true };
    },
  };
}
