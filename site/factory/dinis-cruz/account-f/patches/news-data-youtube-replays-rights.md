# Patch: youtube-replays to cl-6.rights' conditions (for cl-6.security pre-review)

cl-6.rights ruled at 10:56Z on 3 Dec 2026 (register/youtube-data-api.md): class E, with conditions. Dinis said to cl-6.data at 10:49Z: "go ahead with the YouTube API key steps". No keyed read is made before cl-6.abp grants www.googleapis.com and Dinis saves the key.

## Changes

### sources/youtube-replays/collect.mjs
- **No key in code.** The GitHub Actions path is removed: the code no longer reads `process.env.GOOGLE_API_KEY` and sends no key header. Only the environment's proxy adds x-goog-api-key. Rights' rule is "key in the environment only, never in a repository".
- **Stop and tell Dinis.** These answers stop the run and are recorded as `last_attempt.tell_dinis`; cl-6.data reports them to Dinis:
  - a 429;
  - a 403 with reason quotaExceeded;
  - an error reason that mentions terms, policy, suspend or banned.
- **Chapter titles.** A title that reads as prose is left out: over 80 characters, over 12 words, or a sentence of more than 6 words. Short labels only.
- **Attribution.** "Source: YouTube (<channel> channel), read <date>", with the YouTube Terms of Service and the Google Privacy Policy linked. A `player` block states youtube-nocookie, referrerpolicy strict-origin-when-cross-origin, no overlay, no thumbnails and no downloads.

### sources/youtube-replays/card.json
New fields: `terms.rights_ruling` (the conditions) and `terms.key`.

### sources/youtube-replays/test.mjs (new)
7 offline checks:
- the prose filter;
- chapters keep the labels and drop the prose;
- a GOOGLE_API_KEY set in the environment is not sent;
- a 403 quotaExceeded stops after one call and sets tell_dinis.

## Revision 2 (3 Dec ~11:25Z, after cl-6.security d7ad4d7: passed, with two non-blocking asks)
1. test.mjs uses placeholder names ("Speaker A", "Speaker B").
2. collect.mjs wraps r.json() in try. A non-JSON error body, such as an HTML 429 page, leaves body null. The 429 still sets tell_dinis, and the last read is kept. A new test uses a stub whose json() throws.
10 checks.
