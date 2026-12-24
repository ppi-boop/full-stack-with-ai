-- Topic 5: indexes and EXPLAIN. Run:  ./psql.sh -f 05_indexes.sql
-- Our 6 orders are too few to see anything, so this file builds a separate table with 200,000 rows.
-- It does not touch customers, products, orders or order_items. Safe to run again.

DROP TABLE IF EXISTS big_orders;
CREATE TABLE big_orders (
  id           int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id  int  NOT NULL,
  city         text NOT NULL,
  amount_cents int  NOT NULL,
  created_at   date NOT NULL
);
-- generate_series(1, 200000) gives the numbers 1..200000; each number becomes one row.
INSERT INTO big_orders (customer_id, city, amount_cents, created_at)
SELECT (g % 20000) + 1,
       (ARRAY['Surat', 'Rajkot', 'Vadodara', 'Ahmedabad'])[(g % 4) + 1],
       (g * 37) % 100000,
       DATE '2026-01-01' + (g % 365)
FROM generate_series(1, 200000) AS g;
ANALYZE big_orders;   -- lets PostgreSQL learn what the data looks like

\echo '--- 1. How many rows?'
SELECT COUNT(*) FROM big_orders;

\echo '--- 2. Find one customer WITHOUT an index'
EXPLAIN ANALYZE SELECT * FROM big_orders WHERE customer_id = 777;

\echo '--- 3. Add an index on customer_id'
CREATE INDEX big_orders_customer_id_idx ON big_orders (customer_id);

\echo '--- 4. The same query WITH the index'
EXPLAIN ANALYZE SELECT * FROM big_orders WHERE customer_id = 777;

\echo '--- 5. The indexes on the table (the primary key got one automatically)'
\d big_orders

\echo '--- 6. An index takes space on disk'
SELECT pg_size_pretty(pg_relation_size('big_orders'))                 AS table_size,
       pg_size_pretty(pg_relation_size('big_orders_customer_id_idx')) AS index_size;
