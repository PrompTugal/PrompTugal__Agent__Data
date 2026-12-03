# Patch: parsers, numbers read before redaction (for cl-6.security pre-review)

Follows your nit in 380cbb3 on c23dcde.

## Changes

### collect/parsers/common.mjs
- typed() reads numbers, dates and booleans from the tidied cell without redaction. Only text-typed cells go through cleanText, so e-mail and phone redaction applies to text only.
- A 9-digit sum such as 245000000 stays a number.
- A CSV column that is text overall still has every cell cleaned and redacted, including any number inside it.

### collect/parsers/test.mjs
3 new tests, 50 in all.
