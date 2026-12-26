# Topic 5: mutability, references aur copying. JS jaisa hi, bas naam alag.
# Chalao:  python3 practice/python/05_copying.py
import copy

# 1. Number / string: copy hoti hai (immutable). JS ke primitive jaisa.
x = 5
y = x
y += 1
print("1. x =", x, "| y =", y)  # x nahi badla

# 2. List / dict: b = a se COPY nahi banti, dono ek hi list ko dekhte hain. JS: const b = a
a = ["Pen", "Tea"]
b = a
b.append("Sugar")
print("2. a =", a)  # a bhi badal gaya!
print("   a is b:", a is b)  # is = kya dono EK hi cheez hain?


# 3. Function ko list di, function ne badli, to bahar wali list bhi badli
def add_free_gift(cart):
    cart.append("Free Pen")


my_cart = ["Tea"]
add_free_gift(my_cart)
print("3. my_cart =", my_cart)

# 4. Asli copy (shallow): .copy()  ya  a[:]  ya  list(a).   JS: [...a]
a = ["Pen", "Tea"]
c = a.copy()
c.append("Sugar")
print("4. a =", a, "| c =", c)  # a bacha raha
print("   a is c:", a is c)  # do alag list

# 5. TRAP: list of dicts ki shallow copy. Bahar ki list nayi, andar ke dict wahi purane!
cart = [{"name": "Tea", "qty": 1}, {"name": "Sugar", "qty": 3}]
shallow = cart.copy()
shallow[0]["qty"] = 99  # copy me Tea ki qty badli...
print("5. cart[0] =", cart[0])  # ...asli cart me bhi badal gayi!

# 6. Deep copy: andar tak sab naya.   JS: structuredClone(cart)
cart = [{"name": "Tea", "qty": 1}, {"name": "Sugar", "qty": 3}]
deep = copy.deepcopy(cart)
deep[0]["qty"] = 99
print("6. cart[0] =", cart[0], "| deep[0] =", deep[0])  # asli bacha raha

# 7. == vs is
p = [1, 2]
q = [1, 2]
print("7. p == q:", p == q, "| p is q:", p is q)  # value same, par do alag list
