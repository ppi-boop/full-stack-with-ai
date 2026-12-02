---
paths:
  - "**/*.{tsx,jsx,html}"
---

# State that belongs in the URL

- State that must survive a refresh or be shared (page, search text, filters, sort) lives in the URL, not in component state. Then refresh, the back button and sharing a link all work.
- Pagination uses links to URLs (`?page=3`), and keeps the other query params when the page changes.
- When a filter changes, reset the page number to 1.
- Debounce search input before writing it to the URL, and replace the history entry instead of pushing a new one on every keystroke.
