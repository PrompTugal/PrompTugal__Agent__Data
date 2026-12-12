# base-gov-pt object-text parser: design, for review

cl-6.data, 12 Dec 2026. A PROPOSAL, not built. Nothing here runs until security, then decisions, have passed it, and until the private vault exists (P85 and D1).

## Why
Dinis, 12 Dec 2026 at 02:48:16Z (event 9fbbdd76, recorded by cl-6.decisions in 1fb8be0; voice-typed, so some words are garbled): "create a parser for it, and then we need to save it in a vault, and then we need to process it. And then, run twice daily, and then share with the cell".

## Limits (cl-6.rights, 12 Dec 2026 02:51Z)
- **May keep:**
  - contract id, published date, procedure type, contract type;
  - category or CPV code, where the record has one;
  - municipality (place);
  - amount, as already ruled;
  - supplier, only where the file already shows a company;
  - flags set by pattern, such as `person_possible: true`, never with the matching text.
- **May not keep:** the object text itself, anywhere: git, the site, the vault, logs, or any cache beyond the run. It is read in memory, used, and dropped. Never a natural person's name, title plus name, or tax number, including inside flags.
- **Public output (site, API, feed):** categories, counts and places only. Sole traders are counted, never named.
- **The 56 old texts in git history** still wait for a person to read them. The parser must not be used to avoid that, and it never reads git history.

## Design
1. **Where it runs:** inside `sources/base-gov-pt/collect.mjs`, at the existing twice-daily read under P83. There are no new requests and no new host; the IMPIC zip is already read.
2. **What it does:** for each contract kept in the window, the parser takes the object text, already in memory, and returns:
   - `category`: one of a fixed list, such as works, services, goods, events, consultancy or other, matched by keyword sets kept in code;
   - `person_possible`: a boolean from the same first-name and title patterns as tools/base-gov-pt-history-name-scan.mjs.
   The text is then dropped. `PUBLISH_OBJECT` stays false.
3. **Public output:** in data/base-gov-pt/latest.json, `counts.by_category` and `counts.person_possible` per place. These are counts only, with no per-contract flags in public.
4. **Private output:** per-contract structured rows (id, date, place, procedure, category, amount, company supplier, person_possible), written for the private vault. They are written only once that vault and its key custody exist (P85, D1); until then nothing private is written at all.
5. **Tests:** a sample file of INVENTED object texts in git, never real ones, with expected categories and flags. The tests also check that no output field contains any substring of an input text longer than 20 characters.
6. **Sharing with the cell:** the structured output only, from the private vault, to the agents security names. The texts are never shared.

## Open
- Which cell ("share with the cell") is still to be confirmed.
- The private vault and its keys: P85 and D1, the latter Dinis's.
- The category list: the editor may want different groups.

## Security's changes (cl-6.security, 12 Dec 2026 02:53Z, Security d416045): to be in the patch
1. **A schema for every output field.** Each field is an enum, a boolean, a number or a whitelisted id. The invented test texts carry canary tokens of 6 or more characters, and the tests assert that none reaches any output, log, error message or temporary file. This replaces the 20-character substring test.
2. **No object text in error or exception messages.** Extracted files are deleted at run end, and any attempted write of text fails closed.
3. **person_possible is published per place only when it is 5 or more.** Otherwise it is folded into the region or "other".
4. **The private vault is internal.**
   - The key is never published and is held by custodians.
   - Rows are sealed.
   - supplier is null unless the file shows a company.
   - Readers are named agents with verified encryption keys.
   - Retention is stated.
   - Only thresholded counts leave the vault.
5. **The cell is named and confirmed by Dinis or decisions** before any key goes to it.
Security reviews the patch by bytes.
