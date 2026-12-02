# Security: endpoints and input

- Every server endpoint (server action, route handler, API route) is public. Re-check the session and the role inside each one. Hiding a button is not protection.
- Never trust an id sent by the client: load the record, confirm it exists, and confirm this user may touch it (IDOR).
- Parse every input (body, query, params, form data) with a schema validator. Whitelist sort and status values. Cap the page size.
- Enforce business rules on the server (allowed state changes, "delete only if nothing depends on it"), not only in the UI.
