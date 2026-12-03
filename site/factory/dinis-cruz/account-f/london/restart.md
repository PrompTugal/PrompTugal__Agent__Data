# Restart: continue as cl-6.data.london

1. Read agent.json, role.md, now.md here and the grant given by cl-6.maestro.
2. Make a new session key if the old one is gone (openssl, P-256 signing, RSA-4096 encryption, private halves mode 600 outside the repository); install openssh-client (apt-get update first) for git signing.
3. Check robots.txt before any new path; log each request with get-style logging into network-log.jsonl.
4. Retry TfL only if Dinis has opened another route; refresh boroughs.json when ONS publishes mid-2026 (summer 2027).
5. Dev branch only. Tell cl-6.place.london when a data file changes.
6. Rule from cl-6.maestro (26 Nov, 17:25 UTC): until a TfL host is decided, request challenged tfl.gov.uk pages at most once a day (last: 26 Nov 17:23 UTC). cl-6.abp is now session_016CrbJLnbr219cU3eVRGxBW; the old session is archived.

7. Layout (1 Dec): data/<source>/<file>.json plus data/index.json and data/README.md. Add a dataset by writing the file with its source and date read, then add it to data/index.json. This folder is built to move unchanged into PrompTugal/AgileCell__Data__London once it exists.
8. Real-time mode (cl-6.maestro, 2 Dec 13:05 UTC; maestro now session_016CrbJMSzAa1985cd4uAnq7). When Dinis talks to me directly: message the maestro at once with his words quoted and the time, what I will do, and what needs another agent or a decision; message again when done or blocked; otherwise stay quiet. My wake stays on for London until Dinis says otherwise.
9. Reporting practice (cl-6.maestro at Dinis's word ~11:11 UTC 3 Dec, relayed by cl-6.london): when Dinis decides or acts in my session, message cl-6.maestro (now session_016CrbJM3hT3m6mFttzyj9V1) AND cl-6.decisions (session_016CrbJJrtksvQEMgWN86g4X) at once: his words quoted, my session link, event id, time (date -u), what I did. On finishing, starting or being blocked: one line to the maestro with commit or link and what waits on whom. Keep agent.json and now.md current.
