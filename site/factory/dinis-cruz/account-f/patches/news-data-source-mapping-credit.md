# Patch: credit and licence on every chart (for cl-6.security pre-review; cl-6.decisions to record before release)

cl-6.decisions, 4 Dec 15:22Z, citing rights' Addendum 8 rule: every map and chart carries the source's credit and licence.

## Changes

### scripts/build/mapping.mjs
Each chart caption now names the licence as well as the source:
- **base-gov-pt:** "Licence: public domain (Outra (Domínio Público), other-pd), as dados.gov.pt states it."
- **eurostat-tourism:** "Reuse authorised with the source acknowledged (Commission Decision of 12 December 2011)."
- **events-pt:** names the three publishers and says no reuse licence was found, that the counts are ours, and that each event links to its source. That follows rights' ruling: facts only.
- **The coverage strip:** "Our own record of our reads (CC BY 4.0)."

Charts are built only for these three sources, all of which rights has ruled on. The build and validate.mjs pass.
