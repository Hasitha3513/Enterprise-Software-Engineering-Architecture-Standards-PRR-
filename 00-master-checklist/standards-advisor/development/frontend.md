# FRONTEND · Client implementation

- Follow the existing router, rendering model, form library, cache and design system. Keep server data distinct from transient input. Bind to versioned [API contracts](api.md) and map validation errors to fields.
- Key cached reads by user, permissions and relevant organization. Clear sensitive state on scope change. Cancel or disregard older responses. Preserve edits during retry without duplicating a submission. Only show committed money or stock changes after authoritative acknowledgement.
- Treat client-side permission checks as presentation. Enforce the actual decision on the server. Render untrusted content safely and keep credentials out of browser logs.
- Run type checks, component tests and a browser journey. Exercise slow responses, reverse arrival order, double submit, refresh, session expiry and back navigation. Check [interaction states](ui-ux.md) and measure affected performance budgets.

**Controls** · 7.2, 7.3, 7.4, 7.5, 9.3, 4.3
