# Phase 8 (Corrected Plan Step 2): Python for a JavaScript developer

Started 2026-12-23. Python on this laptop: 3.11.0 (`python3`). uv is not installed yet; it comes with the setup topic.
Practice files: `practice/python/`. Handbook source: `parts/p04_phases8-9_projects3-4.md`.

## Topic 1: run a file, variables, types, None, operators (2026-12-23)

Run: `python3 file.py` (JS: `node file.js`). Typing `python3` alone opens the REPL (JS: `node`).

| Idea | Python | JavaScript |
| --- | --- | --- |
| Variable | `name = "Ravi"` | `const name = "Ravi"` |
| Constant | `MAX_ITEMS = 50` (a naming rule only, not enforced) | `const` (enforced) |
| Block | `if age >= 18:` then 4 spaces | `if (age >= 18) { ... }` |
| Template string | `f"Naam {name}"` | `` `Naam ${name}` `` |
| Division | `7 / 2` is `3.5`, `10 / 5` is `2.0`, `7 // 2` is `3` | `7 / 2` is `3.5`, `Math.floor(7 / 2)` |
| Nothing | `None` only, checked with `is None` | `null` and `undefined` |
| Logic | `True`, `False`, `and`, `or`, `not` | `true`, `false`, `&&`, `\|\|`, `!` |
| Empty list or dict | **falsy** | `[]` and `{}` are **truthy** |
| `"5" + 5` | **TypeError** | `"55"` |
| Type of a value | `type(x)` | `typeof x` |

The three that bite a JavaScript developer:
1. Indentation is the syntax. A missing indent is an `IndentationError` before anything runs.
2. An empty list or dict is falsy, so `if items:` means "if the list has something".
3. Python never mixes a string and a number on its own. Convert with `str()` or `int()`.

Same as JavaScript: `0.1 + 0.2` is `0.30000000000000004` (floats). For money, whole paise or cents, as in Project 2.

### Examples (real output, `practice/python/01_basics.py`)

```python
if age >= 18:              # JS: if (age >= 18) {
    print(name, "adult hai")
```
```
Ravi adult hai
```

Indent bhool gaye:
```
    print("adult")
    ^
IndentationError: expected an indented block after 'if' statement on line 2
```

```python
print(f"Naam {name}, umar {age}")   # JS: `Naam ${name}, umar ${age}`   →  Naam Ravi, umar 25
phone = None
print(phone is None)                # True   (SQL ka IS NULL jaisa)
print(age >= 18 and not is_admin)   # JS: age >= 18 && !isAdmin   →  True
```

Khaali list falsy:
```python
items = []
if items:
    print("cart me saaman hai")
else:
    print("cart khali hai")         # ← ye chalta hai. JS me if ([]) andar jaata.
```

String + number:
```python
print("5" + 5)       # TypeError: can only concatenate str (not "int") to str
"5" + str(5)         # "55"
int("5") + 5         # 10
f"Total: {500}"      # "Total: 500"
```

Division:
```python
7 / 2     # 3.5
10 / 5    # 2.0   (hamesha float)
7 // 2    # 3     (JS: Math.floor(7 / 2))
```

f-string me hisaab (meri haath ki exercise):
```python
price_paise = 4500
qty = 3
print(f"{qty} x Sugar = ₹{price_paise * qty / 100}")   # 3 x Sugar = ₹135.0
```
`qty = 5` karo to output khud `5 x Sugar = ₹225.0` ho jaata hai. **Jawab khud mat likho (`"₹135.0"`), `{ }` me variable / hisaab likho.**

`//` paise kaat deta hai: `13650 // 100` = `136`, par `13650 / 100` = `136.5`. Paise dikhane ke liye `/`.

### ⭐ Important

- Space hi block hai: `if ...:` ke baad 4 space. Galat indent = `IndentationError`, code chalta hi nahi.
- `[]`, `{}`, `""`, `0`, `None` sab **falsy**. `if items:` = "list me kuch hai?". JS me `[]` aur `{}` truthy hain.
- "Value hai hi nahi" check karna ho to **`is None`**, `if x:` nahi (wo `0` aur `""` ko bhi "nahi" maanta hai).
- Python string + number kabhi khud nahi jodta: `str()` / `int()` ya f-string.
- `/` hamesha float, `//` neeche wala pura number.
- Prompt (`python3` → `>>>`): `if` ke baad `...` aata hai, andar 4 space, block khatam karne ke liye khaali Enter. Bahar: `exit()`.

**Mera result (2026-12-25):** check 1 jawab sahi ("B") par "kyunki" aur JS wala hissa nahi. Check 2 sahi (dono tarike). Haath ka kaam: pehli baar jawab hard-code kiya (`f"3 x Sugar = ₹135.0"`) aur chalaya nahi; dobara chalaya: `is None` sahi, total variables se sahi (`135.0`), `//` khud try kiya; poori line `{qty} x Sugar = ₹...` nahi likhi.

## Topic 2: conditions aur loops (2026-12-25)

Practice file: `practice/python/02_loops.py`.

| JavaScript | Python |
| --- | --- |
| `else if` | `elif` |
| `a ? b : c` | `b if a else c` |
| `for (const x of arr)` | `for x in arr:` |
| `for (let i = 0; i < n; i++)` | `for i in range(n):` |
| `arr.forEach((x, i) => ...)` | `for i, x in enumerate(arr):` |
| `i++` | `i += 1` (`++` = SyntaxError) |
| `break`, `continue` | same |

### Examples (real output)

```python
total_paise = 75000
if total_paise >= 100000:
    print("10% discount")
elif total_paise >= 50000:
    print("5% discount")        # ← ye chala
else:
    print("koi discount nahi")
```

```python
label = "available" if stock > 0 else "out of stock"   # stock = 0  →  out of stock
```

```python
for i in range(3): print(i)          # 0 1 2   (3 shamil nahi)
list(range(1, 6))                    # [1, 2, 3, 4, 5]
list(range(0, 10, 2))                # [0, 2, 4, 6, 8]
list(range(2, 5))                    # [2, 3, 4]
```

```python
products = ["Pen", "Notebook", "Tea"]
for number, product in enumerate(products, start=1):
    print(f"{number}. {product}")    # 1. Pen  2. Notebook  3. Tea
```

```python
stock = 3
while stock > 0:
    stock -= 1          # ye line hata do = infinite loop (stock kabhi nahi badlega)
```

```python
prices = [1200, 0, 5500, 99999, 4500]
for price in prices:
    if price == 0:
        continue        # ye chhodo, agla dekho
    if price > 50000:
        break           # poora loop band; 4500 kabhi nahi aaya
    print(price)        # 1200, 5500
```

Meri haath ki exercise (sahi version):
```python
cart = [1200, 5500, 12900, 4500]     # paise
total = 0                            # loop se PEHLE
for ind, price in enumerate(cart, start=1):
    print(f"{ind}. ₹{price / 100}")  # 1. ₹12.0  2. ₹55.0  3. ₹129.0  4. ₹45.0
    total += price
print("free delivery" if total >= 20000 else "delivery ₹40")   # total 24100 → free delivery
```

Meri galti: `total < 2000` likha (₹20, paise nahi gine). Test:
```
total 24100 (₹241): free delivery  ✅
total 5000  (₹50):  free delivery  ❌  (sahi: delivery ₹40)
```

### ⭐ Important

- `elif`, `( )` nahi, colon + 4 space.
- `range(a, b)` me `b` shamil nahi.
- Jodna ho to variable **loop se pehle** `total = 0`; warna `NameError: name 'total' is not defined`.
- `+=` beech me space nahi (`+ =` = SyntaxError). `++` hota hi nahi.
- Indent tay karta hai ki line loop ke andar hai ya bahar.
- `while` me sharat badalne wali line zaroor (warna infinite loop; `Ctrl + C` se roko).
- Ek line wala if bhi `print( )` ke andar likho, warna file me kuch nahi dikhta.
- **Unit dekho:** paise vs rupaye. ₹200 = 20000 paise.
- **Kam se kam 3 value se test:** bada, chhota, aur boundary (theek 20000).
- Python prompt: loop ke baad **khaali Enter**, `>>>` aane par agli line. Warna `SyntaxError`.

**Mera result:** check 1 aur 2 sahi, dono "kyunki" ke saath. Haath ka kaam 4 try me: pehli baar bina chalaye (`+ =`, `total = 0` nahi, number/₹ nahi, condition ulti); prompt ka khaali-Enter rule sikha; aakhir me if/else ke message badal ke output sahi kiya, par 2000 (₹20) vs 20000 (₹200) wali unit galti nahi pakdi.

## Topic 3: list aur dict (2026-12-25)

Practice file: `practice/python/03_lists_dicts.py`. **list = JS array, dict = JS object.**

| JavaScript | Python |
| --- | --- |
| `arr.push(x)` | `items.append(x)` |
| `arr.length` | `len(items)` |
| `arr.at(-1)` | `items[-1]` |
| `arr.slice(1, 3)` | `items[1:3]` |
| `arr.includes(x)` | `x in items` |
| `obj.name` | `d["name"]` (dot nahi chalta) |
| `obj.x ?? 0` | `d.get("x", 0)` |
| `Object.entries(obj)` | `d.items()` |
| `arr.map(f)` | `[f(x) for x in items]` |
| `arr.filter(f)` | `[x for x in items if f(x)]` |
| `reduce` / `Math.max(...)` | `sum(items)`, `max(items)`, `min(items)` |

### Examples (real output)

```python
products = ["Pen", "Notebook", "Tea"]
products.append("Sugar")      # ['Pen', 'Notebook', 'Tea', 'Sugar'], len 4
products[0], products[-1]     # 'Pen', 'Sugar'
"Tea" in products             # True
```

Slicing (stop shamil nahi):
```python
products[1:3]    # ['Notebook', 'Tea']
products[:2]     # ['Pen', 'Notebook']
products[-2:]    # ['Tea', 'Sugar']
nums = [10, 20, 30, 40, 50]
nums[:2]         # [10, 20]
nums[-3:]        # [30, 40, 50]
```

dict:
```python
product = {"name": "Tea", "category": "grocery", "price_paise": 12900}
product["name"]               # 'Tea'
product["stock"] = 20         # naya key
product.name                  # AttributeError: 'dict' object has no attribute 'name'
product["discount"]           # KeyError: 'discount'   (JS: undefined)
product.get("discount")       # None
product.get("discount", 0)    # 0
for key, value in product.items():
    print(f"{key} = {value}")
```

List of dicts (SQL rows / Mongo documents / JSON):
```python
order_items = [
    {"name": "Tea",   "qty": 1,  "price_paise": 12900},
    {"name": "Sugar", "qty": 3,  "price_paise": 4500},
    {"name": "Pen",   "qty": 10, "price_paise": 1200},
]
```

Comprehension (meri haath ki exercise, sahi version):
```python
[oi["name"] for oi in order_items if oi["qty"] >= 3]            # ['Sugar', 'Pen']
[oi["qty"] * oi["price_paise"] for oi in order_items]            # [12900, 13500, 12000]
sum([oi["qty"] * oi["price_paise"] for oi in order_items])       # 38400
```

Meri galtiyan (pehli try):
```python
[oi["name"] for oi in order_items if order_items["qty"] >= 3]
# TypeError: list indices must be integers or slices, not str   ← poori list se "qty" maanga; ek item (oi) se maango
[total += oi["qty"] * oi["price_paise"] for oi in order_items]
# SyntaxError   ← comprehension sirf list banata hai; total ke liye sum([...])
```

### ⭐ Important

- dict me `d["key"]`, dot nahi. Keys par quotes.
- Missing key: `d["x"]` = **KeyError** (JS `undefined` deta). Key ho bhi sakti hai, nahi bhi → `d.get("x", default)`. Key honi hi chahiye → `d["x"]` (gadbad turant pakdi jaati hai).
- Slicing aur `range`: stop shamil nahi. `-1` = aakhri.
- Comprehension padho: "**ye do**, **har x ke liye** jo **list** me hai, **agar** shart". Condition me loop wala ek item (`oi`) use karo, poori list nahi.
- Comprehension ke andar `+=` jaisa kaam nahi; jodna ho to `sum([...])`.
- `items.sort()` list ko badalta hai aur `None` deta hai; nayi list chahiye to `sorted(items)`.

**Mera result:** check 1 sahi (kab `[]` use karna hai ye nahi bola), check 2 sahi. Haath ka kaam: pehli baar bina chalaye bheja (line 1 me `order_items["qty"]`, line 3 me comprehension ke andar `+=`); dobara chala ke teeno sahi: `['Sugar', 'Pen']`, `[12900, 13500, 12000]`, `38400`. Andaza nahi likha.

## Topic 4: functions (2026-12-25)

Practice file: `practice/python/04_functions.py`.

| JavaScript | Python |
| --- | --- |
| `function f(a, b = 1) {}` | `def f(a, b=1):` |
| `return` bhool gaye = `undefined` | `return` bhool gaye = `None` |
| argument kam bheja = `undefined` | argument kam bheja = `TypeError: f() missing 1 required positional argument` |
| `f({ stock: 20 })` (options object) | `f(stock=20)` (keyword argument) |
| `(...nums) =>` | `def f(*nums):` |
| `p => p / 100` | `lambda p: p / 100` |

### Examples (real output)

```python
def line_total(qty, price_paise):
    return qty * price_paise
line_total(3, 4500)                  # 13500

def line_total_bug(qty, price_paise):
    qty * price_paise                # return nahi
line_total_bug(3, 4500)              # None
```

Default aur keyword arguments:
```python
def rupees(paise, symbol="₹"):
    return f"{symbol}{paise / 100}"
rupees(13500)                        # '₹135.0'
rupees(13500, "Rs ")                 # 'Rs 135.0'

def make_product(name, price_paise, category="general", stock=0):
    return {"name": name, "price_paise": price_paise, "category": category, "stock": stock}
make_product("Tea", 12900, stock=20)
# {'name': 'Tea', 'price_paise': 12900, 'category': 'general', 'stock': 20}
make_product(price_paise=1200, name="Pen", category="stationery")   # naam se bhejo to order matter nahi
```

Function ka jawab doosre function ko:
```python
def order_total(items):
    return sum(item["qty"] * item["price_paise"] for item in items)
rupees(order_total(order_items))     # '₹264.0'  (Tea 1 + Sugar 3)
```

`*args` aur `lambda`:
```python
def add_all(*nums):
    return sum(nums)
add_all(1200, 5500, 4500)                                   # 11200
sorted(order_items, key=lambda item: item["price_paise"])   # sasta pehle
```

⚠️ Default me list (interview trap):
```python
def add_to_cart_bug(item, cart=[]):
    cart.append(item)
    return cart
print(add_to_cart_bug("A"))   # ['A']
print(add_to_cart_bug("B"))   # ['A', 'B']   ← wahi purani list!

def add_to_cart(item, cart=None):
    if cart is None:
        cart = []             # har call me nayi
    cart.append(item)
    return cart               # ['A'], ['B']
```
Default value **ek hi baar** banti hai (function define hote waqt). JS me har call par nayi banti hai.

Meri haath ki exercise (sahi version):
```python
def final_price(price_paise, qty, discount_percent=0):
    total = price_paise * qty
    return total - total * discount_percent / 100

final_price(4500, 3)                         # 13500.0
final_price(4500, 3, discount_percent=10)    # 12150.0
final_price(12900, 1, 50)                    # 6450.0
```
Pehli try me sirf discount ki rakam return ki (`0.0`, `1350.0`, `6450.0`). **50% wala test galat function par bhi sahi aaya** (discount = bacha hua daam). Sirf wahi test karte to bug chhup jaata.

### ⭐ Important

- `def name(...):`, andar 4 space, `return` zaroor (warna `None`).
- Argument kam bheja = `TypeError` (JS chupchaap `undefined` deta).
- Keyword arguments (`stock=20`): naam se bhejo, order nahi chahiye, defaults chhod sakte ho. FastAPI me har jagah.
- **Default me kabhi `[]` ya `{}` mat do**: `=None` do, andar `if x is None: x = []`.
- `lambda` sirf chhote kaam ke liye, zyada tar `sorted(..., key=lambda x: ...)`.
- Variable ka naam kaam batana chahiye (`discount`, `total`, `final`), `per` jaisa nahi.
- `/` float deta hai (`13500.0`). Paise integer chahiye to `round(...)`.
- **Alag alag values se test karo**: kuch values (jaise 50%) galat code par bhi sahi jawab deti hain.

**Mera result:** check 1 sahi "kyunki" ke saath, check 2 sahi par "kyunki" nahi. Haath ka kaam: pehli try me discount ki rakam return ki aur bina chalaye bheja; dobara chala ke teeno sahi (13500.0, 12150.0, 6450.0). Andaza nahi likha.

## Topic 5: mutability, references aur copying (2026-12-25 / 26)

Practice file: `practice/python/05_copying.py`. JS (Phase 1, primitive vs reference) jaisa hi.

**Misaal:** parchi par ghar ka pata. `b = a` = parchi ki photocopy, ghar ek hi. List / dict = ghar. Number / string = aisa rishta nahi.

| JavaScript | Python |
| --- | --- |
| `const b = a` (wahi array) | `b = a` (wahi list) |
| `[...a]` shallow copy | `a.copy()` / `a[:]` / `list(a)` |
| `{...obj}` | `d.copy()` / `{**d}` |
| `structuredClone(a)` | `copy.deepcopy(a)` |
| `===` objects par | `is` |

### Examples (real output)

```python
x = 5; y = x; y += 1          # x = 5, y = 6   (number: koi dikkat nahi)

a = ["Pen", "Tea"]
b = a
b.append("Sugar")
a                             # ['Pen', 'Tea', 'Sugar']   ← a bhi badla
a is b                        # True

prices = [100, 200]
backup = prices
prices.append(300)
backup                        # [100, 200, 300]
```

Function asli list badal deta hai:
```python
def add_free_gift(cart):
    cart.append("Free Pen")
my_cart = ["Tea"]
add_free_gift(my_cart)
my_cart                       # ['Tea', 'Free Pen']
```

Shallow vs deep:
```python
a = ["Pen", "Tea"]
c = a.copy(); c.append("Sugar")
a                             # ['Pen', 'Tea']   ✅ (andar sirf strings)

cart = [{"name": "Tea", "qty": 1}, {"name": "Sugar", "qty": 3}]
shallow = cart.copy()
shallow[0]["qty"] = 99
cart[0]                       # {'name': 'Tea', 'qty': 99}   ❌ andar ke dict share

import copy
deep = copy.deepcopy(cart)
deep[0]["qty"] = 99
cart[0]                       # {'name': 'Tea', 'qty': 1}    ✅
```

`==` vs `is`:
```python
[1, 2] == [1, 2]              # True   (value same)
[1, 2] is [1, 2]              # False  (do alag list)
```

Meri haath ki exercise (sahi version):
```python
import copy

def apply_discount(cart):
    new_cart = copy.deepcopy(cart)          # 1. function ke ANDAR copy
    for item in new_cart:                   # 2. loop COPY par
        item["price_paise"] = item["price_paise"] - item["price_paise"] * 10 / 100
    return new_cart                         # 3. copy wapas

cart = [{"name": "Tea", "price_paise": 12900}, {"name": "Sugar", "price_paise": 4500}]
new_cart = apply_discount(cart)
cart        # [{'name': 'Tea', 'price_paise': 12900}, {'name': 'Sugar', 'price_paise': 4500}]   bacha raha
new_cart    # [{'name': 'Tea', 'price_paise': 11610.0}, {'name': 'Sugar', 'price_paise': 4050.0}]
```

Meri galtiyan:
1. Pehli try: `cart[ind]["price_paise"] = ...` seedha asli cart par, `return` nahi → asli cart badla, `new_cart = None`.
2. Dusri try: deepcopy function ke **bahar** banayi, loop phir bhi asli `cart` par → ulta hua (copy me purane daam, asli me discount).
3. Teesri try: function sahi, par `cart` dobara nahi banaya → pehle se badla hua cart (11610) mila, output 10449. Saboot ki function sahi hai: `cart` function ke baad bhi wahi raha, aur `new_cart2 == new_cart`.

### ⭐ Important

- `b = a` list / dict ki copy **nahi** banata; dono ek hi cheez.
- Function ko list ka **pata** milta hai; `append` / `item[...] = ...` asli list badalta hai.
- Asli data bachana ho to **function ke andar** pehle copy, phir badlo, phir `return`.
- `.copy()` = sirf bahar ki list nayi (andar number / string ho to kaafi). Andar dict / list ho aur badalne hain → `copy.deepcopy()`.
- `==` value, `is` same cheez. `is` sirf `None` ke saath.
- **Andaza aur output alag = ruko, kaaran dhoondo** (yahan: purana data). Prompt me data reset = line dobara chalao.

**Mera result:** check 1 sahi "kyunki" ke saath; check 2 lagbhag sahi ("kab" saaf nahi). **Pehli baar andaza likha**, sahi tha. Haath ka kaam teesri try me sahi; pehli do me asli cart badla (bina chalaye bheja, colon chhoota, `return` nahi; phir copy bahar banayi).
