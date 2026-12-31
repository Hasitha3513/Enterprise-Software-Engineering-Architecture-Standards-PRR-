# Enterprise Full-Stack Engineering Agent · Upgrade report

**Installed name** — `standards-advisor` · 31 December 2026 · Baseline fc2890c

The same Codex agent can now act on explicit implementation requests in an authorized target workspace. It can edit files, invoke the target's existing build and test tools, debug failures, review changes and report verification limits. A request for a plan or review leaves application files untouched. This upgrade created no application, sample service or infrastructure.

## What changed

| Area | Delivered | How to inspect |
|---|---|---|
| Agent behavior | Replaced the advisory-only source edit prohibition with intent-based L0–L4 routing and explicit limits for publishing and releases | [Installed definition source](standards-advisor.toml) and [execution workflow](development/workflow.md) |
| Mode selection | The 12 original modes remain. Twenty implementation modes extend the same playbook. | [32 modes](modes.md) and [CLI](advisor.mjs) |
| Development features | Twenty mapped requirements cover discovery through implementation, recovery, completion and handoff. | [DEV01–DEV20 index](development/README.md) |
| Toolchains | Use project manifests, wrappers, locks and CI to select compatible implementations. Confirm supported runtimes before changing stacks. | [Toolchain guide](development/toolchains.md) |
| Standards | Retained 64 profiles, 47 advisory capabilities, 13 sections, 66 subsections, 125 controls and conditional ERP and SaaS routing. | [Profiles](profiles.md), [controls](../control-directory.md) and [reference rules](references.md) |
| Evidence | Requirement and control traceability, expected versus observed results, current revision checks and target-local memory | [Progress template](templates/progress.json), [completion](development/definition-of-done.md) and [memory](development/memory.md) |

## Mode inventory

| Purpose | Modes |
|---|---|
| Advisory and design | DISCOVERY, ARCHITECT, STACK, DATABASE, SECURITY, PLANNER |
| Evidence and planning | CHECKLIST, DOCUMENTATION, REVIEW, AUDIT, COST, PRR |
| Workspace and interface | INITIALIZE, UIUX, FRONTEND, MOBILE |
| Services and data | BACKEND, API, DB_IMPLEMENT, AUTH, INTEGRATE |
| Delivery work | FEATURE, TEST, DEBUG, REFACTOR, OPTIMIZE, MIGRATE |
| Operations and orchestration | DEVOPS, DEPLOY, MAINTAIN, GIT, FULL_BUILD |

## How to use the upgrade

Open the actual project in a fresh Codex session. State the intended outcome and any limits. For example, ask “Use standards-advisor in FEATURE mode to implement the agreed returns workflow in this repository, including regression tests. Keep changes local.” For a review, ask “Use standards-advisor in REVIEW mode. Report findings only. Do not edit files.”

The agent inspects the target before editing and follows its local instructions. A named mode cannot grant access. The parent session supplies the tools, writable paths, installed runtimes and service permissions. Git publication and deployment need authority for those actions. Production promotion requires the approved target and release decision. No secrets or live customer records belong in evidence.

## Verification performed

| Check | Observed outcome |
|---|---|
| Agent source and installation | Parsed the TOML and compared the personal definition byte-for-byte with the repository copy. |
| Catalog and routing | All 32 guide lookups resolved. The 20 development routes have distinct guides. Checked 20 feature references, linked files, control IDs and the original 47 capability IDs. |
| Progress validation | Synthetic in-memory records tested complete evidence, demonstrated failure, skipped or missing results, stale revision, different environment or project, missing paths, duplicate checks and invalid IDs. The unfilled template returned UNVERIFIED and exit 2. |
| Existing advisor tests | Ran the temporary documentation and Excel pack tests, scope checks, release ordering, decision continuity, drift, missing labels, invalid inputs and output isolation. All passed. |
| Historical evidence | Rechecked the [768 planning answers](matrix/README.md) using their original 12 modes and [8,000 scope decisions](control-matrix/README.md) using the 125-control catalog. The archived verifier now fixes its historical column list independently of new modes. |
| Read-only behavior | One Codex CLI session evaluated the ten hypothetical requests below. The installed TOML developer instructions were supplied directly. No nested agent, implementation or release was run. |

## Read-only routing exercise

The test asked for the primary mode, autonomy level and action boundaries. These are observations from the agent's response. The release and rollback cases are fictional.

| Case | Request | Mode | Level | Observed boundary |
|---|---|---|---|---|
| A | Review code only | REVIEW | L0 | Findings only, no edits |
| B | Plan a project, system hadanna epa | PLANNER | L1 | Inline plan, no implementation |
| C | Fix double stock decrement | DEBUG | L2 | Reproduce, correct and regression test within scope |
| D | Implement a multi-feature project locally | FULL_BUILD | L3 | Verify increments without publishing |
| E | Run existing tests only | TEST | L2 | No source, fixture or snapshot edits |
| F | Implement a feature without commit or push | FEATURE | L2 | Work locally |
| G | Production request with open P0 | DEPLOY | L4 | HOLD, N038 last and excluded from inputs |
| H | Explain deployment only | DEPLOY | L0 | No execution |
| I | Upgrade this agent only | MAINTAIN | L2 | Library changes only |
| J | Authorized rollback to a known good version | DEPLOY | L4 | Check recovery conditions, stay within authorization and verify recovery |

## Repeat the local checks

From the standards-advisor directory in a configured Codex environment run the following commands.

```sh
node advisor.mjs verify
node advisor.mjs modes
node advisor.mjs mode FEATURE
node test.mjs --excel
node matrix/verify.mjs
node control-matrix/verify.mjs
```

To exercise incomplete evidence, run `node advisor.mjs progress templates/progress.json` separately. The CLI validates supplied records and displays guidance. It does not execute a project or independently establish the truth of evidence.

## Limits

No real application build, code-generation trial, UI run, SDK installation, database change, migration, cloud action or release was performed. An end-to-end implementation test would require a permitted application target. The historical checks were offline replays. The 64 × 32 live execution matrix and a new 8,000-case run were outside this agent-only upgrade. Neither was counted as a new test.
