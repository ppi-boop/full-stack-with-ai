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

Checks and hand exercise: pending.
