# Topic 4: functions, JavaScript se compare karke.
# Chalao:  python3 practice/python/04_functions.py


# 1. def + return.  JS: function lineTotal(qty, price) { return qty * price; }
def line_total(qty, price_paise):
    return qty * price_paise


print("1.", line_total(3, 4500))


# 2. return bhool gaye = None milta hai (JS me undefined)
def line_total_bug(qty, price_paise):
    qty * price_paise  # hisaab hua, par wapas kuch nahi bheja


print("2.", line_total_bug(3, 4500))


# 3. Default value.  JS: function rupees(paise, symbol = "₹")
def rupees(paise, symbol="₹"):
    return f"{symbol}{paise / 100}"


print("3.", rupees(13500), "|", rupees(13500, "Rs "))


# 4. Keyword arguments: naam lekar bhejo, order ki zaroorat nahi
def make_product(name, price_paise, category="general", stock=0):
    return {"name": name, "price_paise": price_paise, "category": category, "stock": stock}


print("4.", make_product("Tea", 12900, stock=20))  # category default reh gaya
print("  ", make_product(price_paise=1200, name="Pen", category="stationery"))


# 5. Function ko list of dicts do (asli kaam aisa hi dikhta hai)
def order_total(items):
    return sum(item["qty"] * item["price_paise"] for item in items)


order_items = [
    {"name": "Tea", "qty": 1, "price_paise": 12900},
    {"name": "Sugar", "qty": 3, "price_paise": 4500},
]
print("5.", order_total(order_items), "|", rupees(order_total(order_items)))


# 6. *args = jitne chaho utne values.  JS: function addAll(...nums)
def add_all(*nums):
    return sum(nums)


print("6.", add_all(1200, 5500), add_all(1200, 5500, 4500))

# 7. lambda = chhota ek line ka function.  JS: p => p / 100
to_rupees = lambda p: p / 100  # noqa: E731  (asli code me def behtar hai)
print("7.", to_rupees(4500))
print("   sorted by price:", sorted(order_items, key=lambda item: item["price_paise"]))


# 8. TRAP: default me list mat do. Wo list ek hi baar banti hai aur har call me share hoti hai.
def add_to_cart_bug(item, cart=[]):
    cart.append(item)
    return cart


print("8. bug :", add_to_cart_bug("Pen"), add_to_cart_bug("Tea"))  # Tea wali cart me Pen bhi!


def add_to_cart(item, cart=None):
    if cart is None:
        cart = []  # har call me nayi list
    cart.append(item)
    return cart


print("   sahi:", add_to_cart("Pen"), add_to_cart("Tea"))
