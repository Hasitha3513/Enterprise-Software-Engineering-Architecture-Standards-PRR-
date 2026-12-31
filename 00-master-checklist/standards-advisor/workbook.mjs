import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

const here=path.dirname(fileURLToPath(import.meta.url))
const runtime=path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node')
const requireTool=createRequire(path.join(runtime,'package.json'))
const {SpreadsheetFile, FileBlob}=await import(pathToFileURL(requireTool.resolve('@oai/artifact-tool')))
const safe=s=>/^\s*[=+@-]/.test(s)?"'"+s:s

export async function build(project,items,dir){
  const template=path.join(here,'../Enterprise_Engineering_Master_Checklist.xlsx')
  const workbook=await SpreadsheetFile.importXlsx(await FileBlob.load(template))
  const sheet=workbook.worksheets.getItem('Master Checklist')
  const rows=sheet.getRange('A2:N126').values
  const map=new Map(items.map(x=>[x.id,x]))
  const scopes=rows.map(([id,title])=>{
    const r=map.get(id)
    assert(r && r.title===title,'Master workbook differs from catalog at '+id)
    map.delete(id)
    return r
  })
  assert.equal(map.size,0)
  const status=r=>r.scope==='LATER'?'Later':r.scope==='N/A'?'N/A':'Pending'
  sheet.getRange('C2:D126').values=scopes.map(r=>[status(r),safe(r.owner)])
  const notes=scopes.map(r=>[[r.scope,r.reason,r.trigger].filter(Boolean).join('\n')])
  sheet.getRange('N2:N126').values=notes
  scopes.forEach((r,i)=>{
    const a=sheet.getRange('N'+(i+2))
    const height=24+15*Math.ceil((r.reason.length+r.trigger.length+10)/32)
    assert(height<405 && r.owner.length<=72,'Shorten the scope note or owner for '+r.id)
    a.format.rowHeight=Math.max(a.format.rowHeight||115,height,15*Math.ceil(r.owner.length/12)+15)
  })
  const dashboard=workbook.worksheets.getItem('Dashboard')
  dashboard.getRange('B3').values=[[safe(project.name)]]
  dashboard.getRange('B3').format.wrapText=true
  dashboard.getRange('B3').format.rowHeight=18*Math.ceil(project.name.length/40)
  dashboard.getRange('B39').values=[['Scope notes']]
  dashboard.getRange('C39').values=[['Column N records scope. CONFIRM stays pending until the owner resolves it.']]
  dashboard.getRange('C39').format.horizontalAlignment='left'
  workbook.recalculate()
  const file=path.join(dir,'project-checklist.xlsx')
  await (await SpreadsheetFile.exportXlsx(workbook)).save(file)
  await fs.rm(file+'.inspect.ndjson',{force:true})
  const result=await SpreadsheetFile.importXlsx(await FileBlob.load(file))
  const actual=result.worksheets.getItem('Master Checklist').getRange('A2:N126').values
  const d=result.worksheets.getItem('Dashboard')
  for(let i=0;i<125;i++){
    assert.equal(actual[i][2],status(scopes[i]))
    assert.equal(actual[i][13],notes[i][0])
    for(const col of [0,1,4,5,6,7,8,9,10])assert.equal(actual[i][col],rows[i][col])
  }
  const total=d.getRange('C6:K6').values[0]
  assert.equal(total[0],125)
  for(const [col,key] of [[1,'Pending'],[5,'N/A'],[6,'Later']])assert.equal(total[col],scopes.filter(x=>status(x)===key).length)
  assert.equal(total[8],total[1]===0?'n.a.':0)
  assert.equal(result.worksheets.getItem('Subsections').getRange('C6:C71').values.flat().reduce((a,b)=>a+b,0),125)
  result.worksheets.getItem('Master Checklist').getRange('C2').values=[['Done']]
  result.recalculate()
  assert.equal(d.getRange('G6').values[0][0],1)
}
