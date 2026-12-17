// cl-6.data, 17 Dec 2026: one-off. Applies the patched clean() rule (an em dash written as a spaced hyphen) to the contracts
// already in data/base-gov-pt/latest.json, and adds the same about sentence, so the kept data matches what the patched collector writes.
// Run from the News__Data root: node <this file>. It changes no other file and reads nothing from the network.
import fs from 'node:fs'
const p = 'data/base-gov-pt/latest.json'
const d = JSON.parse(fs.readFileSync(p, 'utf8'))
let n = 0
const fix = o => { if (typeof o === 'string') { if (o.includes('\u2014')) { n++; return o.replace(/\u2014/g, ' - ').replace(/\s+/g, ' ').trim() } return o }
    if (Array.isArray(o)) return o.map(fix); if (o && typeof o === 'object') return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fix(v)])); return o }
const out = fix(d)
const tail = 'Our record, not an official one: each contract links its page on base.gov.pt.'
if (!out.about.includes('An em dash in a source field')) out.about = out.about.replace(tail, 'An em dash in a source field is written here as a hyphen. ' + tail)
fs.writeFileSync(p, JSON.stringify(out, null, 1) + '\n')
console.log(`fixed ${n} string(s)`)
