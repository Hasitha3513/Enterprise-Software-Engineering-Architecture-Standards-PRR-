# S03 · Security & Privacy

[Master index](../README.md) · [Excel checklist](../00-master-checklist/Enterprise_Engineering_Master_Checklist.xlsx) · [Release decision](../13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md)

Review every trust boundary. Apply browser, password, federation and tenancy checks only where those features exist.

**Suggested reviewers** — Security and identity owners

| Subsection | Control IDs | Checks |
| --- | --- | ---: |
| [S03.01 · Threat modeling and application security](03.01-threat-modeling-and-application-security.md) | 3.4, N005 | 2 |
| [S03.02 · Identity and access management](03.02-identity-and-access-management.md) | 3.1, 3.2, 20.3, N006 | 4 |
| [S03.03 · Tenant isolation](03.03-tenant-isolation.md) | 20.1 | 1 |
| [S03.04 · Browser security](03.04-browser-security.md) | 3.5 | 1 |
| [S03.05 · Encryption and secrets](03.05-encryption-and-secrets.md) | 3.3, 3.6 | 2 |
| [S03.06 · Privacy engineering](03.06-privacy-engineering.md) | N007, N008 | 2 |

## Reference guidance

[OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) · [OAuth security guidance](https://www.rfc-editor.org/rfc/rfc9700.html) · [Password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

[Section 02](../02-application-and-api-engineering/README.md) · [Section 04](../04-data-engineering-and-governance/README.md)
