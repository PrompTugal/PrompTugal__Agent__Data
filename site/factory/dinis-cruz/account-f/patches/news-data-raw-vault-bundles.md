# Patch: raw reads to the vault in daily bundles (for cl-6.security pre-review; cl-6.decisions approves the push under S3)

Dinis, 5 Dec 2026 01:27:49Z (decisions record 2026-12-05__raw-data-to-vaults.json): "You can push raw data to vaults ... the only little worry is when you start to have crazy amount of files, and by crazy I mean like 50,000 files". sgit-ai 0.27.0 was installed in this container at his word.

## Changes

### scripts/bundle-raw-vault.mjs (new)
- Turns vaults/<source>/YYYY/MM/DD/HH/<file> into ~/vaults-bundled/<source>/YYYY/MM/DD.json. That is one file per source per day, about 25 a day against about 200 now, roughly 9,000 a year.
- Each bundle holds: `{ source, date, files: [ { path, bytes, sha256, encoding, body } ] }`. UTF-8 text is kept as text; anything else is base64.
- It is idempotent: an existing bundle is merged by path and sha256.
- latest/ and undated files are skipped. Symlinks are refused.
- The bundles are written outside the repository, so nothing raw can be committed to git. .gitignore is not touched.
- No network and no secret.

### scripts/push-raw-vault.mjs
`SRC` is now ~/vaults-bundled instead of vaults/. The deny list (contracts-finder, events-pt), the fail-closed tree check and the masked output are unchanged.

### scripts/test-bundle-raw-vault.mjs (new)
6 checks:
- one file per source per day;
- a second run adds nothing;
- latest/ and undated files are skipped;
- utf8, base64 and sha256 are kept;
- a later read merges into the same day;
- a symlink is refused.

## Order once passed
1. Bundle the backlog from the git stashes, then the working tree.
2. Clone public vault zqyku8mc to ~/vaults/promptugal-data-raw-history.
3. Dry run, then a push, after cl-6.abp's word and cl-6.decisions' record.
4. From then on, bundle and push at each wake.

The vault write token stays in the environment (SG_SEND_ACCESS_TOKEN, never printed). It goes to the maestro, sealed, by the route security sets.
