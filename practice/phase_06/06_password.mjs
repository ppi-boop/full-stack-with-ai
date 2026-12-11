// Phase 6, Topic 6: never save a password. Save its hash.
// Run:  cd practice/phase_06 && npm install && node 06_password.mjs
import bcrypt from "bcryptjs";

// Sign-up: turn the password into a hash. Only the hash goes into the database.
// 12 = how much work each try costs. It makes guessing millions of passwords very slow.
const saved = await bcrypt.hash("chai123", 12);
const savedAgain = await bcrypt.hash("chai123", 12);

console.log("Password:           chai123");
console.log("Saved in database: ", saved);
console.log("Same password again:", savedAgain);

// Login: we cannot turn the hash back. We ask "does this password match this hash?"
console.log("\nLogin with chai123:", await bcrypt.compare("chai123", saved));
console.log("Login with chai124:", await bcrypt.compare("chai124", saved));
