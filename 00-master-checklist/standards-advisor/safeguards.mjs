import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'

const meaningful = s => typeof s==='string' && (s.match(/\p{L}/gu)?.length??0)>=2 &&
  !/^(?:unknown|tbd|todo|none|null|pending|placeholder|n\/?a|test|missing|ok)\W*$/i.test(s.trim())

// A separate execution ledger is a caller-controlled trust boundary. Never read paths from a claim.
export function attested(result, ledger) {
  if (!Array.isArray(ledger) || !meaningful(result.evidence) || /^missing:/i.test(result.evidence)) return false
  const matches=ledger.filter(r=>r.evidence===result.evidence && r.requirement===result.requirement && r.check===result.check)
  return matches.length===1 && meaningful(matches[0].reviewer) && meaningful(matches[0].run) &&
    ['project','environment','revision','procedure','expected','observed','status'].every(k=>matches[0][k]===result[k])
}

export function exclusion(row) {
  if (row.scope!=='N/A') return
  assert([row.fact,row.source,row.trigger].every(meaningful) &&
    !/\b(?:unspecified|unknown|unclear|not (?:mentioned|specified|provided|stated|known|confirmed|discussed|documented)|missing|silence|unconfirmed)\b/i.test(row.fact),
    'N/A requires an explicit exclusion fact, source and trigger. Otherwise use CONFIRM')
}

export function checkOffline(authority,row) {
  if (authority===undefined) return
  assert(['cached','central','suspended','unknown'].includes(authority),'Invalid offline authority')
  if(row.clauses){
    for(const key of ['authorization','sync'])
      assert.equal(row.clauses.filter(c=>c.key===key).length,1,'Separate authorization and sync clauses')
  }
  const auth=row.clauses?.find(c=>c.key==='authorization') ?? row
  if (authority==='cached') assert.equal(auth.scope,'NOW','Test offline expiry and replay now')
  if (authority==='unknown') assert.equal(auth.scope,'CONFIRM','Clarify offline authority')
  if (['central','suspended'].includes(authority))
    assert(row.clauses?.some(c=>c.key==='authorization') && row.clauses.some(c=>c.key==='sync'),
      'Assess authorization and sync independently')
}

export function reviewChanges(p, rows) {
  const old=p.previousScope
  if (old===undefined) return
  assert(meaningful(p.projectId) && meaningful(p.environment) &&
    old.projectId===p.projectId && old.environment===p.environment,'Scope baseline mismatch')
  const prior=new Map(old.rows.map(r=>[r.id,r]))
  assert(old.rows.length===rows.length && prior.size===rows.length,'Incomplete prior scope')
  for (const r of rows) {
    const prev=prior.get(r.id)
    assert(prev,'Missing prior ID '+r.id)
    const signature=x=>[x.scope,x.coverage,x.fact,x.source,
      (x.clauses||[]).map(c=>[c.name,c.scope,c.fact,c.source,c.key]).sort((a,b)=>a[0].localeCompare(b[0]))]
    if (isDeepStrictEqual(signature(prev),signature(r))) continue
    const change=p.scopeChanges?.[r.id]
    assert(change && [change.changedFact,change.source,change.reviewer,change.reason].every(meaningful),
      'Unexplained '+r.priority+' scope change '+r.id)
    r.change=change
  }
}

// Compare only explicitly qualified choices. Ordering is stable across reordered input.
export function storage({allowed,required,options,baseline,budget}) {
  assert([allowed,required,options].every(Array.isArray) && Number.isFinite(budget) && budget>=0)
  assert(new Set(options.map(o=>o.name)).size===options.length,'Duplicate engine')
  const viable=options.filter(o=>meaningful(o.name) && allowed.includes(o.name) && o.supported===true &&
    o.licensed===true && Number.isFinite(o.cost) && o.cost>=0 && o.cost<=budget &&
    Array.isArray(o.capabilities) && required.every(k=>o.capabilities.includes(k)))
  viable.sort((a,b)=>a.cost-b.cost || a.name.localeCompare(b.name))
  const keep=viable.find(o=>o.name===baseline)
  return keep ? [keep.name] : viable.slice(0,2).map(o=>o.name)
}
