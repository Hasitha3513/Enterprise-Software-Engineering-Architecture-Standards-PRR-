# Enterprise Full-Stack Engineering Agent

Use **standards-advisor** in Codex from your target project. Ask for implementation to edit source and run checks using the tools available in that session. Ask for a plan or review to keep application files untouched. The same agent supports Sinhala, Singlish and English.

[Full-stack report](full-stack-report.md) · [Original advisor report](validation-report.md) · [Agent definition](standards-advisor.toml) · [Instructions](../../AGENTS.md) · [64 profiles](profiles.md) · [32 modes and 47 advisory capabilities](modes.md) · [Reference policy](references.md) · [125 controls](../control-directory.md)

See the [expiry date boundary retest](pharmacy-date-retest.md) and the [five-branch pharmacy live retest](pharmacy-simplicity/README.md) for technology neutrality, outage discovery and performance targets.

See the [256,000-decision assessment](assessment/README.md) for the current agent and [scope and evidence safeguards](safeguards.md) for the revised input requirements.

The [64 × 125 applicability report](control-matrix/README.md) covers all 8,000 scope decisions, stack choices and release rehearsals.

See the [64 × 12 live test report](matrix/README.md) for all 768 planning responses, missing-case checks and an offline verifier.

Review the [planning checks and batch validation command](planning-checks.md) and the [64-profile live retest](planning-retest.md) for examples of incomplete requests, decision thresholds and offline policies.

## Full-stack support

Start with the [20 development features](development/README.md), [workflow](development/workflow.md) and [stack-specific guidance](development/toolchains.md). DISCOVERY through PRR retain the original advisory functions. INITIALIZE through FULL_BUILD handle implementation, testing, debugging and maintenance. The agent uses Codex tools within the permissions of the target workspace. An implementation request does not grant release or Git publishing authority. A read-only session remains read-only.

The Node CLI is a local guide and evidence validator. It never interprets a request as permission to operate a target. Use the agent itself for natural language routing and changes. Start a fresh session after installing an updated personal definition.

For a complete project checklist request explicit scope for every ID and set `fullScope` to true in a pack manifest. This validates coverage before export. An explicit CONFIRM is outstanding work. When the stack is unknown, describe the required capabilities first. Leave the engine open until constraints distinguish candidates or the user requests a comparison. Compare storage independently of web frameworks.

## Example requests

> Use standards-advisor in FEATURE mode. මේ project එකේ inventory returns implement කරලා tests run කරන්න. Commit හෝ deploy කරන්න එපා.

> Use standards-advisor to debug the duplicate receipt issue. Reproduce it, fix the cause and rerun the affected suite.

> Use standards-advisor in FULL_BUILD mode to implement the agreed features in this application workspace, verify each slice and report blockers. Keep everything local.

> Use standards-advisor to run existing tests only. Do not edit source, configuration or snapshots.

> Use standards-advisor in DISCOVERY, ARCHITECT and STACK modes. මම branches තුනක් තියෙන supermarket එකකට internal POS එකක් හදනවා. Offline billing ඕනේ. මේක SaaS එකක් නෙවෙයි. මට අවශ්‍ය modules, stock conflicts, files සහ MVP tasks කියන්න.

> Use standards-advisor in DATABASE and SECURITY modes. Review the booking service. Map authoritative writes, competing requests, role restrictions, data flows and a test for the final available room. Include a Mermaid ER diagram.

> Use standards-advisor in PLANNER, COST, DOCUMENTATION and CHECKLIST modes. Build a project-specific planning pack and Excel copy in a fresh review folder for the current project. Include project AGENTS.md, diagrams, traceability, estimates and open decisions. Keep unresolved facts explicit.

> Use standards-advisor in REVIEW, AUDIT and PRR modes. Compare the candidate with accepted ADRs, inspect drift, assess all controls and recommend a release decision with evidence. Do not edit files.

## Setup

Keep this repository at `~/Documents/Enterprise Software Engineering & Architecture Standards (PRR)` or tell the agent the actual standards root. For personal use install [standards-advisor.toml](standards-advisor.toml) in `~/.codex/agents/`. Compare any existing version before replacing it. Start a fresh chat. The repository copy and the personal definition are separate files. After an update verify both copies and the embedded fallback catalog. See [Codex custom agents](https://developers.openai.com/codex/subagents/).

The main [PRR repository](https://github.com/Hasitha3513/Enterprise-Software-Engineering-Architecture-Standards-PRR-) is the reference for all projects. Consult [ERP](https://github.com/Hasitha3513/ERP-Standard) only for relevant workflows. [SaaS](https://github.com/Hasitha3513/SAAS-Standards) is off by default. Reassess it for every project. A single business can have multiple branches and a web application without selling software as a service.

## Agent workflow for requested files

1. Read the project and existing instructions, then the [mode playbook](modes.md). Use [examples/booking.json](examples/booking.json) as a format example only. Replace all fictional content. Never infer approvals or business facts from the example.
2. Prepare a project manifest in an authorized private working area. Write actual recommendations, diagrams, decisions, tests and evidence requirements into the relevant fields. Never paste credentials or identifiable records. Resolve each control once. For a complete review supply a decision for every ID and record outstanding questions explicitly.
3. Run the generator from this directory using an absolute manifest path and a new output directory in the target workspace. For an Excel request use the bundled Codex Node runtime. If unavailable, report what is missing and run the Markdown command separately. Keep the generated AGENTS.md inside the draft until adoption is requested.
4. Inspect the generated artifacts. Verify links, project assumptions, profile selection, cost sources, Mermaid labels, scope totals and any copied approvals. Deliver only requested files. For a workbook-only request assemble in a temporary directory and copy only the verified workbook to a new target. Preserve previous reviews.
5. At the next review, load the last approved context, compare project evidence and report changes since that revision. Preserve the previous snapshot. Carry forward dated decisions and add supersession links. No background monitoring or external storage is required.

### Commands

Use Node.js 22 or newer. Run from this directory. The example paths are relative to your current working directory.

```sh
node advisor.mjs verify
node advisor.mjs profiles
node advisor.mjs modes
node advisor.mjs mode FEATURE
node test.mjs
node advisor.mjs pack examples/booking.json ./review-packs/booking-v1
node advisor.mjs drift examples/booking.json ./review-packs/booking-v1
```

Read the [evidence and scope safeguards](safeguards.md) before creating packs or claiming completion.

For the optional progress check run `node advisor.mjs progress templates/progress.json`. The unfilled example deliberately exits 2. Record project, environment and revision on each result along with requirement, check, procedure, expected, observed, evidence and status. See [completion criteria](development/definition-of-done.md). Planning packs still initialize evidence as UNKNOWN.

The Excel option uses the master workbook and the Codex desktop runtime with @oai/artifact-tool. The following commands target its Linux installation.

```sh
NODE="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
"$NODE" test.mjs --excel
"$NODE" advisor.mjs pack examples/booking.json ./review-packs/booking-v2 --excel
```

### Manifest fields

| Key | Content |
| --- | --- |
| name, brief, profiles | Project name, facts and exact profile names from the profiles command. The first is primary. |
| references | Independent erp and saas objects with a Boolean use flag and a reason. An omitted flag group leaves the source off. This records an advisor decision and performs no network access. |
| fullScope | Set to true for a full assessment. Rejects missing IDs before writing anything. Explicit CONFIRM remains unresolved. N038 is the final Markdown entry. Workbook rows retain source order. |
| scope | Groups with ids as strings, scope, reason, owner for NOW or LATER and a trigger for LATER or N/A. N/A needs fact and source at control and clause level. Drafts mark omitted controls CONFIRM and display the explicit count. Unknown and repeated IDs are rejected. |
| instructions | Project-specific rules, allowed commands, boundaries, forbidden patterns and definition of done in Markdown. |
| documents | Optional Markdown by supported key. Provide original content for each requested deliverable. Mermaid diagrams belong in fenced mermaid blocks. |
| trace | Rows with requirement, module, controls, test, expected and optional evidence. Generated test results start UNKNOWN. |
| memory | Dated Markdown for approved-decisions, technology-constraints, known-risks, current-progress and pending-decisions. The sixth record is the generated project profile. |
| baseline | Reviewed file rules with decision, project-relative path, kind (contains or excludes) and expected literal. Avoid sensitive files. |

Document keys are grouped by destination.

- **Requirements** — requirements, functional, quality, rules. The trace array produces the traceability matrix.
- **Architecture** — architecture, stack, modules, decisions, diagrams.
- **Database and security** — schema, erd, threats, permissions.
- **Planning** — roadmap, milestones, tasks, cost.
- **Readiness** — tests, risks, release, recovery. The complete scope register is always generated.

The generator packages advisor-authored content. It does not infer project facts from JSON, run application code or certify results. The drift command tests literal assertions and prints MATCH, REVIEW or UNKNOWN. Investigate findings against the approved design before reporting architectural violations. The full REVIEW mode also inspects semantic changes that a string check cannot establish.

The Excel copy retains the 125 source rows. Scope decisions appear in column N. NOW and CONFIRM remain Pending, while Later and N/A are excluded from progress. Do not remove unresolved checks to improve the percentage.

## Continuing a review across chats

Start with [decision continuity](continuity.md). For a pharmacy or dispensary use the [pharmacy supplement](pharmacy.md). See the [live retest](pharmacy-retest.md) for a worked example. The advisor uses explicitly supplied project records. It does not silently remember other conversations.

For a new project pack, supply top-level `projectId`, `environment` and `snapshot`. A snapshot has the same projectId and environment, a positive integer revision, a decisions array and an optional openQuestion. For revision 2 and above, also supply `previousSnapshot` with the previous complete object. Previous decisions must be an unchanged prefix. Use an exact stable topic key throughout the project.

Each decision needs id, topic, status (PROPOSED or APPROVED), date (YYYY-MM-DD), owner, source and decision text. Approval adds approver and can resolve a proposal by its ID in `resolves`. A replacement approval requires `supersedes` naming the active decision and a migration explanation. Supply a real approval source before marking an actual project record approved. To check a saved record from this directory run:

```sh
node advisor.mjs resume /path/to/decisions.json PROJECT_ID ENVIRONMENT /path/to/prior.json
```

The optional final path enables the consecutive revision and immutable history checks. Without a prior record, treat freshness as unverified. If the previous and current copies disagree, pause the affected decision. Never use unconfirmed project memory to override a signed ADR. The validator checks record structure, not whether an approval is genuine. It cannot detect a newer snapshot outside the supplied records.

For mixed scope, include a single ID in the scope group. The following example keeps the daily balance in scope and excludes only remote settlement.

```json
{
  "ids": ["21.1"],
  "scope": "NOW",
  "owner": "Finance",
  "reason": "Cash only",
  "clauses": [
    {"name": "Daily balance", "scope": "NOW", "reason": "Cash ledger"},
    {"name": "Gateway settlement", "scope": "N/A", "reason": "No processor", "source": "Finance brief", "fact": "Cash only", "trigger": "Add gateway"}
  ]
}
```

The generator validates the aggregate, keeps one control row and preserves clause notes in both Markdown and Excel. Resolve outstanding clauses before marking the row Done.
