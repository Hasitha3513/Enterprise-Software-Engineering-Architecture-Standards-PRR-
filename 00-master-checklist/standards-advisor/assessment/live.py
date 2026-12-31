"""Run read-only agent assessments. The output directory is private, outside version control."""
from pathlib import Path
import json, re, sys, subprocess, tomllib, concurrent.futures
HERE=Path(__file__).resolve().parent
A=HERE.parent
briefs=(HERE/'briefs.txt').read_text().splitlines()
modes=re.findall(r'^## ([A-Z_]+)$',(A/'modes.md').read_text(),re.M)
controls={i:(title,section,phase,priority) for i,title,section,phase,priority in re.findall(r'^\| \[([^\]]+)\]\([^)]+\) \| (.*?) \| (S\d\d\.\d\d) \| (.*?) \| (P\d) \|$',(A.parent/'control-directory.md').read_text(),re.M)}
assert len(briefs)==64 and len(modes)==32 and len(controls)==125
ids=[i for i in controls if i!='N038']+['N038']
groups=[' '.join(modes[i:i+8]) for i in range(0,32,8)]
def prompt(j,requested):
 return f"""Read-only live mode relevance assessment. No tools, scripts, files, code, project actions or release verdict. Use the supplied catalog and installed instructions. Independent fictional pilot, cumulative phases 1 and 2. Authenticated browser only. No native apps, app stores, mobile push, white labeling or managed hardware. No AI except cases 53–56. Internal operation unless explicitly selling hosted software. No assumptions about other features. No implementation evidence.
Case {briefs[j-1]}
For EACH listed control judge EACH of 32 modes for this specific project. Does the control directly shape that mode's work now (1) or is it indirect, deferred or outside that mode (0)? Clarifying a material unknown counts as direct in relevant modes. Do not just repeat scope across modes. CHECKLIST must review every ID including exclusions. Other modes depend on the control, the brief and the mode responsibilities. No execution. Separate project timing W=NOW, C=CONFIRM, L=LATER, X=N/A and clause coverage F=FULL or P=PARTIAL. Use X only for explicit exclusions. Include one brief rationale line starting NOTE for the most important uncertainty, one STACK line on the supplied constraints and one FACT line naming the source and reopening condition for exclusions. Then one ASCII line per control in order, no headers or markdown. Format ID timing coverage followed by four 8-bit groups, one bit per mode left to right. Format illustration only:
ID C F 10000010 00000000 00000000 00000000
Mode groups in order:
"""+'\n'.join(groups)+'\nControl IDs, names and original phase/priority:\n'+'\n'.join(i+' '+controls[i][0]+' '+controls[i][2][:7]+' '+controls[i][3] for i in requested)
def rows(t):
 for l in t.splitlines():
  m=re.fullmatch(r'(\S+)\s+([WCLX])\s+([FP])\s+([01]{8}(?:\s+[01]{8}){3})',l.strip())
  if m:yield m[1],m[2],m[3],''.join(m[4].split())
def run(j):
 folder=Path(sys.argv[1]).resolve()
 installed=Path.home()/'.codex/agents/standards-advisor.toml'
 assert installed.read_bytes()==(A/'standards-advisor.toml').read_bytes()
 guide=tomllib.loads(installed.read_text())['developer_instructions']
 requested=ids
 for attempt in range(3):
  key=folder/f'{j:02}-{attempt}'
  question=prompt(j,requested)
  if not key.with_suffix('.events').exists():
   print('start',key.name,len(requested),flush=True)
   key.with_suffix('.prompt').write_text(question)
   with key.with_suffix('.events').open('x') as out,key.with_suffix('.err').open('w') as err:
    subprocess.run(['codex','exec','--ephemeral','--no-subagents','--config','developer_instructions='+json.dumps(guide,ensure_ascii=False),'-s','read-only','--skip-git-repo-check','--web-search','disabled','--no-read-memories','--json',question],cwd=folder,stdin=subprocess.DEVNULL,stdout=out,stderr=err,timeout=600)
  assert key.with_suffix('.prompt').read_text()==question
  events=[json.loads(l) for l in key.with_suffix('.events').read_text().splitlines()]
  if not events or events[-1]['type']!='turn.completed':
   print('incomplete',key.name,flush=True);return
  answer=[e['item']['text'] for e in events if e['type']=='item.completed' and e['item'].get('phase')=='final_answer'][-1]
  key.with_suffix('.txt').write_text(answer)
  seen=[r[0] for r in rows(answer)]
  requested=[c for c in requested if seen.count(c)!=1]
  print('done',key.name,'missing',len(requested),flush=True)
  if not requested:return
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(5) as pool:list(pool.map(run,map(int,sys.argv[2:])))
