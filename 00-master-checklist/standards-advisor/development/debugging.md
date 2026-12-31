# DEBUG · Reproduction and correction

- Record the symptom, expected behavior, smallest failing input, revision and environment. Use sanitized traces and isolate the failing boundary. Verify reproduction before assigning a cause.
- Compare recent changes and the stable contract. Vary one factor at a time. For concurrency defects control competing operations and assert the final records. For intermittent failures record frequency across comparable runs.
- Add a failing regression where feasible, correct the cause in the owning layer and rerun under the same conditions. Preserve diagnostics that help operators without exposing sensitive values.
- Check nearby workflows, rebuild affected outputs and inspect the diff. A retry that happens to pass is insufficient. If blocked, report the last reliable observation, next discriminating check and any residual risk.

**Controls** · N002, 9.1, 9.2, 11.1, N022
