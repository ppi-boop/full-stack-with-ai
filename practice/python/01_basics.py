# Topic 1: Python ka pehla din, JavaScript se compare karke.
# Chalao:  python3 practice/python/01_basics.py      (JS me: node file.js)

# 1. Variable: let / const / var nahi hota. Bas naam = value.
name = "Ravi"  # JS: const name = "Ravi";
age = 25
MAX_ITEMS = 50  # CAPITAL naam = "isko mat badlo". Sirf rule hai, Python rokta nahi.

# 2. Block: { } ki jagah colon (:) aur 4 space ka indentation.
if age >= 18:  # JS: if (age >= 18) {
    print("1.", name, "adult hai")
else:
    print("1.", name, "chhota hai")

# 3. f-string = JS ka template literal.
print(f"2. Naam {name}, umar {age}")  # JS: `Naam ${name}, umar ${age}`

# 4. Numbers: / hamesha float deta hai, // neeche wala pura number.
print("3.", 7 / 2, 7 // 2, 7 % 2, 2**10)  # JS: 3.5, Math.floor(7 / 2), 1, 1024
print("   10 / 5 =", 10 / 5)  # 2.0, 2 nahi
print("   0.1 + 0.2 =", 0.1 + 0.2)  # JS jaisi hi float wali dikkat

# 5. "Kuch nahi" ke liye sirf ek cheez: None. JS me null aur undefined dono hote hain.
phone = None
print("4. phone is None:", phone is None)  # None ko hamesha `is None` se check karo

# 6. True / False capital me. && || ! ki jagah and, or, not.
is_admin = False
print("5.", age >= 18 and not is_admin)  # JS: age >= 18 && !isAdmin

# 7. Khali list [] aur khali dict {} FALSY hain. JS me [] aur {} truthy hote hain!
items = []
if items:
    print("6. cart me saaman hai")
else:
    print("6. cart khali hai")  # JS me if ([]) andar wale block me chala jaata

# 8. String aur number jodne par error. JS me "5" + 5 = "55" ban jaata hai.
try:  # try/except = JS ka try/catch
    print("5" + 5)
except TypeError as error:
    print("7. TypeError:", error)
print('   sahi tarika: "5" + str(5) =', "5" + str(5), '| int("5") + 5 =', int("5") + 5)

# 9. type() se type dekho. JS me typeof.
print("8.", type(name), type(age), type(7 / 2), type(None), type(items))
