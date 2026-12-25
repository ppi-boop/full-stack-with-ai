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
