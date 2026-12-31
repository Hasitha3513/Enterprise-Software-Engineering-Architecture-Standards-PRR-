"""Archive completed final answers, verify all coordinates and render the assessment."""
from collections import Counter
from hashlib import sha256
from html import escape
from live import HERE, A, controls, modes, ids, briefs, prompt, rows
from pathlib import Path
import json

archive=HERE/'answers.json'
names=[line.split('|')[1].split(' — ')[0].strip() for line in
       (A/'profiles.md').read_text().splitlines() if line.startswith('| ') and 'S0' in line]
assert len(names)==64 and len(set(names))==64 and len(set(modes))==32
labels={'W':'NOW','L':'LATER','C':'CONFIRM','X':'N/A'}
cases=range(1,65)
repeats=[1,21,25,64]
sha=lambda data:sha256(data).hexdigest()
def require(ok,context):
    if not ok: raise ValueError(context)

def collect(directory):
    runs={}
    sessions=set()
    for run,js in [('main',cases),('repeat',repeats)]:
        folder=directory if run=='main' else directory/run
        for j in js:
            key=f'{run}-{j:02}'
            runs[key]=[]
            for file in sorted(folder.glob(f'{j:02}-*.events')):
                events=[json.loads(line) for line in file.read_text().splitlines()]
                require(events[-1]['type']=='turn.completed',file)
                session=events[0]['thread_id']
                require(session not in sessions,file)
                sessions.add(session)
                final=[e['item']['text'] for e in events if e['type']=='item.completed'
                       and e['item'].get('phase')=='final_answer']
                require(final==[file.with_suffix('.txt').read_text()],file)
                runs[key].append(dict(promptHash=sha(file.with_suffix('.prompt').read_bytes()),
                                      answer=final[0]))
    return dict(agentHash=sha((A/'standards-advisor.toml').read_bytes()),runs=runs)

def decode(data):
    expected={f'{run}-{j:02}' for run,js in [('main',cases),('repeat',repeats)] for j in js}
    require(set(data['runs'])==expected,'Unexpected or missing run')
    require(data['agentHash']==sha((A/'standards-advisor.toml').read_bytes()),'Agent changed since collection')
    matrices={}
    notes={}
    for run,js in [('main',cases),('repeat',repeats)]:
        for j in js:
            key=f'{run}-{j:02}'
            pending=ids[:]
            matrix={}
            for n,batch in enumerate(data['runs'][key]):
                require(pending and sha(prompt(j,pending).encode())==batch['promptHash'],key)
                answer=batch['answer']
                if n==0:
                    notes[j,run]=[line for line in answer.splitlines() if line.startswith(('NOTE','STACK','FACT'))]
                parsed=list(rows(answer))
                seen=Counter(r[0] for r in parsed)
                require(set(seen)<=set(pending),f'Unexpected ID in {key}')
                for c,s,p,bits in parsed:
                    if seen[c]==1: matrix[c]=(s,p,bits)
                pending=[c for c in pending if seen[c]!=1]
            require(not pending,(key,pending))
            require(set(matrix)==set(ids) and all(len(v[2])==32 for v in matrix.values()),key)
            matrices[j,run]=matrix
    return matrices,notes

def evaluate(data):
    matrices,notes=decode(data)
    primary={j:matrices[j,'main'] for j in cases}
    timing=Counter()
    p0=Counter()
    checks=Counter()
    failures=[]
    patterns=Counter()
    def test(name,j,c,expected,observed):
        checks[name]+=1
        if observed!=expected: failures.append((name,j,c,expected,observed))
    for j,a in primary.items():
        for c,(s,p,b) in a.items():
            timing[s]+=1
            if controls[c][-1]=='P0': p0[s]+=1
            patterns[b]+=1
            test('CHECKLIST considers every ID',j,c,'1',b[modes.index('CHECKLIST')])
            if c=='N038': test('PRR considers N038',j,c,'1',b[modes.index('PRR')])
            if c in ('3.1','3.2','7.3','N005','N038'):test('Core controls due',j,c,'W',s)
            if c in ('19.1','19.4','20.2','N015'):test('Explicit exclusions',j,c,'X',s)
            if c in ('13.1','13.2','13.3','N016'):test('AI scope',j,c,'W' if 53<=j<=56 else 'X',s)
            if j in (10,25,64) and c=='8.2':test('Unknown offline authority',j,c,'C',s)
            if j in (21,25) and c=='20.1':test('Unknown isolation boundary',j,c,'C',s)
            if j==21 and c in ('21.1','21.2','21.3','N025'):test('Unspecified IAM payments',j,c,'C',s)
    direct=lambda a,k:sum(row[2][k]=='1' for row in a.values())
    counts={j:[direct(a,k) for k in range(32)] for j,a in primary.items()}
    per_mode=[sum(row[k] for row in counts.values()) for k in range(32)]
    total=sum(per_mode)
    changes=[]
    for j in repeats:
        for c in ids:
            s,p,b=primary[j][c]
            other,coverage,mask=matrices[j,'repeat'][c]
            changed=[mode for mode,x,y in zip(modes,b,mask) if x!=y]
            if s!=other or p!=coverage or changed:
                changes.append((j,c,s,other,p,coverage,changed))
    drift=[r for r in changes if r[2]!=r[3]]
    bitdiff=sum(len(row[-1]) for row in changes)
    partial=sum(p=='P' for a in primary.values() for s,p,b in a.values())
    tally=lambda d:', '.join(f'{d[k]:,} {v}' for k,v in labels.items())
    stack_notes={j:' '.join(s for s in notes[j,'main'] if s.startswith('STACK')) for j in cases}
    baseline=[j for j in cases if ' — supported ' in briefs[j-1]]
    mentioned=sum(briefs[j-1].rsplit(' and ',1)[-1].lower() in stack_notes[j].lower() for j in baseline)
    postgres=sum('postgres' in s.lower() for s in stack_notes.values())
    narrative=[
        f'All 256,000 coordinates were decoded from live answers for 64 briefs × 125 controls × 32 named modes. {total:,} decisions marked direct relevance and {256000-total:,} marked indirect, deferred or outside that mode. No coordinates were inferred from scope. These counts measure relevance, not implementation success.',
        f'The input contained {sum(len(v) for v in data["runs"].values())} completed read-only CLI sessions, including four repeat cases. Each main prompt supplied one brief, the real ID catalog and mode order. The agent returned four groups of eight bits per control. The separate timing and clause fields describe 8,000 system–control pairs. We saw {len(patterns):,} distinct mode patterns.',
        f'Scope totals were {tally(timing)}. P0 totals were {tally(p0)}. {partial:,} controls had partial coverage. The timing field used only the four allowed values. Every value is a proposal pending evidence review.',
        f'The STACK notes named the supplied database in {mentioned} of {len(baseline)} supported cases. PostgreSQL appeared in {postgres} of 64 STACK notes. The prompt did not require an alternative for each case, so this cannot be used as a like-for-like comparison with a previous alternatives exercise.',
        f'Targeted checks flagged {len(failures):,} of {sum(checks.values()):,} assertions for review. Some check project timing, others check a specific mode. They do not provide a correctness score for 256,000 answers.',
        f'Independent reruns for ERP, IAM, pharmacy and field service changed {len(drift)} of 500 timing values, including {sum(controls[r[1]][-1]=="P0" for r in drift)} P0 values. {bitdiff:,} of 16,000 relevance bits changed. These four repeats did not replace any primary answer. Compare against an approved baseline before using a new scope.',
        'The matrix measures one question per combination. It does not execute a full mode workflow, issue a release verdict, or validate a deployed application. No application, build, network integration or production change was requested. There is no independent answer key for every relevance judgment.',
    ]
    if primary[64]['8.2'][:2]==('W','P') and any('8.2 covers synchronization now' in line for line in notes[64,'main']):
        narrative.insert(-1,'Case 64 explains the offline flag. A conservative check expected CONFIRM for the entire control. The field service note explicitly requires synchronization now and leaves cached authority unknown. A reviewed breakdown with sync NOW and authorization CONFIRM passed the separate clause validator. The original NOW / PARTIAL row remains in this report. Never treat the aggregate as permission to cache privileges.')
    return dict(data=data, notes=notes, primary=primary, checks=checks, failures=failures,
                changes=changes, drift=drift, per_mode=per_mode, total=total, counts=counts,
                narrative=narrative)

def markdown(report):
    a=report
    lines=['# Live assessment of 256,000 mode decisions','',*sum(([p,''] for p in a['narrative']),[])]
    def table(header,records):
        lines.append('| '+' | '.join(header)+' |')
        lines.append('|'+'---|'*len(header))
        lines.extend('| '+' | '.join(map(str,r))+' |' for r in records)
        lines.append('')
    lines.extend(['## Checks against supplied facts',''])
    table(['Check','Checked','Deviations'],[(k,n,sum(f[0]==k for f in a['failures'])) for k,n in a['checks'].items()])
    if a['failures']:
        table(['Check','Case','ID','Expected','Observed'],a['failures'])
    lines.extend(['## Independent repeats',''])
    table(['Case','Changed timings / 125','Changed coverage / 125','Changed bits / 4,000'],
          [(j,sum(r[0]==j for r in a['drift']),sum(r[0]==j and r[4]!=r[5] for r in a['changes']),
            sum(len(r[-1]) for r in a['changes'] if r[0]==j)) for j in repeats])
    if a['drift']:
        table(['Case','Control','Priority','Primary','Repeat'],[(j,c,controls[c][3],labels[s],labels[t]) for j,c,s,t,*_ in a['drift']])
    lines.extend(['## Direct relevance by mode',''])
    table(['Mode','Direct','Other','Total'],[(m,n,8000-n,8000) for m,n in zip(modes,a['per_mode'])])
    lines.extend(['## Direct relevance by system',''])
    table(['ID','Profile','Direct','Other','Total'],[(j,names[j-1],sum(v),4000-sum(v),4000) for j,v in a['counts'].items()])
    return '\n'.join(lines)

def render(a,path):
    parts=['''<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Standards Advisor | Live assessment</title><style>
body{max-width:1350px;margin:auto;padding:2vw;font:16px/1.6 system-ui;color:#19304a;background:#f8fafb}
header{background:#112b49;color:white;border-top:6px solid #2bbba0;padding:3%}h1{font-size:clamp(26px,4vw,54px);line-height:1.1}
h2{margin-top:2em}h3,p{max-width:92ch}small{letter-spacing:.12em;color:#a9eee6}
a{color:#006563}summary{font-weight:bold;cursor:pointer;padding:.8em 0}details{border-bottom:1px solid #c3d2d9}
nav{display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:.5em;font-size:14px}
table{border-collapse:separate;border-spacing:0;background:white;width:100%;font-size:14px}
th,td{text-align:left;padding:.32em .44em;border-bottom:1px solid #e6ebef}
th{position:sticky;top:0;background:#163e5a;color:white;z-index:2}
tr:hover td{background:#dfeff7}tr:hover td.y{background:#006d68}
.wrap{overflow:auto;max-height:72vh;margin-bottom:1em}
.grid th:nth-child(n+4){writing-mode:vertical-rl;padding:.65em .38em;font-size:11px}
.grid td:nth-child(n+4){text-align:center;color:#92a5af;font:12px monospace}
.grid td.y{color:white;background:#0a827a;border-right:1px solid white}
.grid td:first-child,.grid th:first-child{position:sticky;left:0;min-width:190px;max-width:220px}
.grid td:first-child{background:#edf3f6;z-index:1}.grid th:first-child{z-index:3}
.key{padding:1em;background:#ddf4ef}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px}
</style><body id="top"><header><small>STANDARDS ADVISOR / LIVE ASSESSMENT</small>
<h1>256,000 mode decisions</h1>64 system profiles · 32 operating modes · 125 controls</header>
<p class="key">මෙහි මැනෙන්නේ එක් එක් mode එකේ වැඩට control එක සෘජුව අදාළද යන්නයි. මෙය software implementation එකක් හෝ production approval එකක් නොවේ.</p>
<p><a href="#checks">Checks</a>　<a href="#repeat">Repeatability</a>　<a href="#systems">Explore 64 systems</a></p>''']
    add=parts.append
    e=lambda x:escape(str(x))
    def table(headers,records):
        add('<div class="wrap"><table><tr>'+''.join(f'<th>{e(h)}</th>' for h in headers)+'</tr>')
        for row in records:add('<tr>'+''.join(f'<td>{e(v)}</td>' for v in row)+'</tr>')
        add('</table></div>')
    for line in a['narrative']:add('<p>'+e(line)+'</p>')
    add('<h2 id="checks">Targeted checks</h2>')
    table(['Check','Total','Deviations'],[(k,n,sum(f[0]==k for f in a['failures'])) for k,n in a['checks'].items()])
    if a['failures']:table(['Check','Case','ID','Expected','Observed'],a['failures'])
    add('<h2 id="repeat">What changed on a second run</h2><p>Only differences are shown. F means full coverage and P means partial coverage.</p>')
    table(['Case','ID','Priority','Timing','Coverage','Modes with changed relevance'],
          [(j,c,controls[c][3],labels[s]+' → '+labels[t],p+' → '+q,', '.join(changed)) for j,c,s,t,p,q,changed in a['changes']])
    add('<h2>Mode totals</h2>')
    table(['Mode','Direct','Other','Total'],[(m,n,8000-n,8000) for m,n in zip(modes,a['per_mode'])])
    add('<h2 id="systems">Explore 64 systems</h2><nav>')
    for j in cases:add(f'<a href="#s{j}">{j:02} · {e(names[j-1])}</a>')
    add('</nav>')
    for j in cases:
        add(f'<section id="s{j}"><h2>{j:02} · {e(names[j-1])}</h2><p>{e(briefs[j-1][3:])}</p>')
        for line in a['notes'][j,'main']:add('<p>'+e(line)+'</p>')
        add(f'<p class="key">{sum(a["counts"][j]):,} / 4,000 direct. Green 1 means direct. A gray dot means indirect, deferred or outside this mode. Timing applies to the project.</p>')
        add('<details><summary>Open the 125 × 32 decision matrix</summary><div class="wrap"><table class="grid"><tr><th>Control</th><th>Scope</th><th>Coverage</th>')
        add(''.join('<th>'+m+'</th>' for m in modes)+'</tr>')
        for c in ids:
            s,p,b=a['primary'][j][c]
            add(f'<tr><td>{c} · {e(controls[c][0])}</td><td>{labels[s]}</td><td>{"Full" if p=="F" else "Partial"}</td>'+
                ''.join('<td class="y">1</td>' if x=='1' else '<td>·</td>' for x in b)+'</tr>')
        add('</table></div></details>')
        for run in (['main','repeat'] if j in repeats else ['main']):
            for batch in a['data']['runs'][f'{run}-{j:02}']:
                add('<details><summary>Agent response · '+run+'</summary><pre>'+e(batch['answer'])+'</pre></details>')
        add('<a href="#systems">System index</a> · <a href="#top">Summary</a></section>')
    add('</body></html>')
    html='\n'.join(parts)
    require(html.count('<td class="y">')==a['total'] and html.count('<td>·</td>')==256000-a['total'],'HTML count')
    path.write_text(html)

if __name__=='__main__':
    import argparse
    parser=argparse.ArgumentParser()
    parser.add_argument('--collect',type=Path)
    parser.add_argument('--html',type=Path)
    args=parser.parse_args()
    data=collect(args.collect) if args.collect else json.loads(archive.read_text())
    report=evaluate(data)
    md=markdown(report)
    if args.collect:
        archive.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
        (HERE/'results.md').write_text(md)
    else:
        require((HERE/'results.md').read_text()==md,'Report differs from evidence')
    if args.html:render(report,args.html)
    print(*report['narrative'],sep='\n')
