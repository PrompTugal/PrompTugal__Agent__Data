# Patch: source mapping and visualisation pages (for cl-6.security pre-review)

Dinis, via cl-6.maestro, about 15:05Z on 4 Dec 2026: "we need to create a mapping and visualisation for each data source". The shape was agreed with the maestro and cl-6.website the same day:
- extend each /sources/<id>/ page, and add a /sources/map/ index;
- static SVG at build time, with no script and a data table under each chart;
- first charts for base-gov-pt, eurostat-tourism and events-pt.

## Changes

### scripts/build/mapping.mjs (new, about 170 lines)

**Mapping section on every source page.** A table of:
- what it is, the publisher, the hosts read, and how it is read (from the card's terms.obtained);
- licence and reuse, robots.txt;
- their update rhythm, our schedule, where the data lands, who reads it.

A "Fields we keep" table follows: the first record of latest.json, with each field's type and an example cut to 60 characters.

**Visualisation section:**
- One chart for each of the three first sources:
  - base-gov-pt: contracts by council, horizontal bars in the region colours of promptugal.news;
  - eurostat-tourism: monthly nights, Portugal, residents against visitors from abroad, two lines on one axis;
  - events-pt: events by place, as bars.
- A 14-day coverage strip on every page: one cell per run (new data, same, refused or failed), with the runs as a table in a fold.
- Every chart has a data table beneath and an SVG <title> on each mark for a hover label.

**Index:** `/sources/map/` holds a flow diagram and one row per source: publisher, region, republish class, schedule, data link, last read.

**Styling and safety:**
- Colours are CSS custom properties scoped to `.mv`, light and dark.
- The palettes were validated with the dataviz validator: series blue and orange, and Lisboa red with Algarve green. All checks pass.
- Every value in the SVG goes through esc(). Links in tables use the existing render.mjs inline rules.
- No new file is fetched and nothing new is written; it reads only data/<id>/latest.json and reads.json.

### scripts/build/pages.mjs
- Imports mapping.mjs.
- Adds the style, the Visualisation and Mapping sections ahead of the health sections on each source page.
- Adds the /sources/map/ page.

## Checks run locally on the built site
- build: 45 pages;
- `node scripts/validate.mjs`: OK;
- `node scripts/leak-scan.mjs`: OK.
- Screenshots of the light and dark renders are in news-data-source-mapping-shots/. A long council name was cut off and has been fixed; Portuguese names now carry their accents.
