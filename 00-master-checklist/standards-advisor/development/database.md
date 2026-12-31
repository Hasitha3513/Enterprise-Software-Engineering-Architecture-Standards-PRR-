# DB_IMPLEMENT · Persistence changes

- Compare the current schema, migration history and ORM mappings. Resolve the target database explicitly before running anything. Prefer existing migration tooling and inspect generated SQL. Keep credentials out of command output.
- Encode keys, nullability, uniqueness, referential integrity, scale and scope constraints. Define atomic mutations, lock order and conflict handling. Use exact amounts for financial values. Choose indexes using observed query patterns and plans.
- Version changes using [expand and contract](migrations.md). Apply only to an authorized isolated development database for local checks. A shared migration or destructive change has separate consequences.
- Verify migration from the previous schema and from empty state where supported. Compare constraints and indexes. Exercise two concurrent writers, a failed transaction and a duplicate operation. Confirm that restored data remains consistent.

**Controls** · 5.1, 5.2, 5.3, 5.4, 5.5, 10.4
