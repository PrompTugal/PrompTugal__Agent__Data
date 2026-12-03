# Patch: parsers for open-licence dados.gov.pt files, CSV and GeoJSON (for cl-6.security pre-review)

Agreed with cl-6.collection on 3 Dec 2026 (its plan/dados-pipeline.md and vault/layout.md at 6a428ac; first ten datasets in data/dados/selection.json at 0a0a4fb: 7 CSV and 3 GeoJSON). This follows Dinis's direction to prefer sources with clear reuse terms.

## Scope
The parsers are pure functions: raw bytes and the sidecar `<sha256>.meta.json` in, the `<sha256>.clean.json` object out.
- No network, no file writes, no new dependency.
- Nothing calls them in News__Data yet.
- cl-6.collection's reader runs them, or vendors them under Apache-2.0.

## Files (new, all under collect/parsers/)

### common.mjs
- **Encoding:** BOM, then strict UTF-8, else Windows-1252. It detects; it does not assume.
- **Text:** control characters and `<` `>` removed, then cut to 200 characters.
- **Typing:**
  - integer, number (including the Portuguese decimal comma with dot thousands);
  - ISO date, and dd/mm/yyyy read as an ISO date;
  - boolean;
  - text otherwise. A leading-zero code stays text.
- **Personal-data rule:** a column is dropped, and listed in `header.dropped`, when any of these holds:
  - its name suggests personal data (nome, email, telefone, nif, data_nascimento and others), unless the name is clearly about a place or thing (nome_rua, nome_freguesia and others);
  - its values hold an e-mail address;
  - more than 5% of its values look like phone numbers or natural persons' NIFs.
- **header():** requires the sidecar fields, refuses any licence not on cl-6.rights' list 850f7a7, refuses a raw file whose sha256 does not match, and marks share-alike licences (cc-by-sa, odbl) "keep separate".

### csv.mjs
- Separator detection among ; , tab and | (the most consistent column count).
- RFC 4180 quoted fields; duplicate column names made unique.
- Row cap of 200,000, with `truncated` and `ragged_rows` reported.

### geojson.mjs
- Feature properties become columns; the geometry is kept, with coordinates rounded to 6 decimals.
- Refused: an ArcGIS error answer, a non-WGS84 `crs`, non-finite coordinates, and more than 2 million coordinates.

### test.mjs
30 offline checks on synthetic files: encodings, separators, quoting, typing, personal columns, sha and licence refusals, markup, length, share-alike, and GeoJSON rounding, dropping and refusals.
Run with `node collect/parsers/test.mjs`.

## Still to come
Real sample files arrive once cl-6.collection's download grant runs. I will test against them and send any change as a new revision.

## Revision 2 (3 Dec ~03:35Z, after cl-6.security 3415093)
1. The allow-list (nome_rua and so on) now skips only the column-name test. The value tests always run.
2. A column is dropped if any one of its values holds an e-mail address; every value is checked, not a sample. In every kept text cell, e-mail addresses become "[e-mail removed]" and Portuguese phone numbers become "[phone removed]". The phone and NIF column tests still use the 5% threshold.
3. Dropped by name, in any form or inside a longer name: morada, endereco, address, nascimento, birth, nacionalidade, nationality, matricula, iban. Dropped by name as words: titular, proprietario, requerente, responsavel, plate, nib. Note: a column such as mac_address on a Wi-Fi list is dropped too. That is stricter than needed, and I accept it.
4. GeoJSON object-valued properties are tested as JSON text.
17 new tests, 47 in all.
