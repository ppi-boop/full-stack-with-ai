# Data and testing rules

- Money is stored and passed as integer minor units (cents, paise). Never floats (`0.1 + 0.2` is not `0.3`). Convert to display text in one place only.
- Every security rule that can be tested gets a test: a viewer cannot write, one user cannot read another user's record, a tampered or expired token is rejected.
- Test behaviour (what a user sees or what an endpoint returns), not implementation details.
