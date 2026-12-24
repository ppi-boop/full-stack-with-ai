-- Topic 4: GROUP BY and totals. Run:  ./psql.sh -f 04_group_by.sql

\echo '--- 1. How many orders in total?'
SELECT COUNT(*) AS total_orders FROM orders;

\echo '--- 2. Orders, sorted by customer (no grouping yet)'
SELECT customer_id, id AS order_id FROM orders ORDER BY customer_id, id;

\echo '--- 3. GROUP BY: one row per customer, with a count'
SELECT customer_id, COUNT(*) AS orders
FROM orders
GROUP BY customer_id
ORDER BY customer_id;

\echo '--- 4. The same with names (JOIN + GROUP BY)'
SELECT c.name, COUNT(*) AS orders
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY orders DESC;

\echo '--- 5. SUM: money earned per category (quantity x price)'
SELECT p.category, SUM(oi.quantity * oi.unit_price_cents) AS total_cents
FROM order_items oi
JOIN products p ON p.id = oi.product_id
GROUP BY p.category;

\echo '--- 6. HAVING: only customers with more than 1 order'
SELECT c.name, COUNT(*) AS orders
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
HAVING COUNT(*) > 1;

\echo '--- 7. Error: a column that is neither grouped nor counted'
SELECT customer_id, created_at, COUNT(*) FROM orders GROUP BY customer_id;
