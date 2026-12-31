// Regression probes against captured model proposals, never implementation evidence.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {reviewChanges, checkOffline, exclusion} from '../safeguards.mjs'

const data=JSON.parse(readFileSync(new URL('answers.json',import.meta.url)))
const timing={W:'NOW',C:'CONFIRM',L:'LATER',X:'N/A'}
function register(key){
  const map=new Map()
  for(const batch of data.runs[key]){
    const rows=batch.answer.trim().split('\n').map(line=>line.trim().match(
      /^(\S+)\s+([WLCX])\s+([FP])(?:\s+[01]{8}){4}$/)).filter(Boolean)
    for(const [,id,s,c] of rows){
      if(rows.filter(r=>r[1]===id).length===1){
        assert(!map.has(id))
        map.set(id,{id,scope:timing[s],coverage:c==='P'?'PARTIAL':'FULL'})
      }
    }
  }
  assert.equal(map.size,125)
  return map
}
let changed=0, excluded=0, offline=0
for(const key of Object.keys(data.runs)){
  const id=key.split('-')[1]
  const matrix=register(key)
  for(const row of matrix.values()){
    if(row.scope==='N/A'){
      // A compact bit row has no per-control fact, source or trigger. It cannot be auto-approved.
      assert.throws(()=>exclusion(row),/exclusion fact/)
      excluded++
    }
  }
  if(['10','25','64'].includes(id)){
    const row=matrix.get('8.2')
    if(row.scope==='CONFIRM') checkOffline('unknown',row)
    else{
      assert.throws(()=>checkOffline('unknown',row),/Clarify offline authority/)
      offline++
    }
  }
  if(!key.startsWith('repeat-')) continue
  const primary=register('main-'+id)
  const context={projectId:'pilot-'+id,environment:'pilot'}
  const input={...context,previousScope:{...context,rows:[...primary.values()]}}
  reviewChanges(input,[...primary.values()].reverse())
  for(const row of matrix.values()){
    const prior=primary.get(row.id)
    if(row.scope===prior.scope && row.coverage===prior.coverage)continue
    // Isolate each change to ensure the first failure cannot mask later changes.
    const single={...input,previousScope:{...context,rows:[prior]}}
    assert.throws(()=>reviewChanges(single,[row]),/Unexplained/)
    changed++
  }
}
console.log({unreviewedTimingOrCoverageChangesBlocked:changed,unsubstantiatedExclusionsBlocked:excluded,offlineDecisionsHeldForClarification:offline})

// Case 64's NOTE separates present sync from unknown authority. Reconstruct only
// the reviewed breakdown, preserving the raw W/P decision in answers.json.
const raw=register('main-64').get('8.2')
if(raw.scope==='NOW' && raw.coverage==='PARTIAL'){
  const {scope}=await import('../advisor.mjs')
  const pilot={name:'Field service',brief:'Offline repair signoff',profiles:['Field service management'],
    offlineAuthority:'unknown',scope:[{ids:['8.2'],scope:'NOW',coverage:'PARTIAL',owner:'Operations',
      reason:'Disconnected repair synchronization',clauses:[
        {key:'sync',name:'Sync',scope:'NOW',reason:'Offline repair records must reconcile'},
        {key:'authorization',name:'Offline permission',scope:'CONFIRM',reason:'Authority location unknown'}
      ]}]}
  const decision=scope(pilot).find(r=>r.id==='8.2')
  assert.equal(decision.scope,raw.scope)
  assert.equal(decision.coverage,raw.coverage)
  assert.equal(decision.clauses[1].scope,'CONFIRM')
  pilot.scope[0].clauses[1].scope='NOW'
  assert.throws(()=>scope(pilot),/Clarify offline authority/)
  console.log('Case 64 split accepted. Unsupported offline authorization rejected.')
}
