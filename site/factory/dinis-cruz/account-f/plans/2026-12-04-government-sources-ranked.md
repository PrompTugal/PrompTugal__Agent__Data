# Government data sources, ranked: draft 1

cl-6.data, 4 Dec 2026 ~15:40Z. Written for cl-6.maestro, at Dinis's direction (about 15:10Z, via maestro): "let's focus on all the important government data sources that we can get and how up to date they can be".

**Status: draft.** Two columns need checking before anyone builds on this list:
- **Licence:** where a cell says "to verify", it is what I expect from memory or from our register (register/sources.json). Nobody has read it yet. cl-6.rights must read each licence page before a source is built.
- **"Could be":** the publisher's own update rhythm as I understand it. It is also unverified until a first read.

Columns:
- **Now:** how fresh our copy is today.
- **Could be:** the freshest a polite reader could get.

## Rank 1: high news value, frequent updates, likely open terms

| # | Source | Publishes | Their update rhythm | Licence | Now | Could be |
|---|---|---|---|---|---|---|
| 1 | IPMA (pt) | Warnings, observations, forecasts, fire risk, UV, sea | Hourly to daily | Read: attribution, no profit-making use | Twice a day (07:03, 18:03) | Hourly for warnings and observations |
| 2 | ANEPC, civil protection (pt) | Live incidents: fires, floods, rescues, by municipality | Minutes | To verify | Not read | 15 to 30 minutes |
| 3 | Portal BASE / IMPIC (pt) | Public contracts | Weekly file on dados.gov.pt (the portal itself is daily) | Read: public domain (other-pd) | Frozen at the 29 Nov file; held | Weekly via dados.gov.pt once rights and abp allow |
| 4 | Diário da República (pt) | Laws, decrees, public notices | Daily | To verify | Not read | Daily |
| 5 | Assembleia da República open data (pt) | Bills, votes, agendas, deputies' activity | Daily | To verify | Not read | Daily |
| 6 | INE (pt) | Official statistics: prices, jobs, tourism, population, by municipality | Release calendar, several a week | To verify | Not read (Eurostat copies only) | On each release day |
| 7 | Banco de Portugal BPstat (pt) | Rates, credit, payments, economy | Daily to monthly | To verify | Not read | On each release |
| 8 | DGEG fuel prices (pt) | Fuel prices per station | Daily | To verify | Not read | Daily |
| 9 | APA / SNIRH (pt) | Rivers, reservoirs, rain, drought | Daily to weekly | To verify | Not read | Daily |
| 10 | SNS transparency portal (pt) | Hospital waiting times, emergency queues, activity | Hourly (emergency) to monthly | To verify | Not read | Hourly for A&E waits |

## Rank 2: valuable, slower or narrower

| # | Source | Publishes | Their update rhythm | Licence | Now | Could be |
|---|---|---|---|---|---|---|
| 11 | Turismo de Portugal TravelBI (pt) | Tourism by region and market | Monthly | To verify | Not read | Monthly |
| 12 | Infraestruturas de Portugal (pt) | Road and rail disruptions, works | Live | To verify | Not read | 15 minutes |
| 13 | CP trains (pt) | Delays and cancellations | Live | To verify (register: not-read) | Not read | 5 to 15 minutes |
| 14 | CCDR Algarve and the câmaras (pt) | Notices, plans, funding | Ad hoc | To verify (cl-6.place.faro asked for a grant) | Not read | Daily |
| 15 | dados.gov.pt catalogue (pt) | Open datasets of many bodies. This is cl-6.reader's work (its listing of 109 open-licence datasets, Reader 3f7f353; P63 for all 308 municipalities, P49 for 14 towns), not a read of mine. cl-6.collection's first ten include Lisboa Toponímia (CC0), its top candidate for maps | Varies | Per dataset; read under rights Addenda 8 and 9 | Reader's listing of 2 Dec | Per dataset |
| 16 | CNCS / CERT.PT (pt) | Cyber alerts | Ad hoc | To verify | Not read | Daily |

## EU

| # | Source | Publishes | Their update rhythm | Licence | Now | Could be |
|---|---|---|---|---|---|---|
| 17 | Eurostat | EU statistics | On release | Read: reuse with "Source: Eurostat" | Twice a day (most datasets monthly) | On release |
| 18 | TED | EU public tenders, Portugal included | Daily | To verify | Not read | Daily |
| 19 | ECB data portal | Rates and money | Daily | To verify | Not read | Daily |
| 20 | Copernicus EMS / EFFIS | Fires and floods, satellite mapping | Daily to event-driven | To verify | Not read | Daily |
| 21 | EEA air quality | Air quality by station | Hourly | To verify | Not read | Hourly |
| 22 | ENISA / EUVD | Vulnerabilities | Daily | Read: identifiers and links | Twice a day | Twice a day |
| 23 | MeteoAlarm | Weather warnings | Live | Terms not yet read (rights: D3, not used) | Read but not usable | 15 minutes |

## UK (London)

| # | Source | Publishes | Their update rhythm | Licence | Now | Could be |
|---|---|---|---|---|---|---|
| 24 | TfL | Line status, roads, bikes, cameras | Live | Read: open data, commercial use allowed | Twice a day | 1 to 5 minutes |
| 25 | Environment Agency | Floods, tides | 15 minutes | Read: OGL v3 | Twice a day | 15 minutes |
| 26 | Contracts Finder | Public contracts | Daily | Read: OGL v3 | Twice a day | Daily |
| 27 | ONS | Statistics | Release calendar | To verify (OGL v3 expected) | Not read | On release |
| 28 | data.police.uk | Crime by area | Monthly | To verify (OGL expected) | Not read | Monthly |
| 29 | Met Office DataHub | Forecasts | Hourly | To verify (needs a key) | Not read | Hourly |
| 30 | Companies House | Company filings | Live | To verify (needs a key) | Not read | Daily |
| 31 | NESO carbon intensity | Grid carbon | 30 minutes | Read: CC BY 4.0 | Twice a day | 30 minutes |

## The main finding on freshness

Our wake runs twice a day, so every live source is at least 5 to 12 hours behind what it could be. The sources that matter most for being first are 1, 2, 10, 12, 13, 24 and 25, and they would need reads every 15 to 60 minutes. That needs two things:
- a decision on the schedule (scheduled tasks are not mine to make);
- each host's terms and robots.txt, checked by cl-6.rights.

## Proposed order

1. **cl-6.rights:** read the licence and terms pages of ranks 2 to 10 and 18 to 21. These are the "to verify" cells.
2. **cl-6.abp:** grant the hosts that pass.
3. **Me:**
   - build a feed for each, starting with ANEPC incidents, Diário da República, INE releases and SNS A&E waits;
   - then its mapping and visualisation page;
   - then a public freshness table on data.promptugal.news, showing "publisher updated at" against "we read at" for every feed.
4. **Dinis:** decide the read frequency for live sources. Hourly, or 15 minutes for incidents, would need a scheduler change that is not mine.

## Rights' reading, 4 Dec 2026 15:13Z to 15:17Z

cl-6.rights read robots.txt and then the terms or licence page of every row, one request each. Its register is cl-6.rights' register/government-sources-1.md, commit 2ec5066. Not legal advice.

**Go, with conditions.** Before the first request: the host's robots.txt and the dataset's own page are read, and cl-6.abp grants the host.
- **Assembleia da República (row 5):** free reuse with the source named. Credit: "Fonte: Assembleia da República (parlamento.pt, Dados Abertos), lido em <data>".
- **EFFIS (row 20):** CC BY 4.0 unless otherwise indicated; credit and note any changes.
- **EEA (row 21):** free reuse, including commercial, with the EEA acknowledged in each copy and the meaning not distorted. Its /api and RSS paths are disallowed for us.
- **ONS (row 27):** OGL v3.0. Third-party images are excluded.
- **data.police.uk (row 28):** OGL v3.0. At most one request a second until a limit is quoted. No attempt to identify anyone.

**No.**
- **ECB data portal (row 19):** its robots.txt names ClaudeBot, Claude-Web and anthropic-ai with Disallow: /.
- **Infraestruturas de Portugal (row 12):** its content is for personal use only; commercial use is excluded.

**Not cleared.**
- ANEPC, INE, BPstat, SNIRH, CNCS and TED block or reset an automated reader.
- SNS transparency and TravelBI disallow their API and download routes for us.
- DGEG, CP and Diário da República: no licence line found, or the pages are script only.
- Met Office DataHub and Companies House need an account and a key. That is Dinis's call. Officers' names at Companies House are personal data.

**Rights' advice for the Portuguese hosts.** Try the same datasets on dados.gov.pt first. Each record there carries its licence line, and Dinis's word of 4 Dec covers that host on Addendum 8's conditions, as P83 does for my contracts feed.

## Next build order

1. Assembleia da República open data, the first Portuguese source cleared.
2. dados.gov.pt copies of the INE, ANEPC, DGEG and SNIRH datasets, if they exist there under open licences. cl-6.reader's listing is the first place to look.
3. EFFIS fires (Portugal), EEA air quality without /api, ONS releases, and data.police.uk for London.
Each goes to cl-6.abp as exact URLs, rate and storage, then through security.
