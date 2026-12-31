# Evidence and scope safeguards

Use these checks on proposed answers before including them in deliveries. They operate on supplied records and never execute commands from JSON. Run the examples from this directory.

## 1. Exclusions need a fact

Use `node advisor.mjs scope examples/booking.json` to inspect a draft without generating a pack. For a complete assessment set `fullScope` to true and include every control ID once. Every N/A, including a clause, requires an exclusion fact, its source and a reopening trigger. Confirm that the source actually excludes the capability. If it does not, select CONFIRM and name the open question. An unstated payment boundary in IAM and an unstated isolation boundary in pharmacy both require clarification.

## 2. Reconcile subsequent assessments

Provide stable `projectId` and `environment` on the initial manifest. A pack includes `project-context/scope.json`. Use the prior approved file's contents as `previousScope` in the next manifest. Do not promote an unreviewed draft to a baseline. If a baseline is expected but unavailable, report the gap and withhold approval.

The comparison aligns by control ID. A timing, coverage, clause or exclusion evidence change requires a matching entry in `scopeChanges`. A reorder alone needs no approval. The following entry shows the expected shape for a hypothetical change.

```json
{
  "scopeChanges": {
    "N025": {
      "changedFact": "A payment processor was added to the pilot",
      "source": "Approved pilot revision 2",
      "reviewer": "Finance owner",
      "reason": "Review the new card boundary before enabling payment"
    }
  }
}
```

The pack records accepted changes in `project-context/scope-changes.md`. A missing or unexplained change stops generation. The comparison cannot discover an omitted external baseline. The reviewer must inspect the approval and source.

## 3. Check execution evidence independently

Run `node advisor.mjs progress record.json reviewed-ledger.json`. The second input is a JSON array exported independently from reviewed execution records. Use a trusted source selected by the reviewer. Never copy the claim into a ledger to obtain PASS. Each entry includes these fields.

```json
[
  {
    "project": "EXAMPLE",
    "environment": "local",
    "revision": "working-diff-1",
    "requirement": "R1",
    "check": "replay",
    "procedure": "Replay accepted request and count receipts",
    "expected": "1 receipt",
    "observed": "1 receipt",
    "status": "PASS",
    "evidence": "reviewed-artifact/receipts",
    "reviewer": "QA lead",
    "run": "run-42"
  }
]
```

Require exactly one matching attestation and exact equality of expected and observed strings. For a tolerance or complex predicate, have the runner evaluate the predicate and record the same canonical outcome plus a reference to the raw measurements. A missing ledger, stale context or mismatch leaves a PASS unverified. A supported FAIL remains blocking. Inspect artifacts separately. The validator does not authenticate the ledger, retrieve URLs, resolve arbitrary paths or authorize deployment.

## 4. Preserve actionable notices

Use `preflight` to reconcile request IDs and subsection references. A punctuation-only or placeholder explanation is replaced with a detected reason. An unrelated explanation cannot suppress the generated notice. A specific but unrecognized explanation can remain alongside the canonical reason. Repeated validation does not append another canonical line.

## 5. Keep timing and clause coverage separate

Use scope NOW, CONFIRM, LATER or N/A. The separate coverage field is FULL for whole controls and PARTIAL for clause breakdowns. An explicit field must match the supplied clauses. The JSON register preserves clause details. See the [mixed control example](README.md#continuing-a-review-across-chats) in the pack guide. Timing and coverage are never substitutes for evidence.

## 6. Filter storage options using project constraints

Use `node advisor.mjs storage options.json` or include `storage` in the pack manifest to write `project-context/storage.json`. No engine is preselected.

```json
{
  "allowed": ["Oracle", "MariaDB"],
  "required": ["transactions"],
  "budget": 40,
  "baseline": "Oracle",
  "options": [
    {"name":"MariaDB","licensed":true,"supported":true,"cost":15,"capabilities":["transactions"]},
    {"name":"Oracle","licensed":true,"supported":true,"cost":30,"capabilities":["transactions"]}
  ]
}
```

Use the same currency, period, workload and cost basis. Include only options with verified hosting and team support. An eligible baseline wins. Otherwise at most two qualifying options are returned by cost with a name tie-breaker. An empty list means unresolved constraints. Check measured latency, contention, recovery and migration costs before approving a switch.

## 7. Separate offline authority from managed hardware

Set `offlineAuthority` explicitly for every disconnected workflow. Use `unknown` until the location and duration of authorization are confirmed. For common English offline terms the validator also defaults to unknown. Use the explicit field for all languages.

- Unknown authority requires CONFIRM for the authorization clause of 8.2.
- Cached authority requires NOW. Test expiry, clock loss, stale operations and conflict handling after reconnect.
- Central or suspended operation requires a breakdown with separate authorization and synchronization decisions. Never infer firmware lifecycle from the presence of a cash till.

For a partial 8.2 assessment supply one clause with `key` equal to `authorization` and one with `key` equal to `sync`. N015 remains independent. Apply the same logic to pharmacies, retail and field service.
