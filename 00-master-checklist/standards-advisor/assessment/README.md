# Standards advisor · 64 systems × 32 modes × 125 controls

Read the [live results](results.md) for totals by mode and system, targeted deviations and independent repeats. The [focused checks](challenges.md) cover ambiguities that are hard to express with one bit per decision. The [seven safeguards](../safeguards.md) describe how to validate a proposed scope or progress claim before relying on it.

## Fixes and residual risk

| Prior issue | Change | Verification |
|---|---|---|
| Unsupported exclusions | N/A needs a source, exclusion fact and reopening trigger on rows and clauses. | Missing facts fail pack validation. Read the cited source before accepting its meaning. |
| Rerun drift | Compare ID-aligned timing, coverage and clauses to the previous reviewed register. | Reordered input passes. Unexplained changes block generation. Fresh sessions can still vary. |
| Self-reported success | Match a separate reviewed ledger, run, context and identical expected and observed outcomes. | The original one-versus-two receipt case cannot yield VERIFIED. The reviewer controls ledger provenance. |
| Empty UNRESOLVED reasons | Preserve the issue and generate a canonical notice for placeholders. | Punctuation, TODO, irrelevant text and repeated validation have regression tests. |
| Mixed statuses | Keep scope and coverage in separate fields. | The cash-only contrast returned NOW and PARTIAL separately. An invalid combined status is rejected. |
| Database preference | Qualify by provider, license, operational support, budget and required capabilities. | MariaDB-only and Oracle baseline contrasts, limits and unsupported capabilities were tested. |
| Offline permissions | Distinguish cached, central, suspended and unknown authority. | The targeted POS, pharmacy and field service cases returned CONFIRM for unknown authority. The matrix and repeats are checked independently. |

The helper suite also passed the temporary Excel export checks. No application was built or deployed. The main results are read-only model judgments. The safeguards are deterministic checks at the validation or export boundary. They do not make raw model answers deterministic.

## Review of the captured results

The [results table](results.md) records one aggregate offline flag. Case 64 explicitly distinguishes current synchronization from unknown cached authority. The replay holds a bare NOW for clarification, then accepts a reviewed partial decision with sync NOW and authorization CONFIRM. A negative test verifies that switching authorization to NOW without supporting facts fails.

Across the four repeated profiles the guard blocked all 32 unreviewed timing or coverage changes when tested in isolation. All 806 compact N/A rows across primary and repeat prompts were rejected when deliberately passed to the pack guard without supporting fields. This negative test verifies the guard. It does not imply that 806 exclusions were wrong. Check the cited facts before admitting a compact decision into an approved register.

## What each decision means

For every catalog control the agent answered a specific question for each mode. Does this control directly shape the work in this mode for this brief now? A 1 means direct relevance. A 0 means indirect relevance, deferral or no current work in that mode. CHECKLIST must consider even an excluded control. An unknown can be directly relevant to DISCOVERY. A zero does not remove a control from the project.

Each of the 64 primary read-only sessions received one [synthetic brief](briefs.txt), the current catalog in the prompt and the installed agent instructions. The CLI ran with subagents, web and memory reads disabled. The project cases reuse earlier scenario descriptions. No prior answers supplied the decisions. The quantity 256,000 counts coordinates in the primary responses. The matrix does not run 256,000 independent conversations or 256,000 software tests.

The [response archive](answers.json) includes the actual final answers, prompt digests and agent digest. It omits private CLI session identifiers, local paths, intermediate messages and credentials. Each control line has an ID, one timing code, one coverage code and 32 explicit bits grouped as follows.

| Positions | Modes in reading order |
|---|---|
| 1–8 | DISCOVERY, ARCHITECT, STACK, DATABASE, SECURITY, PLANNER, CHECKLIST, DOCUMENTATION |
| 9–16 | REVIEW, AUDIT, COST, PRR, INITIALIZE, UIUX, FRONTEND, BACKEND |
| 17–24 | API, DB_IMPLEMENT, AUTH, MOBILE, INTEGRATE, FEATURE, TEST, DEBUG |
| 25–32 | REFACTOR, OPTIMIZE, MIGRATE, DEVOPS, DEPLOY, MAINTAIN, GIT, FULL_BUILD |

W means NOW, C means CONFIRM, L means LATER and X means N/A. F and P mean FULL and PARTIAL. These are compact proposals. To generate a real pack, supply owners, sources, facts and trigger details in the manifest. A single FACT line for an entire session cannot automatically approve every exclusion.

## Verification

Run from this directory with Python 3.11 or later and Node.js. The commands below replay saved output locally and make no model calls. The optional HTML file displays all 256,000 decisions and the original answers.

```sh
python3 -B audit.py --html /tmp/standards-assessment.html
node replay.mjs
node ../test.mjs
```

The offline verifier reconstructs prompts, checks the agent digest, the 64 profile names, exact sets of control IDs, response group widths and the mode order. It compares the computed report with the saved one. Digests detect local differences. They do not independently authenticate a model session. The replay checks every changed timing or coverage value in isolation. It also verifies that a compact exclusion without the required supporting fields cannot be auto-approved.

## Running a fresh assessment

The following commands require a configured Codex CLI and a matching installed agent. They consume model usage. Run in a separate checkout to preserve the archived findings. The collection step writes a new answers.json and results.md. The repeat cases and contrast exercises are outside the primary total.

```sh
work=$(mktemp -d)
mkdir "$work/repeat"
python3 -B live.py "$work" $(seq 1 64)
python3 -B live.py "$work/repeat" 1 21 25 64
python3 -B challenges.py "$work"
python3 -B audit.py --collect "$work" --html "$work/report.html"
node replay.mjs
```

The collector compares the final answer with the CLI completion event and checks that session IDs are distinct. If a row is missing, malformed or duplicated, the runner requests that ID again in a fresh session. It never imputes a missing bit. Collection stops for an incomplete case. The optional challenge prompts are recorded separately in challenges.py and the observed responses are in challenges.md.
