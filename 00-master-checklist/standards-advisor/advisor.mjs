import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import {validateSnapshot, describeClauses} from './continuity.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '../..')
const read = file => fs.readFileSync(file, 'utf8')
const guide = read(path.join(root, 'AGENTS.md'))
const profiles = new Map()
const catalog = new Map()
const files = new Map()
const advisoryModes = 'DISCOVERY ARCHITECT STACK DATABASE SECURITY PLANNER CHECKLIST DOCUMENTATION REVIEW AUDIT COST PRR'.split(' ')
const developmentModes = 'INITIALIZE UIUX FRONTEND BACKEND API DB_IMPLEMENT AUTH MOBILE INTEGRATE FEATURE TEST DEBUG REFACTOR OPTIMIZE MIGRATE DEVOPS DEPLOY MAINTAIN GIT FULL_BUILD'.split(' ')
const modes = [...advisoryModes,...developmentModes]
const clean = x => String(x).replaceAll('|','\\|').replace(/\r?\n/g,' ')
const text = x => typeof x === 'string' && x.trim().length > 0
const table = (columns, rows) => [columns, columns.map(()=>'---'), ...rows].map(row=>'| '+row.map(clean).join(' | ')+' |').join('\n')
const countBy = (items, key) => {
  const result = {}
  for (const item of items) result[item[key]] = (result[item[key]] || 0) + 1
  return result
}

const routes = new Map()
const features = new Map()

function loadDevelopment(playbook) {
  const agent = read(path.join(here,'standards-advisor.toml'))
  const index = read(path.join(here,'development/README.md'))
  assert(agent.includes(modes.join(', ')+'. Select'), 'Agent and playbook modes differ')
  for (const section of playbook.split(/^## /m).slice(1)) {
    const [mode,...body] = section.trim().split('\n')
    const instructions = body.join('\n').trim()
    assert(modes.includes(mode) && instructions && !routes.has(mode),mode)
    const guide = instructions.match(/\[Execution guide\]\((development\/[\w-]+\.md)\)/)?.[1]
    if (developmentModes.includes(mode)) {
      assert(guide && agent.includes(mode+' — '+instructions.split(' [Execution guide]')[0]),mode)
      const content = read(path.join(here,guide))
      assert(content.startsWith('# ') && content.includes(mode),guide)
    }
    routes.set(mode,{mode,instructions,guide})
  }
  assert.equal(routes.size,32)
  assert.equal(new Set(developmentModes.map(m=>routes.get(m).guide)).size,20)
  for (const [,id,label,mode,guide] of index.matchAll(/^\| (DEV\d\d) \| ([^|]+) \| \[(\w+)\]\(([^)]+)\)/gm)) {
    assert(routes.has(mode) && !features.has(id) && fs.existsSync(path.join(here,'development',guide)),id)
    features.set(id,{label,mode,guide})
  }
  assert.deepEqual([...features.keys()],Array.from({length:20},(_,i)=>'DEV'+String(i+1).padStart(2,'0')))
  const dir=path.join(here,'development')
  for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.md'))){
    const content=read(path.join(dir,file))
    for(const [,href] of content.matchAll(/\]\(([^)]+)\)/g)){
      assert(fs.existsSync(path.resolve(dir,href.split('#')[0])),file+' broken link '+href)
    }
    const ids=content.match(/^\*\*Controls\*\* · (.*)$/m)?.[1]
    if(ids) for(const id of ids.split(', ')) assert(catalog.has(id),file+' unknown control '+id)
  }
}

export function modeGuide(name) {
  const route=routes.get(name)
  assert(route,'Unknown mode '+name)
  return [route.mode,route.instructions,route.guide && read(path.join(here,route.guide))].filter(Boolean).join('\n\n')
}

// Validate supplied records, never run a command from a record or trust a proposed test as evidence.
export function progress(record) {
  const {project,environment,revision,requirements,results}=record
  assert([project,environment,revision].every(text),'Identify project, environment and revision')
  assert(Array.isArray(requirements) && requirements.length && Array.isArray(results),'Expected requirements and results')
  const pending=new Map()
  const uniqueList=(items,allowEmpty=false)=>Array.isArray(items) && (allowEmpty || items.length>0) &&
    items.every(text) && new Set(items).size===items.length
  for(const item of requirements){
    assert(text(item.id) && text(item.outcome) && !pending.has(item.id),'Invalid or duplicate requirement')
    assert(uniqueList(item.controls) && item.controls.every(c=>catalog.has(c)),'Invalid controls for '+item.id)
    assert(uniqueList(item.paths,true) && uniqueList(item.checks),'Expected paths and unique checks for '+item.id)
    pending.set(item.id,new Map(item.checks.map(check=>[check,null])))
  }
  for(const result of results){
    const checks=pending.get(result.requirement)
    assert(checks?.get(result.check)===null,'Unknown or duplicate check '+result.check)
    assert(['PASS','FAIL','UNKNOWN','SKIPPED'].includes(result.status),'Invalid result')
    const current=result.revision===revision && result.environment===environment && result.project===project
    const supported=[result.procedure,result.expected,result.observed,result.evidence].every(text)
    const status=current && supported && ['PASS','FAIL'].includes(result.status) ? result.status : 'UNKNOWN'
    checks.set(result.check,status)
  }
  const items=requirements.map(item=>{
    const checks=Object.fromEntries([...pending.get(item.id)].map(([k,v])=>[k,v||'UNKNOWN']))
    const states=Object.values(checks)
    const state=states.includes('FAIL')?'BLOCKED':(!item.paths.length || states.includes('UNKNOWN'))?'UNVERIFIED':'VERIFIED'
    return {...item,checks,state}
  })
  return {project,environment,revision,items,counts:countBy(items,'state'),complete:items.every(i=>i.state==='VERIFIED')}
}

function loadCatalog() {
  for (const [,code,relative] of guide.matchAll(/^- \[(S\d\d\.\d\d) [^\]]+\]\(([^)]+)\)/gm)) {
    assert(!files.has(code), 'Duplicate file '+code)
    files.set(code, relative)
    const source = read(path.join(root,relative))
    assert(source.startsWith('# '+code+' '))
    for (const [,id,title,phase,priority] of source.matchAll(/^- \[ \] \*\*(\S+) (.*?)\*\* \| .(Phase \d \(\w+\)). \| .(P\d).$/gm)) {
      assert(!catalog.has(id),'Repeated ID '+id)
      catalog.set(id,{id,title,phase,priority,code,relative})
    }
  }
  const index = read(path.join(here,'../control-directory.md'))
  const ids = new Set()
  for(const [,id,url,title,code,phase,priority] of index.matchAll(/^\| \[([^\]]+)\]\(\.\.\/([^)]+)\) \| (.*?) \| (S\d\d\.\d\d) \| (.*?) \| (P\d) \|$/gm)){
    assert(!ids.has(id),'Duplicate control directory row '+id)
    ids.add(id)
    assert.deepEqual(catalog.get(id),{id,title,phase,priority,code,relative:url})
  }
  assert.deepEqual([files.size,catalog.size,ids.size],[66,125,125])
  const pp = read(path.join(here,'profiles.md'))
  for(const row of pp.split('\n').filter(line=>line.startsWith('| ')&&!line.startsWith('| System |')&&!line.startsWith('| ---'))){
    const [label,workflow,refs,test] = row.split('|').slice(1,-1).map(x=>x.trim())
    const name = label.split(' — ')[0]
    const codes = refs.split(' ')
    assert(!profiles.has(name) && text(workflow) && text(test) && codes.every(k=>files.has(k)),row)
    profiles.set(name,{workflow,codes,test})
  }
  assert.equal(profiles.size,64)
  const playbook = read(path.join(here,'modes.md'))
  assert.deepEqual([...playbook.matchAll(/^## (\w+)$/gm)].map(m=>m[1]),modes)
  const caps = [...playbook.matchAll(/^- \*\*([A-G]\d\d)\*\*/gm)].map(m=>m[1])
  assert.equal(caps.length,47)
  assert.equal(new Set(caps).size,47)
  loadDevelopment(playbook)
}

// Caller supplies original request IDs separately so a dropped response stays visible.
export function preflight({requested, answers, forecast, reply}) {
  assert(Array.isArray(requested) && requested.length && requested.every(text), 'Expected request IDs')
  assert(Array.isArray(answers), 'Expected answers')
  const issues = []
  const notices = new Map()
  function flag(id, reason) {
    issues.push(reason)
    if (!notices.has(id)) notices.set(id, new Set())
    notices.get(id).add(reason)
  }
  const expected = new Set()
  const seen = new Set()
  for (const id of requested) {
    if (expected.has(id)) flag(id, 'Duplicate request '+id)
    expected.add(id)
  }
  for (const {id, subsection} of answers) {
    assert(text(id), 'Expected answer ID')
    if (!expected.has(id)) flag(id, 'Unexpected answer '+id)
    if (seen.has(id)) flag(id, 'Duplicate answer '+id)
    if (!files.has(subsection)) flag(id, 'Unknown subsection for '+id)
    seen.add(id)
  }
  for (const id of expected) if (!seen.has(id)) flag(id, 'Missing answer '+id)
  const secondsAtPeak = []
  if (forecast !== undefined) {
    const {peakPerSecond, monthlyVolumes, burstSeconds, sameScope} = forecast
    assert(Number.isFinite(peakPerSecond) && peakPerSecond>0, 'Expected positive peak rate')
    assert(Array.isArray(monthlyVolumes) && monthlyVolumes.length &&
      monthlyVolumes.every(v=>Number.isFinite(v) && v>=0), 'Expected nonnegative monthly volumes')
    if (sameScope !== true) flag('forecast', 'Confirm comparable operation, period and site scope')
    if (burstSeconds === undefined) flag('forecast', 'Confirm burst duration')
    else assert(Number.isFinite(burstSeconds) && burstSeconds>0, 'Expected positive burst duration')
    for (const volume of monthlyVolumes) {
      const seconds = volume / peakPerSecond
      assert(Number.isFinite(seconds), 'Peak duration overflow')
      secondsAtPeak.push(seconds)
      if (sameScope === true && burstSeconds > seconds)
        flag('forecast', 'One full burst exceeds monthly volume '+volume)
    }
  }
  const prefixes = [...notices.keys()].map(id => 'UNRESOLVED | '+clean(id)+' | ')
  const labels = [...notices.values()].map((reasons, i) => prefixes[i]+clean([...reasons].join(', ')))
  const result = {status: issues.length ? 'UNRESOLVED' : 'CHECKED', issues, secondsAtPeak, labels}
  if (reply !== undefined) {
    assert(typeof reply === 'string', 'Expected plain text reply')
    const lines = reply.split(/\r?\n/)
    result.missingLabels = labels.filter((_, i) => {
      const prefix = prefixes[i]
      return !lines.some(line => line.startsWith(prefix) && line.slice(prefix.length).trim())
    })
    result.reply = [reply.trimEnd(), ...result.missingLabels].filter(Boolean).join('\n')
  }
  return result
}

// Keep the decision out of its own input set, even when source rows are in file order.
export function releaseOrder(ids) {
  const input = [...ids]
  const seen = new Set()
  for (const id of input) {
    assert(catalog.has(id), 'Unknown control '+id)
    assert(!seen.has(id), 'Duplicate control '+id)
    seen.add(id)
  }
  const missing = [...catalog.keys()].filter(id => !seen.has(id))
  assert(!missing.length, 'Missing controls '+missing.join(', '))
  return [...input.filter(id => id !== 'N038'), 'N038']
}

function scope(p){
  assert(text(p.name) && text(p.brief) && p.profiles?.length,'Provide name, brief and profiles')
  for(const name of p.profiles) assert(profiles.has(name),'Unknown profile '+name+' (use the profiles command)')
  for(const ref of ['erp','saas']) {
    const rule=p.references?.[ref]
    if(rule!==undefined) assert(typeof rule.use==='boolean' && text(rule.reason),'Explain '+ref+' reference choice')
  }
  const selected = new Set()
  const rows = new Map([...catalog].map(([id,c])=>[id,{...c,scope:'CONFIRM',owner:'',reason:'Applicability needs review',trigger:''}]))
  for(const group of p.scope || []){
    assert(['NOW','LATER','N/A','CONFIRM'].includes(group.scope) && text(group.reason) && group.ids?.length,'Invalid scope group')
    if(['LATER','N/A'].includes(group.scope)) assert(text(group.trigger),'Missing revisit trigger')
    if(['NOW','LATER'].includes(group.scope)) assert(text(group.owner),'Missing owner')
    const reason = describeClauses(group)
    for(const id of group.ids){
      assert(rows.has(id) && !selected.has(id),'Unknown or repeated ID '+id)
      selected.add(id)
      Object.assign(rows.get(id),{scope:group.scope,reason,owner:group.owner||'',trigger:group.trigger||''})
    }
  }
  assert(p.fullScope === undefined || typeof p.fullScope === 'boolean', 'fullScope must be boolean')
  if (p.fullScope) releaseOrder(selected)
  return releaseOrder(rows.keys()).map(id => rows.get(id))
}

function drift(p,project){
  assert(fs.statSync(project).isDirectory())
  const observations=[]
  for(const rule of p.baseline || []){
    assert(text(rule.path)&&text(rule.decision)&&text(rule.expected)&&['contains','excludes'].includes(rule.kind))
    const file = path.resolve(project,rule.path)
    const allowed = f => {
      const rel = path.relative(fs.realpathSync(project),f)
      return !rel.startsWith('..') && !path.isAbsolute(rel) && !/(^|\/)(\.|.*(secret|credential|private[-_]key|\.pem|\.key))/i.test(rel)
    }
    assert(allowed(file),'Check only safe project-relative files')
    let status='UNKNOWN', line=''
    if(fs.existsSync(file)){
      assert(allowed(fs.realpathSync(file)) && fs.statSync(file).isFile() && fs.statSync(file).size<2000000)
      const body=read(file)
      const i=body.indexOf(rule.expected)
      if(i>=0)line=':'+body.slice(0,i).split('\n').length
      status=((i>=0)===(rule.kind==='contains'))?'MATCH':'REVIEW'
    }
    observations.push([rule.decision,rule.path+line,rule.kind,rule.expected,status])
  }
  return observations.length?table(['Decision','File','Rule','Literal','Observation'],observations):'UNKNOWN — no approved comparison rules supplied.'
}

const destinations={
  requirements:'requirements/business-requirements', functional:'requirements/functional-requirements',
  quality:'requirements/non-functional-requirements', rules:'requirements/business-rules',
  architecture:'architecture/system-architecture', stack:'architecture/technology-stack',
  modules:'architecture/module-boundaries', decisions:'architecture/decisions', diagrams:'architecture/diagrams',
  schema:'database/schema-design', erd:'database/er-diagram',
  threats:'security/threat-model', permissions:'security/permission-matrix',
  roadmap:'planning/roadmap', milestones:'planning/milestones', tasks:'planning/development-tasks',
  cost:'planning/cost', tests:'production-readiness/test-plan', risks:'production-readiness/risk-register',
  release:'production-readiness/release-plan', recovery:'production-readiness/recovery-plan'
}

async function pack(p,out,excel){
  const rows=scope(p)
  const docs=new Map()
  const add=(file,body)=>docs.set(file,body.trim()+'\n')
  const names=[...new Set(p.profiles)]
  const refs=['erp','saas'].map(k=>[k.toUpperCase(),p.references?.[k]?.use?'Selected':'Off',p.references?.[k]?.reason||'No confirmed need'])
  const candidates=[...new Set(names.flatMap(n=>profiles.get(n).codes))]
  const profile='# '+p.name+'\n\n'+p.brief+'\n\n'+table(['Profile','Proposed failure test'],names.map(n=>[n,profiles.get(n).test]))+
    '\n\n'+table(['Reference','Scope','Reason'],refs)+'\n\n## Profile starting points\n\n'+candidates.map(k=>'- '+k+' '+files.get(k)).join('\n')
  add('project-context/project-profile.md',profile)
  if(p.snapshot !== undefined || p.previousSnapshot !== undefined){
    const current=validateSnapshot(p.snapshot,p.projectId,p.environment,p.previousSnapshot)
    assert(p.snapshot.revision===1 || p.previousSnapshot,'Provide the previous snapshot when advancing')
    add('project-context/decisions.json',JSON.stringify(p.snapshot,null,2))
    add('project-context/decision-summary.md','# Decision baseline '+current.revision+'\n\n'+
      table(['ID','Topic','Status','Decision','Source'],[...current.active,...current.pending].map(
        r=>[r.id,r.topic,r.status,r.decision,r.source]))+
      '\n\nNext clarification — '+(current.openQuestion||'None recorded'))
  }
  const memory=['approved-decisions','technology-constraints','known-risks','current-progress','pending-decisions']
  for(const name of Object.keys(p.memory||{})) assert(memory.includes(name),'Unknown memory topic '+name)
  for(const name of memory) add('project-context/'+name+'.md','# '+name.replaceAll('-',' ')+'\n\n'+(p.memory?.[name]||'No records supplied.'))
  add('AGENTS.md','# '+p.name+'\n\n'+p.brief+'\n\nRead project-context/project-profile.md, approved decisions and constraints before proposing changes. Reconcile conflicts with the owner. Do not infer approval from a draft.\n\n'+
    (p.snapshot?'Read project-context/decisions.json first. Verify project, environment and revision. Preserve approved authority and surface conflicts. Ask one unanswered fact at a time.\n\n':'')+
    (p.instructions||'Confirm build commands and architectural constraints before implementation.')+
    '\n\n## Implementation scope\n\nUse docs/production-readiness/checklist.md for the full mapping. Resolve CONFIRM entries before release. Preserve business invariants and test the affected failure paths.\n\n'+
    rows.filter(r=>r.scope==='NOW').map(r=>'- '+r.id+' '+r.title+' ('+r.priority+') — '+r.reason).join('\n'))
  const explicitCount = (p.scope || []).reduce((n,group) => n+group.ids.length,0)
  const coverage = explicitCount+' of '+rows.length+' controls explicitly scoped. '+
    (explicitCount===rows.length ? 'Evidence still requires review.' : 'Draft only. Omitted controls remain pending as CONFIRM.')
  add('docs/production-readiness/checklist.md','# '+p.name+' review scope\n\n'+coverage+
    '\n\nCheck scope, evidence, exceptions and rollout first. Record the decision, then verify N038 last, excluded from inputs.\n\n'+table(['ID','Check','Section','Phase','Priority','Scope','Owner','Reason','Trigger'],rows.map(r=>[r.id,r.title,r.code,r.phase,r.priority,r.scope,r.owner,r.reason,r.trigger])))
  for(const [key,body] of Object.entries(p.documents||{})){
    assert(Object.hasOwn(destinations,key)&&text(body),'Unknown or empty document '+key)
    add('docs/'+destinations[key]+'.md','# '+destinations[key].split('/')[1].replaceAll('-',' ')+'\n\n'+body)
  }
  const trace = (p.trace||[]).map(t=>{
    assert(t.controls?.length && t.controls.every(id=>catalog.has(id)) && [t.requirement,t.module,t.test,t.expected].every(text),'Invalid trace row')
    return [t.requirement,t.module,t.controls.join(', '),t.test,t.expected,t.evidence||'', 'UNKNOWN']
  })
  if(trace.length)add('docs/requirements/traceability.md','# Requirement traceability\n\n'+table(['Requirement','Module','Controls','Test','Expected','Evidence','Result'],trace))
  add('README.md','# '+p.name+'\n\nGenerated planning snapshot. Review instructions before adopting them in a project.\n\n'+
    [...docs.keys(),...(excel?['project-checklist.xlsx']:[])].map(f=>'- ['+f+']('+f+')').join('\n'))
  assert(!fs.existsSync(out),'Choose a new destination to preserve prior decisions')
  fs.mkdirSync(path.dirname(out),{recursive:true})
  const temp=fs.mkdtempSync(path.join(path.dirname(out),'.advisor-'))
  try{
    if(excel)await (await import('./workbook.mjs')).build(p,rows,temp)
    for(const [name,body] of docs){
      const file=path.join(temp,name)
      fs.mkdirSync(path.dirname(file),{recursive:true})
      fs.writeFileSync(file,body,{flag:'wx'})
    }
    fs.renameSync(temp,out)
  }catch(e){fs.rmSync(temp,{recursive:true,force:true});throw e}
  console.log(out, countBy(rows,'scope'), docs.size+' Markdown documents',excel?'and Excel':'')
}

loadCatalog()
export {pack,drift,profiles,advisoryModes,developmentModes,features}
if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
const [cmd,source,dest,flag]=process.argv.slice(2)
if(cmd==='verify')console.log('64 profiles, 32 modes, 47 advisory capabilities, 20 development features, 66 subsections and 125 controls verified.')
else if(cmd==='modes' && !source)console.log(modes.join('\n'))
else if(cmd==='mode' && source && !dest)console.log(modeGuide(source.toUpperCase()))
else if(cmd==='progress' && source && !dest){
  const report=progress(JSON.parse(read(source)))
  console.log(JSON.stringify(report,null,2))
  if(!report.complete) process.exitCode=2
}
else if(cmd==='preflight' && source && !dest){
  const result=preflight(JSON.parse(read(source)))
  console.log(JSON.stringify(result,null,2))
  if(result.issues.length) process.exitCode=2
}
else if(cmd==='resume'&&source&&dest&&flag){
  const prior=process.argv[6]
  console.log(JSON.stringify(validateSnapshot(JSON.parse(read(source)),dest,flag,prior?JSON.parse(read(prior)):undefined),null,2))
}
else if(cmd==='profiles')console.log([...profiles.keys()].join('\n'))
else if(cmd==='pack'&&source&&dest&&(!flag||flag==='--excel'))await pack(JSON.parse(read(source)),path.resolve(dest),flag==='--excel')
else if(cmd==='drift'&&source&&dest)console.log(drift(JSON.parse(read(source)),path.resolve(dest)))
else throw Error('Use verify, profiles, modes, mode NAME, progress record.json, preflight batch.json, resume decisions.json PROJECT ENV [prior.json], pack manifest.json NEW_DIRECTORY [--excel], or drift manifest.json PROJECT_DIRECTORY')

}
