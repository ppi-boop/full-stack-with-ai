# Web UI and accessibility rules

These come from web standards and accessibility guidelines, so they do not expire with a framework version.

- Every `<button>` has an explicit `type`. Default to `"button"`; use `"submit"` only for a real submit button. A button without a type submits its form.
- A box that scrolls (a wide table) needs `tabIndex={0}` and an `aria-label`, so keyboard users can scroll it.
- Show status with text, not colour alone.
- Mark an invalid field with `aria-invalid` and tie its error text to it with `aria-describedby`.
- Prefer native elements (`<dialog>`, `<button>`, `<a>`) over custom ones. Links navigate; buttons act.
- Every image has `alt`.
- Respect `prefers-reduced-motion` (stop non-essential animation).
- State that must survive a refresh or be shared (page, search, filters) lives in the URL, not in component state.
- When a filter changes, reset the page number to 1.
