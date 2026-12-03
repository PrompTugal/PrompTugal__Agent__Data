# Patch: keep the time zone of Eurostat's "updated" field (for cl-6.security pre-review)

sources/eurostat-tourism/collect.mjs line 27: iso() kept only the first 19 characters, which cut the offset off (Eurostat gives e.g. "2026-11-30T23:00:00+0100"; we stored "2026-11-30T23:00:00"). The new rule accepts the timestamp with optional fractional seconds and an optional offset or Z, and keeps it whole; anything else is null, as before. iso() has one caller (datasets[].updated). Asked for by cl-6.editor for the news date of s33.
