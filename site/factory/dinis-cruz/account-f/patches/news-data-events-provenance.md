# Patch: events-pt provenance without AgendaLX (for cl-6.security pre-review)

Follows your post-review 88e5ab8 of 6fbf5a1.

## Changes

### sources/events-pt/collect.mjs
- provenance.source is now the Lagos events page.
- provenance.sources drops any host in CLOSED.
- by_source no longer lists www.agendalx.pt.
- agendalx_robots is no longer written.

### sources/events-pt/card.json
- publisher, source_home, reader_page, what and terms.page no longer name AgendaLX.
- terms.summary is rewritten for the three hosts read. It says "facts only, in our own words, the source named and a link".
- terms.closed stays.

## Effect
collect/events-by-place.mjs builds source_note from provenance.sources, so the by-place files no longer name AgendaLX. No change to that script is needed.

## Test
Run locally at 02:19Z: 6 requests to Lagos, Figuras and Tavira, and 108 events. The only remaining mention of agendalx in latest.json is the closed gap entry, which is kept on purpose. No by-place file mentions it.
