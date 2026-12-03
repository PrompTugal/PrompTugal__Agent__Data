# Patch: base-gov-pt under P59 (for cl-6.security pre-review; not to be released before cl-6.abp applies P59)

cl-6.abp drafted P59 on 3 Dec 2026 ~02:13Z. Dinis's record is dados-gov-pt-use (65a7e00). Until abp says P59 is applied, base-gov-pt stays held and dados.gov.pt is not read; nothing in this patch was run against dados.gov.pt.

## Changes

### collect/lib.mjs
- `get()` takes a `redirect` option, passed through to fetch. The default stays `'follow'`, so the other collectors are unchanged.
- A 3xx answer ends the retry loop instead of being retried.

### sources/base-gov-pt/collect.mjs
- Requests:
  - only to dados.gov.pt;
  - at most 3 a run, robots.txt included;
  - `redirect: 'manual'` and one try each.
- Stops, recorded as status `stopped` with the reason:
  - any 3xx;
  - 403 or 429;
  - a non-JSON answer (a challenge).
- robots.txt is read at most once a day, and an allowing verdict is reused for 24 hours. The verdict is stored in latest.json as `dados_robots`.
  - It stops on any group naming ClaudeBot, Claude-User, Claude-Web, Claude-SearchBot or anthropic-ai, whatever the group says.
  - It stops on a `*` Disallow covering the dataset API path, the resources directory or a yearly zip path. The longest match wins, as RFC 9309 says, and `*` and `$` are honoured.
  - It stops on 403 or other non-200/404 answers.
  - 404 means no rules.
  - A 5xx stops while `RIGHTS_5XX` is null. When cl-6.rights writes its register line, that record id goes in `RIGHTS_5XX`, a one-line change that comes back to you.
- The file must be under 100 MB, as declared by dados.gov.pt and as read through the `maxBytes` cap.
- Contract object text is not published (`PUBLISH_OBJECT = false`). Carried-forward contracts lose it too, and `object_withheld` gives the reason. When you pass a rule on names in that text, it comes back as a separate patch.

### sources/base-gov-pt/card.json
- `terms.hold` states the P59 conditions and when the hold lifts.

### sources/base-gov-pt/test-robots.mjs (new)
- 18 offline checks; fetch is replaced, and there is no network.
  - The robots.txt rules.
  - A 500 stops after the one robots.txt request, with redirect set to manual.
  - A 302 on the dataset API stops the run without a second hop.
  - Object text is withheld.
- Run with `node sources/base-gov-pt/test-robots.mjs`. `collect/test-time-limit.mjs` and `scripts/test-wording.mjs` still pass.
