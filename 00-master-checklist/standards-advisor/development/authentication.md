# AUTH · Identity and authorization

- Use the project's established identity provider, framework middleware and maintained libraries. Reuse supported authentication flows. Separate user sessions, machine identities and privileged operations. Do not invent authentication protocols.
- Define actions per actor and resource scope. Deny by default and enforce ownership on reads, writes, exports and background work. Apply separation of duties for privileged changes. Recheck permissions after role changes.
- Configure session expiry, revocation, logout and recovery, secure cookie or token handling and applicable origin protections. Keep secrets out of code, logs and browser storage.
- With synthetic accounts verify permitted access, denial across objects or organizations, expired sessions, revocation and disabled accounts. Verify production and sandbox separation using isolated fixtures and record only redacted results.

**Controls** · 3.1, 3.2, 3.3, 3.5, 3.6, N006, 20.1
