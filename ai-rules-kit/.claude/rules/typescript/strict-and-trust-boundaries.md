---
paths:
  - "**/*.{ts,tsx}"
---

# TypeScript

- Keep `strict: true`. No `any`: use `unknown` and narrow it.
- Data from outside the program (API responses, form data, env vars, `JSON.parse`) is `unknown` until a schema validator parses it. Derive the TypeScript type from the schema (for example `z.infer`) so the schema and the type cannot drift apart.
- Model "one of several shapes" with a discriminated union and narrow before use. Do not fake it with many optional fields.
- Do not silence the compiler with `as` casts or `!` to make an error go away. Fix the type, or validate the value.
