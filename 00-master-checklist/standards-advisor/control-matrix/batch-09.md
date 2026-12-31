# Scope decisions · Batch 09

[Report](README.md) · [Original answer and trigger legend](evidence.md#batch-09) · [Standards](../../control-directory.md)

These are pilot scope decisions. Implementation evidence remains UNKNOWN. A deferred or excluded item must be revisited if the stated assumptions change. Partial applicability is explained in the notes where supplied.

## System 09 · PLM

CAD approvals and revision-controlled bills of materials.

**Technology** — Retain Java/Spring Boot and Oracle for transactional BOM approvals. Compare a PLM package only if a tuned baseline loses revision links in three 30-minute concurrent release trials.

**Scope** — Bind CAD access and approval to immutable revisions. Assume private uploads, confirm direct transfer and metadata handling. Existing orders must retain the earlier BOM.

**Release rehearsal** — HOLD — P0 open, retest revision pinning and unauthorized CAD access. N038 last, excluded from inputs

## System 25 · Pharmacy management

Five branch dispensing, lot expiry, pharmacy returns, cash tills without internet.

**Technology** — Retain C#/ASP.NET Core and SQL Server on each branch LAN. Compare a central writer with exclusive offline allocations only if local recovery loses committed sales in three 30-minute outage drills.

**Scope** — One writer per branch/product/lot online and offline. Block before tender on authority loss, replay once on reconnect. Qualified owner approves recall limit T, trusted clock and last complete feed. Test below T, block at/above T, clock loss or gaps, then require verified catch-up, lot checks, reconciliation and signed release. Quarantine returns, separate paid and bonus units, reconcile transfers and stock counts under role controls.

**Release rehearsal** — HOLD — P0 open, retest final-unit races, recall cutoff and duplicate replay. N038 last, excluded from inputs

## System 41 · Rental management

Lease deposits inspections monthly rent.

**Technology** — Retain TypeScript/Node.js and MariaDB for exact deposits and recurring rent. Compare a rental package if tuned scheduling duplicates postings in three 30-minute concurrent billing trials.

**Scope** — Protect exclusive lease periods and unique monthly charges. Confirm inspection file intake. PARTIAL for 25/41 covers internal balancing, receipts, refunds and fraud now, excludes gateway matching, cards and chargebacks until introduced. Confirm tax rules.

**Release rehearsal** — HOLD — P0 open, retest overlapping leases and repeated deposit posting. N038 last, excluded from inputs

## System 57 · API gateway

Route authenticated API traffic enforce quotas and version rules.

**Technology** — Provisionally compare Kong with PostgreSQL against Envoy with versioned configuration and a quota store. Prefer Kong for bundled policy administration if operators support it. Switch only if Envoy avoids quota leakage and meets the agreed latency budget in three equal-load 30-minute runs where tuned Kong fails.

**Scope** — Isolate quota counters by caller and policy window, reject unsupported versions before routing and bound upstream timeouts. Skills, hosting and budget remain unconfirmed.

**Release rehearsal** — HOLD — P0 open, retest caller isolation and obsolete version denial. N038 last, excluded from inputs

## Scope by control

| ID | Profile | NOW | LATER | CONFIRM | N/A |
| --- | --- | --- | --- | --- | --- |
| 09 | PLM | 86 | 7 | 14 | 18 |
| 25 | Pharmacy management | 90 | 7 | 13 | 15 |
| 41 | Rental management | 87 | 7 | 16 | 15 |
| 57 | API gateway | 86 | 7 | 14 | 18 |

Phase and priority are the original catalog values. The four rightmost columns map to the system IDs above. The last row is the decision itself.

| Control | Check | Section | Phase | Priority | 09 | 25 | 41 | 57 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [1.1](../../../01-architecture-and-system-design/01.01-architecture-patterns-and-boundaries.md) | Architectural pattern | S01.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [1.3](../../../01-architecture-and-system-design/01.02-domain-modeling.md) | Domain modeling with DDD | S01.02 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [1.2](../../../01-architecture-and-system-design/01.03-communication-and-dependencies.md) | Communication protocols | S01.03 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [N001](../../../01-architecture-and-system-design/01.04-critical-journeys-and-failure-modes.md) | Map critical user journeys | S01.04 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [N002](../../../01-architecture-and-system-design/01.04-critical-journeys-and-failure-modes.md) | Model partial failures | S01.04 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [2.1](../../../02-application-and-api-engineering/02.01-api-contracts-and-documentation.md) | RESTful naming and HTTP status codes | S02.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [2.3](../../../02-application-and-api-engineering/02.01-api-contracts-and-documentation.md) | Response envelope and pagination | S02.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [2.4](../../../02-application-and-api-engineering/02.01-api-contracts-and-documentation.md) | OpenAPI and Swagger documentation | S02.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [N003](../../../02-application-and-api-engineering/02.01-api-contracts-and-documentation.md) | Define non-HTTP contracts | S02.01 | Phase 1 | P1 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [2.2](../../../02-application-and-api-engineering/02.02-compatibility-and-retirement.md) | API versioning | S02.02 | Phase 1 | P1 | CONFIRM | NOW | CONFIRM | NOW |
| [4.2](../../../02-application-and-api-engineering/02.03-input-boundaries.md) | Boundary validation and payload limits | S02.03 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [4.3](../../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) | Idempotency keys | S02.04 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [6.2](../../../02-application-and-api-engineering/02.05-background-processing.md) | Background workers and queues | S02.05 | Phase 2 | P1 | CONFIRM | NOW | NOW | CONFIRM |
| [N004](../../../02-application-and-api-engineering/02.05-background-processing.md) | Recover a queue backlog | S02.05 | Phase 2 | P1 | CONFIRM | NOW | CONFIRM | CONFIRM |
| [3.4](../../../03-security-and-privacy/03.01-threat-modeling-and-application-security.md) | OWASP API Top 10 | S03.01 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N005](../../../03-security-and-privacy/03.01-threat-modeling-and-application-security.md) | Model threats before implementation | S03.01 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [3.1](../../../03-security-and-privacy/03.02-identity-and-access-management.md) | Authentication | S03.02 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [3.2](../../../03-security-and-privacy/03.02-identity-and-access-management.md) | Authorization | S03.02 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [20.3](../../../03-security-and-privacy/03.02-identity-and-access-management.md) | Enterprise SSO | S03.02 | Phase 2 | P0 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [N006](../../../03-security-and-privacy/03.02-identity-and-access-management.md) | Protect privileged and workload identities | S03.02 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [20.1](../../../03-security-and-privacy/03.03-tenant-isolation.md) | Tenant isolation and row-level security | S03.03 | Phase 1 | P0 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [3.5](../../../03-security-and-privacy/03.04-browser-security.md) | CORS and CSRF | S03.04 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [3.3](../../../03-security-and-privacy/03.05-encryption-and-secrets.md) | Transport, passwords and encryption | S03.05 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [3.6](../../../03-security-and-privacy/03.05-encryption-and-secrets.md) | Secrets management | S03.05 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N007](../../../03-security-and-privacy/03.06-privacy-engineering.md) | Minimize personal data | S03.06 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N008](../../../03-security-and-privacy/03.06-privacy-engineering.md) | Enforce privacy preferences | S03.06 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [5.1](../../../04-data-engineering-and-governance/04.01-schema-and-data-types.md) | Schema design | S04.01 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [5.2](../../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) | ACID transactions and concurrency | S04.02 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [5.3](../../../04-data-engineering-and-governance/04.03-query-performance-and-pooling.md) | Indexes, N+1 queries and pools | S04.03 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [5.4](../../../04-data-engineering-and-governance/04.04-schema-evolution.md) | Version-controlled migrations | S04.04 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [5.5](../../../04-data-engineering-and-governance/04.05-data-lifecycle.md) | Soft deletion and retention | S04.05 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [N009](../../../04-data-engineering-and-governance/04.05-data-lifecycle.md) | Track lineage and quality | S04.05 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [22.1](../../../04-data-engineering-and-governance/04.06-search-and-analytics-platforms.md) | Search quality and index freshness | S04.06 | Phase 3 | P1 | LATER | LATER | LATER | LATER |
| [22.2](../../../04-data-engineering-and-governance/04.06-search-and-analytics-platforms.md) | Read replicas and OLAP analytics | S04.06 | Phase 3 | P1 | LATER | LATER | LATER | LATER |
| [N010](../../../05-performance-and-site-reliability-engineering/05.01-service-objectives.md) | Define journey reliability targets | S05.01 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [N011](../../../05-performance-and-site-reliability-engineering/05.01-service-objectives.md) | Apply an error budget policy | S05.01 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [1.4](../../../05-performance-and-site-reliability-engineering/05.02-capacity-and-scaling.md) | Stateless scalability | S05.02 | Phase 2 | P1 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [14.2](../../../05-performance-and-site-reliability-engineering/05.02-capacity-and-scaling.md) | Auto-scaling and cleanup | S05.02 | Phase 3 | P1 | LATER | LATER | LATER | LATER |
| [N012](../../../05-performance-and-site-reliability-engineering/05.02-capacity-and-scaling.md) | Prove capacity under failure | S05.02 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [4.1](../../../05-performance-and-site-reliability-engineering/05.03-overload-protection.md) | Rate limiting and throttling | S05.03 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N013](../../../05-performance-and-site-reliability-engineering/05.03-overload-protection.md) | Shed excess work safely | S05.03 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [4.4](../../../05-performance-and-site-reliability-engineering/05.04-dependency-resilience.md) | Circuit breakers and bounded retries | S05.04 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [4.5](../../../05-performance-and-site-reliability-engineering/05.04-dependency-resilience.md) | Connection and read timeouts | S05.04 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [6.1](../../../05-performance-and-site-reliability-engineering/05.05-caching-and-payload-efficiency.md) | Multi-layer caching | S05.05 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [6.3](../../../05-performance-and-site-reliability-engineering/05.05-caching-and-payload-efficiency.md) | Compression and query projection | S05.05 | Phase 2 | P2 | NOW | NOW | NOW | NOW |
| [7.1](../../../06-frontend-mobile-and-product-experience/06.01-design-systems-and-branding.md) | Design system and tokens | S06.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [20.2](../../../06-frontend-mobile-and-product-experience/06.01-design-systems-and-branding.md) | White-label branding | S06.01 | Phase 3 | P2 | N/A | N/A | N/A | N/A |
| [7.2](../../../06-frontend-mobile-and-product-experience/06.02-responsive-and-accessible-interaction.md) | Responsive layouts and browser compatibility | S06.02 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [7.3](../../../06-frontend-mobile-and-product-experience/06.02-responsive-and-accessible-interaction.md) | WCAG 2.2 AA accessibility | S06.02 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [7.4](../../../06-frontend-mobile-and-product-experience/06.03-ui-states-and-recovery.md) | UI states and recovery | S06.03 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [7.5](../../../06-frontend-mobile-and-product-experience/06.04-web-performance.md) | Core Web Vitals | S06.04 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [15.1](../../../06-frontend-mobile-and-product-experience/06.05-internationalization-and-localization.md) | Externalized translations | S06.05 | Phase 1 | P1 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [15.2](../../../06-frontend-mobile-and-product-experience/06.05-internationalization-and-localization.md) | Time and currency formatting | S06.05 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [19.1](../../../06-frontend-mobile-and-product-experience/06.06-native-mobile-lifecycle.md) | App Store and Play Store compliance | S06.06 | Phase 2 | P0 | N/A | N/A | N/A | N/A |
| [19.2](../../../06-frontend-mobile-and-product-experience/06.06-native-mobile-lifecycle.md) | Minimum supported version | S06.06 | Phase 2 | P1 | N/A | N/A | N/A | N/A |
| [19.3](../../../06-frontend-mobile-and-product-experience/06.06-native-mobile-lifecycle.md) | Deep linking and Universal Links | S06.06 | Phase 2 | P1 | N/A | N/A | N/A | N/A |
| [19.4](../../../06-frontend-mobile-and-product-experience/06.06-native-mobile-lifecycle.md) | Push notification lifecycle | S06.06 | Phase 2 | P0 | N/A | N/A | N/A | N/A |
| [N014](../../../06-frontend-mobile-and-product-experience/06.06-native-mobile-lifecycle.md) | Protect local mobile data | S06.06 | Phase 2 | P0 | N/A | N/A | N/A | N/A |
| [25.1](../../../06-frontend-mobile-and-product-experience/06.07-seo-and-social-previews.md) | Technical SEO | S06.07 | Phase 2 | P1 | N/A | N/A | N/A | N/A |
| [25.2](../../../06-frontend-mobile-and-product-experience/06.07-seo-and-social-previews.md) | Open Graph and social cards | S06.07 | Phase 2 | P2 | N/A | N/A | N/A | N/A |
| [16.1](../../../06-frontend-mobile-and-product-experience/06.08-product-analytics.md) | Privacy-friendly funnel analytics | S06.08 | Phase 2 | P1 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [8.1](../../../07-integrations-and-specialized-systems/07.01-external-services-and-webhooks.md) | Webhook integrity and replay protection | S07.01 | Phase 1 | P0 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [8.3](../../../07-integrations-and-specialized-systems/07.01-external-services-and-webhooks.md) | Vendor adapters | S07.01 | Phase 2 | P1 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [8.2](../../../07-integrations-and-specialized-systems/07.02-iot-and-hardware.md) | Cloud-to-device synchronization | S07.02 | Phase 1 | P0 | N/A | N/A | N/A | N/A |
| [N015](../../../07-integrations-and-specialized-systems/07.02-iot-and-hardware.md) | Control the device lifecycle | S07.02 | Phase 2 | P0 | N/A | N/A | N/A | N/A |
| [13.1](../../../07-integrations-and-specialized-systems/07.03-ai-and-llm-systems.md) | Prompt injection, jailbreaks and PII | S07.03 | Phase 1 | P0 | N/A | N/A | N/A | N/A |
| [13.2](../../../07-integrations-and-specialized-systems/07.03-ai-and-llm-systems.md) | Token quotas and cost caps | S07.03 | Phase 1 | P0 | N/A | N/A | N/A | N/A |
| [13.3](../../../07-integrations-and-specialized-systems/07.03-ai-and-llm-systems.md) | Structured output and grounding | S07.03 | Phase 1 | P0 | N/A | N/A | N/A | N/A |
| [N016](../../../07-integrations-and-specialized-systems/07.03-ai-and-llm-systems.md) | Gate model and retrieval changes | S07.03 | Phase 2 | P0 | N/A | N/A | N/A | N/A |
| [23.1](../../../07-integrations-and-specialized-systems/07.04-media-and-documents.md) | Direct uploads | S07.04 | Phase 1 | P0 | NOW | CONFIRM | CONFIRM | CONFIRM |
| [23.2](../../../07-integrations-and-specialized-systems/07.04-media-and-documents.md) | Malware scanning and EXIF removal | S07.04 | Phase 1 | P0 | NOW | CONFIRM | CONFIRM | CONFIRM |
| [N017](../../../07-integrations-and-specialized-systems/07.04-media-and-documents.md) | Authorize document retrieval | S07.04 | Phase 2 | P0 | NOW | CONFIRM | CONFIRM | CONFIRM |
| [21.1](../../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) | Daily ledger reconciliation | S07.05 | Phase 1 | P0 | N/A | NOW | NOW | N/A |
| [21.2](../../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) | Tax, invoicing and refunds | S07.05 | Phase 1 | P0 | N/A | NOW | NOW | N/A |
| [21.3](../../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) | Chargebacks and fraud patterns | S07.05 | Phase 2 | P0 | N/A | NOW | NOW | N/A |
| [9.1](../../../08-quality-assurance-and-testing/08.01-unit-and-integration-testing.md) | Isolated unit tests | S08.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [9.2](../../../08-quality-assurance-and-testing/08.01-unit-and-integration-testing.md) | Real dependency integration tests | S08.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [9.3](../../../08-quality-assurance-and-testing/08.02-contract-and-end-to-end-testing.md) | Contracts and cross-viewport E2E | S08.02 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [9.4](../../../08-quality-assurance-and-testing/08.03-performance-and-security-assessments.md) | Load, stress and security testing | S08.03 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [24.2](../../../08-quality-assurance-and-testing/08.04-chaos-and-game-day-exercises.md) | Chaos and game-day exercises | S08.04 | Phase 3 | P1 | LATER | LATER | LATER | LATER |
| [10.1](../../../09-cloud-infrastructure-and-delivery/09.01-environment-and-configuration-management.md) | Runtime and artifact parity | S09.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [N018](../../../09-cloud-infrastructure-and-delivery/09.01-environment-and-configuration-management.md) | Validate runtime configuration | S09.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [10.3](../../../09-cloud-infrastructure-and-delivery/09.02-cloud-infrastructure-and-networking.md) | Infrastructure as code | S09.02 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [N019](../../../09-cloud-infrastructure-and-delivery/09.02-cloud-infrastructure-and-networking.md) | Limit network and cloud access | S09.02 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N020](../../../09-cloud-infrastructure-and-delivery/09.02-cloud-infrastructure-and-networking.md) | Operate DNS and edge routing | S09.02 | Phase 2 | P0 | CONFIRM | CONFIRM | CONFIRM | NOW |
| [11.5](../../../09-cloud-infrastructure-and-delivery/09.03-software-supply-chain.md) | Dependency and CVE scanning | S09.03 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [24.1](../../../09-cloud-infrastructure-and-delivery/09.03-software-supply-chain.md) | SBOM and image signing | S09.03 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [10.2](../../../09-cloud-infrastructure-and-delivery/09.04-release-and-change-management.md) | CI/CD gates and zero-downtime delivery | S09.04 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [16.2](../../../09-cloud-infrastructure-and-delivery/09.04-release-and-change-management.md) | Feature flags and canaries | S09.04 | Phase 2 | P1 | CONFIRM | CONFIRM | CONFIRM | CONFIRM |
| [N021](../../../09-cloud-infrastructure-and-delivery/09.04-release-and-change-management.md) | Control emergency releases | S09.04 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [11.1](../../../10-observability-and-operations/10.01-logs-and-distributed-traces.md) | Structured logs | S10.01 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [11.3](../../../10-observability-and-operations/10.01-logs-and-distributed-traces.md) | Distributed tracing | S10.01 | Phase 2 | P1 | CONFIRM | NOW | CONFIRM | NOW |
| [11.2](../../../10-observability-and-operations/10.02-health-metrics-and-alert-delivery.md) | Health, metrics and alerts | S10.02 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [11.4](../../../10-observability-and-operations/10.03-audit-and-privileged-support.md) | Immutable audit trails | S10.03 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [18.3](../../../10-observability-and-operations/10.03-audit-and-privileged-support.md) | Admin and support panel | S10.03 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [18.1](../../../10-observability-and-operations/10.04-incident-response-and-learning.md) | Incident runbooks | S10.04 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [18.2](../../../10-observability-and-operations/10.04-incident-response-and-learning.md) | Service status communications | S10.04 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [N022](../../../10-observability-and-operations/10.04-incident-response-and-learning.md) | Close incident findings | S10.04 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [10.4](../../../10-observability-and-operations/10.05-backup-and-disaster-recovery.md) | Daily backups and point-in-time recovery | S10.05 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [N023](../../../10-observability-and-operations/10.05-backup-and-disaster-recovery.md) | Recover the complete service | S10.05 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [12.1](../../../11-compliance-business-continuity-and-finops/11.01-legal-and-privacy-obligations.md) | Terms, privacy and individual rights | S11.01 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [N024](../../../11-compliance-business-continuity-and-finops/11.01-legal-and-privacy-obligations.md) | Assign processor and incident obligations | S11.01 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [N025](../../../11-compliance-business-continuity-and-finops/11.01-legal-and-privacy-obligations.md) | Confirm payment responsibilities | S11.01 | Phase 2 | P0 | N/A | N/A | N/A | N/A |
| [12.2](../../../11-compliance-business-continuity-and-finops/11.02-software-licensing.md) | Open-source license compliance | S11.02 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [12.3](../../../11-compliance-business-continuity-and-finops/11.03-business-continuity-and-service-commitments.md) | SLA and uptime targets | S11.03 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [N026](../../../11-compliance-business-continuity-and-finops/11.03-business-continuity-and-service-commitments.md) | Approve continuity targets | S11.03 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [14.1](../../../11-compliance-business-continuity-and-finops/11.04-finops-and-unit-economics.md) | Billing budgets and anomalies | S11.04 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [14.3](../../../11-compliance-business-continuity-and-finops/11.04-finops-and-unit-economics.md) | Paid API caching and batching | S11.04 | Phase 3 | P2 | LATER | LATER | LATER | LATER |
| [N027](../../../11-compliance-business-continuity-and-finops/11.04-finops-and-unit-economics.md) | Measure unit economics | S11.04 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [17.1](../../../12-engineering-governance-and-developer-experience/12.01-development-workflow.md) | Branch protection and review | S12.01 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [17.2](../../../12-engineering-governance-and-developer-experience/12.01-development-workflow.md) | Pre-commit lint and secret scanning | S12.01 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [17.3](../../../12-engineering-governance-and-developer-experience/12.02-architecture-decisions-and-technical-debt.md) | Architecture decision records | S12.02 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [N028](../../../12-engineering-governance-and-developer-experience/12.02-architecture-decisions-and-technical-debt.md) | Manage technical debt | S12.02 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [N029](../../../12-engineering-governance-and-developer-experience/12.03-service-ownership-and-documentation.md) | Publish service ownership | S12.03 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [N030](../../../12-engineering-governance-and-developer-experience/12.03-service-ownership-and-documentation.md) | Keep development reproducible | S12.03 | Phase 1 | P1 | NOW | NOW | NOW | NOW |
| [N031](../../../12-engineering-governance-and-developer-experience/12.04-delivery-improvement.md) | Measure delivery improvement | S12.04 | Phase 3 | P2 | LATER | LATER | LATER | LATER |
| [N032](../../../12-engineering-governance-and-developer-experience/12.05-service-retirement.md) | Retire a service safely | S12.05 | Phase 2 | P0 | LATER | LATER | LATER | LATER |
| [N033](../../../13-production-readiness-review-prr/13.01-review-scope-and-timing.md) | Classify the release | S13.01 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N034](../../../13-production-readiness-review-prr/13.01-review-scope-and-timing.md) | Resolve applicability | S13.01 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N035](../../../13-production-readiness-review-prr/13.02-operational-readiness-review-orr.md) | Confirm operational handover | S13.02 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [N036](../../../13-production-readiness-review-prr/13.03-evidence-and-verification.md) | Validate evidence against the candidate | S13.03 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N037](../../../13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md) | Resolve exceptions | S13.04 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
| [N039](../../../13-production-readiness-review-prr/13.05-follow-up-and-reassessment.md) | Validate the live rollout | S13.05 | Phase 2 | P0 | NOW | NOW | NOW | NOW |
| [N040](../../../13-production-readiness-review-prr/13.05-follow-up-and-reassessment.md) | Reopen affected controls | S13.05 | Phase 2 | P1 | NOW | NOW | NOW | NOW |
| [N038](../../../13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md) | Authorize or hold the release | S13.04 | Phase 1 | P0 | NOW | NOW | NOW | NOW |
