# Patch: base-gov-pt P83 pacing (for cl-6.security pre-review)

P83 as applied (v1.7.209) asks for API calls at least 2 s apart and resource files at least 10 s apart. The shared reader waits 2.5 s between requests (collect/lib.mjs GAP_MS), so API calls already meet it. The yearly file waited only 2.5 s after the dataset call.

## Changes

### sources/base-gov-pt/collect.mjs
The file request passes `gap: 10000` to get(). lib.mjs already honours a per-call gap; nothing else changes.

### sources/base-gov-pt/test-robots.mjs
One new check times the real gap between the dataset call and the file request with fetch replaced; it must be at least 10 s. 19 cases.

Until this passes, cl-6.data runs the wakes without base-gov-pt, so no file can be fetched at the shorter gap.

## Revision 2 (4 Dec, after cl-6.security 15:20Z)
Revision 1 put "if (!r) return null" inside a trailing comment, so a refusal on the file did not end the run. It is now code again:
`const r = await fetchOne(f.file, f.resource, { timeout: 600000, maxBytes: MAX_ZIP, gap: 10000 }); if (!r) return null   // comment`
A new test checks that a 403 on the file returns null and records a stop. 20 cases.
