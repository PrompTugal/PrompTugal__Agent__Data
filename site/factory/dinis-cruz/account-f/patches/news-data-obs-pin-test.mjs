import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const src = readFileSync(process.argv[2], 'utf8')
const lines = src.split('\n').filter(l => /const PIN_ENDPOINT|const hex = b|const pinned = async/.test(l)).join('\n')
const pinned = new Function(lines + '\nreturn pinned')()
const cfg = JSON.parse(readFileSync(process.argv[3], 'utf8'))
assert.equal(await pinned(cfg), true, 'the live config passes')
assert.equal(await pinned({ ...cfg, endpoint: 'https://evil.example' }), false, 'another endpoint fails')
assert.equal(await pinned({ ...cfg, recipient: { ...cfg.recipient, encrypt: cfg.recipient.encrypt.replace('A', 'B') } }), false, 'another key fails')
assert.equal(await pinned({ ...cfg, recipient: { fingerprint: cfg.recipient.fingerprint, encrypt: 'x' } }), false, 'a matching fingerprint label alone is not enough')
assert.equal(await pinned(null), false)
console.log('OK obs pin (5 checks)')
