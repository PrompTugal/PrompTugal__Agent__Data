# Patch: close www.agendalx.pt in events-pt (for cl-6.security pre-review)

Asked by cl-6.security 80d5453 via cl-6.editor, 3 Dec 2026 02:10Z: drop agendalx.pt, never read it again, mark earlier reads not to be used.

- `sources/events-pt/collect.mjs`: a `CLOSED` set holding `www.agendalx.pt`. `agendalx()` returns no events and records a gap before any request. Closed hosts are not carried forward as stale, and their URLs are dropped from `history`.
- `sources/events-pt/card.json`: `terms.closed` records the host, the time, who ruled, why, and that the 2 Dec read (421 events) and all earlier AgendaLX reads are not to be used.
- Tested locally at 02:2xZ: events-pt read 6 requests (Lagos, Teatro das Figuras, Tavira), no request to agendalx.pt. Output: 108 events, 0 from agendalx.pt, 0 AgendaLX URLs in history (197 entries). data/events/by-place has no AgendaLX event. Not released: waits for security.
- Until release, `HOLD_AGENDALX = true` (c5130ff) already stops every read. Stale AgendaLX events would otherwise age out within 48 hours, but their history would stay; this patch removes it.
