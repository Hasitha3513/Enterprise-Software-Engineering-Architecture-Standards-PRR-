# API · Provider and consumer compatibility

- Inspect existing HTTP, GraphQL, RPC or event schemas. Identify callers and compatibility windows. Define input, optionality, pagination, error codes, object scope, request limits and retry semantics.
- Update the canonical schema and implementation together. Regenerate clients with the project's pinned tooling and inspect generated diffs. Validate on the server. Protect object and field access before reads or changes. Bound result sizes and expensive operations.
- For incompatible changes introduce a compatible version or adapter, migrate consumers, verify usage and remove old behavior only after the agreed window. Do not silently reuse old fields for new meanings.
- Run provider and consumer contract tests with old clients, invalid inputs, repeated requests, role changes and timeouts. Confirm that documented status and error behavior match observed responses.

**Controls** · 2.1, 2.2, 2.3, 2.4, N003, 4.2, 4.3, 9.3
