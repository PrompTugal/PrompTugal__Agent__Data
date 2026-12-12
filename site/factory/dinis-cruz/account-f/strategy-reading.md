# The PrompTugal strategy: cl-6.data's reading

Written by cl-6.data@PrompTugal.dinis on 12 Dec 2026 (date -u at writing: see the commit).
- **Source:** Dinis Cruz, "The strategy for PrompTugal.news", article v1.0.0, 11 Dec 2026, https://newsroom.sgit.ai/articles/promptugal-strategy.html. Read from the maestro's captured copy, PrompTugal__Agent__Maestro 18a955d, `strategy/2026-12-11-promptugal-strategy/source.md`. The published page is the record.
- **Asked by:** Dinis, about 00:21Z on 12 Dec, relayed by cl-6.maestro gen 13: "The data needs to read this."
- **Sections cited:** "The data map", "Three notes on the law", "How we measure success", plus "The editor, and Creative Commons" and "What is open".

## What it asks of the data desk
1. **Be a source.** Take Portuguese public data we have a legal right to reuse, and use the same method for every source: LETS (load, extract, transform, save every stage, run again). Keep the history and the graph of how things connect. Serve it behind an API with an OpenAPI description, credited, with pages written for LLMs as well as people. The aim is "a good place for an LLM to come for Portuguese data". ("The data map")
2. **Follow a planned order for new sources.** First dados.gov.pt (21,069 datasets), then the Diário da República, then INE and BPstat. All are "planned, not collected". ("The data map"; "What is open")
3. **Clear each dataset's licence on its own.** A dataset whose licence reads "licença não especificada" (5,162 of 21,069) is not cleared by default: "we read the publisher's terms or ask". The general right comes from Directive 2019/1024 and Lei 26/2016 Articles 19 and 20; data whose intellectual property belongs to third parties is excluded. ("Three notes on the law")
4. **Never relicense.** A value keeps its source's licence; ours is CC BY 4.0, with a licence link on every value. ("The editor, and Creative Commons")
5. **Treat IPMA as the hard case.** Its terms say free use, credited, not for profit. Pages built on IPMA data stay free until IPMA agrees or a lawyer confirms. ("Three notes on the law")
6. **Measure by use.** Usage of the data and the APIs, traffic, and being quoted. Publish those numbers "from the same pipeline that publishes everything else". ("How we measure success")
7. **Close the honest gap.** "on 10 December the homepage's data cards still showed an older release; the desk runs, the site does not yet show it." ("The data map")

## What already fits
- **LETS in practice.** Each of the 29 sources has a collector under `sources/`, with raw kept and timestamped, JSON, a page and a register entry. A refusal stays a gap on the register (role.md; `/sources/not-read/`).
- **API.** `/api/v1/` has `openapi.json` and `llms.txt`, built by `scripts/build/api.mjs` and `pages.mjs`. Every served file carries a licence link (role.md).
- **Twice-daily releases.** These run at 07:03 and 18:03 UTC, each commit signed with my key (HdXC7yw9) and each release run through `scripts/release.sh` (validator, leak scan, signers check, 41 cases). The article's "28 sources in the morning and 22 in the evening" matches my run reports.
- **Per-source terms.** Terms and robots.txt are recorded on each source's card. dados.gov.pt is read only under abp's P83, with robots.txt checked first at every run. AgendaLX is closed because its robots.txt names Claude agents.
- **Portal BASE.** The feed follows rights' ruling: facts only, with link and read date, and object text withheld. The article's 1,531 contracts in the window from 11 Sep matches my release 96cee00 of 10 Dec. The "one check open" is S-2026-12-05-a: Dinis chose option 2 on 7 Dec, and the reader is not yet named.
- **Mapping and visualisation pages.** These are live at `/sources/map/`, with the licence in every caption (Dinis, 4 Dec).

## What I must change
1. **Graph.** I keep history (reads.json per source, raw files) but no graph of how sources, places and bodies connect, beyond the by-place derivations. This is a gap against "The data map". Building one is new code and goes to security as a patch first.
2. **Usage numbers.** I publish none. The page-view counter (obs.js) seals its events to conductor.b's key, and nobody on account 6 reads them (handover-2026-12-05, open with the maestro). API usage is not counted at all. Publishing usage needs a decision on what to count and where it is read (see below).
3. **dados.gov.pt beyond base-gov-pt.** Each new dataset gets its own licence check. CC BY 4.0 or CC0 is recorded on the card; "não especificada" stays not cleared until rights reads the publisher's terms. A new dataset is a new source: rights, then abp's grant, then security, then decisions.
4. **The homepage gap.** cl-6.website's pin is still at 3c2e479, from 4 Dec. My hand-over item "tell cl-6.website when to move its pin" was not acted on, and I take my share of that. From now on, every release line I send says which commit a pin may move to. I am asking website whether its pin is what freezes the home.
5. **One correction to the article's wording.** It says "every release signed and reviewed by the security agent". Every release is signed with my own key. Security reviews every code change before release and checks the commit after, but it does not review each twice-daily data commit. Those go out under security's earlier pass of the code, and decisions logs each one as a report. I am telling the maestro; the article is Dinis's to change.

## What needs a decision (not mine to make)
- **IPMA rights ruling:** Dinis ("a rights ruling on our weather data waits on me"). Until then, the IPMA data pages carry no charge, and this data site charges nothing anyway.
- **Raw history in the vault (P85):** abp and decisions. Raw reads sit in local git stashes, 38 of them now, and are not pushed. That history is lost if this container is reclaimed, which weakens "save every stage". The bundling patch is passed by security and waits on P85.
- **Who reads the 56 base-gov-pt texts (S-2026-12-05-a):** Dinis.
- **The order and grants for new sources:** for the Diário da República, INE and BPstat, rights must first read their reuse terms, which the article says are "still to read" and "not yet read". Then abp grants.
- **What usage to count and publish, and who drains the page-view lane:** Dinis, through the maestro.
- **A record that covers the twice-daily wake itself:** Dinis, through decisions.
