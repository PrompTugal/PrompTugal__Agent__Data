// cl-6.data, 7 Dec 2026, for S-2026-12-05-a option 2 (Dinis, "Yes, read the base gov history", event ae96098b, 00:18:55Z;
// method agreed with cl-6.rights 00:20Z). Builds a locator list for a person to read the flagged object texts in a browser.
// It NEVER prints or writes a text: each row holds only the contract ids, the newest News__Data commit where that text
// appears, and the raw and blob links to data/base-gov-pt/latest.json at that commit. The same matching as
// base-gov-pt-history-name-scan.mjs. Texts stay in memory only.
//   cd PrompTugal__News__Data && node <home>/tools/base-gov-pt-history-locator.mjs <out.json>
// The out file must lie outside every git work tree (rights: the list stays out of git). stdout gets counts only.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const out = process.argv[2]
if (!out) { console.error('usage: base-gov-pt-history-locator.mjs <out.json>'); process.exit(2) }
const outAbs = path.resolve(out)
const inGit = (() => { try { execFileSync('git', ['-C', path.dirname(outAbs), 'rev-parse', '--is-inside-work-tree'], { stdio: 'pipe' }); return true } catch { return false } })()
if (inGit) { console.error('refused: the out file is inside a git work tree'); process.exit(2) }

const REPO = 'PrompTugal/PrompTugal__News__Data', FILE = 'data/base-gov-pt/latest.json'
const FIRST = /\b(Ana|António|Antonio|João|Joao|José|Jose|Manuel|Maria|Francisco|Carlos|Paulo|Pedro|Luís|Luis|Miguel|Rui|Jorge|Nuno|Ricardo|Sérgio|Sergio|Hugo|Tiago|Bruno|Filipe|Fernando|Mário|Mario|Vítor|Vitor|Joaquim|Rita|Sofia|Marta|Catarina|Inês|Ines|Joana|Isabel|Teresa|Helena|Paula|Sandra|Susana|Cristina|Patrícia|Patricia|Sara|Carla|Luísa|Luisa|Margarida|Fátima|Fatima|Rosa|Alexandre|André|Andre|Daniel|David|Diogo|Gonçalo|Goncalo|Henrique|Hélder|Helder|Ivo|Jaime|Leonel|Marco|Mauro|Raul|Renato|Rodrigo|Samuel|Válter|Valter|Vasco)\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+/
const TITLE = /\b(Dr\.?ª?|Dra\.?|Eng\.?º?|Engª|Arq\.?º?|Arqª|Sr\.?ª?|Sra\.?|Prof\.?ª?)\s+[A-ZÁÉÍÓÚ][a-záéíóúâêôãõç]+/

// newest first, as git log gives them; the first commit seen for a text is the newest that holds it
const commits = execFileSync('git', ['log', '--format=%H %cI', '--', FILE], { encoding: 'utf8' }).trim().split('\n').map(l => l.split(' '))
const found = new Map()   // text (memory only) -> { ids:Set, commit, at }
for (const [h, at] of commits) {
  let j; try { j = JSON.parse(execFileSync('git', ['show', `${h}:${FILE}`], { encoding: 'utf8', maxBuffer: 1 << 28 })) } catch { continue }
  const cs = j.places ? Object.values(j.places).flat() : (j.contracts || [])
  for (const c of cs) {
    const t = c.object; if (!t || !(FIRST.test(t) || TITLE.test(t))) continue
    const e = found.get(t) || { ids: new Set(), commit: h, at }
    e.ids.add(String(c.id)); found.set(t, e)
  }
}
const rows = [...found.values()].map((e, i) => ({
  row: i + 1,
  contracts: [...e.ids].sort(),
  commit: e.commit.slice(0, 12),
  committed: e.at,
  raw: `https://raw.githubusercontent.com/${REPO}/${e.commit}/${FILE}`,
  blob: `https://github.com/${REPO}/blob/${e.commit}/${FILE}`,
  code: null   // the reader fills one of P, O, C, N, U (cl-6.rights 7 Dec 00:20Z); never a name
}))
const doc = {
  about: 'S-2026-12-05-a option 2: locator list, no text. Open the raw link and use the browser find box with each contract id; record one code per row: P names a private individual, O an official or office-holder in role, C a company, place or institution named after a person, N no person, U unsure. Do not write any name here. Not for git.',
  made: new Date().toISOString(), rows
}
fs.writeFileSync(outAbs, JSON.stringify(doc, null, 1) + '\n', { mode: 0o600, flag: 'wx' })
console.log('rows (distinct texts):', rows.length, '| contracts:', new Set(rows.flatMap(r => r.contracts)).size, '| commits linked:', new Set(rows.map(r => r.commit)).size)
