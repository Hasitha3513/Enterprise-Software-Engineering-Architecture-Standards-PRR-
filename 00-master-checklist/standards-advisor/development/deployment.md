# DEPLOY · Authorized release or recovery

1. Confirm the request authorizes execution for the actual environment and immutable candidate. Check target identity without revealing credentials. Deployment plans and PRR verdicts alone confer no permission.
2. For promotion apply [S13.04](../../../13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md). Review scope, evidence for this revision, exceptions, owner approval and rollout limits. Record the outcome with “N038 last, excluded from inputs”. HOLD blocks promotion. A conditional release stays within its valid approved limits.
3. Verify compatible schema, healthy baseline, known good artifact, rollback authority, observation window and stop signals. Use the target's trusted release mechanism. Observe each permitted stage before advancing. Keep time, revision, environment and redacted results.
4. On a stop signal pause promotion. Perform rollback only with authority for the action and target. An authorized rollback can restore a known good version even when the new candidate is on HOLD. Verify compatibility and recovery before proceeding. Escalate unsafe reversals.
5. Confirm health, a representative authorized journey, error rate and data reconciliation after release or rollback. Record residual incidents and reopen affected controls. Distinguish a queued rollout from observed completion.

**Controls** · N021, N023, N035, N036, N037, N038, N039, N040
