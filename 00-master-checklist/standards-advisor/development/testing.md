# TEST · Evidence from the current change

- Distinguish “run tests” from “write tests” and “fix failures”. Respect read-only scope. Inspect scripts and environment selection before execution. For code changes add a focused regression or acceptance check. Use isolated synthetic records and deterministic clocks.
- Pick the cheapest check capable of detecting the failure. Unit tests cover business rules. Integration tests cover transactions against a compatible isolated dependency. Contract tests cover consumers. End-to-end tests cover user-visible behavior. Add accessibility, concurrency, performance or recovery checks when exposed.
- Exercise empty, boundary, late, duplicate, unauthorized, interrupted and reversed actions. Assert observable final state and absence of unintended side effects. Clean only owned fixtures. Use isolated services for load tests.
- Run the focused test first, then affected suites, static checks and the relevant build. Capture command, target, revision, exit status, passed, failed and skipped counts when available. An empty suite or missing runner is unverified. Do not skip a failing test or regenerate snapshots solely to pass.
- If failures remain use [DEBUG](debugging.md) within authorized scope. Report pre-existing failures separately when supported by a baseline.

**Controls** · 9.1, 9.2, 9.3, 9.4, N036
