import {exclusion} from './safeguards.mjs'
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'

const nonempty = v => typeof v === 'string' && v.trim().length > 0

// Snapshots carry the whole append-only decision history. Proposals have no authority.
export function validateSnapshot(snapshot, projectId, environment, previous) {
  assert(nonempty(projectId) && nonempty(environment), 'Specify project and environment')
  assert.equal(snapshot.projectId, projectId, 'Different project')
  assert.equal(snapshot.environment, environment, 'Different environment')
  assert(Number.isSafeInteger(snapshot.revision) && snapshot.revision > 0, 'Invalid revision')
  assert(Array.isArray(snapshot.decisions), 'Supply decision history')
  if (previous) {
    validateSnapshot(previous, projectId, environment)
    assert.equal(snapshot.revision, previous.revision + 1, 'Stale or skipped revision')
    assert(isDeepStrictEqual(snapshot.decisions.slice(0, previous.decisions.length), previous.decisions),
      'Earlier decisions were removed or edited')
  }
  const active = new Map(), seen = new Set(), proposals = new Map()
  for (const item of snapshot.decisions) {
    const {id,topic,status,date,owner,source,decision,supersedes,resolves} = item
    assert([id,topic,date,owner,source,decision].every(nonempty), 'Missing decision metadata')
    assert(!seen.has(id), 'Repeated decision ID')
    seen.add(id)
    assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(date).toISOString().slice(0,10)===date, 'Invalid date')
    if (status === 'PROPOSED') {
      assert(!supersedes && !resolves, 'Proposal cannot replace a decision')
      proposals.set(id,item)
      continue
    }
    assert(status === 'APPROVED' && nonempty(item.approver), 'Approval needs an approver')
    const prior = active.get(topic)
    assert((supersedes ?? null) === (prior?.id ?? null), 'Conflicting approval or wrong predecessor')
    if (prior) assert(date >= prior.date && nonempty(item.migration), 'Explain migration and use a current date')
    if (resolves) {
      const draft = proposals.get(resolves)
      assert(draft && draft.topic === topic && date >= draft.date, 'Unknown or incompatible proposal')
      proposals.delete(resolves)
    }
    active.set(topic,item)
  }
  assert(!snapshot.openQuestion || (nonempty(snapshot.openQuestion) &&
    (snapshot.openQuestion.match(/\?/g)||[]).length <= 1), 'Only one open question')
  return {revision:snapshot.revision,active:[...active.values()],pending:[...proposals.values()],
    openQuestion:snapshot.openQuestion || null}
}

export function describeClauses(group) {
  if (group.clauses === undefined) return group.reason
  const order = ['NOW','CONFIRM','LATER','N/A']
  assert(group.ids.length === 1 && Array.isArray(group.clauses) && group.clauses.length >= 2,
    'Break down one control at a time')
  const names = new Set()
  let rank = order.length
  const summary = group.clauses.map(clause => {
    const {name,scope,reason,trigger,owner}=clause
    exclusion(clause)
    assert(nonempty(name) && !names.has(name.trim().toLowerCase()), 'Duplicate or missing clause')
    names.add(name.trim().toLowerCase())
    assert(order.includes(scope) && nonempty(reason), 'Invalid clause')
    if (scope==='LATER' || scope==='N/A') assert(nonempty(trigger), 'Missing clause trigger')
    if (scope==='NOW' || scope==='LATER') assert(nonempty(owner || group.owner), 'Missing clause owner')
    rank=Math.min(rank,order.indexOf(scope))
    return [name+' ['+scope+']', reason, scope==='N/A' && clause.fact+' ('+clause.source+')', owner, trigger].filter(Boolean).join(' — ')
  })
  assert.equal(group.scope,order[rank],'Control scope hides a higher priority clause')
  return ['PARTIAL',group.reason,...summary].join(' / ')
}
