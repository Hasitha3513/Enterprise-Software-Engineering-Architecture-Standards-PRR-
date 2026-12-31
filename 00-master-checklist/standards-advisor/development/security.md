# Security checks for implementation work

Identify trust boundaries, sensitive fields, principal, resource owner and allowed actions. Minimize data at collection and in outputs. Apply server-side authorization to object access, background work, administration, exports and file retrieval. In multi-organization contexts test scope isolation at both service and storage boundaries.

Validate inputs and limits, parameterize persistence operations and encode output for its destination. Use established framework protections, maintained cryptographic libraries, approved secret stores and least-privilege workload identities. Avoid custom credential storage. Restrict attachment access and processing. Redact failures, operational traces and audit data.

Review changes to grants, dependency sources, exposed endpoints, migrations and pipelines. Use synthetic positive and negative fixtures. Run authorized defensive project checks in isolated environments. No live customer data, real credential experiments or testing outside the authorized target. Escalate material findings with affected path, impact, remediation owner and retest.

**Controls** · N005, N006, N007, 3.2, 3.3, 3.6, 4.2, 11.4
