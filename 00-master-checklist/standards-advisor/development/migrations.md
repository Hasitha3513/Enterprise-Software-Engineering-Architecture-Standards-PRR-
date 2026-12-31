# MIGRATE · Reversible transitions

- Inventory affected readers, writers, data owners, retention rules and compatibility guarantees. Define source and destination, mapping, transformation, validation totals, permitted downtime and failure point. Identify irreversible transformations before editing.
- Add compatible structures first. Deploy compatible readers and writers. Backfill in bounded restartable batches using checkpoints and stable identifiers. Compare counts, key relationships, business totals and samples. Prevent old writers from reintroducing stale data.
- Rehearse an interrupted run, retry, rollback and restoration on an isolated copy. A down migration alone cannot restore removed information. Keep explicit recovery steps and reconciliation for writes after the checkpoint.
- Shared cutovers, destructive changes or live data movement need authorization for the specific operation, verified target and recovery evidence. Stop on divergence. Remove legacy paths only after adoption and the agreed recovery window. Never use a production database as a test fixture.

**Controls** · 5.4, 5.5, N009, 10.4, N023, N032
