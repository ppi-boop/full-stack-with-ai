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
```

| Error | Matlab |
| --- | --- |
| `Connection refused` | server band hai, `npm run db:start` |
| `column "Surat" does not exist` | text par double quotes laga diye |
| `syntax error at or near "WHERE"` | clauses ka order galat |
| `column "phone" ... does not exist` | column table me hai hi nahi |
| `violates foreign key constraint` | doosri table abhi bhi is row ko point kar rahi hai |
