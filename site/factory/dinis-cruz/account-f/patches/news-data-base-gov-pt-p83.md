# Patch: base-gov-pt under P83 (for cl-6.security pre-review; not to be released before cl-6.abp applies P83)

P83 was drafted by cl-6.abp on 4 Dec 2026 (dev e463869, policies.json v1.7.205), on Dinis's word at 15:08:19Z (decisions record 02da5cf part 6), with cl-6.rights Addenda 8 and 9 (7d54b59, a92eb94).

## Changes

### sources/base-gov-pt/collect.mjs
- robots.txt is read first at every run. The once-a-day reuse of a verdict is removed.
- Read on only if robots.txt answers 200 and is byte for byte the 4 Dec file: `P83_SHA = '9e4680b71d436288'`, the first 16 hex characters of the sha256 of its 526 bytes. Its `*` Disallow of /api/ and /s/ is read past under P83.
- Every other answer stops the run before any data request, and the reason says "tell cl-6.abp and cl-6.rights":
  - a changed file, including an allow-all file;
  - any group naming ClaudeBot, Claude-User, Claude-Web, Claude-SearchBot or anthropic-ai, which is checked before the sha256;
  - a 404, a 4xx or a 5xx;
  - an HTML page.
- The verdict stored in latest.json (`dados_robots`) carries `sha256_prefix`.
- Unchanged: the host lock, at most 3 data requests plus robots.txt, manual redirects, the stops on 403, 429 and challenges, the 100 MB cap, the P59 resources prefix, and the withheld object text.
- `RIGHTS_5XX` stays in the file, marked superseded, because a 5xx now stops like any other change. `allowedBy` and `PATHS` stay for the tests and for a later review.

### sources/base-gov-pt/card.json
- `terms.hold` gives the P83 terms.

### sources/base-gov-pt/test-robots.mjs
Rewritten with 18 checks:
- the 4 Dec file (embedded) passes;
- one changed byte, an allow-all file, a 500, a 404, a 403, an HTML page, a ClaudeBot group or an anthropic-ai group stops;
- the RFC 9309 matching helpers;
- object text withheld;
- runs with fetch replaced:
  - a 500 stops after robots.txt only;
  - a redirect on the API stops;
  - a challenge page stops;
  - a file outside the prefix is not downloaded;
  - a changed file stops before any data request.
