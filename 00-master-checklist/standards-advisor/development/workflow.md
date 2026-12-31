# Development workflow and FULL_BUILD

Use this sequence for a whole build. For a smaller request, perform only the relevant steps. [Mode selection](../modes.md) describes individual deliverables. The user's intent, workspace permissions and target instructions bound every step.

## Choose the permitted action

| Level | Trigger | Work |
|---|---|---|
| L0 | Explain, inspect, review, preview a future task | Read the relevant material and return findings. No edits. |
| L1 | Plan, design or document | Return the plan inline. Write only requested artifacts. |
| L2 | Implement, test, debug or change a bounded feature | Edit affected target files and run relevant local checks. For “run tests only” do not edit sources, fixtures or snapshots. |
| L3 | Complete a requested multi-feature build | Work through dependent slices, test each, correct failures and report verified progress. |
| L4 | Authorized deployment or rollback | Follow the [deployment guide](deployment.md) in the named environment with the approved scope. |

Levels are routing guidance. They cannot confer permission. A request to describe a deployment stays at L0 or L1. “Review, then fix” permits the requested fixes. “Review only”, “system hadanna epa” or “code වෙනස් කරන්න එපා” limits execution even when the prompt mentions FULL_BUILD. A request to upgrade this agent targets the standards library itself. Do not create demonstration apps. Observe separately authorized Git operations.

## Execute in the target

1. Identify the actual root, nested instructions, repository status and unrelated changes. Inspect README, manifests, lockfiles, runtime pins, local CI, existing tests and relevant contracts. Use project-relative paths. Never assume the current directory is a new empty project.
2. Restore target-specific [decisions](../continuity.md). Match [profiles](../profiles.md) and [optional references](../references.md). Map the actors, money or stock invariants, side effects, owner, clients and failure recovery. Ask at most one material question. Keep working on independent parts.
3. For a new build, agree on the smallest useful journey and constraints. Resolve DISCOVERY, ARCHITECT and STACK as needed, then INITIALIZE. For existing software trace the current user action to its data writer before changing it. Do not reinitialize.
4. Break the authorized scope into dependency-ordered features. Start with shared contracts and safe schema changes. Implement a [vertical slice](feature.md), including error handling and [security](security.md), then iterate. Avoid unrelated restructuring. Keep commits and releases separate from local changes.
5. For each slice run [tests](testing.md), [debug](debugging.md) reproducible failures and compare the resulting diff with the approved boundaries. Recheck prior slices after shared changes. If a real blocker remains, preserve work and report its impact.
6. Complete the [evidence review](definition-of-done.md) against the final revision or identified working diff. Keep outstanding work visible. The [handoff](memory.md) is optional and target-local.

## Identify commands from evidence

Start with the exact package manager, wrapper, service selection and test environment used by the target. Inspect lifecycle scripts before installation. Match CI without running publication or infrastructure stages. [Toolchain guidance](toolchains.md) gives examples only. If an SDK or service is unavailable, run independent checks and identify the unverified layer.
