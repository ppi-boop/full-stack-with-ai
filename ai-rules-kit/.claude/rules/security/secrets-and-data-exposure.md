# Security: secrets and data exposure

- Secrets live in an untracked env file. A secret never gets a public-exposure prefix (such as `NEXT_PUBLIC_`). If a secret was ever exposed, rotate it; renaming is not enough.
- Send DTOs to the browser, never whole database rows. A password hash never leaves the server.
- Never send raw error messages or stack traces to the client; log the details on the server.
- Never put one user's data in a cache shared between users; put the user id in the cache key.
- Commit the lockfile, and read the dependency audit before shipping.
