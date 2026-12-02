# Security: authentication and sessions

- The real authentication and authorization check sits next to the data. A proxy or middleware is only a quick guard; it must never be the only check.
- Session tokens go in `HttpOnly` cookies, never in `localStorage`. Set `Secure` (in production) and `SameSite=Lax`, give the token a limited lifetime, and put only what is needed in it (user id, role, expiry).
- The same error message for "unknown user" and "wrong password" (no user enumeration). Store passwords only as a slow hash (bcrypt, argon2).
- Tampered and expired tokens are rejected, and there is a test for it.
