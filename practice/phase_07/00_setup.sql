-- Practice schema for Phase 7. It mirrors Project 2, with small whole-number ids so the output is easy to read.
-- Run again any time: it starts by dropping and rebuilding everything.
DROP TABLE IF EXISTS order_items, orders, products, customers;

CREATE TABLE customers (
  id   int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  city text NOT NULL
);
CREATE TABLE products (
  id          int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        text NOT NULL,
  category    text NOT NULL,
  price_cents int  NOT NULL CHECK (price_cents >= 0)
);
CREATE TABLE orders (
  id          int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id int  NOT NULL REFERENCES customers (id),
  created_at  date NOT NULL
);
CREATE TABLE order_items (
  order_id         int NOT NULL REFERENCES orders (id),
  product_id       int NOT NULL REFERENCES products (id),
  quantity         int NOT NULL CHECK (quantity > 0),
  unit_price_cents int NOT NULL,
  PRIMARY KEY (order_id, product_id)
);

INSERT INTO customers (name, city) VALUES
  ('Sharma Traders', 'Surat'), ('Patel Stores', 'Surat'), ('Mehta General', 'Rajkot'), ('Joshi Mart', 'Vadodara');
INSERT INTO products (name, category, price_cents) VALUES
  ('Pen', 'stationery', 1200), ('Notebook', 'stationery', 5500), ('Tea', 'grocery', 12900),
  ('Sugar', 'grocery', 4500), ('Stapler', 'stationery', 8000);
INSERT INTO orders (customer_id, created_at) VALUES
  (1, '2026-12-01'), (1, '2026-12-05'), (2, '2026-12-03'), (2, '2026-12-10'), (3, '2026-12-07'), (1, '2026-12-12');
INSERT INTO order_items (order_id, product_id, quantity, unit_price_cents) VALUES
  (1, 1, 10, 1200), (1, 3, 2, 12900),
  (2, 2, 5, 5500),
  (3, 3, 1, 12900), (3, 4, 3, 4500),
  (4, 1, 4, 1200),
  (5, 4, 10, 4500), (5, 2, 2, 5500),
  (6, 4, 2, 4500);
