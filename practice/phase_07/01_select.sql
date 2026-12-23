-- Topic 1: data padhna (SELECT). Chalao:  ./psql.sh -f 01_select.sql
-- MongoDB me iska jodidaar: db.customers.find(...)

\echo '--- 0. customers table ka dhaancha: kaun se column, kis type ke  (psql command: \\d customers)'
\d customers

\echo '--- 1. Saari rows, saare column.   Mongo: db.customers.find()'
SELECT * FROM customers;

\echo '--- 2. Sirf do column.   Mongo: db.customers.find({}, { name: 1, city: 1 })'
SELECT name, city FROM customers;

\echo '--- 3. WHERE: sirf Surat wale.   Mongo: db.customers.find({ city: "Surat" })'
SELECT name, city FROM customers WHERE city = 'Surat';

\echo '--- 4. ORDER BY: naam ke hisaab se, A se Z.   Mongo: .sort({ name: 1 })'
SELECT name, city FROM customers ORDER BY name;

\echo '--- 5. Sab saath: Surat wale, naam se, sirf pehla 1.   Mongo: .find({ city: "Surat" }).sort({ name: 1 }).limit(1)'
SELECT name, city FROM customers WHERE city = 'Surat' ORDER BY name LIMIT 1;

\echo '--- 6. Number par filter: 50 rupaye (5000 paise) se mehenge, mehenga pehle.   Mongo: .find({ price_cents: { $gt: 5000 } }).sort({ price_cents: -1 })'
SELECT name, price_cents FROM products WHERE price_cents > 5000 ORDER BY price_cents DESC;
