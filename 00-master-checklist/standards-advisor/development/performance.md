# OPTIMIZE · Evidence-led changes

- Record workload, dataset, environment, warmup, duration, concurrency and success criteria. Capture latency distributions, throughput, error rate, resource use and contention. Compare against an approved target or label a proposal.
- Locate the dominant cost with relevant profiling, query plans, rendering traces or queue timing. Correct it with a bounded change. Prefer fewer calls, smaller results, stable rendering or shorter transactions before new infrastructure.
- Compare matched runs before and after. Verify data correctness, isolation, freshness, memory use, resource cost and overload recovery. Follow the [planning checks](../planning-checks.md) for replica or migration proposals.
- Reject regressions or revert only the agent's own changes safely. Report uncertainty and sample size. No speedup claim without measured comparable results.

**Controls** · 5.3, N010, N012, 7.5, 9.4, N027
