# BACKEND · Services and invariants

- Trace the endpoint or worker into the application service and authoritative store. Keep policy in the owning domain. Enforce authorization, state transitions, precision, units, timestamps and validation before committing changes.
- Define the transaction boundary and unique operation key. Ensure retries with different payloads conflict. Preserve the first durable outcome after a lost acknowledgement. Use durable delivery and reconciliation for independent side effects when required.
- Bound timeouts and retry counts. Emit redacted correlation identifiers, domain audit entries and failure metrics. Preserve existing error contracts.
- Prove that concurrent actors cannot claim the same resource and that a failed dependent write leaves no partial mutation. Verify worker replay and reversal with the relevant [integration tests](testing.md).

**Controls** · 1.3, 3.2, 4.2, 4.3, 5.2, 11.4
