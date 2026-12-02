# Testing

- Every security rule that can be tested gets a test: a viewer cannot write, one user cannot read another user's record, a tampered or expired token is rejected.
- Test behaviour (what a user sees, what an endpoint returns), not implementation details. In component tests, find elements by role or label, not by CSS class.
- Make tests deterministic: fake timers for time, mocked network, no real randomness.
