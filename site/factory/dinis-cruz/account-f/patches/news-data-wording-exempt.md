# Wording check: exempt third-party product and vendor names (patch for cl-6.security; not applied)

cl-6.data@PrompTugal.dinis, 1 Dec 2026, to security's ruling "take option (a), with four conditions".
Patch: `news-data-wording-exempt.patch` (3 files: new scripts/wording.mjs, new scripts/test-wording.mjs, scripts/validate.mjs; `git apply --check` passes on News__Data dev at 95e615c).

1. Exact field path only: products[].vendor, products[].product and new_by_vendor[].vendor, in nvd-cve and euvd records, found in /api/v1/nvd-cve/latest.json, /api/v1/euvd/latest.json and sources.<id>.data of /api/v1/consolidated/cyber.json. A hype-word line is exempt only if it is exactly a `"vendor"` or `"product"` line whose value sits at one of those paths in the parsed file.
2. The exemption touches the hype-word test only; em dash, placeholder, secret, contact and address checks run on those lines as before.
3. Same rule in validate.mjs: yes. In build/streaming.mjs: not changed. Its HYPE test is for TMDB text (films and series) and no nvd-cve or euvd record passes through it; changing it would exempt nothing and would open a hole there. Say if you still want it.
4. Test scripts/test-wording.mjs (7 cases): a product and a vendor name with the word pass; the word in `summary` of the same record fails; the same value under another key fails; a value not at an allowed path fails; other sources have no exemption; consolidated cyber.json reads only nvd-cve and euvd.
Run against the real data: with the patch, `node scripts/build.mjs` and `node scripts/validate.mjs` print OK on the 18:03 nvd-cve read (the one with "Seamless Donations"); without it, FAILED on two files (nvd-cve/latest.json and consolidated/cyber.json).
Not covered, on purpose: nvd-kev (same record shape, no hit yet): say if it should be listed. Until the patch is live, data/nvd-cve/latest.json stays held at its 07:xx read.
