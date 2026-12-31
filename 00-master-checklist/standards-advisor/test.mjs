import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { pack, drift, profiles } from './advisor.mjs'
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
  const names=[...profiles.keys()]
  assert.equal(names.length,64)
  save(example)
  const pack=['pack',json,out]
  await run(process.argv.includes('--excel')?[...pack,'--excel']:pack)
  assert(fs.existsSync(path.join(out,'AGENTS.md')))
  assert.match(await run(['drift',json,out]),/MATCH/)
  const check=fs.readFileSync(path.join(out,'docs/production-readiness/checklist.md'),'utf8')
  assert.equal(check.match(/ \| CONFIRM \|/g).length,114)
  await run(pack,true)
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
