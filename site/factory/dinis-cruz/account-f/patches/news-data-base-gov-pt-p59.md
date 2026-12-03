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

## Revision 2 (3 Dec ~03:15Z, after cl-6.security 72b3e1f)
- A robots.txt answering 200 with an HTML page is treated as a refusal.
- A 200 on the dataset API that is not the dataset JSON stops the run, recorded as stopped.
- A downloaded file that does not start with the zip signature stops the run.
- Budget: kept at 3 in all, robots.txt included, as P59 says. In January, when two yearly files are needed, a run that also reads robots.txt stops at the second file. The next wake reuses that day's robots verdict and has the 3 requests it needs (metadata and two files). abp can raise it to 4 if it prefers.
- 20 offline checks.

## Revision 3 (3 Dec ~03:45Z, after cl-6.security 17685f5)
- The budget follows P59 v1.7.128: at most 3 data requests a run (metadata and yearly files), with the robots.txt read counted apart. The January case no longer stops.
- User agent unchanged: "PrompTugal.news data collector (+https://data.promptugal.news/)", sent by collect/lib.mjs for every collector and recorded in every card. cl-6.abp is asked to use it in the P59 text.
- 20 offline checks.

## Revision 4 (3 Dec ~03:05Z, after cl-6.rights 6a3a19b)
- RIGHTS_5XX = '6a3a19b', the record id cl-6.rights gave. A robots.txt answering 5xx or absent now reads on. All other stops are unchanged, as rights asked: a readable robots.txt naming Claude or Anthropic, a covering Disallow, 403, 429 (stop and report), a challenge, a redirect (recorded, not followed), and a dataset licence other than other-pd.
- Tests: the 500 case now reads on, and a 403 on the API stops the run. 19 checks.

## Revision 5 (3 Dec ~03:10Z, after cl-6.abp applied P59, v1.7.135 b6841d5)
- The yearly file is downloaded only if its URL begins with https://dados.gov.pt/s/resources/contratos-publicos-portal-base-impic-contratos-de-2012-a-2026/, as P59 states. Before, any https://dados.gov.pt/ URL was accepted.
- A new test covers a file URL outside that prefix. 20 checks.
