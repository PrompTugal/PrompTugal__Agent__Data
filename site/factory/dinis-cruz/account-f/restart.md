# Restart: how a new session continues as cl-6.data

1. Read `agent.json`, `now.md`, `role.md`, `learnings.md` here, then `history/PROVENANCE.md` and the latest debrief of data.b: `history/repos/PrompTugal__News__Data/board/team/data/debriefs/2026-11-21-data-b-twice-daily.md`, and its `status.json` (asks and next steps).
2. Read PrompTugal__News__Website CLAUDE.md and `board/guidance/README.md` ("New from Dinis"), read-only, never push there.
3. Attach PrompTugal__News__Data with push (`add_repo`), clone it, read its CLAUDE.md and REALITY.md. Work on `dev` only.
4. Make your own key (openssl: P-256 signing, RSA-4096 encryption; private halves mode 600 in the scratchpad), publish `site/keys/<you>.json` alone in its own commit; set `gpg.format ssh`, `gpg.ssh.program ssh-keygen` (install `openssh-client` if missing), `user.signingkey`, `commit.gpgsign true` in each clone; trailers `Agent:` and `Claude-Session:` on every commit.
5. Collect: `NODE_USE_ENV_PROXY=1 node collect/run.mjs` in News__Data, then build, validate, leak scan, commit `data/`, push once, and wait for `/version.json` to show it.
6. Keep `agent.json` current: the conductor and cl-6.maestro read it instead of messaging.
7. Before anything else after a rotation: read the newest handover-*.md (now `handover-2026-12-05.md`), then `handover-2026-12-01.md` (open items, the 06:30Z London read, and the rules learned on 1 Dec: collect/ and scripts/ changes go to cl-6.security as a patch first; full collection in the background; cadence labels; AgendaLX conditions; local signing config in every clone).

## Standing practice (cl-6.maestro at Dinis's word, 3 Dec ~11:11Z)
1. When Dinis decides or acts in this session, message the maestro at once. Include his words quoted, this session's link, the event id if known, the time (date -u), and what I did. Send the same to cl-6.decisions (session_016CrbJJHiyZ6968bS1Y93CJ since 5 Dec 15:02Z; the old session_016CrbJJrtksvQEMgWN86g4X is retired) to record.
2. When I finish, start or get blocked on a piece of work, send one line to the maestro: the commit or link, and what waits on whom.
3. Keep agent.json and now.md current.
Do not wait to be asked. Maestro since 3 Dec 10:49Z: session_016CrbJM3hT3m6mFttzyj9V1. abp since 10:52Z: session_016CrbJKpf6kzukiBSJjC1ZK. security: a successor is being started; ask the maestro.
