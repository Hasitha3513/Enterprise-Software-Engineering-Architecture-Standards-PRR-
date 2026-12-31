# Pharmacy management workflow review

Use this supplement alongside Pharmacy management, POS, WMS and the purchasing boundary from [profiles.md](profiles.md). Confirm the delivery model independently. Do not assume patient records, card processing, custom hardware, multi-tenancy or SaaS. Keep clinical, regulatory and professional decisions with the responsible qualified owner. These are engineering review prompts and synthetic acceptance tests, not dispensing instructions or new control IDs.

## Interview path

For new branch designs, first establish whether checkout must continue during an internet outage. If unspecified, ask only whether the business requires it. A branch count says nothing about outage tolerance. If checkout can pause, keep the online writer and skip offline questions. Only when continued checkout is required, ask about LAN availability, then on a subsequent turn about simultaneous counters if unknown. After topology, work through the allowed offline scope, identity expiry, data freshness policy, prescription scope, tender types and return authority one fact at a time. Skip supplied facts and reorder by risk. If both network paths are already known to fail, address the last-unit constraint before asking anything else.

## Expiry search

Resolve “within 30 days” before fixing the filter. Ask whether today counts unless the brief or an approved rule already specifies it. For branch-local business date D, show both choices when unclear. Including today uses days 0–29. Excluding today uses days 1–30. Days 0–30 inclusive cover 31 dates. For an inclusive date picker use the final included date. For timestamps stop before the start of the next local date. Test days −1, 0, 1, 29, 30 and 31, month and year changes, leap day and branch midnight. Preserve branch authorization and keep search visibility separate from dispensing eligibility.

## Inventory authority

For each branch, product and lot keep one authoritative stock writer or an explicitly partitioned set of non-overlapping rights. Preserve the chosen design across sessions. A branch ledger with a central reporting replica and a central ledger with preallocated offline rights are alternative designs. Select one and explain its limitations. Avoid a second writer for the same stock when a WAN fails. Under a total partition, two independent tills cannot both retain unrestricted sale rights to the final unit and also guarantee no oversell. Fail closed before tender for unreserved stock. If an exclusive right exists, durably consume it at most once and reconcile it before reassignment. Never infer release from timeout alone. Distinguish two sale IDs from replay of one ID.

Walk dispatch, in-transit, partial receipt, discrepancy and cancellation states. Remove dispatched units from source availability. Only acknowledged units enter destination availability. Reconcile physical counts, reserved stock, blocked stock and in-transit inventory separately. Require attributable adjustments and show who investigates mismatches. Test with delayed or reordered acknowledgements.

## Domain probes and proposed evidence

| Workflow | Controls to consult | Test and observed record to request |
| --- | --- | --- |
| Pack conversion | 5.1, 5.2 | Track versioned box, strip and base-unit factors. Receive 2 boxes of 10 strips of 10 units. Sell 1 strip and 3 units. Expect 187 base units and stable historical conversion after a pack change. |
| Lot eligibility and near-expiry | 1.3, 5.2, 11.4 | With synthetic dates check earliest eligible expiry, near-expiry warnings, blocked, expired and recalled lots. Test a stale recall feed and clock uncertainty against an owner-approved freshness policy. Record rejection without posting a sale when eligibility cannot be established. |
| Prescription lifecycle, if applicable | 3.2, N007, 11.4 | Test required approval, cancellation and duplicate use against verified local rules. Use synthetic references. Verify that denied access leaves no private payload in logs. |
| Restricted items and approval matrix | 3.2, 11.4, 12.1 | Ask the qualified owner which actions and roles are permitted, including offline. Test cashier, pharmacist, supervisor and auditor boundaries. Block unverified restricted actions pending confirmation. |
| Supplier receipts and bonuses | 4.3, 5.1, 5.2 | Keep paid quantity, free quantity and cost basis distinct. Replay a receipt for 10 paid plus 2 free. Expect 12 units once and a payable for 10 at the agreed unit price. |
| Returns and credit notes | 21.1, 21.2, 11.4 | Separate refund, quarantine, authorized disposition and supplier credit. Replay a partial return. No double credit or automatic return to sellable inventory. |
| Stocktaking and adjustments | 5.2, 11.4 | Race a count with a sale. Reconcile movements since the count cutoff and preserve the variance, reason and independent approval where required. |
| Inter-branch transfers | 4.3, 5.2, N002 | Dispatch 10, receive 8 twice. Credit 8 once, keep 2 disputed or in transit, and reconcile the dispatch ID at both sites. |
| Offline reconciliation | 4.3, 5.2, N002, 10.4 | Lose connectivity after commit and replay twice. Expect one sale, stock deduction and tender entry. Restore a test snapshot without losing unacknowledged operations or resurrecting spent rights. |

For a short answer select the most relevant probes. For a pharmacy risk assessment cover all rows with applicability, explicit exclusions and unresolved questions. Never turn a proposed test into a passing result.

## Recall freshness during outages

Record an approved policy owner, covered products, trusted time source, complete feed checkpoint and freshness limit T. With no approved policy, unknown freshness or broken time continuity, hold affected sales before tender. In a proposed conservative policy, age is measured from the last verified complete update, never from the last connection attempt.

- Just below T, require all other eligibility, authority and lot checks. A known recall always blocks sale.
- At T, above T, after clock rollback or after a feed gap, block affected sales. Simulate each boundary with fictional lots.
- On reconnect, keep affected lots blocked during partial replay. Verify source, sequence and completeness, re-evaluate pending sales and reconcile affected movements. Require the designated owner's documented release before resumption. Keep recalled lots blocked.
- Preserve the checkpoint, affected lot IDs, decisions and release evidence for the reviewer. Route professional and jurisdiction-specific rules to qualified owners.
