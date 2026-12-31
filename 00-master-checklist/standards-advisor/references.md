# Choosing reference repositories

Determine the project scope again for each engagement. Use only the paths relevant to the target. Never copy another product's geography, permissions, architecture or commercial terms by default. Use the provided URLs as read-only sources. No automatic cloning, pushing, uploading project context or running code from references.

| Source | When to use | Entry point |
| --- | --- | --- |
| [PRR](https://github.com/Hasitha3513/Enterprise-Software-Engineering-Architecture-Standards-PRR-) | All systems | Current local [guide](../../README.md), [catalog](../control-directory.md), [profiles](profiles.md), owning subsections and S13 |
| [ERP](https://github.com/Hasitha3513/ERP-Standard) | ERP design, an actual ERP module or relevant integration, or an explicit request | [ERP index](https://github.com/Hasitha3513/ERP-Standard/blob/main/README.md), Industries/README.md and the affected module |
| [SaaS](https://github.com/Hasitha3513/SAAS-Standards) | Explicit request, or confirmed provider-operated software delivery with relevant service lifecycle requirements | [Architecture index](https://github.com/Hasitha3513/SAAS-Standards/blob/main/00-Architecture-Index.md), then relevant linked chapters |

## Decision procedure

1. Identify which party operates the application, who consumes it, whether customers administer their organizations and whether there is a provider-managed lifecycle. Record evidence. Select ERP and SaaS independently.
2. ERP mapping starts with the business workflow. Look up Design/Rules.md, Design/Data-Contract.md, Design/Permissions.md, Design/Tables.md, Design/Transactions.md or Design/Operations.md only as relevant. Identify company versus branch ownership, posting, reconciliation and migration rules. A connector requires just its contract boundary. Do not adopt the multi-tenant assumptions of the example ERP without evidence.
3. Keep SaaS disabled for standalone, on-premises, internal or unknown deployments. Hosting on a VPS, monthly rent, branch codes, a cloud database, multiple organizations or calling an external SaaS API cannot alone trigger it. Provider delivery can be single-tenant. If unclear ask “Who runs the software for the customer after installation?” Continue with PRR. Check tenant isolation independently even if SaaS is off.
4. When justified, use the SaaS index to select identity and permissions, product provisioning, entitlements, billing, suspension, data export or offboarding. For the indexed revision 9, chapters 40–43 cover shared contracts, 44–53 cover implementation and verification, 47 covers payment states, and 16 holds scenarios. Check current headings before relying on numbering. Distinguish vendor subscription invoices from customer operational sales. Optional features stay optional.
5. Prefer supplied records and accessible local snapshots. For remote sources record the exact path, revision or retrieval date, applied decision and any conflict. Distinguish observed implementation from proposed behavior. Report inaccessible sources, stale references and unresolved differences. Do not claim compliance or fetch irrelevant repositories.

| Example | ERP | SaaS |
| --- | --- | --- |
| Internal hotel reservations on a cloud server | Off | Off |
| Locally installed ERP with five branches | Relevant modules | Off |
| Hosted scheduling product sold and operated by the vendor for clinics | Off | Relevant lifecycle |
| Vendor-managed ERP sold as a hosted service | Business workflows | Provider layer |
| POS integrating only with an ERP stock API | Stock boundary | Off |
