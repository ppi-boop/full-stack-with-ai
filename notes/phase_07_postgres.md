# Phase 7 (Corrected Plan Step 1b): PostgreSQL from the start

User ke kehne par 2026-12-23 ko shuru se restart kiya. Har example neeche asli output ke saath hai (sab 2026-12-24 ko chala ke liye gaye).

## Shuru kaise karein

| Kaam | Command |
| --- | --- |
| Server chalu karo (office Mac) | `cd ~/Documents/order-api && npm run db:start` |
| Server chal raha hai? | `npm run db:status` |
| Kaam khatam, server band | `npm run db:stop` |
| psql prompt kholo | `cd practice/phase_07 && ./psql.sh` |
| File chalao | `./psql.sh -f 03_joins.sql` |
| Data wapas shuru jaisa karo | `./psql.sh -f 00_setup.sql` |
| psql se bahar | `\q` |
| Table ka dhancha dekho | `\d customers` |

- `Connection refused` aaye to server band hai (laptop restart hone par band ho jaata hai). `npm run db:start` chalao.
- Prompt `sql_practice=>` ka matlab hai ki psql nayi query ke liye taiyaar hai. `sql_practice->` ka matlab hai ki query abhi poori nahi hui: `;` likho aur Enter dabao.
- ↑ arrow se pichhli query wapas aa jaati hai. Kuch atak jaye to `Ctrl + C`.
- Ghar (Windows) par: `PRACTICE_DATABASE_URL` set karo (`psql.sh` ke upar likha hai kaise).

## Practice data (yaad rakhne layak)

```
customers                          products
 id | name           | city         id | name     | category   | price_cents
  1 | Sharma Traders | Surat         1 | Pen      | stationery |  1200
  2 | Patel Stores   | Surat         2 | Notebook | stationery |  5500
  3 | Mehta General  | Rajkot        3 | Tea      | grocery    | 12900
  4 | Joshi Mart     | Vadodara      4 | Sugar    | grocery    |  4500
                                     5 | Stapler  | stationery |  8000

orders (id → customer_id)          order_items (kis order me kaun sa product, kitna)
 1 → 1   2 → 1   6 → 1  (Sharma)    order_id | product_id | quantity
 3 → 2   4 → 2          (Patel)        3     |     3      |    1      (Tea)
 5 → 3                  (Mehta)        3     |     4      |    3      (Sugar)
 Joshi Mart: koi order nahi           ... baaki `00_setup.sql` me
```

Paise `price_cents` me rakhe hain: 1200 = ₹12.00. Decimal ki gadbad se bachne ke liye whole number rakhte hain.

---

## Topic 1: data padhna, SELECT (2026-12-23)

### MongoDB se

| MongoDB | PostgreSQL |
| --- | --- |
| collection | table |
| document | row |
| field | column |
| `db.customers.find({})` | `SELECT * FROM customers;` |
| `find({ city: "Surat" }, { name: 1 })` | `SELECT name FROM customers WHERE city = 'Surat';` |
| `find({ price_cents: { $lt: 5000 } })` | `WHERE price_cents < 5000` |
| `.sort({ name: 1 })` / `.sort({ x: -1 })` | `ORDER BY name` / `ORDER BY x DESC` |
| `.limit(1)` | `LIMIT 1` |

### Example 1: table ka dhancha dekhna

```
sql_practice=> \d customers
 Column |  Type   | Nullable |           Default
--------+---------+----------+------------------------------
 id     | integer | not null | generated always as identity
 name   | text    | not null |
 city   | text    | not null |
```

Har column ka type fixed hai. Mongo me har document apna shape khud decide karta hai, SQL me table decide karti hai.

### Example 2: WHERE se filter

```sql
SELECT name FROM customers WHERE city = 'Surat';
```
```
      name
----------------
 Sharma Traders
 Patel Stores
(2 rows)
```

### Example 3: number par filter, aur sasta pehle

```sql
SELECT name, price_cents FROM products WHERE price_cents < 5000 ORDER BY price_cents;
```
```
 name  | price_cents
-------+-------------
 Pen   |        1200
 Sugar |        4500
```

### Example 4: sabse mehenga product

```sql
SELECT name, price_cents FROM products ORDER BY price_cents DESC LIMIT 1;
```
```
 name | price_cents
------+-------------
 Tea  |       12900
```

### Galtiyan jo error deti hain

```sql
SELECT name FROM customers WHERE city = "Surat";
-- ERROR:  column "Surat" does not exist
```
Double quotes ka matlab column ka naam hota hai. Text hamesha single quotes me likho: `'Surat'`.

```sql
SELECT name FROM customers ORDER BY name WHERE city = 'Surat';
-- ERROR:  syntax error at or near "WHERE"
```
Clauses ka order fixed hai.

### ⭐ Important

- **Order:** `SELECT` → `FROM` → `WHERE` → `ORDER BY` → `LIMIT`
- Text `'single quotes'` me likho. `"double quotes"` = column ka naam.
- `ORDER BY` na likho to rows ka order guaranteed nahi hota. Order chahiye to hamesha `ORDER BY` likho.
- `SELECT *` sirf dekhne ke liye theek hai. App ke code me sirf wahi columns maango jo chahiye.
- Query likhne se pehle expected output bhi likho, phir milao.

**Mera result:** dono checks sahi. Haath ki query (grocery products, sasta pehle) pehli baar me sahi.

---

## Topic 2: data badalna, INSERT, UPDATE, DELETE (2026-12-23)

### MongoDB se

| MongoDB | PostgreSQL |
| --- | --- |
| `insertOne({ name, city })` | `INSERT INTO customers (name, city) VALUES ('...', '...') RETURNING id;` |
| `updateOne({ _id }, { $set: { city } })` | `UPDATE customers SET city = '...' WHERE id = 5;` |
| `deleteOne({ _id })` | `DELETE FROM customers WHERE id = 5;` |
| `updateMany({}, ...)` | `UPDATE` bina `WHERE` = **saari rows badal jaati hain**, koi warning nahi |
| naya field kabhi bhi daal do | naya column chahiye to pehle migration (`ALTER TABLE ... ADD COLUMN`) |

### Example 1: INSERT aur RETURNING

```sql
INSERT INTO customers (name, city) VALUES ('Desai Mart', 'Surat') RETURNING id, name, city;
```
```
 id |    name    | city
----+------------+-------
  5 | Desai Mart | Surat
INSERT 0 1
```
`RETURNING` se nayi row ki id usi waqt mil jaati hai, jaise Mongo me `insertedId` milta hai. `id` khud mat do, database khud deta hai.

### Example 2: pehle SELECT, phir UPDATE / DELETE

```sql
SELECT id, name, city FROM customers WHERE id = 5;   -- pehle dekho ki kaun si row badlegi
UPDATE customers SET city = 'Navsari' WHERE id = 5;  -- UPDATE 1
DELETE FROM customers WHERE id = 5;                  -- DELETE 1
```
`UPDATE 1` aur `DELETE 1` batate hain ki kitni rows badli. Number zyada aaye to samjho kuch galat hua.

### Example 3: WHERE bhool gaye, BEGIN / ROLLBACK ne bachaya

```sql
BEGIN;
UPDATE customers SET city = 'Surat';   -- UPDATE 4  ← saare customers Surat ho gaye!
ROLLBACK;                               -- sab wapas pehle jaisa
```

### Example 4: jo column hai hi nahi

```sql
INSERT INTO customers (name, phone) VALUES ('Desai Mart', '999');
-- ERROR:  column "phone" of relation "customers" does not exist
```

### Example 5: foreign key delete rok deti hai

```sql
DELETE FROM customers WHERE id = 1;
-- ERROR:  update or delete on table "customers" violates foreign key constraint "orders_customer_id_fkey"
-- DETAIL:  Key (id)=(1) is still referenced from table "orders".
```
Sharma Traders ke orders abhi bhi hain, isliye database delete nahi karne deta. Mongo aisa nahi rokta: order bina customer ke reh jaata hai.

```sql
DELETE FROM products WHERE category = 'stationery';
-- ERROR ... "order_items_product_id_fkey"  →  0 rows deleted
```
Stapler kisi order me nahi tha, phir bhi wo delete nahi hua. Ek statement ya to poori chalti hai ya bilkul nahi.

### ⭐ Important

- **`UPDATE` / `DELETE` se pehle wahi `WHERE` lagake `SELECT` chalao.**
- **Row ko `id` se pakdo, naam se nahi.** Do customers ka naam same ho sakta hai: chaar "Desai Mart" the, to `UPDATE 4` aaya.
- Bina `WHERE` ke `UPDATE`/`DELETE` saari rows badal deta hai. Darr ho to pehle `BEGIN;` likho, galti ho to `ROLLBACK;`, sahi ho to `COMMIT;`.
- Ek statement = all or nothing.
- Bina quotes wale naam lowercase ho jaate hain: `PRODUCTS` = `products`.
- `ROLLBACK` ke baad bhi wo id number wapas nahi milta, agli row ko agla number milta hai. Ids me gap hona normal hai.

**Mera result:** check 1 aadha (error aur kaaran sahi, "0 rows delete" nahi bola), check 2 sahi. Haath ki queries sahi, par UPDATE se pehle SELECT nahi chalaya.

---

## Topic 3: JOIN (2026-12-24)

### Pehle samjho: do tables kyun?

`orders` me customer ka naam nahi, sirf `customer_id` (number) hai. Naam sirf ek jagah, `customers` table me, rehta hai. Naam badalna ho to sirf ek row badalni padti hai. Screen par naam dikhana hai to dono tables jodni padti hain: **yahi JOIN hai.**

Ek register me likha hai "grahak no. 1", doosre me "no. 1 = Sharma Traders". JOIN dono register saath rakh ke padhta hai.

### MongoDB se

| MongoDB | PostgreSQL |
| --- | --- |
| `populate("customerId")` ya `$lookup` | `JOIN customers c ON o.customer_id = c.id` |
| naam har order me copy (embed): ek hi read, par naam badla to har jagah badlo | naam ek jagah, padhte waqt JOIN |

### Example 1: INNER JOIN (sirf match wali rows)

```sql
SELECT o.id AS order_id, o.customer_id, c.name
FROM orders o
JOIN customers c ON o.customer_id = c.id
ORDER BY o.id;
```
```
 order_id | customer_id |      name
----------+-------------+----------------
        1 |           1 | Sharma Traders
        2 |           1 | Sharma Traders
        3 |           2 | Patel Stores
        4 |           2 | Patel Stores
        5 |           3 | Mehta General
        6 |           1 | Sharma Traders
(6 rows)
```
- `orders o`: table ka chhota naam (alias), taaki `o.id` likh sakein.
- `ON ...`: kaun sa column kis column se judta hai.
- `AS order_id`: output me column ka naya naam.
- **Joshi Mart gayab hai:** uska koi order nahi hai.

### Example 2: LEFT JOIN (left table ki har row)

```sql
SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.name, o.id;
```
```
      name      | order_id
----------------+----------
 Joshi Mart     |            ← NULL (koi match nahi)
 Mehta General  |        5
 Patel Stores   |        3
 Patel Stores   |        4
 Sharma Traders |        1
 Sharma Traders |        2
 Sharma Traders |        6
(7 rows)
```

### Example 3: jinka match nahi mila (kabhi order nahi diya)

```sql
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
```
```
    name
------------
 Joshi Mart
```

Asli app me roz ka sawaal: "kin customers ne kuch nahi kharida?", "kin products ka koi order nahi aaya?"

### Example 4: order 3 me kaun se products (meri haath ki query)

```sql
SELECT p.name, oi.quantity
FROM order_items oi
JOIN products p ON oi.product_id = p.id
WHERE oi.order_id = 3;
```
```
 name  | quantity
-------+----------
 Tea   |        1
 Sugar |        3
```

### NULL: `= 0` ya `= NULL` kaam nahi karta

```
WHERE o.id = 0      →  0 rows
WHERE o.id = NULL   →  0 rows
WHERE o.id IS NULL  →  Joshi Mart   ✅
```

### ⭐ Important

- **INNER JOIN** = sirf wo rows jinka dono taraf match ho. **LEFT JOIN** = left table ki saari rows; match na mile to right side NULL.
- JOIN me `ON` likhna mat bhoolo: wahi batata hai ki tables kaise judti hain (`foreign key = primary key`).
- **Match nahi mila = NULL**, aur NULL ka matlab "koi value nahi" hai, 0 nahi. NULL ko hamesha `IS NULL` / `IS NOT NULL` se check karo, `=` se nahi.
- Kaun si table left hai, ye matter karta hai: `customers LEFT JOIN orders` = har customer.
- Alias ko saaf rakho: `orders o`, `order_items oi`, `customers c`, `products p`.
- Naam jaise columns do tables me ho sakte hain (`name`, `id`), isliye hamesha `c.name`, `p.name` likho.

**Mera result:** check 1 sahi (Joshi Mart ka example nahi diya). Check 2 aadha: kaha "0 ek id ho sakti hai", par asli kaaran ye hai ki match na mile to NULL aata hai, jise `IS NULL` se pakadte hain. Haath ki query pehli baar me sahi (Tea 1, Sugar 3).

---

## Topic 4: GROUP BY aur totals (2026-12-24)

### Pehle samjho

6 bill pade hain, seth poochta hai "har grahak ke kitne bill?". Aap (1) har grahak ka alag **dher** banaoge, (2) har dher **ginoge**. Yahi GROUP BY hai: dher banao, phir har dher par COUNT / SUM lagao. Har dher ki **ek row** banti hai.

### MongoDB se

| MongoDB | PostgreSQL |
| --- | --- |
| `countDocuments()` | `SELECT COUNT(*) FROM orders` |
| `{ $group: { _id: "$customerId", orders: { $sum: 1 } } }` | `GROUP BY customer_id` + `COUNT(*)` |
| `$sum: "$quantity"` | `SUM(quantity)` |
| `$match` **pehle** `$group` se | `WHERE` |
| `$match` **baad** `$group` ke | `HAVING` |

### Example 1: poori table ki ginti

```sql
SELECT COUNT(*) AS total_orders FROM orders;
```
```
 total_orders
--------------
            6
```

### Example 2: har customer ke kitne orders

```sql
SELECT customer_id, COUNT(*) AS orders
FROM orders
GROUP BY customer_id
ORDER BY customer_id;
```
```
 customer_id | orders
-------------+--------
           1 |      3
           2 |      2
           3 |      1
```
6 rows sikud ke 3 ho gayi: har dher ki ek row.

### Example 3: naam ke saath (JOIN + GROUP BY)

```sql
SELECT c.name, COUNT(*) AS orders
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY orders DESC;
```
```
      name      | orders
----------------+--------
 Sharma Traders |      3
 Patel Stores   |      2
 Mehta General  |      1
```
`GROUP BY c.id, c.name`: sirf naam se nahi, kyunki do customers ka naam same ho sakta hai.

### Example 4: SUM, category ki kamai (quantity x price)

```sql
SELECT p.category, SUM(oi.quantity * oi.unit_price_cents) AS total_cents
FROM order_items oi
JOIN products p ON p.id = oi.product_id
GROUP BY p.category;
```
```
  category  | total_cents
------------+-------------
 stationery |       55300     (₹553)
 grocery    |      106200     (₹1062)
```
`SUM`, `AVG`, `MIN`, `MAX`, `COUNT`: sab har dher par chalte hain.

### Example 5: HAVING, dher banne ke baad filter

```sql
SELECT c.name, COUNT(*) AS orders
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
HAVING COUNT(*) > 1;
```
```
      name      | orders
----------------+--------
 Patel Stores   |      2
 Sharma Traders |      3
```

### Example 6: `COUNT(*)` vs `COUNT(o.id)` (LEFT JOIN me fark)

```sql
SELECT c.name, COUNT(*) AS count_star, COUNT(o.id) AS count_o_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;
```
```
      name      | count_star | count_o_id
----------------+------------+------------
 Sharma Traders |          3 |          3
 Patel Stores   |          2 |          2
 Mehta General  |          1 |          1
 Joshi Mart     |          1 |          0   ← COUNT(*) galat, COUNT(o.id) sahi
```
Joshi Mart ki ek row hai (LEFT JOIN ne rakhi), par `o.id` NULL hai. `COUNT(*)` row ginta hai = 1. `COUNT(o.id)` NULL ko nahi ginta = 0.

### Example 7: `COUNT` vs `SUM` (meri galti)

Sugar ki rows: order 3 me 3, order 5 me 10, order 6 me 2.
- `COUNT(oi.quantity)` = **3** (kitni rows / kitne orders me aaya)
- `SUM(oi.quantity)` = **15** (asal me kitna bika)

Meri haath ki query (sahi wali):
```sql
SELECT p.name, SUM(oi.quantity) AS total_sell
FROM products p
JOIN order_items oi ON oi.product_id = p.id
GROUP BY p.id, p.name
ORDER BY total_sell DESC;
```
```
   name   | total_sell
----------+------------
 Sugar    |         15
 Pen      |         14
 Notebook |          7
 Tea      |          3
```
Stapler nahi aaya: wo kabhi bika nahi, aur INNER JOIN sirf match wali rows rakhta hai. Use 0 ke saath dikhana ho to `LEFT JOIN` + `COALESCE(SUM(oi.quantity), 0)`.

### Example 7b: `COALESCE`, NULL ki jagah 0 (JavaScript ka `??`)

`COALESCE(a, b)` = pehli value jo NULL nahi hai. JS me `a ?? b` jaisa.

```sql
SELECT COALESCE(NULL, 0) AS a, COALESCE(15, 0) AS b, COALESCE(NULL, NULL, 'teesra') AS c;
```
```
 a | b  |   c
---+----+--------
 0 | 15 | teesra
```

Stapler ko bhi dikhana hai (LEFT JOIN). Kabhi bika nahi, to `SUM` ko jodne ke liye kuch mila hi nahi, isliye NULL:

```sql
SELECT p.name, COALESCE(SUM(oi.quantity), 0) AS total_sell
FROM products p
LEFT JOIN order_items oi ON oi.product_id = p.id
GROUP BY p.id, p.name;
```
```
 bina COALESCE        COALESCE ke saath
 Stapler  |           Stapler  |  0
```
App ki screen par khaali jagah ki jagah "0" dikhta hai, aur JS me `null + 5` jaisi gadbad nahi hoti.

### Example 8: aam error

```sql
SELECT customer_id, created_at, COUNT(*) FROM orders GROUP BY customer_id;
-- ERROR:  column "orders.created_at" must appear in the GROUP BY clause or be used in an aggregate function
```
Sharma ke dher me 3 alag dates hain; ek row me kaunsi dikhaye? Database guess nahi karta.

### ⭐ Important

- **Order:** `SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT`
- **SELECT me sirf do tarah ke column:** jo `GROUP BY` me hain, ya jo `COUNT/SUM/...` ke andar hain.
- **`WHERE`** dher banne se pehle rows chhaanta hai; **`HAVING`** dher banne ke baad dher chhaanta hai. `WHERE COUNT(*) > 1` error hai, kyunki tab tak ginti hui hi nahi.
- **Ginti = `COUNT`, jod = `SUM`.** "Kitne orders" → COUNT. "Kitna bika / kitne paise" → SUM.
- **`COUNT(*)`** = rows. **`COUNT(column)`** = jin rows me wo column NULL nahi. LEFT JOIN ke saath hamesha `COUNT(right_table.id)`.
- Group naam se nahi, **id se** (`GROUP BY c.id, c.name`).
- INNER JOIN + GROUP BY me jinka match nahi, wo list me aate hi nahi (Stapler, Joshi Mart).
- Sab dikhane ho to LEFT JOIN. Tab `SUM` khaali dher par NULL deta hai; `COALESCE(SUM(...), 0)` use 0 banata hai. (`COUNT` khaali dher par khud 0 deta hai.)

**Mera result:** check 1 sahi (WHERE group se pehle chalta hai). Check 2 galat: number nahi bataya (sahi: 0, kyunki `COUNT(o.id)` NULL nahi ginta). Haath ki query pehli baar `COUNT` se likhi (galat: rows gini), dobara `SUM` se sahi. Andaza (expected output) dono baar nahi likha.

---

## Topic 5: Index aur EXPLAIN (2026-12-24)

### Pehle samjho

500 pages ki kitaab me "JOIN" dhoondhna hai. **Bina index:** page 1 se 500 tak har page padho. **Index ke saath:** peeche wala index kholo, "JOIN → page 212", seedha wahan jao. Database index = ek alag sorted list jo batati hai ki kaunsi value kahan rakhi hai.

Practice ke liye `05_indexes.sql` alag table `big_orders` (2,00,000 rows) banata hai. Hamare 6 orders par fark dikhta hi nahi. Dobara chalao to table phir se ban jaati hai.

### MongoDB se

| MongoDB | PostgreSQL |
| --- | --- |
| `db.orders.createIndex({ customerId: 1 })` | `CREATE INDEX big_orders_customer_id_idx ON big_orders (customer_id);` |
| `.explain("executionStats")` | `EXPLAIN ANALYZE SELECT ...` |
| `COLLSCAN` (har document padha) | `Seq Scan` (har row padhi) |
| `IXSCAN` (index use hua) | `Index Scan` / `Bitmap Index Scan` |
| `_id` ka index apne aap | primary key ka index apne aap |

### Example 1: bina index (Seq Scan)

```sql
EXPLAIN ANALYZE SELECT * FROM big_orders WHERE customer_id = 777;
```
```
 Seq Scan on big_orders  (actual time=0.051..59.252 rows=10)
   Filter: (customer_id = 777)
   Rows Removed by Filter: 199990
 Execution Time: 59.282 ms
```
Kya padhna hai:
- **`Seq Scan`** = har row padhi.
- **`Rows Removed by Filter: 199990`** vs **`rows=10`** = 2 lakh padhi, 10 kaam ki. Yahi "bekaar mehnat" ka sabse saaf nishaan hai.
- `Execution Time` = kitna time laga.

### Example 2: index banao, wahi query

```sql
CREATE INDEX big_orders_customer_id_idx ON big_orders (customer_id);
EXPLAIN ANALYZE SELECT * FROM big_orders WHERE customer_id = 777;
```
```
 Bitmap Heap Scan on big_orders  (actual time=0.030..0.037 rows=10)
   ->  Bitmap Index Scan on big_orders_customer_id_idx
         Index Cond: (customer_id = 777)
 Execution Time: 0.055 ms
```
Plan me **index ka naam** = index use hua. "Rows Removed" gayab. **59 ms → 0.055 ms (~1000x).**

### Example 3: meri haath ki query (amount_cents)

```sql
CREATE INDEX big_orders_amount_idx ON big_orders (amount_cents);
EXPLAIN ANALYZE SELECT * FROM big_orders WHERE amount_cents = 5000;
```
```
 Pehle:  Seq Scan ... Rows Removed by Filter: 199998 ... Execution Time: 10.853 ms
 Baad:   Bitmap Index Scan on big_orders_amount_idx ... Execution Time: 0.073 ms   (~150x)
```

### Example 4: PK ka index khud banta hai, FK ka nahi

```
sql_practice=> \d orders
Indexes:
    "orders_pkey" PRIMARY KEY, btree (id)              ← khud bana
Foreign-key constraints:
    "orders_customer_id_fkey" FOREIGN KEY (customer_id) ...   ← iska index NAHI
```
JOIN `customer_id` par hota hai, isliye FK column par index khud banao.

### Example 5: index ki keemat

```sql
SELECT pg_size_pretty(pg_relation_size('big_orders'))                 AS table_size,
       pg_size_pretty(pg_relation_size('big_orders_customer_id_idx')) AS index_size;
```
```
 table_size | index_size
------------+------------
 11 MB      | 1856 kB
```
Jagah leta hai, aur har `INSERT/UPDATE/DELETE` par index bhi update hota hai (likhna slow).

### ⭐ Important

- **Slow query ka pehla kadam: `EXPLAIN ANALYZE`.** Andaza mat lagao, plan padho.
- Plan me dekho: **`Seq Scan`** + **`Rows Removed by Filter`** bahut bada aur **`rows=`** chhota → index chahiye. Sirf time se pata nahi chalta (10 ms chhoti table par theek ho sakta hai).
- Index ka naam plan me dikhe (`Index Scan` / `Bitmap Index Scan on ..._idx`) = index use hua.
- **Index kahan:** jo column `WHERE`, `JOIN ... ON` ya `ORDER BY` me baar baar aata hai. **Foreign key columns par hamesha** (PostgreSQL khud nahi banata).
- **Har column par index mat lagao:** jagah leta hai aur har write slow karta hai.
- ⚠️ **`EXPLAIN ANALYZE` query sach me chalata hai.** `EXPLAIN ANALYZE DELETE ...` = rows sach me delete. Sirf plan: `EXPLAIN` (bina ANALYZE), ya `BEGIN; ... ROLLBACK;` ke andar.
- Mongo me bhi bilkul yahi: `COLLSCAN` bura, `IXSCAN` achha.

**Mera result:** check 1 sahi (jagah + insert slow). Check 2 aadha: `Seq Scan` sahi, doosri line `Execution Time` boli; sahi line `Rows Removed by Filter: 199998` (2 lakh padhi, 2 kaam ki); fix (index) sahi. Haath ka kaam pehli baar me sahi: index bana, `Bitmap Index Scan`, 10.8 ms → 0.073 ms. Is baar andaza likha ("fast ho jaegi"), achhi aadat; aur pakka likhna ho to "Index Scan, 1 ms se kam".

---

## Jaldi revision (ek nazar me)

```sql
-- padhna
SELECT col1, col2 FROM t WHERE ... ORDER BY col DESC LIMIT 5;
-- naya
INSERT INTO t (a, b) VALUES ('x', 'y') RETURNING id;
-- badalna (pehle SELECT, id se)
UPDATE t SET a = 'z' WHERE id = 5;
DELETE FROM t WHERE id = 5;
-- surakshit try
BEGIN;  ...  ROLLBACK;   -- ya COMMIT;
-- jodna
SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id;
-- sab customers, order ho ya na ho
... FROM customers c LEFT JOIN orders o ON o.customer_id = c.id;
-- jinka match nahi
... LEFT JOIN ... WHERE o.id IS NULL;
-- dher banao, gino / jodo
SELECT c.name, COUNT(o.id) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name HAVING COUNT(o.id) > 1;
SELECT p.name, SUM(oi.quantity) FROM ... GROUP BY p.id, p.name;
-- slow query? plan padho
EXPLAIN ANALYZE SELECT * FROM big_orders WHERE customer_id = 777;   -- Seq Scan = har row padhi
CREATE INDEX big_orders_customer_id_idx ON big_orders (customer_id); -- ab Index Scan
```

| Error | Matlab |
| --- | --- |
| `Connection refused` | server band hai, `npm run db:start` |
| `column "Surat" does not exist` | text par double quotes laga diye |
| `syntax error at or near "WHERE"` | clauses ka order galat |
| `column "phone" ... does not exist` | column table me hai hi nahi |
| `violates foreign key constraint` | doosri table abhi bhi is row ko point kar rahi hai |
| `must appear in the GROUP BY clause` | SELECT me aisa column jo na group me hai, na COUNT/SUM me |
