# Topic 3: list (JS array) aur dict (JS object), JavaScript se compare karke.
# Chalao:  python3 practice/python/03_lists_dicts.py

# ---------- LIST = JS array ----------
products = ["Pen", "Notebook", "Tea"]
products.append("Sugar")  # JS: products.push("Sugar")
print("1.", products, "| len =", len(products))  # JS: products.length

print("2. pehla:", products[0], "| aakhri:", products[-1])  # JS: products.at(-1)
print("   'Tea' hai?", "Tea" in products)  # JS: products.includes("Tea")

# Slicing: [start:stop], stop shamil nahi (range jaisa)
print("3. [1:3] =", products[1:3])  # JS: products.slice(1, 3)
print("   [:2]  =", products[:2])  # shuru se 2 tak
print("   [-2:] =", products[-2:])  # aakhri 2

# ---------- DICT = JS object ----------
product = {"name": "Tea", "category": "grocery", "price_paise": 12900}
print("4.", product["name"])  # JS: product.name  (Python me dot nahi, ["..."] lagta hai)
product["stock"] = 20  # naya key jodo, JS jaisa
print("   ", product)

# Jo key hai hi nahi
try:
    print(product["discount"])  # JS me undefined milta, Python me error
except KeyError as error:
    print("5. KeyError:", error)
print("   .get() se:", product.get("discount"), "|", product.get("discount", 0))  # JS: product.discount ?? 0

# dict par loop: .items() = JS ka Object.entries()
for key, value in product.items():
    print(f"6. {key} = {value}")

# ---------- LIST OF DICTS = SQL ki rows / Mongo ke documents / API ka JSON ----------
order_items = [
    {"name": "Tea", "qty": 1, "price_paise": 12900},
    {"name": "Sugar", "qty": 3, "price_paise": 4500},
    {"name": "Pen", "qty": 10, "price_paise": 1200},
]
total = 0
for item in order_items:
    total += item["qty"] * item["price_paise"]
print("7. order total:", total, "paise = ₹", total / 100)

# ---------- COMPREHENSION = JS ka map / filter, ek line me ----------
prices = [1200, 5500, 12900, 4500]
rupees = [p / 100 for p in prices]  # JS: prices.map(p => p / 100)
cheap = [p for p in prices if p < 5000]  # JS: prices.filter(p => p < 5000)
names = [item["name"] for item in order_items]  # JS: orderItems.map(i => i.name)
print("8. map   :", rupees)
print("   filter:", cheap)
print("   names :", names)
print("   sum/max/min:", sum(prices), max(prices), min(prices))  # JS me reduce / Math.max(...)
