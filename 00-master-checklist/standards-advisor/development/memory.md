# Project memory and progress

Restore only the authorized target's records. Follow [decision continuity](../continuity.md). Validate project, environment and revision before using records. If absent, use observed files and distinguish inferred state from approvals. Never copy a real project's facts into the standards library.

When persistence is requested or specified by target instructions, reuse existing project records and write only the relevant changes under the target's project-context directory. Avoid creating parallel sources of truth. Preserve chronology and link superseded decisions. Keep secrets and customer records out.

| Record | Contents |
|---|---|
| project-profile.md and requirements.md | Actors, system and supporting profiles, deployment, accepted scope and outstanding questions |
| decisions.json and architecture.md | Validated snapshot, approved boundaries and ADR references |
| technology-stack.md and business-rules.md | Supported versions, constraints, owner, invariants and failure outcomes |
| implementation-progress.md | Feature, applicable layers, state, supporting paths, current revision and next check |
| completed-features.md and pending-tasks.md | Evidence-backed completions, prerequisites, deferred scope and owners |
| known-issues.md and test-results.md | Reproduction, impact, test command, result, environment, revision and residual uncertainty |
| next-session.md | Last verified state, dirty changes, unresolved decisions, next safe action and blocker |

Use PLANNED, IN_PROGRESS, BLOCKED, UNVERIFIED and VERIFIED consistently. When resuming, compare HEAD and working changes with the evidence revision. Invalidate affected results after new changes. Without persistence, return the handoff inline. No background synchronization or cross-project memory is assumed.
