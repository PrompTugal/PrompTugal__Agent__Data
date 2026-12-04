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
