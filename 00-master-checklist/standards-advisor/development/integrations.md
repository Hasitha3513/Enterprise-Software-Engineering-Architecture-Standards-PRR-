# INTEGRATE · External boundaries

- Read the contract, version, owner, data policy, rate limits and expected reconciliation process. Isolate vendor types in an adapter. Model pending, confirmed, failed and disputed results. Avoid real external side effects during local verification.
- Validate sender identity and payload using the provider's documented library. Deduplicate event IDs, handle reordering, bound retries and make failures visible. After an uncertain payment reconcile the original reference before retrying. Use the [reference rules](../references.md) for ERP or SaaS.
- For AI interfaces restrict tool actions and retrieval by the caller's authority. Validate returned structures and ground citations in permitted sources. Enforce quotas and fallbacks.
- Test signed synthetic events or provider-approved fixtures, stale updates, malformed payloads, partial success, rate limits, disconnects and acknowledgement loss. Verify one external effect or a clear recovery state.

**Controls** · 8.1, 8.3, 4.3, 4.4, 4.5, 13.2, 13.3, 21.1
