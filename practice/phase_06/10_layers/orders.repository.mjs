// The store room: the only file that knows HOW orders are stored.
// Today it is a Map. In Project 2 it becomes PostgreSQL, and no other file changes.
export function createOrdersRepository(orders) {
  return {
    find: (id) => orders.get(id) ?? null,
    remove: (id) => orders.delete(id),
  };
}
