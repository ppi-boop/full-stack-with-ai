# Security checklist

Copy this file into a project and go through it at the end of every feature or milestone. Tick a box only when it is true in the code and, where it says "test", covered by a test. Add project-specific items under each heading.

## Sessions and login
- [ ] The session token is signed and verified on every protected data read, not only in a proxy or middleware.
- [ ] Cookie flags: `HttpOnly`, `Secure` in production, `SameSite=Lax`, a limited lifetime. The token holds only what is needed (user id, role, expiry).
- [ ] Passwords are stored as slow hashes. Unknown user and wrong password return the same message.
- [ ] Tampered and expired tokens are rejected (test).

## Authorization
- [ ] Every server endpoint re-checks the session and the role itself.
- [ ] Records are loaded and checked before a change (existence, and ownership or role where it applies). A client-sent id is never trusted.
- [ ] Business rules are enforced on the server (allowed state changes, "delete only if nothing depends on it").
- [ ] A user without the right role calling a write endpoint directly is rejected (test).

## Input and output
- [ ] Every input is parsed with a schema validator. Sort and status are whitelists; page size is capped.
- [ ] No raw error messages, stack traces or database details reach the client.
- [ ] Only the fields the UI needs are sent to the browser. Password hashes and whole records never reach client code.

## Secrets and configuration
- [ ] The real env file is never committed; the example file lists names only. No secret has a public-exposure prefix.
- [ ] Environment variables are validated at startup.
- [ ] Modules that touch secrets, sessions or data cannot be imported by client code.

## Caching
- [ ] Only data that is the same for everyone goes in a shared cache. User-specific data carries the user id in its cache key.

## Tooling
- [ ] The lockfile is committed. The dependency audit is clean or its findings are written down.
- [ ] CI runs lint, type check, tests and build as separate steps.

## Known gaps (write the honest list)
- _Example: hand-written auth is learning-grade; production should use a maintained auth library._
- _Example: no rate limiting or lockout on login._
