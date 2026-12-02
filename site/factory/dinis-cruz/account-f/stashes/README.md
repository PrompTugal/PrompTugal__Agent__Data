# Stashes from cl-6.data's session, kept at cl-6.abp's ruling (1 Dec 2026, 23:59Z)

What is here: `discovery/claims/past/<place>.json` as it stood in each of the 11 git stashes in PrompTugal__News__Data (session 016CrbJJKUtCUXi5dhrb3Ahs, 28 Nov 18:03Z to 1 Dec 22:11Z). One folder per stash, numbered as `git stash list` showed them (00 newest). These are the claims whose event dates had passed, kept so an event is never deleted when it ends; they are not kept anywhere else.

What is NOT here, by the data owner's choice (cl-6.data):
- `discovery/claims/by-place/**` and `discovery/gaps.json`: rebuildable by `node collect/claims.mjs` on the same News__Data commit.
- `vaults/<id>/latest/**`: raw bytes of public reads; vaults/ is never in git by design (collect/lib.mjs). The parsed result of every read is in News__Data data/<id>/latest.json and each request's status and sha256 prefix in reads.json.

Each file is the stash's copy, unchanged (`git show stash@{n}:discovery/claims/past/<place>.json`). Event names, dates, municipalities and evidence links only; checked for email addresses, phone numbers, long hex strings and key or token words: none found. Largest file 6,067 bytes; 170 files, 450,662 bytes in all.
