# Definition of done and completion report

1. Reconcile each requested outcome with an actor, acceptance rule and relevant [control IDs](../../control-directory.md). For a change, record the actual paths responsible for the behavior, including contracts, configuration and migrations.
2. Confirm that implementation and authorization preserve invariants and approved architecture. Check compatible data changes, accessible UI states, failure recovery and operations as applicable. Name an owner or reason for any unresolved requirement.
3. Record each required check with the expected outcome, command or manual procedure, actual outcome, target environment, revision or working-diff identifier and sanitized evidence reference. Include the relevant build and regression checks. Explicitly explain omitted layers.
4. A demonstrated failure blocks completion. Missing, skipped, stale or wrong-environment evidence is UNKNOWN. Never infer PASS from generated code, a coverage percentage or a proposed test. Require verified evidence for all applicable acceptance criteria. A completed feature does not authorize release.
5. Review final status and diff for unintended files, credentials and user work. Document changed interfaces, migration steps, support impact and recovery. Report only actions that actually occurred.

## Completion report

- State delivered behavior, affected layers and changed paths.
- Connect requirement IDs to controls, tests, expected and observed results, revision and evidence.
- Separate passed, failed, skipped and unverified work. Include remaining risk, responsible owner and next action.
- Identify any Git or release operation and verified destination. Do not imply a commit, push or deployment from a local build.

## Optional evidence validation

Run `node advisor.mjs progress record.json reviewed-ledger.json`. Start with the [incomplete record](../templates/progress.json). Provide the ledger separately from a trusted runner after an independent review of the underlying evidence. Each ledger entry mirrors a result and records the reviewer and run identifier. See [validation details](../safeguards.md).

An uncorroborated PASS is UNKNOWN. A current supported FAIL blocks completion. A successful exact match checks the two supplied records only. Inspect the artifacts and provenance separately. Exit 2 means work remains. Malformed records are rejected. This command cannot authorize a release.
