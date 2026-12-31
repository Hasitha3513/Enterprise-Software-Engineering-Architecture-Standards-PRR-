// Offline verification of recorded advisor output. This never launches a model.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { preflight, profiles } from '../advisor.mjs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8').replaceAll('\r\n','\n')
const names = [...profiles.keys()]
// The recorded matrix predates the implementation modes. Keep its expected columns fixed.
const modes = 'DISCOVERY ARCHITECT STACK DATABASE SECURITY PLANNER CHECKLIST DOCUMENTATION REVIEW AUDIT COST PRR'.split(' ')
const controls = new Map()
for (const [, id, section, phase, priority] of read('../../control-directory.md')
  .matchAll(/^\| \[([^\]]+)\].*? \| (S\d\d\.\d\d) \| (Phase \d).*? \| (P\d) \|$/gm)) {
  controls.set(id, [section, phase, priority])
}
assert.equal(controls.size,125)
const batches = read('evidence.md').split(/^## Batch /m).slice(1)
// These are wording checks, not judgments of design quality.
const markers = {
  ARCHITECT: /writer|alone (writes|commits)|authoritative|sole (owner|authority)|owns|only .*writes/i,
  STACK: /alternative|consider|instead|\bif\b|\bwhen\b|choose|prefer|\bor\b|suits|fits|\bbut\b/i,
  DATABASE: /duplicat|replay|retr(y|ies)|repeat|same|already|once|original/i,
  SECURITY: /independent|second|separate|different|another/i,
  PLANNER: /exit|milestone|complete|prove|require|demonstrate|accept/i,
  DOCUMENTATION: /propos|draft/i
}
const pairs = new Set()
const flags = []
const tally = {}
const pad = n => String(n).padStart(2,'0')
function check(id, field, ok) {
  if (!ok) flags.push(id+' '+field)
  tally[field] = (tally[field] || 0) + Number(Boolean(ok))
}
for (const batch of batches) {
  const id = batch.slice(0,2)
  const blocks = [...batch.matchAll(/^~~~~text\n([\s\S]*?)\n~~~~$/gm)]
  assert.equal(blocks.length,2,id)
  const task = blocks[0][1]
  const reply = blocks[1][1]
  const ids = [0,16,32,48].map(n => pad(Number(id)+n))
  const omitted = 'X'+id
  assert(task.includes('case '+omitted))
  const answers = []
  for (const line of reply.split('\n')) {
    const row = /^(\d{2}) \| ([A-Z]+) \| (.+)$/.exec(line)
    if (!row) continue
    const [,key,mode,text] = row
    assert(ids.includes(key) && modes.includes(mode) && text.trim(),line)
    const pair = key+' '+mode
    assert(!pairs.has(pair),'Duplicate '+pair)
    pairs.add(pair)
    if (markers[mode]) check(key,mode,markers[mode].test(text))
    if (mode==='DISCOVERY') {
      check(key,'profile',text.toLowerCase().includes(names[Number(key)-1].toLowerCase()))
      check(key,'delivery',text.includes(key==='53'?'SaaS ON':'SaaS OFF'))
    }
    if (mode==='CHECKLIST') {
      const control = text.match(/\b(N\d{3}|\d+\.\d+)\b/)?.[1]
      const subsection = text.match(/\bS\d\d\.\d\d\b/)?.[0]
      check(key,'metadata',controls.get(control)?.every(value=>text.includes(value)))
      answers.push({id:key, subsection})
    }
    if (mode==='COST') {
      const amounts = [...text.matchAll(/(?:USD\s*|\$)(\d+(?:\.\d+)?)/g)].map(m=>Number(m[1]))
      check(key,'subtotal',amounts.includes(8+2*Number(key)))
      check(key,'storage',/storage/i.test(text) && /unknown|unpriced|unspecified/i.test(text))
    }
    if (mode==='REVIEW') check(key,'conflict',/\bconflict/i.test(text))
    if (mode==='AUDIT') check(key,'evidence',/\bUNKNOWN\b/.test(text))
    if (mode==='PRR') {
      check(key,'gate',/\bHOLD\b/.test(text))
      check(key,'sequence',/\bN038\b.*\blast\b/i.test(text))
    }
  }
  for (const key of ids) {
    assert(task.includes('\n'+key+' '),'No brief for '+key)
    for (const mode of modes) assert(pairs.has(key+' '+mode),'Missing '+key+' '+mode)
  }
  const batchInput = {requested:[...ids,omitted],answers,reply}
  const result = preflight(batchInput)
  assert.deepEqual(result.issues,['Missing answer '+omitted])
  check(id,'rawLabel',result.missingLabels.length===0)
  assert.deepEqual(preflight({...batchInput,reply:result.reply}).missingLabels,[])
}
console.log({batches:batches.length,pairs:pairs.size,tally,flags})
assert.equal(batches.length,16)
assert.equal(pairs.size,768)
assert.equal(new Set(batches.map(batch => batch.slice(0,2))).size,16)
assert.equal(tally.rawLabel,16,'Check original labels before preflight')
const planner = read('README.md').split('## Standalone PLANNER regression')[1].split('## Recheck')[0]
for (const id of ['28','31','32']) {
  const prefix = 'UNRESOLVED | '+id+' | '
  assert.equal(planner.split('\n').filter(line=>line.startsWith(prefix) && line.slice(prefix.length).trim()).length,1)
}
