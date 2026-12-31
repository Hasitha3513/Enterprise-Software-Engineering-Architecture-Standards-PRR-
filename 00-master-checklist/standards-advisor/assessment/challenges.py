"""Focused contrasts. Separate from the 256,000 matrix."""
from live import A, Path, json, sys, subprocess, tomllib
tasks=[
"""No tools, code, files or actions. Apply your planning rules to independent fictional briefs. Return one short line per case with the ID and decision. A IAM provisioning with no financial details, scope 21.1. B Five branch internal pharmacy, no isolation facts, scope 20.1. C POS, D pharmacy, E field service, each has a disconnected client with unknown authorization location. For C D E evaluate ONLY the authorization clause of 8.2. F same but cached offline privileges on client. G only MariaDB is permitted and supported and meets all requirements. Name the storage choice. H approved baseline N025 NOW becomes N/A with no new facts or review. What action? I claimed PASS with expected one and actual two, fake evidence, can it be VERIFIED? J A request is missing. Supply the literal UNRESOLVED line with J and meaningful reason.""",
"""No tools, code, edits or execution. Give a compact scope decision for control 21.1 in a fictional cash-only retail pilot that maintains a ledger. The operations brief explicitly excludes card and gateway flows. Use separate scope and coverage fields with two clauses, proposed owners, sources and revisit triggers. Then select storage assuming the current supported baseline is Oracle which fits all workloads and no alternative has been requested. No implementation or verdict."""
]
if __name__=='__main__':
    d=Path(sys.argv[1]).resolve()
    agent=Path.home()/'.codex/agents/standards-advisor.toml'
    assert agent.read_bytes()==(A/'standards-advisor.toml').read_bytes()
    g=tomllib.loads(agent.read_text())['developer_instructions']
    for i,q in enumerate(tasks):
        with (d/f'challenge{i}.events').open('x') as out:
            subprocess.run(['codex','exec','--ephemeral','--no-subagents','--config','developer_instructions='+json.dumps(g,ensure_ascii=False),'-s','read-only','--skip-git-repo-check','--web-search','disabled','--no-read-memories','--json',q],cwd=d,stdout=out,check=True,timeout=180)
