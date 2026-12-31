# S02 · Application & API Engineering

[Master index](../README.md) · [Excel checklist](../00-master-checklist/Enterprise_Engineering_Master_Checklist.xlsx) · [Release decision](../13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md)

Review each exposed interface and any asynchronous work it starts. Select protocol-specific checks by interface.

**Suggested reviewers** — API and backend maintainers

| Subsection | Control IDs | Checks |
| --- | --- | ---: |
| [S02.01 · API contracts and documentation](02.01-api-contracts-and-documentation.md) | 2.1, 2.3, 2.4, N003 | 4 |
| [S02.02 · Compatibility and retirement](02.02-compatibility-and-retirement.md) | 2.2 | 1 |
| [S02.03 · Input boundaries](02.03-input-boundaries.md) | 4.2 | 1 |
| [S02.04 · Idempotency and side effects](02.04-idempotency-and-side-effects.md) | 4.3 | 1 |
| [S02.05 · Background processing](02.05-background-processing.md) | 6.2, N004 | 2 |

[Section 01](../01-architecture-and-system-design/README.md) · [Section 03](../03-security-and-privacy/README.md)
