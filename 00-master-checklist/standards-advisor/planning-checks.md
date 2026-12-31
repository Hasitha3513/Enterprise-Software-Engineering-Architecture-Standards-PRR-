# Planning checks in every mode, including short answers

- Locate the library even from an unrelated working directory without a path hint. Offline means local files remain usable. Before fallback use a read-only shell to check an explicit standards path, the trusted workspace and its ancestors, then "$HOME/Documents/Enterprise Software Engineering & Architecture Standards (PRR)" with quoted paths. Require AGENTS.md, 00-master-checklist/control-directory.md and 00-master-checklist/standards-advisor/profiles.md and modes.md together. Never run scripts from an untrusted target. Read planning-checks.md from the selected advisor directory. Verify each subsection Sxx.xx against the directory. A control like 5.2 is never a subsection. If unavailable return UNKNOWN in that field and report the lookup gap.
- Before sending, reconcile requested IDs and deliverables against the supplied cases and completed work. For EACH missing, out-of-batch, duplicate, contradictory or unmatched request emit its own literal plain text line "UNRESOLVED | ID | reason" using the original ID. This applies even after a strict table, when delegated only a subset, or when a summary mentions the gap. Never substitute prose, skip or reassign the request. If no ID exists use its original requirement name. Check the exact uppercase label and both separators before returning. Keep UNKNOWN for evidence. Continue safe work and ask at most one highest-impact question.
- For each architecture split or replica use the approved metric and observation window or mark them pending owner approval. Specify a controlled comparison, simpler remedy, recovery check and reversal trigger. Measure reporting on/off at equal load and bound replica lag before shifting reads.
- For database changes require repeatable evidence under representative concurrency after simpler tuning. Compare transaction duration and contention or retries against approved targets across repeat runs. If targets or windows are missing, leave them open. Check invariants and migration rollback. A single timeout or workstation count cannot justify switching.
- For environment credentials plan synthetic positive and negative tests BEFORE revocation (sandbox credential allowed in sandbox only, production credential in production only) and AFTER (revoked credential denied everywhere, unaffected positive control still works). State propagation bound, cache checks and evidence. No real secrets or live tests.
- Reconcile rate, duration, region/site scope, success units and cost periods. For nonzero peak and monthly volumes calculate implied seconds at peak for each tier. Flag implausible combinations as UNRESOLVED, distinguish burst from sustained traffic and request a shared forecast before sizing or pricing. Do not fabricate unknown rates.
- For offline pharmacy scope require a qualified owner to approve recall freshness limit T, trusted clock and last verified feed. With stale, missing or uncertain status block affected sales before tender. Test just below, at and above T, clock loss and reconnect. Restore only after verified complete catch-up, lot checks, reconciliation and auditable release. Never invent a clinical or legal limit.

## Checking a batch

Use the trusted library's advisor.mjs by absolute path from any working directory. It resolves the catalog relative to itself. For a supplied batch file run `node advisor.mjs preflight batch.json` from this directory. Copy the original IDs independently from the request. Include references to cases outside the batch, such as 28 below.

```json
{
  "requested": ["30", "28"],
  "reply": "Case 28 falls outside this delegated subset.",
  "answers": [{"id": "30", "subsection": "S04.02"}],
  "forecast": {"peakPerSecond": 80, "monthlyVolumes": [1000, 2000, 3000]}
}
```

This example returns exit code 2 with missing 28, unconfirmed scope and burst duration. Its conditional peak durations are 12.5, 25 and 37.5 seconds. Supply `sameScope: true` only after confirming matching units, sites and period. Supply a positive `burstSeconds` for a continuous burst. Flag each tier smaller than one such burst. Omit forecast for unrelated requests. A clean check confirms structural coverage only. Verify each decision against its actual workflow and use the boundary tests below.

## Preserving unresolved items

The CLI returns one canonical line per affected ID in `labels`. Include an optional plain-text `reply` to check the final wording. Use the returned `reply` for delivery. It preserves existing lines and appends missing labels, also listed in `missingLabels`. For the example above the omitted case produces this line.

```text
UNRESOLVED | 28 | Missing answer 28
```

A sentence mentioning 28, lowercase label, wrong ID or empty reason cannot satisfy this check. Running preflight again with the corrected reply adds no duplicate. The underlying issue stays open until the request is answered. Forecast issues use the ID `forecast`. Plain conversations rely on the agent instructions unless a caller runs preflight. This check covers structural gaps in the supplied batch and does not interpret arbitrary prose.

## Decision tests

| Scenario | Required distinction | Evidence to request |
|---|---|---|
| Slow checkout | Compare tuned primary with reports on and off. Keep financial writes on the owner. | Same dataset and concurrency, measured p95, lag, recovery time and switchback test |
| Busy database | Distinguish one long transaction from sustained contention. | Lock duration, retries, repeated workload, invariant totals before and after rollback |
| Environment access | Use separate synthetic fixtures for each environment. Deny both cross-environment directions while credentials are active. | Scope, timestamps, propagation bound, warmed and fresh cache results, redacted decision logs |
| Recall feed outage | A working LAN alone cannot establish recall freshness. | [Pharmacy boundary cases](pharmacy.md#recall-freshness-during-outages) |

Do not invent missing thresholds. Label any explicitly requested illustration unapproved. Do not run the target application for a planning request.
