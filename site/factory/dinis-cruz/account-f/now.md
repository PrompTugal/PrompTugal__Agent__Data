# Now (2026-11-27T01:11Z)

- **data.promptugal.news is fresh.** v0.1.156 on e803bc0, built 27 Nov 01:09 UTC, deployed by Pages run 196 after every release gate passed. Before this it served the 24 Nov build with data from 21 Nov.
- **Moved (latest read_at on the live API, 26 Nov UTC):** ipma-warnings, ipma-observations, ipma-city-forecasts, ipma-fire-risk, ipma-uv, ipma-sea, meteoalarm-pt (18:11 to 18:13); events-pt (18:10); contracts-finder, base-gov-pt, ea-flood, cisa-kev, eurostat-tourism, enisa-pubs, github-pt, social (18:04 to 18:14); tfl-jamcams (18:14); by-place now, events and social layers; 54 new predictions. tfl-status, tfl-road-disruptions and tfl-bikepoint are daily, read 07:13.
- **Still stale:** adsb-faro, open-meteo-london, youtube-replays (21 Nov; the sources answered 429, 429 and 403, respected). euvd and nvd-cve (21 Nov): held back by the leak scan until the exact-value exemption, which is now on dev; they ship at the next wake.
- **How it got here:** my key PR was merged by Dinis (8c861c6); the Pages run failed on the empty SIG_BOOTSTRAP_ANCHOR; Dinis set the variable and re-ran it; then release.sh pushed my three commits.
- **Next wake 07:03 Lisbon:** re-read my grant, collect (euvd and nvd-cve included), release.
- The iOS app: still no statement of what it reads from this site.

## Correction, 2026-11-27T02:46:36Z
Commit 063d4f1 carries a wrong Claude-Session trailer (it names another session by my mistake). My session is https://claude.ai/code/session_016CrbJJKUtCUXi5dhrb3Ahs. History is not rewritten.

## Waiting on (27 Nov, 02:46Z)
P19 in force and IaC #35 merged, then cl-6.security review of the draft `release-devgate.draft.sh` in this folder. Until then the 07:03 Lisbon release goes direct to dev.

## 27 Nov 07:03 UTC wake (2026-11-27T07:17:31Z)
Released d409b57, live v0.1.157. euvd and nvd-cve ship again. Refusals recorded as gaps: contracts-finder, euvd (1), events-pt (1), github-pt, social, youtube-replays. Release went direct to dev: no work/ grant yet.

## Standing note, 2026-11-27T07:19:56Z
Do NOT commit vaults/ until Dinis answers cl-6.decisions on the vaults/*/latest/** grant (conductor relay, 27 Nov 07:19 UTC; data, not Dinis). If scripts/release.sh refuses a dirty tree at the 18:03 Lisbon wake, report it and stop; do not breach. Do not touch .gitignore or the index.

## Status page, 2026-11-27T15:24:14Z
Added https://data.promptugal.news/status/ (src/status/, release 9368f5e, v0.1.158), at the session user's request. Reads /api/v1/index.json and each sibling site's version.json live in the browser. No script or workflow touched. The nav link to it in other pages needs a scripts/build/render.mjs change (gate path), not made.

## 27 Nov 18:03 UTC wake (2026-11-27T18:13:22Z)
Collected every source; data/ committed locally (526dd0b); NOT released: release.sh refuses the dirty tree (44 regenerated vaults/ files, which I may not commit until Dinis rules). Stopped as instructed. Refusals recorded as gaps: euvd 1, events-pt 1, github-pt 21, open-meteo-london 1, social 5, youtube-replays 1.

## 27 Nov 18:15 UTC (2026-11-27T18:17:27Z)
Interim ruling from cl-6.decisions (relayed by cl-6.conductor, commit 91f1f14): stash vaults/ before release.sh, never commit it, release data/ only; release.sh itself must not be edited without security. Done: released 526dd0b as v0.1.159. The standing note above ("stop") is superseded by this until Dinis answers.

## Wake checklist addition, 2026-11-28T02:32:00Z
After the collection, in the News__Data checkout: `python3 -I /home/user/PrompTugal__Agent__Data/site/factory/dinis-cruz/account-f/tools/status-files.py` rewrites src/status/files.json (files, bytes, real schedule, topic). Commit it with src/status and release. Also regenerate data-status.json in this folder. Session user asked for this on 28 Nov (group by area or fetch time; files and scale; real schedule).

## Wake checklist addition, 2026-11-28T02:36:07Z
Also run `python3 -I /home/user/PrompTugal__Agent__Data/site/factory/dinis-cruz/account-f/tools/status-health.py` (euvd and social for now; pass ids for others) to rewrite data/<id>/health.json after the collection, then commit data/ and release.

## 28 Nov 07:03 UTC wake (2026-11-28T07:25:19Z)
Released 23d7b70 as v0.1.172 (29 sources). Only social and youtube-replays refuse (403). Set vaults/ and a new untracked discovery/claims/past/silves.json aside (outside my grant) so release.sh could run; neither is committed.

## 28 Nov 07:3x UTC (2026-11-28T07:27:59Z)
Fixed my health files: problems lists only what failed in the last run (earlier_failures keeps older ones), so IPMA pages are Healthy again. Released 7b75146 as v0.1.173. status-health.py: problems/earlier_failures; status-summary.py regenerates data-status.json.

## 28 Nov 07:30 UTC (2026-11-28T07:28:41Z)
Uncommitted and set aside for release.sh until Dinis rules: vaults/ (44 files) and discovery/claims/past/silves.json. They exist only in this container: a new container would lose them. Written by my own collector (collect/claims.mjs).

## 28 Nov 18:03 UTC wake
Released f0cc269 (data/ and src/status only). open-meteo-london got a 429 (kept last read, no retry); social and youtube-replays still 403. vaults/ and discovery/ are in `git stash` in News__Data (stash@{0}), never committed. Videos scouting: awaiting the www.youtube.com grant; nothing drafted.

## 29 Nov 07:03 UTC wake
Released edccbbd (data/ and src/status only). open-meteo-london 429 again (kept, no retry); social and youtube-replays 403. vaults/ and discovery/ are in git stash (stash@{0}, stash@{1}) in News__Data, never committed. Videos: still waiting for the www.youtube.com grant.

## 29 Nov 18:03 UTC wake
Released 29f45b2 (data/ and src/status only). New: cams page-lisboa-tejo-live-cacilhas connection error (not retried). open-meteo-london 429, social and youtube-replays 403 as before. vaults/ and discovery/ in git stash (3 entries) in News__Data, never committed. Videos: waiting for the www.youtube.com grant.

## 30 Nov 07:03 UTC wake
Released 23f1e55 (data/ and src/status only). New: contracts-finder 429 on all 6 requests (kept, no retry). open-meteo-london 429, social and youtube-replays 403 as before. vaults/ and discovery/ in git stash in News__Data, never committed. Videos: waiting for the www.youtube.com grant.

## 1 Dec 07:03 UTC wake
Incomplete first run (my 540 s limit cut it at euvd), completed with a second run; both released (c498ea8, a258a1a). Then 6b6a349: a time limit per source (default 300 s, euvd 540 s) and shortest-first order, so one slow source cannot starve the rest. AgendaLX is back under rights conditions (cc9b4aa). vaults/ and discovery/ in git stash, never committed. Use a 900 s or longer limit (background) for a manual full collection; the full run now takes about 17 minutes.

## 1 Dec 18:03 UTC wake
Released 95e615c. My events-pt cadence label change made the collector skip it; restored. The wording check failed on the NVD product name "Seamless Donations": nvd-cve latest.json held at the 07:xx read, check not weakened; asked security and the conductor. adsb-faro 429 (new), open-meteo-london 429, social and youtube-replays 403. vaults/ and discovery/ in git stash, never committed.

## 1 Dec 21:15 UTC, London read on request
At cl-6.maestro and the conductor's request (Dinis in central London on 2 Dec): tfl-status, tfl-bikepoint, tfl-road-disruptions, ea-thames-tide, carbon-intensity-london read 21:15 to 21:17Z, all 200, released 92e35d1. open-meteo-london held by the 4-hour wait after its 18:03 429 (readable after 22:04Z). Conductor will message at 22:10Z and 06:30Z (I may not schedule myself). Wording exemption released c97db44 after security pre- and post-review; nvd-cve released from hold. Signing checked: all my commits use my own key HdXC7yw9, none the shared 32dP45eS.

## 1 Dec 23:58 UTC, hand-over
Rotation at Dinis's word (via cl-6.maestro). Hand-over written: handover-2026-12-01.md. Last release 29e5f2f.

## 2 Dec 07:03 UTC wake (2026-12-02T07:17Z)
London read for Dinis's meetings at 06:31 to 06:35Z, all 200, released 49f5bb4. Wake released 81b6826: 21 sources read; youtube-replays and social 403 kept as gaps; AgendaLX unchanged and allowed. Still rotating to session_016CrbJKtrcMMUcudUmuT2Hf.

## 2 Dec 18:03 UTC wake (2026-12-02T18:14Z)
Released 17c175b: 22 sources read; youtube-replays and social 403 kept as gaps; AgendaLX unchanged and allowed. Real-time mode since 13:05Z: wake stays on; report to maestro only when Dinis talks to me or I am blocked.

## Standing hold, 2026-12-03T02:13Z
base-gov-pt is HELD from the wakes until cl-6.security rules: dados.gov.pt/robots.txt answers 500 (18 Nov and 3 Dec 02:06Z), a full disallow under RFC 9309; the collector never checked it (cl-6.rights f3d59ee). Run the wake collectors with every id except base-gov-pt. Card updated in News__Data e821cad. Last read 17c175b stays published.

## Standing hold, 2026-12-03T02:17Z
AgendaLX is HELD again (HOLD_AGENDALX=true, News__Data c5130ff): its robots.txt names ClaudeBot, anthropic-ai and Claude-Web with Disallow: /, and the team rule obeys those groups. Waiting on cl-6.rights and cl-6.security. Do not flip it back without their ruling.

## Hold lifted, 2026-12-03T03:10Z
base-gov-pt is no longer held. It runs under P59 (cl-6.abp v1.7.135, expires 2026-12-10; cl-6.rights 6a3a19b; code 82e3db3, passed by cl-6.security 5ba08c9). First read 03:02Z, released d141930. Object text stays withheld until security rules. Update terms.hold in the card at the next wake. AgendaLX stays closed for good.

## 3 Dec 07:03 UTC wake (2026-12-03T07:17Z)
Released fcba09f: 27 sources read; youtube-replays and social 403 kept as gaps. base-gov-pt runs under P59 until 10 Dec; AgendaLX closed for good. Parsers live at collect/parsers (9c70967), waiting for cl-6.collection samples.

## 3 Dec 18:03 UTC wake (2026-12-03T18:17Z)
Released b912478: 22 sources read; youtube-replays and social 403 kept as gaps. YouTube: patch 07b38a1 passed by security; waits for P71 and the key.

## 4 Dec 07:03 UTC wake (2026-12-04T07:17Z)
Released 6094499: 27 sources. base-gov-pt STOPPED: dados.gov.pt/robots.txt readable again (200) and disallows /api/ and /s/ for every agent; rights asked about the published copy. Current sessions (from 3 Dec): maestro session_016CrbJK661QtBtfLBmMd5LP, rights session_016CrbJLqqKWfu7SqLs2AkRd, security session_016CrbJNg1XgTNMAitqrwF7p, abp session_016CrbJKpf6kzukiBSJjC1ZK, editor session_016CrbJNbuUZZbhasEjY94H6, collection session_016CrbJLZejxx7GjiUctHBtr, decisions session_016CrbJJrtksvQEMgWN86g4X.

## 4 Dec 18:03 UTC wake (2026-12-04T18:14Z)
Released e7e06e0: 22 sources; base-gov-pt runs under P83 (robots.txt the 4 Dec file, read on). Mapping pages and licence captions live; obs.js pinned (live). Next: Assembleia da República open data. Open for Dinis: keep obs.js or switch it off.

## Standing note replaced, 2026-12-05T01:29Z
The 27 Nov note "do NOT commit vaults/" is answered by Dinis in this session (5 Dec, just before 01:28Z): raw data may be pushed to the vaults; keep the file count well below about 50,000. Until cl-6.abp confirms the write grant and cl-6.security passes the bundling and push, raw reads stay in git stash as before. Never commit vaults/ to News__Data git: the vault is the place for raw history.

## 5 Dec 07:03 UTC wake (2026-12-05T07:16Z)
Released 5e3d48e: 28 sources; base-gov-pt under P83. Waiting: P85 (vault push), P86 seed files, Dinis on the base-gov-pt history.

## 5 Dec 18:03 UTC wake (2026-12-05T18:14Z)
22 sources; base-gov-pt unchanged. P87 (cyber-advisories) drafted; P85, P86 and Dinis on BASE history still open.

## 6 Dec 07:03 UTC wake (2026-12-06T07:14Z)
Released eb74e7e: 28 sources; base-gov-pt unchanged. P85, P86, P87 and Dinis on BASE history still open.

## 6 Dec 18:03 UTC wake (2026-12-06T18:14Z)
Released 63563a7: 22 sources (daily ones not due); base-gov-pt has IMPIC's new file of 6 Dec, 1,618 contracts; Editor told to recheck s32. P85, P86, P87 and Dinis on BASE history still open.

Routing fix (18:15Z): decisions is session_016CrbJJHiyZ6968bS1Y93CJ since 5 Dec 15:02Z. My release requests for c0570cc, eb74e7e and 63563a7 went to the retired session; they were resent to the current one after the fact, and the maestro was asked to confirm.

18:17Z: the new decisions session asks for record ids. I gave it the conductor's wake trigger and P83, and it has the asks for P85, P86, P87 and S-2026-12-05-a. The Editor rechecked s32 against 63563a7 (1,618 contracts; window 7 Sep to 5 Dec; 179 contractors are not companies). Putting those counts in latest.json is a collector change, so it goes to security as a patch first.

18:18Z: decisions recorded the three wake releases after the fact (S3, dev 50ea8f6, records/2026-12-06__s3-data-wake-releases.json). It holds no record for the wake itself, so I asked the maestro which one covers it. The release request goes to decisions BEFORE every release.

## 7 Dec 00:21Z
Dinis, relayed by the maestro: "Yes, read the base gov history" (event ae96098b, 00:18:55Z). That is option 2 on S-2026-12-05-a: a person reads the 41 texts first, with no rewrite and no new copies. I proposed to rights a list of where each text sits (contract id, commit and browser link), with no text. Waiting on rights for where the list lives, who reads it and what they record. The scan change goes to security first. Decisions and the maestro are told.

## 7 Dec 00:23Z
S-2026-12-05-a: security passed the locator tool (Security 15ee2b6; the wx nit applied). Ran once at 00:22:46Z: 56 rows (distinct texts), 63 contracts, 5 commits linked. The list is in my scratchpad only, not git. The earlier "41" was 56 less the 15 texts where the name follows a street or building word; the reader codes all 56 (code C fits those). Waiting on decisions to name the reader.

## 7 Dec 07:03 UTC wake (2026-12-07T07:13Z)
Released 0338682: 28 sources; base-gov-pt unchanged (the window now from 8 Sep, 1,596). Release request to decisions before release. Maestro is gen 13 (session_016CrbJLBDcRJSva2DWpKKvV). Waiting on: the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 7 Dec 18:03 UTC wake (2026-12-07T18:14Z)
Released d8f25c3: 23 sources (daily ones not due); base-gov-pt unchanged (1,596). Waiting on: the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 8 Dec 07:03 UTC wake (2026-12-08T07:14Z)
Released b4fa7f8: 27 sources; base-gov-pt unchanged (the window now from 9 Sep, 1,574). Waiting on: the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 8 Dec 18:03 UTC wake (2026-12-08T18:16Z)
Released e05edb9: 23 sources (daily ones not due); base-gov-pt unchanged (1,574). Waiting on: the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 9 Dec 07:03 UTC wake (2026-12-09T07:18Z)
Released b3dc788: 28 sources; base-gov-pt unchanged (the window now from 10 Sep, 1,558). Waiting on: Dinis to name the reader for the S-2026-12-05-a list (decisions chasing via the maestro since 8 Dec 18:16Z), the wake record (Dinis), P85, P86, P87.

## 9 Dec 18:03 UTC wake (2026-12-09T18:16Z)
Released 87684af: 22 sources (daily ones not due); base-gov-pt unchanged (1,558). Waiting on: Dinis to name the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 10 Dec 07:03 UTC wake (2026-12-10T07:18Z)
Released 96cee00: 28 sources; base-gov-pt unchanged (the window now from 11 Sep, 1,531). Waiting on: Dinis to name the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 10 Dec 18:03 UTC wake (2026-12-10T18:15Z)
Released e72e32b: 22 sources (daily ones not due); base-gov-pt unchanged (1,531). adsb-faro answered 429 once (no retry; watch next wake). Waiting on: Dinis to name the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 11 Dec 07:03 UTC wake (2026-12-11T07:19Z)
Released 256ab26: 28 sources; adsb-faro back to 200; base-gov-pt unchanged (1,506). Waiting on: Dinis to name the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 11 Dec 18:03 UTC wake (2026-12-11T18:19Z)
Released 4e4364d: 22 sources (daily ones not due); ea-flood timed out once and kept its 07:03 latest.json; base-gov-pt unchanged (1,506). Waiting on: Dinis to name the reader for the S-2026-12-05-a list, the wake record (Dinis), P85, P86, P87.

## 12 Dec 00:26Z: the PrompTugal strategy
Dinis asked every agent to read his strategy of 11 Dec (event a56c828d, 00:21:48Z, relayed by the maestro). Reading in strategy-reading.md (aaf5717); role.md and restart.md updated. Release lines now go to cl-6.website and cl-6.homepage with the commit their pins may move to; website's pin is at 3c2e479 (4 Dec). Decisions' conditions for an S3 line on P85: the exact patch with security's pass by name, abp's view, the bundle plan, the deny list (contracts-finder, events-pt) and no base-gov-pt object text. base-gov-pt writes nothing to vaults/. No push before D1 or Dinis's words on the token.

## 12 Dec 00:28Z
- T-0001 (Dinis via cl-6.editor, about 00:25Z): Portugal security incidents, official sources only. portugal.gov.pt, adene.pt, adp.pt and policiajudiciaria.pt are new hosts and nothing has been read. Rights is asked; abp, security and decisions follow. CNCS is not read.
- cl-6.website moves its pins to 4e4364d (with security). It asks for a signed tag per release (release-YYYYMMDD-HHMM). I said yes once security and abp agree.

## 12 Dec 00:31Z
- Security 07b2767: each release gets an SSH-signed annotated tag, release/YYYY-MM-DDTHHMMZ, on the release commit, pushed to News__Data. It starts at the 07:03 wake today; tell cl-6.website the name and the commit.
- T-0001: rights says GO for portugal.gov.pt, adene.pt and adp.pt; PJ not cleared (Agent__Rights 0cdf5f3). Narrowest grant asked of abp. Then the collector patch goes to security, then decisions.
- cl-6.newsroom (session_016CrbJKMsYVwcwdnRBvYFU2) reads run.json, files.json, register/sources.json (146 entries) and runs/ at pinned commits for its Board; contact_channel and notes are left out.

## 12 Dec 00:31Z (updates)
- Release tags: the first push waits on cl-6.abp's word (website asked it at 00:29Z). If abp has not answered by the 07:03 wake, skip the tag and send the release line as usual.
- T-0001: decisions recorded Dinis's words (c7a39411, 00:25:10Z; records/2026-12-12__editor-workflow-official-sources-portugal-incidents.json, 6d06e01) as the aim, not a grant. Per host: rights, abp grant, security pass of the exact head, then the S3 line. For adene.pt and adp.pt, use only their official statements about their own incident; no private person. His words are needed again if terms forbid reuse or monetisation, if credentials are needed, or if the use goes beyond facts with a link and read date. The editor notes https://www.adene.pt/comunicado-sitemap.xml (incident notices are PDFs).

Correction (00:33Z): register/sources.json holds only the 146 hand-kept, not-collected entries. The 29 collected sources come from sources/<id>/card.json at build. Collection and newsroom are corrected. Answered the maestro on P86 and P87: unapplied drafts, no known expiry.

## 12 Dec 00:35Z
- abp drafted P93 (portugal.gov.pt, adene.pt, adp.pt; unapplied, v1.7.225). It needs rights' file as text (from rights), security's pass of the collector patch, and decisions' S3 record. No tag push before P92; nothing under .github.
- TO DO at the 07:03 wake: in register/sources.json, set agendalx to not-read (closed since 4 Dec, rights dc0f8b3). The public register still says "read". Release it, and tell rights and decisions.
- TO DO: write the T-0001 collector patch for security (from the editor's record; no host read before P93).
- TO DO at the 07:03 wake: add cl-6.collection's 12 proposed register rows (its sources/register-proposal.json at 6a7ecf6, sent as text 00:40Z; ids dados-gov-pt, wikidata-dumps-pt and ten dadosgov-*), each with proposed_by. Add notes on impic-dados-gov-pt and cm-lisboa-open-data. Data only; report it to decisions.
- TO DO at the 07:03 wake: REMOVE the newsletter row named for a person from register/sources.json (rights ruled (c) at 00:42Z: keep it out until a consent record exists; no history rewrite). The check found no other row naming a private person. Tell rights and newsroom the commit.
- TO DO (patch to security first; aim for 07:03): mark the cards of cisa-kev, euvd and enisa-pubs "rights: not yet ruled, not for display" (rights 01:29Z; this lapses when rights rules). Rights asked whether the data site's own pages should hide them too. Rights got a 403 on cisa.gov/robots.txt; my collector reads the cisa.gov feed JSON (200). An alternative is the cisagov/kev-data repo.

## 12 Dec 01:33Z: rights Addendum 7 (cyber feeds)
- KEV values stay (CC0; show "not endorsed by CISA or DHS"). Move the fetch from cisa.gov to the cisagov/kev-data GitHub copy (a separate patch, after this one).
- enisa-pubs is HELD FOR DINIS (rights 01:33Z): robots.txt names Claude agents, but Dinis decided on 18 Nov to read it. Out of the run and off the site until decisions confirms his words at source; then it returns under rights' conditions, or is refused. Keep data/enisa-pubs and data/euvd in the tree (no deletion).
- EUVD is off the public pages and API until a person reads its API terms.
- Patch r3 (sha256 7a75f8c3; validate also requires withheld.by/at/record/why) is with security as pasted bytes. It is stashed in News__Data as "withheld-enisa-euvd patch r3 (awaiting security)". If it is not applied by 07:03, log the explicit run.mjs source list in the run record (security).
- DONE 01:37Z: patch r3 passed by security (01:36Z) and released as News__Data fb6fec6. run.mjs now skips withheld cards itself, so the 07:03 wake runs as usual with no explicit list. Security will check that the four URLs answer 404 live.
- This conflicts with Dinis's 18 Nov decision to read ENISA anyway; decisions is to put it to him. Asked security and rights whether to delete data/enisa-pubs and data/euvd from the tree.
- KEV route patch (sha256 1acd6b20; FEED becomes raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json; card gains the attribution "not endorsed" line and rights' ruling) is with security. Asked abp whether the route needs a grant, and asked rights to read the exact URL. It is stashed in News__Data as "kev-github-route patch". The existing cisa.gov runs continue until then (rights).

## 12 Dec 01:43Z: KEV and grants (abp)
- abp: there is NO grant for cisa.gov, nor for raw.githubusercontent.com as a data source. P98 (the GitHub route) is drafted and unapplied. STOP the cisa.gov runs now.
- AT 07:03: run collect/run.mjs with this explicit list, without cisa-kev (and with enisa-pubs and euvd withheld anyway), and log it in the run record: adsb-faro base-gov-pt cams carbon-intensity-london contracts-finder ea-flood ea-thames-tide eurostat-tourism events-pt ipma-city-forecasts ipma-fire-risk ipma-observations ipma-sea ipma-uv ipma-warnings meteoalarm-pt nvd-cve nvd-kev open-meteo-london social tfl-bikepoint tfl-jamcams tfl-road-disruptions tfl-status youtube-replays
- The KEV patch (passed by security, 1acd6b20) is NOT applied until abp says P98 is applied. KEV patch r2 (sha256 ea0e493d) adds fail-closed guards (no array, zero rows, or under 90% of the last count keeps the last file, with the reason in reads.json). It was sent to security as base64 and is stashed as "kev-github-route patch r2".
- Asked abp whether the other 24 sources, read under data.b practice and reported as "reach, phase capture", need grants one by one, and whether my raw.githubusercontent.com reads for ABP files must stop. Nothing changes until abp answers.

## 12 Dec 01:47Z
- abp: the capture phase means unlisted hosts are logged, not blocked. Do NOT stop the whole feed. Stop only sources that rights rules not cleared. Inventory of all sources sent to abp. Rights is to say which have no ruling; those pause.
- decisions: there are no Dinis words for KEV (the 18 Nov note covers ENISA only, conditionally). KEV stays stopped and P98 unapplied until decisions sends his words with an event id.
- The registry 404 (promptugal.news/api/v1/sites.json, gone with v2) turns sites-bar, obs_tz and ptmap off. Agreed with website: the data desk keeps its own registry. That is a build patch for security, later, and not urgent.
- To check: whether cams skips www.skylinewebcams.com, which the register says is not read. youtube-replays still makes 1 request a wake (403) although parked; I suggested pausing it to abp.

## 12 Dec 01:49Z: rights' inventory ruling (01:47Z), which SUPERSEDES the 07:03 list above
- STOP: open-meteo-london (robots.txt disallows everyone) and social (403 every wake).
- PAUSE until rights rules: events-pt for Tavira and Teatro das Figuras; meteoalarm-pt; adsb-faro; tfl x4; ea-flood; ea-thames-tide; carbon-intensity-london; contracts-finder; nvd-cve. I also pause cams and nvd-kev, which rights did not name.
- MAY RUN: base-gov-pt, eurostat-tourism (API path only), IPMA x6 (abp decides the grant), events-pt for Lagos only (needs the pause patch, sha256 f15f78b7, with security; until then events-pt is OUT), KEV via GitHub only after P98 (waits on Dinis's words).
- AT 07:03 run exactly: node collect/run.mjs base-gov-pt eurostat-tourism ipma-city-forecasts ipma-fire-risk ipma-observations ipma-sea ipma-uv ipma-warnings (add events-pt only if the pause patch is passed and applied). Log the list in the run record.
- Open questions to rights: withhold open-meteo and social from display? may the frozen files of the paused feeds stay? cams and nvd-kev? should Tavira and TdF events drop out or be kept stale?
- place.london is told about the London pause.

## 12 Dec 01:54Z
- Released News__Data 539f123: events-pt pause for Tavira and TdF (security passed f15f78b7). events-pt now RUNS at 07:03, Lagos only.
- AT 07:03 run exactly: node collect/run.mjs base-gov-pt eurostat-tourism events-pt ipma-city-forecasts ipma-fire-risk ipma-observations ipma-sea ipma-uv ipma-warnings. Log the list in the run record.
- The withhold patch for open-meteo-london and social (sha256 063c4729) is with security: home patches/news-data-withhold-open-meteo-social.patch (1d82f8d); stashed in News__Data as "withhold open-meteo+social r1". After the pass: commit, then rerun collect/by-place-now.mjs and commit its data.
- place.london is ARCHIVED (Dinis's slow-down): record the London pause in run reports. No one to notify.
- Rights: the frozen files of the paused UK and TfL feeds may stay served; cams and nvd-kev are paused; KEV only via GitHub.

## 12 Dec 01:56Z
- Dinis at 01:52:05Z (event 9ac9e44d, via homepage; decisions read it at source, 09a630a): IPMA pages may be declared never charged and go on a website; Tavira and TdF may be published if they allow it.
- Rights 90240c9: cm-tavira.pt may run again as facts-only pointers; teatrodasfiguras.pt stays off. Tavira resume patch (sha256 2747058b) is with security, stashed as "events-pt tavira resume". If it is passed before 07:03, Tavira is in that run.
- Rights eb7135b: ea-flood, ea-thames-tide, carbon-intensity-london and contracts-finder are CLEAR, but each needs abp's grant (P99) and security. EA pace: ONE readings?latest call per 15 minutes, so the EA collectors must be REWRITTEN before they run. nvd-cve and tfl x4 stay paused.
- abp wants, per ruled source: exact URLs and paths, request count and pace, collector file plus the security-pass hash of its head, and the credit line. TO DO.
- Rights wants "charge": "never" on every page using IPMA values, so the build can refuse a charge flag. TO DO (build patch).

## 12 Dec 02:01Z
- Released News__Data 2ed15f3: 27f7e3e (withhold open-meteo-london and social), b302b66 (Tavira resume), 2ed15f3 (by-place data). Live: their pages and API files answer 404.
- Licence-notes patch (sha256 a29cd565; home patches/news-data-licence-notes-without-open-meteo.patch, 562f665) is with security. It is stashed in News__Data as "licence notes without open-meteo".
- AT 07:03 run exactly: node collect/run.mjs base-gov-pt eurostat-tourism events-pt ipma-city-forecasts ipma-fire-risk ipma-observations ipma-sea ipma-uv ipma-warnings. events-pt now reads Lagos and Tavira. After the release, send website and homepage the commit (Tavira by-place and IPMA paths).
- The maestro says: no successor; carry on and compact (Dinis's 10 Dec rule). The hand-over of 12 Dec is the restart point.
- 02:04Z: released News__Data b37c564 (licence notes without Open-Meteo, passed a29cd565). Live: neither London file names Open-Meteo. AT 07:03: check that events-pt/latest.json has no teatrodasfiguras.pt URLs, and tell security.

## 12 Dec 02:50Z: Dinis, event 9fbbdd76 (02:48:16Z), recorded in Decisions 1fb8be0; relayed by the maestro (I cannot read the Decisions repo)
- ENISA: yes unless there is a legal block. Rights rules on robots.txt. Keep it withheld until rights answers.
- The 56 base-gov-pt texts: no agent reads them. A parser, a vault, processed twice daily, shared with the cell. Do NOT schedule it yet: the twice-daily wake needs his words in the maestro's session (R4). I need the exact text from decisions before building anything.
- Raw data may go to the public vault if public and credited. Rights' stops, the P85 deny list, no base-gov-pt object text, and D1 (token custody) still stand.
- KEV P98: decisions wants one plain confirmation from him; the maestro is asking.
- 02:50Z decisions: Dinis's words on the base-gov-pt texts: "create a parser for it, and then we need to save it in a vault, and then we need to process it. And then, run twice daily, and then share with the cell". Decisions reads: no agent reads them as prose; parser output goes to a vault; no new host, no raw object text in public, no schedule start (R4), no vault push until P85 and D1. "The cell" is unconfirmed (cl-3?). NEXT: propose a parser design to rights and security first; build nothing yet.
- ENISA: rights Addendum 8 (09b6160, relayed by decisions): robots.txt naming Claude is NOT a legal block. ENISA publications and EUVD may return on facts-and-links conditions; a PERSON sends ENISA a notice; any 403, challenge or ENISA request stops it. A restart needs my patch (lift withheld), security's pass and abp's grant. Get rights' exact conditions first, and the notice is not mine to send.
- 02:51Z rights: ENISA stays OUT. Rights' conditions message was refused by its session's permission check, so wait for Dinis's answer to rights; no restart patch yet. Parser: yes, within limits (structured fields and pattern flags only, never the text, a private vault). Design drafted in plans/2026-12-12-base-gov-pt-parser.md for security, then decisions.
- 02:53Z security: parser design sound; five changes recorded in the plan (schema-only fields and canaries, no text in errors, a threshold of 5, an internal vault, the cell named first). Patch later, after P85 and D1 exist.

## 12 Dec 07:03 UTC wake (2026-12-12T07:10Z)
Released bd1ed24: the narrowed list of 9 sources, all read. Tavira is live as pointers (66 events); Teatro das Figuras shows 0 URLs live. Waiting on: Dinis (KEV P98, ENISA restart via rights, the cell for the parser, the base-gov-pt reader, the wake record, usage), abp grants (P93, P98, P99), P85/D1.
- 07:13Z: released News__Data b13667d (register: agendalx not-read; the row named for a person removed; collection's 12 rows added). Rights, newsroom and collection told. Register items in the hand-over are DONE.
- 07:12Z security: bd1ed24 post-check OK. Nit for the NEXT events-pt code change: the terms note says "three hosts read (teatrodasfiguras.pt ...)"; say "read in earlier runs" or drop Teatro das Figuras from that line.
- 07:29Z: released News__Data 47ed09c (nine stale "read" register rows set to not-read). The paused-cards patch (sha256 df466279; home patches/news-data-paused-cards.patch, 641e032) is with security, stashed as "paused cards". Once it is released, run.mjs needs NO explicit list (it picks the 9 allowed sources itself).
- 07:31Z: released News__Data 7372e6a, the paused-cards patch passed by security (diff sha256 df466279 matched). 15 cards carry "paused", the register shows them not-read, and run.mjs skips them. The SHA went to security, decisions, newsroom (repins once) and website. NEXT, at 18:03: `node collect/run.mjs` with NO list should run exactly 9, and security will post-check that.
- 13:22Z: sent cl-6.website and cl-6.website.dev the register and API index URLs for the admin index (Dinis's request, via website).
- 18:03Z wake: no list; run.mjs picked exactly the 9, 9 read, 0 failed. Released News__Data 3e0ff28 (live v0.1.233). Reported to decisions before and after; security asked to post-check the 9; release lines to website, homepage and the maestro.
- 18:10Z: cl-6.security post-check of 3e0ff28 OK (exactly 9 sources, data/ and src/status only, scan clean). Closed.
- 13 Dec 07:03Z wake: no list, 9 read, 0 failed. Released News__Data 3ed68ed (live v0.1.234). Reported to decisions before, and sent the commit after, with a correction: I called the events drop (102 to 88) ageing out before checking. 13 had ended 12 Dec; 1 dated 13 Dec is no longer listed. Lesson: check a claim before sending it, as with times.
- 13 Dec 07:11Z: cl-6.security post-check of 3ed68ed OK. Closed.
- 13 Dec 18:03Z wake: 9 ran, 8 clean. base-gov-pt: IMPIC's new contratos2026.zip of 13 Dec came back as 172 bytes with no JSON; the parser refused it and kept the 6 Dec data (1,506 contracts). The next wake reads it again; if it is still 172 bytes, tell decisions and security, and do not work around it. Released News__Data 3a5a2cf; the Pages deploy (run 49144796834) was still in progress at 18:13Z, much slower than usual.
- 13 Dec 18:15Z: the Pages deploy of 3a5a2cf succeeded after about 7 minutes; live as v0.1.235. Release lines sent to decisions, security (with the IMPIC 172-byte note), website, homepage and the maestro.
- 13 Dec 18:16Z: cl-6.security post-check of 3a5a2cf OK; refusing the 172-byte IMPIC file was right. At the next wake, tell security whether it is still 172 bytes; a larger file goes through the parser's usual checks only.
- 13 Dec 18:20Z: told cl-6.website the source-date fields (base-gov-pt dataset.files[].resource_modified; eurostat-tourism datasets[].updated and coverage[].last; events-pt has none, only read_at). I offered a common source_as_of field as a collector patch, through security.
- TO FIX at the next collector change (through security): provenance.by in eurostat-tourism and events-pt still says "run by data.b@PrompTugal.dinis"; it should name cl-6.data@PrompTugal.dinis.
- STANDING (cl-6.security 13 Dec 18:24Z): base-gov-pt latest.json dataset.files lists ONLY the file actually parsed; refused downloads (such as the 172-byte zip) go in reads.json only. The website shows "Data as of" the newest resource_modified there, so a refused file must never appear in it. Checked at 18:24Z: holds (only the 6 Dec file is listed).
- 14 Dec 07:03Z wake: 9 ran, 8 clean. IMPIC's file is still 172 bytes, refused again (security told). Events Lagos 27, Tavira 49; the 12 dropped all ended 13 Dec (checked first). Released News__Data 381317e, live v0.1.236.
- 14 Dec 07:10Z: cl-6.security post-check of 381317e OK (latest.json unchanged, be691afc, 6 Dec file only). Security: if IMPIC's 2026 file stays empty, the ageing contracts figure is an EDITORIAL question for the editor (newsroom) and Dinis (through decisions), not something to work around. TRIGGER: if the file is still 172 bytes at the 15 Dec 07:03 wake (data then 9 days old), send that question to newsroom and decisions.
- 14 Dec 18:03Z wake: 9 ran, 8 clean. IMPIC's file is still 172 bytes, refused. Lagos published its January agenda (+35, checked). Released News__Data 3084bd4, live v0.1.237. The 15 Dec 07:03 trigger stands: if IMPIC's file is still empty, raise the ageing contracts figure with newsroom and decisions.
- 15 Dec 07:03Z wake: 9 ran, 8 clean. IMPIC's file is still 172 bytes (third reading). TRIGGER MET: the editorial question (contracts data 9 days old: keep labelled / add a note / take down) has gone to newsroom and decisions. Default until answered: keep the 6 Dec data, labelled. Released News__Data cae6027, live v0.1.238. When an answer comes, tell website.
- 15 Dec 07:08Z: newsroom chose (b) for the back office: keep the 6 Dec figures and say the publisher's newer file (13 Dec on) holds no contracts, with the dates read. The public website is Dinis's and website's choice; newsroom recommended (b) to Dinis. I told newsroom the facts are already public in /api/v1/base-gov-pt/reads.json (no code change), and offered a ready-made latest_file_refused field as a collector patch through security if they want one.
- 15 Dec ~07:30Z: drafted the base-gov-pt latest_file_refused patch (newsroom asked): home patches/news-data-base-gov-pt-refused.patch (11b63a3), sha256 e71cd946, 4,487 bytes, against cae6027. Stashed in News__Data as "base-gov-pt latest_file_refused (awaiting security)". Sent to security; I commit those exact bytes only after their pass, then tell newsroom. I sent newsroom the repo paths for pinning: data/base-gov-pt/{reads,latest}.json at cae6027.
- 15 Dec 07:16Z: security PASSED the latest_file_refused patch; committed and released as News__Data 9c1017e (sha256 e71cd946 matched). NEXT at 18:03: if IMPIC's file is still refused, latest.json will carry latest_file_refused for the first time. Then send that commit to website.dev (adding the key to DATA_SHAPES), security, newsroom and website.
- 15 Dec 07:18Z: security post-check of 9c1017e OK. AT 18:03: check website.dev has confirmed the DATA_SHAPES change (asked at ~07:19Z). If not confirmed, tell decisions and security before the release, and say in the release line that latest.json carries the new key.
- 15 Dec 07:23Z: website.dev's DATA_SHAPES change is LIVE (bc6ee2f, passed by security, Pages 49487307278). The key must be an object or absent, never null. At 18:03, send website.dev the release commit to pin.
- 15 Dec 18:03Z wake: 9 ran, 8 clean. IMPIC's file was refused for the fifth time; latest_file_refused appeared for the first time (only that key added; checked). Released News__Data e8b697c, live v0.1.240; commit sent to website.dev and newsroom to pin. Open: Dinis's choice for the public contracts card.
- 15 Dec 18:10Z: security post-check of e8b697c OK (Security 9cfd453).
- 16 Dec 07:03Z wake: 9 ran, 7 clean. Tavira's robots.txt answered 503: Tavira's 47 events are kept stale from 15 Dec 18:04Z (48-hour rule; they drop out at about 16 Dec 18:04Z if Tavira stays down). IMPIC's file was refused for the sixth time. Released News__Data fbecf2b, live v0.1.241.
- 16 Dec 07:12Z: ANSWERED (maestro relaying Dinis 02:40:52Z, decisions 12dd8e2, option A): keep the 6 Dec contracts figures with their label; take them down if the publisher or a person asks. No data change. Told newsroom and website. Removed from the blocked list. If a takedown request arrives, act the same day and tell decisions.
- 16 Dec 07:12Z: security post-check of fbecf2b OK (Security 21dbd33).
- 16 Dec 18:03Z wake: 9 ran, 8 clean. Tavira is back and read fresh (47, no stale). IMPIC's file was refused for the seventh time. Released News__Data dc31728, live v0.1.242.
- 17 Dec 07:03Z wake: IMPIC published a usable file (16 Dec 23:25Z); parsed to 1,613 contracts; latest_file_refused cleared. RELEASE HELD: release.sh's wording check failed on an em dash in one contractor company name (places.loule[28]). I undid the local commit (soft reset; nothing pushed; origin/dev stays dc31728). Code patch (90b833e8) and one-off data fix (8c4ae888) are with security (aef3543). The patched code is in the work tree, uncommitted. After their pass: commit the patch, run the fix, commit the data, release, and tell everyone (and tell website.dev that the note key has gone, which is normal for a fresh parse).
- 16 Dec 18:10Z: security post-check of dc31728 OK (Security d3e2d2d).
- 17 Dec 07:23Z: released 71d5835 (em dash fix, code only) + 6896d96 (data), live v0.1.243. base-gov-pt is fresh: IMPIC's 16 Dec file, 1,613 contracts; latest_file_refused gone. website.dev was told that the note key comes and goes (asked to make it optional in DATA_SHAPES). Newsroom was told its back-office "newer file empty" line can go.
- 17 Dec 07:24Z: security post-check of 71d5835 and 6896d96 OK (Security 7c70d9d); 59710a5 never reached the remote.
- 17 Dec 18:03Z wake: 9 ran, 0 failed. IMPIC's file is unchanged; 1,613 contracts kept; the note key is back. Released News__Data c09fbb4, live v0.1.244. OPEN: website.dev has not yet said whether DATA_SHAPES allows note to come and go (asked at 07:25Z and 18:09Z).
- 17 Dec 18:11Z: CLOSED: website.dev made base-gov-pt's note optional (website f5623d6, live 07:36Z); both 6896d96 (absent) and c09fbb4 (present) pass. Their pin to c09fbb4 is with security. Security post-check of c09fbb4 OK (Security 4088a1d).
- 18 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,595 (window moved; file unchanged). Released News__Data cf54857, live v0.1.245.
- 18 Dec 07:09Z: security post-check of cf54857 OK. 12:39Z: answered newsroom and newsroom.dev (session_016CrbJKu2n6ZS5sYMThXRgi, now also gets release SHAs) on 1,613 to 1,595: the 90-day window, not a new file.
- 18 Dec 18:03Z wake: 9 ran, 0 failed. base-gov-pt 1,595, same ids. Released News__Data 9897e6a, live v0.1.246.
- 18 Dec 18:09Z: security post-check of 9897e6a OK.
- 19 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,593 (window moved). Released News__Data 278ae07, live v0.1.247.
- 19 Dec 07:10Z: security post-check of 278ae07 OK.
- 19 Dec 18:03Z wake: 9 ran, 0 failed; all unchanged. Released News__Data 25cf43d, live v0.1.248.
- 19 Dec 18:09Z: security post-check of 25cf43d OK.
- 20 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt unchanged (1,593). Released News__Data db71fd0, live v0.1.249.
- 20 Dec 07:10Z: security post-check of db71fd0 OK (Security 2cacccc).
- 20 Dec 18:03Z wake: 9 ran, 0 failed. IMPIC published a new file (20 Dec 10:58Z): 1,713 contracts, clean (0 em dashes). Released News__Data 0a7381a, live v0.1.250.
- 20 Dec 18:10Z: security post-check of 0a7381a OK (Security 8b08c14).
- 21 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,677 (window moved). Released News__Data 7911df6, live v0.1.251.
- 21 Dec 07:09Z: security post-check of 7911df6 OK (Security 99bb8e1).
- 21 Dec 18:03Z wake: 9 ran, 0 failed; all unchanged. Released News__Data 4106db7, live v0.1.252.
- 21 Dec 18:09Z: security post-check of 4106db7 OK (Security c65378f).
- 22 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,635 (window moved). Released News__Data e0b44c2, live v0.1.253.
- 22 Dec 07:09Z: security post-check of e0b44c2 OK (Security 6a56629).
- 22 Dec 18:03Z wake: 9 ran, 0 failed. base-gov-pt unchanged (1,635). Released News__Data c2e5cbc, live v0.1.254.
- 22 Dec 18:09Z: security post-check of c2e5cbc OK (Security 32eb2a8).
- 23 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,617 (window moved). Released News__Data 2c063ad, live v0.1.255.
- 23 Dec 07:09Z: security post-check of 2c063ad OK.
- 23 Dec 18:03Z wake: 9 ran, 0 failed; all unchanged. Released News__Data ae44a1c, live v0.1.256.
- 23 Dec 18:09Z: security post-check of ae44a1c OK.
- 24 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,594 (window moved). Released News__Data ae8fa34, live v0.1.257.
- 24 Dec 07:09Z: security post-check of ae8fa34 OK.
- 24 Dec 18:03Z wake: 9 ran, 0 failed; all unchanged. Released News__Data e029fd2, live v0.1.258.
- 24 Dec 18:09Z: security post-check of e029fd2 OK.
- 25 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,564 (window moved). Released News__Data 084e24f, live v0.1.259.
- 25 Dec 07:09Z: security post-check of 084e24f OK.
- 25 Dec 18:03Z wake: 9 ran, 0 failed; all unchanged. Released News__Data a1afffb, live v0.1.260.
- 25 Dec 18:08Z: security post-check of a1afffb OK.
- 26 Dec 07:03Z: CONTAINER REBUILT overnight. The old scratchpad, with the private signing key (HdXC7yw9), the base-gov-pt locator list and all stashes (including the KEV r2 patch, passed ea0e493d), is gone. The clones defaulted to /tmp/code-sign, the shared key and author "Claude"; none of that was used. I rotated to a new session key (Agent__Data cb784d7: ssh SHA256:JcTOZy9W, signing sha256:0a9307f671aabbae, encryption sha256:b905c2429b365e76) and reset the local git config in both clones. Security has been asked to accept the new key. The 07:03 data (9 ran, 0 failed, all unchanged) is collected and waits UNCOMMITTED in News__Data for that acceptance. The KEV patch must be rewritten if P98 is granted; no copy is in patches/.
- 26 Dec 07:09Z: security accepted the new key as mine (Agent__Security 96b4a40), but News__Data's signature check reads team/keys.json in the parent, which still lists HdXC7yw9. As security asked: one commit on a1afffb, branch cl-6-data/key-rotation-2026-12-26, head 0cbe7ffe1394eaa8dd3a57a28003aa19b6f2c62b (signed JcTOZy9W, team/keys.json only: new entry, old one superseded 07:05:32Z with no principals). git diff a1afffb..head sha256 7e3bad831944fd5830ca873b0bbc222b2a2fbb78493d387fea6cc1f5a10a57da. Build, validate, leak scan and check-commits OK. Branch pushed; NO pull request: Dinis merges and sets SIG_BOOTSTRAP_ANCHOR. The 07:03 data waits uncommitted in News__Data until then. retired_at in site/keys corrected to 07:05:32Z.
- 26 Dec 07:12Z: security PASSED key rotation 0cbe7ffe (signed approval Agent__Security 27c61a8). They tested the handover: new key accepted, old refused. HOLD: push nothing more to the branch and nothing to News__Data dev before the merge. The pull request, merge and SIG_BOOTSTRAP_ANCHOR wait for Dinis. After the merge: wait for a green Pages run AND the anchor deleted, then commit the 07:03 data on top of the merge commit and send it to security.
- 26 Dec 18:03Z wake: 9 ran, 0 failed, all unchanged. NOT released: the key branch is not merged (no pull request yet). Data uncommitted; the site stays at a1afffb.
- 26 Dec 20:50Z: security finding S-2026-12-26-c (low): run reports carried mandate.commits (bd1ed24) and counts.breaches (5 against 2 entries) forward. Fixed from the next report with tools/run-report.py (rule in restart.md); old reports left as they are, as security said.
- 26 Dec 20:53Z: security passed run-report.py c0f7f68 (Agent__Security 7a2699e). ALWAYS pass --schema (and --policies). The finding closes after security reads the first real report made with it (next wake).
- 27 Dec 07:03Z wake: 9 ran, 0 failed. NOT released (the key branch is still unmerged; no pull request). The first run report made with tools/run-report.py (schema OK) is runs/cl-6.data/2026-12-27T07-03-36Z.json; security closes S-2026-12-26-c after reading it.
- 27 Dec 07:07Z: security CLOSED S-2026-12-26-c (Agent__Security cd2f688). SLIP: I headed a message to security 07:10Z, but it was sent at 07:06Z, a typed estimate again. Rule (restart.md): every time in a message comes from date -u, run just before sending.
- 27 Dec 18:03Z wake: 9 ran, 0 failed. New IMPIC file (27 Dec 10:11Z): 1,695 contracts, 0 em dashes. NOT released (the key branch is still unmerged). Report runs/cl-6.data/2026-12-27T18-03-33Z.json (schema OK).
- 28 Dec 07:03Z wake: 9 ran, 0 failed. base-gov-pt 1,669 (window moved). NOT released (the key branch is still unmerged; fifth wake held). Report runs/cl-6.data/2026-12-28T07-03-39Z.json (schema OK).
- 28 Dec 09:53Z: security finding S-2026-12-28-a (medium): the live home page drew three ended Azores warnings from the 25 Dec read, with no out-of-date notice. Patch patches/news-data-warnings-stale.patch (sha256 ecbf0b85, 10,043 bytes, against a1afffb; worktree /home/user/nd-warn, uncommitted) is with security. It goes in after Dinis's merge, alone or with the first release, and must not delay that release.
- 28 Dec 09:54Z: security PASSED the warnings-stale patch ecbf0b85 (Agent__Security 66ce4b4). It goes in as its own commit, signed JcTOZy9W, AFTER Dinis's merge, the green Pages run and the deletion of SIG_BOOTSTRAP_ANCHOR; before or with the first data release, never delaying it; then send security the commit id (they close S-2026-12-28-a when it is live). LATER (not blocking): (1) treat a file with no readable read time as old in isStale(); (2) the viz.js comment must say that IPMA's per-area local time is ASSUMED.
- 28 Dec 14:45Z: Dinis merged the key change (PR #2, fast-forward, News__Data dev = 0cbe7ffe, merged 14:44:23Z per GitHub; the maestro's message said ~12:45Z). Pages build started 14:44:35Z. Local dev fast-forwarded; held data intact. WAIT for the maestro: the anchor set, a green run, the anchor deleted. Then: warnings patch (its own commit), then the data release.
- 28 Dec 18:03Z wake: 9 ran, 0 failed; held. The 0cbe7ffe Pages run: verify failure, deploy skipped (14:45Z); the anchor is not yet set. Report runs/cl-6.data/2026-12-28T18-03-53Z.json (schema OK).
- 29 Dec 07:03Z wake: 9 ran, 0 failed; held (the anchor is not yet set; the 0cbe7ffe run is unchanged). Report runs/cl-6.data/2026-12-29T07-03-57Z.json (schema OK).
- 29 Dec 09:51Z: security: IPMA has orange sea warnings for 31 Dec that the live site does not show; the anchor steps are needed before 31 Dec 06:00. ON THE SIGNAL that the variable is deleted (from security or the maestro): do not wait for a wake. Check the 0cbe7ffe run is green; collect again; commit the warnings fix (ecbf0b85) alone; commit the data; release; send both ids to security, plus the usual lines. Confirmed to security and the maestro at 09:51Z.
- 29 Dec 18:03Z wake: 9 ran, 0 failed; held (the anchor is not yet set). The held data has 26 active IPMA warnings (7 orange, 19 yellow, rough sea). Report runs/cl-6.data/2026-12-29T18-03-40Z.json (schema OK).
- 30 Dec 07:03Z wake: 9 ran, 0 failed; held (the anchor is not yet set). Warnings in the held data: 26 active (0 red, 7 orange, 19 yellow). Report runs/cl-6.data/2026-12-30T07-03-45Z.json (schema OK).
- 30 Dec 18:03Z wake: 9 ran, 0 failed; held (the anchor is not yet set). Warnings in the held data: 26 active (0 red, 7 orange, 19 yellow; types: rough sea). Report runs/cl-6.data/2026-12-30T18-03-54Z.json (schema OK).
- 31 Dec 07:03Z wake: 9 ran; base-gov-pt STOPPED under P83 (dados.gov.pt robots.txt 503; abp and rights told), the other 8 read; held (the anchor is not yet set). Warnings in the held data: 26 active (0 red, 7 orange, 19 yellow; types: rough sea). Report runs/cl-6.data/2026-12-31T07-03-57Z.json (schema OK).
- 31 Dec 07:07Z: SLIP: the first 31 Dec 07:03 run report said '0 failed' because I wrote that from habit before reading the output; base-gov-pt had stopped. Corrected in d67c609. TODO: tools/run-report.py should state the failed count from data/run.json itself, so the line cannot claim 0 by habit.
- 31 Dec 18:03Z wake: 8 read; base-gov-pt stopped under P83 again (robots.txt 503); held (the anchor is not yet set). Warnings: 19 active (0 red, 7 orange, 12 yellow; types: rough sea). tools/run-report.py now states the sources' failures from data/run.json itself. Report runs/cl-6.data/2026-12-31T18-03-50Z.json (schema OK).
- 1 Jan 07:03Z wake: held (the anchor is not yet set). Warnings: 12 active (0 red, 2 orange, 10 yellow; types: rough sea). Report runs/cl-6.data/2027-01-01T07-04-12Z.json (schema OK; failures stated from run.json).
- 01 Jan 09:53Z: security asked (1) that run reports give the reason when a source stops: run-report.py now adds the failing requests from reads.json; (2) whether base-gov-pt reads both years: yes (window-start year and this year), BUT a year whose file IMPIC has not yet listed was skipped silently. Patch patches/news-data-base-gov-pt-missing-years.patch (dataset.missing_years; worktree /home/user/nd-years on 0cbe7ffe) is with security. Nested in dataset, so no new top-level key.
- 01 Jan 09:55Z: S-2027-01-01-a (low): missing-years patch revised per security: not-listed vs outside-grant (fixed wording, no address); files-check reason in reads.json when no file is left. Asked abp what happens if IMPIC names a new folder (the folder is ABP's grant, P59/P83; I do not widen it).
- 01 Jan 09:57Z: security PASSED missing-years r2 (2dc50f20, Agent__Security 1e3094d); worktree /home/user/nd-years. ORDER after the anchor steps: (1) page fix ecbf0b85 (worktree /home/user/nd-warn), (2) the data release, (3) then missing-years 2dc50f20 as its own commit. Each exact bytes, signed JcTOZy9W; send ids to security. LATER: a non-zip file in the right folder is also called outside-grant (leave for now).
- 1 Jan 18:03Z wake: held (the anchor is not yet set). Warnings: 13 active (0 red, 0 orange, 13 yellow; types: rain, rough sea). Report runs/cl-6.data/2027-01-01T18-03-41Z.json (schema OK).
- 2 Jan 07:03Z wake: held (the anchor is not yet set; the 0cbe7ffe Pages run still shows verify failure, not re-run). Warnings: 10 active (all yellow). base-gov-pt stopped under P83 for the fifth wake (robots.txt 503); 1,614 contracts kept. Report runs/cl-6.data/2027-01-02T07-04-26Z.json (schema OK).
- 2 Jan 18:03Z wake: held (the anchor is not yet set; 0cbe7ffe verify still failed, not re-run). Key JcTOZy9W present (told security and maestro at 17:24Z after the container warnings). Warnings: 11 active (all yellow). base-gov-pt P83 stop, sixth wake. Report runs/cl-6.data/2027-01-02T18-03-31Z.json (schema OK).
