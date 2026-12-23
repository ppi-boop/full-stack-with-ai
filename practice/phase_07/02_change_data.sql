-- Topic 2: data badalna (INSERT, UPDATE, DELETE). Chalao:  ./psql.sh -f 02_change_data.sql
-- Aakhir me 00_setup.sql dobara chalta hai, to data hamesha wapas pehle jaisa ho jaata hai.

\echo '--- 1. INSERT: naya customer. id khud banta hai. RETURNING = jo row bani wo dikhao.   Mongo: insertOne({...})'
INSERT INTO customers (name, city) VALUES ('Desai Mart', 'Surat') RETURNING id, name, city;

\echo '--- 2. UPDATE: sirf Desai Mart ka city badlo.   Mongo: updateOne({ name: "Desai Mart" }, { $set: { city: "Ahmedabad" } })'
UPDATE customers SET city = 'Ahmedabad' WHERE name = 'Desai Mart' RETURNING id, name, city;

\echo '--- 3. DELETE: sirf Desai Mart hatao.   Mongo: deleteOne({ name: "Desai Mart" })'
DELETE FROM customers WHERE name = 'Desai Mart' RETURNING id, name;

\echo '--- 4. KHATRA: WHERE bhool gaye. (BEGIN ... ROLLBACK ke andar, taaki kuch na bigde)'
BEGIN;
UPDATE customers SET city = 'Mumbai';
SELECT name, city FROM customers ORDER BY id;
ROLLBACK;

\echo '--- 5. ROLLBACK ke baad: sab wapas'
SELECT name, city FROM customers ORDER BY id;

\echo '--- 6. Sharma Traders (id 1) ke orders hain. Kya use delete kar sakte hain?'
DELETE FROM customers WHERE id = 1;

\echo '--- reset: practice data wapas pehle jaisa'
\i 00_setup.sql
