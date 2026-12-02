# Data: money

- Money is stored and passed as integer minor units (cents, paise). Never floats (`0.1 + 0.2` is not `0.3`).
- Convert to display text in one place only. A function that receives a non-integer amount throws, so a rupees-versus-paise mix-up fails loudly instead of showing a wrong amount.
