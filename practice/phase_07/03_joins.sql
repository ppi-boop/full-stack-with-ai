-- Topic 3: JOIN. Run:  ./psql.sh -f 03_joins.sql
\echo '--- 1. orders alone: who placed order 1? Only a number, customer_id.'
SELECT id, customer_id, created_at FROM orders ORDER BY id;

\echo '--- 2. JOIN: put the customer row next to each order (match on customer_id = customers.id).'
SELECT o.id AS order_id, c.name AS customer, c.city, o.created_at
FROM orders o
JOIN customers c ON c.id = o.customer_id
ORDER BY o.id;

\echo '--- 3. INNER JOIN (the default JOIN) keeps only customers that HAVE orders. Joshi Mart is missing.'
SELECT c.name, o.id AS order_id
FROM customers c
JOIN orders o ON o.customer_id = c.id
ORDER BY c.name, o.id;

\echo '--- 4. LEFT JOIN keeps EVERY customer; where there is no order the order columns are NULL.'
SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.name, o.id;

\echo '--- 5. Use that NULL to find customers who never ordered.'
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
