// cl-6.data, 5 Dec 2026, for cl-6.rights (7937741): counts, never prints, object texts in every git version of data/base-gov-pt/latest.json that may name a natural person. Run from a PrompTugal__News__Data checkout. Heuristic: a common Portuguese first name plus a capitalised word, or a title plus a name; a match after a street or building word is counted apart.
// Counts (never prints) object texts in every git version of data/base-gov-pt/latest.json that may name a natural person.
import { execFileSync } from 'node:child_process'
const commits = execFileSync('git', ['log', '--format=%H %cI', '--', 'data/base-gov-pt/latest.json'], { encoding: 'utf8' }).trim().split('\n').map(l => l.split(' '))
const FIRST = /\b(Ana|António|Antonio|João|Joao|José|Jose|Manuel|Maria|Francisco|Carlos|Paulo|Pedro|Luís|Luis|Miguel|Rui|Jorge|Nuno|Ricardo|Sérgio|Sergio|Hugo|Tiago|Bruno|Filipe|Fernando|Mário|Mario|Vítor|Vitor|Joaquim|Rita|Sofia|Marta|Catarina|Inês|Ines|Joana|Isabel|Teresa|Helena|Paula|Sandra|Susana|Cristina|Patrícia|Patricia|Sara|Carla|Luísa|Luisa|Margarida|Fátima|Fatima|Rosa|Alexandre|André|Andre|Daniel|David|Diogo|Gonçalo|Goncalo|Henrique|Hélder|Helder|Ivo|Jaime|Leonel|Marco|Mauro|Raul|Renato|Rodrigo|Samuel|Válter|Valter|Vasco)\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+/
const TITLE = /\b(Dr\.?ª?|Dra\.?|Eng\.?º?|Engª|Arq\.?º?|Arqª|Sr\.?ª?|Sra\.?|Prof\.?ª?)\s+[A-ZÁÉÍÓÚ][a-záéíóúâêôãõç]+/
const texts = new Map(), versions = []
for (const [h, at] of commits) {
  let j; try { j = JSON.parse(execFileSync('git', ['show', `${h}:data/base-gov-pt/latest.json`], { encoding: 'utf8', maxBuffer: 1 << 28 })) } catch { continue }
  const cs = j.places ? Object.values(j.places).flat() : (j.contracts || [])
  let withObj = 0
  for (const c of cs) if (c.object) { withObj++; texts.set(c.object, (texts.get(c.object) || new Set()).add(c.id)) }
  versions.push([h.slice(0, 7), at, cs.length, withObj])
}
let first = 0, title = 0, either = 0, place = 0; const ids = new Set(); const PLACE = /\b(Rua|R\.|Avenida|Av\.|Largo|Praça|Praca|Travessa|Escola|EB|Jardim|Bairro|Estrada|Agrupamento|Centro|Pavilhão|Pavilhao|Biblioteca|Parque|Teatro|Mercado|Quinta|Ponte|Fundação|Fundacao|Instituto)\b[^,.;]{0,25}$/
for (const [t, s] of texts) { const a = FIRST.test(t), b = TITLE.test(t); if (a) first++; if (b) title++; if (a || b) { either++; for (const i of s) ids.add(i); const m = (t.match(FIRST) || t.match(TITLE)); const pre = t.slice(0, m.index); if (PLACE.test(pre)) place++ } }
console.log('versions with object text:', versions.filter(v => v[3]).length, 'of', versions.length)
console.log('first:', versions.filter(v=>v[3]).at(-1), 'last:', versions.filter(v=>v[3])[0])
console.log('distinct object texts:', texts.size, '| match a first name + surname:', first, '| match a title + name:', title, '| either:', either, '| contracts concerned:', ids.size, '| of which the name follows a street or building word:', place)
