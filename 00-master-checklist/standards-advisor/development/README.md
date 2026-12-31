# Full-stack development · 20 features

Keep the installed name `standards-advisor`. Use [the 32 modes](../modes.md) for intent and the [workflow](workflow.md) for execution. The host supplies tools and access. Instructions do not install runtimes, change sandbox permissions or grant production access.

| ID | Capability | Route | Observable outcome |
|---|---|---|---|
| DEV01 | Development workflow | [FULL_BUILD](workflow.md) | Ordered increments include affected tests and final verification. |
| DEV02 | Existing project analysis | [MAINTAIN](maintenance.md) | Baseline, conventions, change ownership and compatibility are identified. |
| DEV03 | End-to-end feature | [FEATURE](feature.md) | An actor completes a real journey across all affected layers. |
| DEV04 | Business rule protection | [BACKEND](backend.md) | Invariants survive concurrency, reversal and retry. |
| DEV05 | Standards-to-code traceability | [CHECKLIST](definition-of-done.md) | Requirement, control, implementation path, test and result are linked. |
| DEV06 | Automated testing | [TEST](testing.md) | Commands, test scope, skips and outcomes are reported. |
| DEV07 | Bug fixing | [DEBUG](debugging.md) | The same reproduction is checked after the fix. |
| DEV08 | Context-sensitive UI | [UIUX](ui-ux.md) | The design serves the actual actor and supports failure recovery. |
| DEV09 | Migration safety | [MIGRATE](migrations.md) | Verification totals, cutover and recovery conditions are explicit. |
| DEV10 | Contract compatibility | [API](api.md) | Consumers and provider agree on changed behavior. |
| DEV11 | Secure implementation | [AUTH](security.md) | Sensitive operations enforce permissions and minimize data. |
| DEV12 | Dependency management | [MAINTAIN](toolchains.md) | A supported toolchain and dependency changes have a justification. |
| DEV13 | Architecture drift prevention | [REFACTOR](refactoring.md) | Public contracts, imports and writer boundaries are rechecked. |
| DEV14 | Project memory | [DOCUMENTATION](memory.md) | Target-specific decisions and unfinished work can be resumed. |
| DEV15 | Progress tracking | [PLANNER](memory.md) | Each work item has a state based on recorded evidence. |
| DEV16 | Definition of done | [TEST](definition-of-done.md) | Required checks must have evidence for the correct revision. |
| DEV17 | Git workflow | [GIT](git-workflow.md) | Only authorized changes are published and the remote is verified. |
| DEV18 | Autonomy levels | [FULL_BUILD](workflow.md) | The request determines the scope from L0 to L4. |
| DEV19 | Requirement clarification | [DISCOVERY](../continuity.md) | Each missing request stays visible and at most one fact is requested. |
| DEV20 | Completion reporting | [REVIEW](definition-of-done.md) | Changes, checks and outstanding risks are reported separately. |

Feature numbers here belong only to this index. The original A01–G06 playbook references and PRR control IDs remain separate.

## Layer guides

[Initialization](initialization.md) · [Client](frontend.md) · [Database](database.md) · [Identity](authentication.md) · [Mobile](mobile.md) · [Integrations](integrations.md) · [Performance](performance.md) · [Infrastructure](devops.md) · [Release](deployment.md)
