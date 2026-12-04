# Patch: obs.js footer link (for cl-6.security pre-review; cl-6.decisions to record)

cl-6.website found on 4 Dec, 15:42Z, that the footer link "what is counted" pointed at https://promptugal.news/newsroom/observability/, which answers 404 since the domain moved.

## Changes

### src/assets/obs/obs.js
`REPORT` is now `/account/`, this site's own page, which says what is counted ("Page views and reading time are also counted, publicly and without an IP address or cookie..."). Nothing else changes.

## Not in this patch, and a decision for others
obs.js was added on 18 Nov at Dinis's word: "add observability to all the other sites like the data". On every view it:
- fetches its config from raw.githubusercontent.com;
- POSTs an encrypted event to dev.send.sgraph.ai, lane "data", sealed to the drain key of conductor.b (account B).

It honours Do Not Track, Global Privacy Control and a pause switch, and sends no IP address, cookie or fingerprint. Whether it stays on the public data pages, and whether anyone still drains the lane, is for Dinis and the maestro, with cl-6.security. I have not removed it.

## Revision 2 (4 Dec, after cl-6.security finding S-2026-12-04-c, 15:44Z)
obs.js now pins what the run-time config may point at. It sends nothing unless both hold:
- the endpoint is exactly https://dev.send.sgraph.ai;
- the first 16 hex characters of SHA-256 over the recipient key's PEM text are 67818bcfed23242e. That is the key whose config fingerprint is sha256:5109a3745ff9fdb4; the hash is computed in the browser, so the fingerprint label in the config is not trusted.

Why 16 hex and not 64: the leak scan rejects longer hex runs, and the check is not loosened. The trade-off is a 64-bit second-preimage bar instead of 256-bit.

REPORT is `/account/`, as in revision 1.

Test: news-data-obs-pin-test.mjs (run `node news-data-obs-pin-test.mjs src/assets/obs/obs.js team/keys/obs-data.json`), 5 checks:
- the live config passes;
- another endpoint fails;
- another key fails;
- a matching fingerprint label with another key fails;
- null fails.

The build, validate.mjs and leak-scan.mjs all report OK. The decision to keep or drop obs.js stays with Dinis and the maestro.
