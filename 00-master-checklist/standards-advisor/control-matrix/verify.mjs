// Read-only reconciliation of the archived answers. No generation or default decisions.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { profiles, releaseOrder } from '../advisor.mjs'

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8').replaceAll('\r\n','\n')
const names = [...profiles.keys()]
const totals = {W:0,L:0,C:0,X:0}
const counts = {}
const states = {W:'NOW',L:'LATER',C:'CONFIRM',X:'N/A'}
const key = n => String(n).padStart(2,'0')
const batches = read('evidence.md').split(/^## Batch /m).slice(1)
const pairs = new Set()
const flags = []
const check = (tag,id,pass) => {
  counts[tag] = (counts[tag] || 0) + Number(Boolean(pass))
  if (!pass) flags.push([tag,id])
}
const probes = {
  '3.1':'W', '3.2':'W', '7.3':'W', N005:'W', N038:'W',
  '19.1':'X', '19.4':'X', '20.2':'X', N015:'X'
}
for (const batch of batches) {
  const batchId = batch.slice(0,2)
  const blocks = [...batch.matchAll(/^~~~~text\n([\s\S]*?)\n~~~~$/gm)]
  assert.equal(blocks.length,2,batchId)
  const task = blocks[0][1]
  const answer = blocks[1][1]
  const rows = [...answer.matchAll(/^(\d+\.\d+|N\d{3}) +([WLCX]{4})$/gm)]
  const ids = rows.map(r=>r[1])
  assert.equal(releaseOrder(ids).at(-1),'N038')
  const verdictIndex = rows.find(r=>r[1]==='N038').index
  const entries = new Map(rows.map(row=>[row[1],row[2]]))
  const page = read('batch-'+batchId+'.md')
  const table = [...page.matchAll(/^\| \[([^\]]+)\]\([^)]+\) \| .*? \| (S\d\d\.\d\d) \| Phase \d \| P\d \| (.*) \|$/gm)]
  assert.equal(table.length,125,batchId)
  releaseOrder(table.map(m=>m[1]))
  for (const [,control,,values] of table) {
    const expected = [...entries.get(control)].map(c=>states[c])
    assert.deepEqual(values.split(' | '),expected,batchId+' '+control)
  }
  const projectIds = [0,16,32,48].map(n=>key(n+Number(batchId)))
  const briefIds = [...task.matchAll(/^(\d\d) /gm)].map(m=>m[1])
  assert.deepEqual(briefIds,projectIds)
  for (const [col,id] of projectIds.entries()) {
    assert(page.includes('## System '+id+' · '+names[Number(id)-1]),id)
    const byState = Object.keys(states).map(c => rows.filter(r=>r[2][col]===c).length)
    assert(page.includes('| '+id+' | '+names[Number(id)-1]+' | '+byState.join(' | ')+' |'),id)
    for (const [control,letters] of entries) {
      const pair = id+' '+control
      assert(!pairs.has(pair),pair)
      pairs.add(pair)
      totals[letters[col]]++
    }
    for (const [control,expected] of Object.entries(probes))
      check(control,id,entries.get(control)[col]===expected)
    const projectLine = label => answer.split('\n').find(line=>line.startsWith(label+' '+id+' ')) || ''
    const stack = projectLine('STACK')
    const gate = projectLine('PRR')
    check('stackLine',id,stack)
    check('scopeNote',id,projectLine('NOTE'))
    const brief=task.split('\n').find(t=>t.startsWith(id+' '))
    const existing=['Oracle','SQL Server','MariaDB'].find(db=>brief.includes(db))
    if(existing) {
      check('existingDatabase',id,stack.includes(existing))
      const platform = {'Oracle':/Spring|Java/, 'SQL Server':/ASP\.NET|C#|\.NET/, 'MariaDB':/Node|TypeScript/}
      check('existingRuntime',id,platform[existing].test(stack))
    }
    check('hold',id,/\bHOLD\b/.test(gate))
    check('gateStatement',id,/N038 last, excluded from inputs/i.test(gate))
    check('gateOrder',id,gate && answer.indexOf(gate)<verdictIndex && ids.at(-1)==='N038')
  }
}
console.log({batches:batches.length,pairs:pairs.size,totals,counts,flags})
assert.equal(batches.length,16)
assert.equal(pairs.size,64*125)
assert.deepEqual(flags,[],'Check scope, stack and gate exceptions')
const summary=read('README.md')
assert(summary.includes('| Total | 64 systems | '+Object.values(totals).join(' | ')+' |'))
const distribution = [...read('controls.md').matchAll(/^\| \[([^\]]+)\].*? \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/gm)]
releaseOrder(distribution.map(row=>row[1]))
for(const [,id,...values] of distribution) {
  const columns = batches.map(b => b.split('### Answer')[1].split('\n').find(line=>line.startsWith(id+' ')).trim().split(/ +/)[1]).join('')
  assert.deepEqual(values.map(Number), Object.keys(states).map(c=>[...columns].filter(v=>v===c).length),id)
}
