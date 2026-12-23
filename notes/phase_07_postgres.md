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
