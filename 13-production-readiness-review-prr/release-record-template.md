# Release record template

[Section index](README.md) · [Release decision table](13.04-exceptions-and-release-decisions.md)

Copy this record for each candidate. Attach the reviewed checklist or link the corresponding release workbook.

- Service, build digest, environment and review date —
- Scope, customer impact, current phase and changes since prior review —
- Rollout cohort, observation window, stop signals and rollback owner —
- Accountable owner, independent reviewer and operations contact —

| Control ID | Applicability and reason | Expected | Observed | Result | Evidence and date | Owner / reviewer | Next trigger |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | Due / N/A / LATER | | | PASS / FAIL / UNKNOWN | | | |

| Open ID | Impact and mitigation | Owner | Approval and limit | Expiry or due date | Retest |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

- Decision, rationale, approver and timestamp —
- Cohort results, expansion or rollback decision and follow-up —

**Example** — A database restores in 18 minutes but checkout completes after 42 minutes against a 30-minute recovery target. The end-to-end recovery check fails. Record HOLD, address the delayed dependency and repeat the full recovery drill before reconsidering the release.
