# Phase 7 (Corrected Plan Step 1b): PostgreSQL from the start

Restarted from the beginning on 2026-12-23 at the user's request. Practice database `sql_practice` on the private server
(port 5433). Start it with `npm run db:start` in `~/Documents/order-api`; open it with `practice/phase_07/psql.sh`.
`Connection refused` means the server is not running (it stops when the laptop restarts).

## Topic 1: reading data (2026-12-23)

| MongoDB | PostgreSQL |
| --- | --- |
| collection | table |
| document | row |
| field | column |
| `db.customers.find({ city: "Surat" })` | `SELECT * FROM customers WHERE city = 'Surat';` |
| `.sort({ name: 1 })`, `.sort({ x: -1 })` | `ORDER BY name`, `ORDER BY x DESC` |
| `.limit(1)` | `LIMIT 1` |

- A table has fixed columns with fixed types. A column that does not exist is an error; adding one needs a migration
  (`ALTER TABLE ... ADD COLUMN`). In MongoDB the document decides its own shape.
- Text in single quotes. Double quotes mean a column name: `"Surat"` gives `column "Surat" does not exist`.
- Clause order is fixed: `SELECT` → `FROM` → `WHERE` → `ORDER BY` → `LIMIT`.
- Without `ORDER BY` the row order is not promised.

Result: both checks right (the second with a correct "kyunki"). Hand-written query right on the first try
(grocery products, cheapest first). Tip given: also write the expected output, not only what the query does.

## Topic 2: changing data (2026-12-23)

| MongoDB | PostgreSQL |
| --- | --- |
| `insertOne({ name, city })` | `INSERT INTO customers (name, city) VALUES (...) RETURNING id;` |
| `updateOne(filter, { $set })` | `UPDATE customers SET city = '...' WHERE id = 5;` |
| `deleteOne(filter)` | `DELETE FROM customers WHERE id = 5;` |
| `updateMany({})` | `UPDATE` with no `WHERE`: every row changes, no warning |

- Run the same `WHERE` as a `SELECT` first, then `UPDATE` or `DELETE`.
- Target rows by `id`, not by name: two customers can share a name (the user's four "Desai Mart" rows showed `UPDATE 4`).
- A foreign key refuses to delete a customer or product that orders still point to. MongoDB does not stop this.
- One statement is all or nothing: `DELETE ... WHERE category = 'stationery'` failed on Pen and so deleted 0 rows, Stapler included.
- `BEGIN ... ROLLBACK` undoes a mistake made inside the transaction.
- Unquoted names are folded to lowercase, so `PRODUCTS` is the table `products`.

Result: check 1 half (error and reason right, did not say 0 rows), check 2 right. Hand queries right; skipped the
`SELECT` before the `UPDATE`.

## Topic 3: JOIN (2026-12-24)

| MongoDB | PostgreSQL |
| --- | --- |
| `populate("customerId")` or `$lookup` | `JOIN customers c ON o.customer_id = c.id` |
| copy the name into each order (embed) | keep the name once in `customers`, JOIN when reading |

- `JOIN` (INNER) keeps only rows that match on both sides: Joshi Mart (no orders) is missing, 6 rows.
- `LEFT JOIN` keeps every row of the left table; no match gives NULL in the right side's columns: 7 rows.
- Rows with no match: `LEFT JOIN ... WHERE o.id IS NULL`. NULL means "no value", not 0, and `= NULL` matches
  nothing (both `= 0` and `= NULL` returned 0 rows); always `IS NULL`.
- Short table names (`c`, `o`) let you write `c.name`.

Result: check 1 right (did not use the Joshi Mart example). Check 2 half: said "0 can be a real id"; the real
reason is that no match gives NULL and NULL needs `IS NULL`. Hand query (products in order 3) right on the first
try: Tea 1, Sugar 3. Tip: alias `order_items` as `oi`, since `o` already means `orders`.
