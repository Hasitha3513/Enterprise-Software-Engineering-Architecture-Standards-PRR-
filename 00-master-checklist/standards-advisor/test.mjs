import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { pack, drift, profiles, preflight, releaseOrder, advisoryModes, developmentModes, features, modeGuide, progress } from './advisor.mjs'
import {validateSnapshot,describeClauses} from './continuity.mjs'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
const here=path.dirname(fileURLToPath(import.meta.url))
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'eeaa-'))
const json=path.join(tmp,'project.json')
const out=path.join(tmp,'plan')
const example=JSON.parse(fs.readFileSync(path.join(here,'examples/booking.json')))
async function run([cmd,src,folder,flag],bad=false){
  const project=JSON.parse(fs.readFileSync(src))
  const action=async()=>cmd==='pack'?pack(project,folder,flag==='--excel'):drift(project,folder)
  if(bad)return assert.rejects(action)
  return action()
}
function save(p){fs.writeFileSync(json,JSON.stringify(p))}
try{
  const allModes=[...advisoryModes,...developmentModes]
  assert.equal(advisoryModes.length,12)
  assert.equal(developmentModes.length,20)
  assert.equal(features.size,20)
  assert.equal(new Set(allModes).size,32)
  for (const mode of allModes) assert(modeGuide(mode).startsWith(mode+'\n'))
  assert.throws(()=>modeGuide('INVALID'),/Unknown mode/)
  assert.match(modeGuide('FULL_BUILD'),/L0.*[\s\S]+L4/)
  assert.match(modeGuide('DEPLOY'),/HOLD blocks promotion/)
  assert.match(modeGuide('GIT'),/authorization/)
  const sample=JSON.parse(fs.readFileSync(path.join(here,'templates/progress.json')))
  assert.equal(progress(sample).items[0].state,'UNVERIFIED')
  const record={...sample,requirements:[{...sample.requirements[0],paths:['synthetic-path']}],
    results:sample.requirements[0].checks.map(check=>({
      requirement:'R1',check,project:sample.project,revision:sample.revision,environment:sample.environment,
      procedure:'Synthetic record only',expected:'one event',observed:'one event',evidence:'fixture-only',status:'PASS'
    }))}
  assert.equal(progress(record).complete,true)
  const alter=change=>progress({...record,results:[record.results[0],{...record.results[1],...change}]})
  for(const change of [{project:'other'},{revision:'old'},{environment:'other'},{status:'SKIPPED'},
    {status:'UNKNOWN'},{evidence:''},{procedure:''},{expected:''},{observed:''}]) {
    assert.equal(alter(change).items[0].state,'UNVERIFIED')
  }
  assert.equal(alter({status:'FAIL',observed:'two events'}).items[0].state,'BLOCKED')
  assert.equal(progress({...record,requirements:sample.requirements}).complete,false)
  assert.equal(progress({...record,results:record.results.slice(1)}).complete,false)
  assert.throws(()=>alter({check:'other'}),/Unknown or duplicate/)
  assert.throws(()=>alter({check:'replay'}),/Unknown or duplicate/)
  assert.throws(()=>alter({status:'DONE'}),/Invalid result/)
  assert.throws(()=>progress({...record,requirements:[{...sample.requirements[0],controls:['N999']}]}),/Invalid controls/)
  console.log('Passed 32 mode lookups, 20 feature references and development evidence checks.')
  const rules=fs.readFileSync(path.join(here,'planning-checks.md'),'utf8').split('## Checking a batch')[0]
  const agent=fs.readFileSync(path.join(here,'standards-advisor.toml'),'utf8')
  const checks=rules.split('\n').filter(line=>line.startsWith('- '))
  assert.equal(checks.length,7)
  for(const check of checks) assert(agent.includes(check),'Agent is missing a planning check: '+check)
  const forecast={peakPerSecond:80,monthlyVolumes:[1000,2000,3000],burstSeconds:10,sameScope:true}
  const batch={requested:['30'],answers:[{id:'30',subsection:'S04.02'}],forecast}
  assert.deepEqual(preflight(batch),{status:'CHECKED',issues:[],secondsAtPeak:[12.5,25,37.5],labels:[]})
  const incomplete=preflight({...batch,requested:['28','30','30'],answers:[...batch.answers,...batch.answers,{id:'31',subsection:'5.2'}]})
  assert.deepEqual(incomplete.issues,['Duplicate request 30','Duplicate answer 30','Unexpected answer 31','Unknown subsection for 31','Missing answer 28'])
  assert.equal(preflight({...batch,forecast:{...forecast,burstSeconds:25}}).issues.length,1)
  assert.equal(preflight({...batch,forecast:{...forecast,sameScope:false,burstSeconds:undefined}}).issues.length,2)
  assert.throws(()=>preflight({...batch,forecast:{...forecast,peakPerSecond:0}}))
  const missing={requested:['30','28'],answers:batch.answers}
  const expected='UNRESOLVED | 28 | Missing answer 28'
  for (const reply of ['Case 28 falls outside this delegated subset.', 'unresolved | 28 | omitted',
    'UNRESOLVED | 280 | missing', 'UNRESOLVED | 28 | ']) {
    const result=preflight({...missing,reply})
    assert.deepEqual(result.missingLabels,[expected])
    assert.equal(result.reply,reply.trimEnd()+'\n'+expected)
    assert.deepEqual(preflight({...missing,reply:result.reply}).missingLabels,[])
  }
  const present=preflight({...missing,reply:'UNRESOLVED | 28 | Brief not supplied'})
  assert.deepEqual(present.missingLabels,[])
  assert.equal(present.status,'UNRESOLVED')
  assert.equal(incomplete.labels.length,3)
  assert.equal(preflight({...batch,reply:'OK'}).reply,'OK')
  console.log('Passed missing, malformed, already labeled and repeated preflight checks.')
  const fullStackRules=fs.readFileSync(path.join(here,'modes.md'),'utf8').split('### Full-stack decision rules')[1].split('## DISCOVERY')[0]
  const shared=fullStackRules.split('\n').filter(line=>line.startsWith('- '))
  assert.equal(shared.length,3)
  for(const rule of shared) assert(agent.includes(rule))
  const names=[...profiles.keys()]
  assert.equal(names.length,64)
  const proposal={id:'A',topic:'stock',status:'PROPOSED',date:'2026-12-01',owner:'Lead',source:'Fixture',decision:'Branch ledger'}
  const approval={...proposal,id:'B',status:'APPROVED',resolves:'A',approver:'Test owner'}
  const v1={projectId:'RX5',environment:'prototype',revision:1,decisions:[proposal],openQuestion:'LAN available?'}
  const v2={...v1,revision:2,decisions:[proposal,approval]}
  const resume=(s,prior)=>validateSnapshot(s,'RX5','prototype',prior)
  assert.equal(resume(v1).active.length,0)
  assert.equal(resume(v2,v1).active[0].id,'B')
  assert.equal(resume(v2,v1).pending.length,0)
  for(const diff of [{projectId:'Other'},{environment:'live'},{revision:1},{revision:4},
    {decisions:[approval]},{openQuestion:'LAN? Tills?'},{decisions:[proposal,{...approval,approver:''}]}]){
    assert.throws(()=>resume({...v2,...diff},v1))
  }
  const advance=record=>resume({...v2,revision:3,decisions:[...v2.decisions,record]},v2)
  const changed={...approval,id:'C',decision:'Central ledger',resolves:undefined}
  assert.equal(advance({...proposal,id:'D',decision:'Central ledger'}).active[0].id,'B')
  assert.throws(()=>advance(changed))
  assert.throws(()=>advance({...changed,supersedes:'B'}))
  assert.equal(advance({...changed,supersedes:'B',migration:'Fence and reconcile'}).active[0].id,'C')
  const mixed={scope:'NOW',ids:['21.1'],owner:'Finance',reason:'Cash only',clauses:[
    {name:'Balance journals',scope:'NOW',reason:'Cash sales'},
    {name:'Gateway',scope:'N/A',reason:'No processor',trigger:'Enable cards'}]}
  assert.match(describeClauses(mixed),/PARTIAL.*NOW.*N\/A/)
  assert.throws(()=>describeClauses({...mixed,scope:'N/A'}))
  assert.throws(()=>describeClauses({...mixed,clauses:[mixed.clauses[0],mixed.clauses[0]]}))
  assert.throws(()=>describeClauses({...mixed,clauses:[mixed.clauses[0],{...mixed.clauses[1],trigger:''}]}))
  const resumed=path.join(tmp,'resumed')
  save({...example,name:'Synthetic continuity fixture',projectId:'RX5',environment:'prototype',
    snapshot:v2,previousSnapshot:v1,scope:[mixed],memory:{}})
  await run(['pack',json,resumed,...(process.argv.includes('--excel')?['--excel']:[])])
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(resumed,'project-context/decisions.json'))),v2)
  const register=fs.readFileSync(path.join(resumed,'docs/production-readiness/checklist.md'),'utf8')
  assert.equal(register.match(/^\| 21\.1 \|/gm).length,1)
  assert.match(register,/PARTIAL.*Gateway \[N\/A\]/)
  console.log('Passed continuity, supersession, interview and partial control checks.')
  save(example)
  const packArgs=['pack',json,out]
  await run(process.argv.includes('--excel')?[...packArgs,'--excel']:packArgs)
  assert(fs.existsSync(path.join(out,'AGENTS.md')))
  assert.match(await run(['drift',json,out]),/MATCH/)
  const check=fs.readFileSync(path.join(out,'docs/production-readiness/checklist.md'),'utf8')
  assert.equal(check.match(/ \| CONFIRM \|/g).length,114)
  assert.match(check,/11 of 125 controls explicitly scoped/)
  const ids=[...check.matchAll(/^\| (\d+\.\d+|N\d{3}) \|/gm)].map(m=>m[1])
  assert.equal(ids.at(-1),'N038')
  assert.equal(ids.length,125)
  assert.deepEqual(releaseOrder(['N038',...ids.slice(0,-1)]),ids)
  assert.throws(()=>releaseOrder(ids.slice(1)),/Missing controls/)
  assert.throws(()=>releaseOrder([...ids,'N038']),/Duplicate control/)
  assert.throws(()=>releaseOrder([...ids,'N999']),/Unknown control/)
  const full=path.join(tmp,'full')
  await assert.rejects(pack({...example,fullScope:true},full),/Missing controls/)
  await pack({...example,fullScope:true,scope:[{scope:'CONFIRM',ids,reason:'Synthetic coverage test'}]},full)
  assert.match(fs.readFileSync(path.join(full,'docs/production-readiness/checklist.md'),'utf8'),/125 of 125 controls explicitly scoped/)
  console.log('Passed explicit coverage, gate ordering and shared stack rule checks.')
  await run(packArgs,true)
  const file=path.join(out,'docs/database/schema-design.md')
  fs.writeFileSync(file,'Changed')
  assert.match(await run(['drift',json,out]),/REVIEW/)
  fs.unlinkSync(file)
  assert.match(await run(['drift',json,out]),/UNKNOWN/)
  save({...example,baseline:[{...example.baseline[0],path:'../project.json'}]})
  await run(['drift',json,out],true)
  const next=['pack',json,path.join(tmp,'next')]
  for(const scope of [[...example.scope,example.scope[0]],[{...example.scope[0],ids:['unknown']}],[{...example.scope[2],trigger:''}]]){
    save({...example,scope})
    await run(next,true)
  }
  save({...example,profiles:names,references:undefined})
  await run(next)
  const profile=fs.readFileSync(path.join(tmp,'next/project-context/project-profile.md'),'utf8')
  assert(profile.includes('| SAAS | Off |') && profile.includes('| ERP | Off |'))
  save({...example,references:{erp:{use:true,reason:'ERP integration'},saas:{use:true,reason:'Provider-hosted service'}}})
  await run(['pack',json,path.join(tmp,'both')])
  const both=fs.readFileSync(path.join(tmp,'both/project-context/project-profile.md'),'utf8')
  assert(both.includes('| SAAS | Selected |') && both.includes('| ERP | Selected |'))
  console.log('Passed scope, reference flags, output isolation, drift and invalid input checks.')
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
