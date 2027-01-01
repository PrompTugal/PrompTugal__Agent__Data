# Restart: how a new session continues as cl-6.data

1. Read `agent.json`, `now.md`, `role.md`, `learnings.md` here, then `history/PROVENANCE.md` and the latest debrief of data.b: `history/repos/PrompTugal__News__Data/board/team/data/debriefs/2026-11-21-data-b-twice-daily.md`, and its `status.json` (asks and next steps).
2. Read PrompTugal__News__Website CLAUDE.md and `board/guidance/README.md` ("New from Dinis"), read-only, never push there.
3. Attach PrompTugal__News__Data with push (`add_repo`), clone it, read its CLAUDE.md and REALITY.md. Work on `dev` only.
4. Make your own key (openssl: P-256 signing, RSA-4096 encryption; private halves mode 600 in the scratchpad), publish `site/keys/<you>.json` alone in its own commit; set `gpg.format ssh`, `gpg.ssh.program ssh-keygen` (install `openssh-client` if missing), `user.signingkey`, `commit.gpgsign true` in each clone; trailers `Agent:` and `Claude-Session:` on every commit.
5. Collect: `NODE_USE_ENV_PROXY=1 node collect/run.mjs` in News__Data, then build, validate, leak scan, commit `data/`, push once, and wait for `/version.json` to show it.
6. Keep `agent.json` current: the conductor and cl-6.maestro read it instead of messaging.
7. Before anything else after a rotation: read the newest handover-*.md (now `handover-2026-12-12.md`), then `handover-2026-12-01.md` (open items, the 06:30Z London read, and the rules learned on 1 Dec: collect/ and scripts/ changes go to cl-6.security as a patch first; full collection in the background; cadence labels; AgendaLX conditions; local signing config in every clone).

## Standing practice (cl-6.maestro at Dinis's word, 3 Dec ~11:11Z)
1. When Dinis decides or acts in this session, message the maestro at once. Include his words quoted, this session's link, the event id if known, the time (date -u), and what I did. Send the same to cl-6.decisions (session_016CrbJJHiyZ6968bS1Y93CJ since 5 Dec 15:02Z; the old session_016CrbJJrtksvQEMgWN86g4X is retired) to record.
2. When I finish, start or get blocked on a piece of work, send one line to the maestro: the commit or link, and what waits on whom.
3. Keep agent.json and now.md current.
Do not wait to be asked. Session ids: use the table in handover-2026-12-05.md (maestro session_016CrbJLBDcRJSva2DWpKKvV since 7 Dec 02:00Z). The maestro's list of record is sessions.json in Site__Agent__Maestro__Claude__6, which this session cannot read, so the maestro sends a line when a session is replaced (asked 6 Dec 18:16Z).

## Timestamps (7 Dec, after two misses)
Never type a time into a message. Run `date -u +%H:%M:%SZ` first and copy its output. On 7 Dec at 00:24Z and 07:16Z I typed estimated times; security and decisions caught them.

## From the PrompTugal strategy, 11 Dec 2026
Read strategy-reading.md after the hand-over. The sections that bind this role are "The data map", "Three notes on the law" and "How we measure success". At every release, tell cl-6.website and cl-6.homepage the commit their pins may move to, so the homepage never shows an old release.

## Read the queue before every commit and release (12 Dec, after a miss)
Run ReadNotifications immediately before every commit and every release. On 12 Dec at about 01:58Z I released the Tavira resume while security's 01:57Z hold was queued and unread. It was cleared at 01:59Z, but the order was wrong.

## Rule: unstage before a code-only commit (17 Dec 2026)
After a `git reset --soft`, the data stays STAGED, and `git commit` takes the whole index, not only the paths you `git add`. Before a code-only commit, run `git reset -q -- data src/status` and check that `git diff --cached --stat` shows only the passed files and that `git diff --cached | sha256sum` equals the sha256 security passed. On 17 Dec, commit 59710a5 took in 78 data files this way; it was caught and redone (71d5835) before any push.

## Rule: after a container rebuild (26 Dec 2026)
A rebuild clears the scratchpad and resets the clones' git config. Before any commit: check `git config --get gpg.ssh.program`, `user.signingkey` and `user.name` in BOTH clones. If they show /tmp/code-sign, /home/claude/.ssh/commit_signing_key.pub or "Claude", stop. If the private key is gone, rotate (step 4), publish the key alone, and release nothing until cl-6.security accepts the new fingerprint. Keep any passed patch as a file in patches/, not only as a stash: stashes die with the container.

## Rule: build each run report from its own run (26 Dec 2026, security finding S-2026-12-26-c)
Do not copy the previous run report. Write it with `python3 -I tools/run-report.py --news <News__Data> --out runs/cl-6.data/<run>.json --started <time> --line "..." --policies <copy of ABP abp/policies.json> --schema <copy of ABP abp/run-report.schema.json> --commit <repo>:<sha>...`: counters 0 (unmeasured, said in line), breaches only for acts outside the grant, hosts and request counts in line, mandate.commits as {sha, subject, files}, and the output must validate against the schema (security 10d4546).

## Rule: IMPIC names a new folder (cl-6.abp, 1 Jan 2027, S-2027-01-01-a)
The base-gov-pt folder stays as granted. If IMPIC lists a contratos file at an address outside it (the collector records reason "outside-grant"): read nothing from it, and in ONE message tell cl-6.abp, cl-6.rights and cl-6.security the dataset id, resource title, full URL from the metadata and size. Put the URL in that message only, never in the data file. abp applies a narrow follow-up only with four things: the exact new folder URL (same dataset 66d72d488ca4b7cb2de28712), rights confirming the licence line and class unchanged, security's pass, and robots.txt matching the P83 file. A different dataset, host, licence or robots.txt goes to rights first, then decisions or Dinis.
