---
paths:
  - "**/*.{tsx,jsx}"
---

# React

- State is a snapshot. Never mutate state; make a new object or array. When the next value depends on the previous one, use the updater form (`setCount(c => c + 1)`).
- A component is pure: the same props and state give the same output. No side effects, `Math.random()` or `Date.now()` during render.
- `key` is a stable id from the data, never the array index (when the list can change).
- Effects are for syncing with something outside React. Always clean up (timers, listeners, abort fetches) and list every dependency. Do not use an effect to compute a value from props or state; compute it during render.
- Keep state as low as it can go. If typing re-renders a big tree, move the state down into the small component that needs it.
- A new object, array or function created on every render is a new reference each time. It defeats `memo`, effect dependencies and `use()`. Never create a promise inside render.
