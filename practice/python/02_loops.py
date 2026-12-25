# Topic 2: conditions aur loops, JavaScript se compare karke.
# Chalao:  python3 practice/python/02_loops.py

# 1. if / elif / else.  JS ka "else if" yahan "elif" hai.
total_paise = 75000
if total_paise >= 100000:
    print("1. 10% discount")
elif total_paise >= 50000:  # JS: } else if (total >= 50000) {
    print("1. 5% discount")
else:
    print("1. koi discount nahi")

# 2. Ek line wala if (JS ka ternary  cond ? a : b)
stock = 0
label = "available" if stock > 0 else "out of stock"  # JS: stock > 0 ? "available" : "out of stock"
print("2.", label)

# 3. for ... in = JS ka for...of (har item ek ek karke)
products = ["Pen", "Notebook", "Tea"]
for product in products:  # JS: for (const product of products) {
    print("3.", product)

# 4. range() = ginti. JS ka for (let i = 0; i < 3; i++)
for i in range(3):  # 0, 1, 2   (3 shamil nahi)
    print("4. i =", i)
print("   range(1, 6) =", list(range(1, 6)))  # 1 se 5
print("   range(0, 10, 2) =", list(range(0, 10, 2)))  # 2 ke kadam

# 5. enumerate() = number aur item dono. JS: products.forEach((p, i) => ...)
for number, product in enumerate(products, start=1):
    print(f"5. {number}. {product}")

# 6. while = jab tak sharat sach hai
stock = 3
while stock > 0:
    print("6. ek becha, bacha:", stock - 1)
    stock = stock - 1  # ye bhool gaye to loop kabhi nahi rukega
print("   stock khatam")

# 7. break (loop rok do) aur continue (ye wala chhodo, agla dekho). JS jaisa hi.
prices = [1200, 0, 5500, 99999, 4500]
for price in prices:
    if price == 0:
        print("7. 0 wala daam chhoda (continue)")
        continue
    if price > 50000:
        print("7. bahut mehenga mila, ruk gaye (break):", price)
        break
    print("7. daam:", price)

# 8. Total jodna: loop ke bahar 0 se shuru karo, andar jodte jao
cart = [1200, 5500, 4500]
total = 0
for price in cart:
    total = total + price  # ya: total += price   (Python me ++ nahi hota)
print("8. total:", total)
