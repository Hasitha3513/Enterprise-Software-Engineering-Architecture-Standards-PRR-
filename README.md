# Enterprise Software Engineering & Architecture Standards

**Edition 1.0** · 13 sections · 66 subsections · 125 checks

Start with [S13 · Production Readiness Review](13-production-readiness-review-prr/README.md). Define the candidate and scope, collect evidence from S01–S12 and use the decision table in S13 to authorize or hold the rollout. The unchecked lists are reusable templates. Keep each release’s results in its own issue or controlled review record.

## Enterprise Full-Stack Engineering Agent

Use [standards-advisor](00-master-checklist/standards-advisor/README.md) from your target workspace to plan, implement, test or review a change. A plan-only request leaves code untouched. An implementation request lets the agent edit authorized project files and run available checks. Deployment requires separate authority.

[Development workflow](00-master-checklist/standards-advisor/development/workflow.md) · [20 features](00-master-checklist/standards-advisor/development/README.md) · [Upgrade and verification report](00-master-checklist/standards-advisor/full-stack-report.md)

The [64 system profiles](00-master-checklist/standards-advisor/profiles.md) and [32 operating modes](00-master-checklist/standards-advisor/modes.md) cover planning, implementation, testing, maintenance and release reviews. [AGENTS.md](AGENTS.md) routes requests. The [project pack guide](00-master-checklist/standards-advisor/README.md) includes a working booking example, an Excel option and drift checks.

[PRR](https://github.com/Hasitha3513/Enterprise-Software-Engineering-Architecture-Standards-PRR-) is the baseline. [ERP](https://github.com/Hasitha3513/ERP-Standard) and [SaaS](https://github.com/Hasitha3513/SAAS-Standards) are independent, optional references. [SaaS stays off by default](00-master-checklist/standards-advisor/references.md).

Review the [live 64 × 32 × 125 assessment](00-master-checklist/standards-advisor/assessment/README.md) and [seven scope and evidence safeguards](00-master-checklist/standards-advisor/safeguards.md) before using generated decisions.

The [64 × 125 applicability report](00-master-checklist/standards-advisor/control-matrix/README.md) covers all 8,000 scope decisions, stack choices and release rehearsals.

See the [64 × 12 live test report](00-master-checklist/standards-advisor/matrix/README.md) for all 768 planning responses, missing-case checks and an offline verifier.

Review the [planning checks and batch validation command](00-master-checklist/standards-advisor/planning-checks.md) and the [64-profile live retest](00-master-checklist/standards-advisor/planning-retest.md) for examples of incomplete requests, decision thresholds and offline policies.

See the [pharmacy live retest](00-master-checklist/standards-advisor/pharmacy-retest.md) for how the advisor handles offline sales, one-question discovery and cross-session decision records.

## Excel master checklist

[Open the Excel master checklist](00-master-checklist/Enterprise_Engineering_Master_Checklist.xlsx). Save one copy per release. In **Master Checklist**, filter by section, phase or priority. Update status in C and owner in D. Record the evidence reference, reviewer and notes in L–N. Mark **Done** only after verification.

**Dashboard** summarizes all 125 checks by phase, priority and main section. **Subsections** shows the 66 detailed groups. Both views divide Done by the total excluding N/A and Later. Document the reason and next review trigger for exclusions. The summaries include filtered-out rows. Use S13 for the release decision.

## Standards directory

Open a numbered folder for its section index and individual subsection files. The file prefix matches the code in the Excel Sub-section column. For example, S03.02 is in folder 03. Use the [control directory](00-master-checklist/control-directory.md) to find an individual check by ID.

Use the [release decision table](13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md) and [release record template](13-production-readiness-review-prr/release-record-template.md) for sign-off.

Phase columns count checks first due in each phase. Reviews include earlier phases.

| Section | Subsections | MVP | Production | Scale | Checks |
| --- | ---: | ---: | ---: | ---: | ---: |
| [S01 · Architecture & System Design](01-architecture-and-system-design/README.md) | 4 | 4 | 1 | 0 | 5 |
| [S02 · Application & API Engineering](02-application-and-api-engineering/README.md) | 5 | 7 | 2 | 0 | 9 |
| [S03 · Security & Privacy](03-security-and-privacy/README.md) | 6 | 10 | 2 | 0 | 12 |
| [S04 · Data Engineering & Governance](04-data-engineering-and-governance/README.md) | 6 | 4 | 2 | 2 | 8 |
| [S05 · Performance & Site Reliability Engineering](05-performance-and-site-reliability-engineering/README.md) | 5 | 2 | 8 | 1 | 11 |
| [S06 · Frontend, Mobile & Product Experience](06-frontend-mobile-and-product-experience/README.md) | 8 | 5 | 10 | 1 | 16 |
| [S07 · Integrations & Specialized Systems](07-integrations-and-specialized-systems/README.md) | 5 | 9 | 5 | 0 | 14 |
| [S08 · Quality Assurance & Testing](08-quality-assurance-and-testing/README.md) | 4 | 2 | 2 | 1 | 5 |
| [S09 · Cloud Infrastructure & Delivery](09-cloud-infrastructure-and-delivery/README.md) | 4 | 4 | 6 | 0 | 10 |
| [S10 · Observability & Operations](10-observability-and-operations/README.md) | 5 | 1 | 9 | 0 | 10 |
| [S11 · Compliance, Business Continuity & FinOps](11-compliance-business-continuity-and-finops/README.md) | 4 | 1 | 7 | 1 | 9 |
| [S12 · Engineering Governance & Developer Experience](12-engineering-governance-and-developer-experience/README.md) | 5 | 5 | 2 | 1 | 8 |
| [S13 · Production Readiness Review (PRR)](13-production-readiness-review-prr/README.md) | 5 | 5 | 3 | 0 | 8 |
| **Total** | **66** | **59** | **59** | **7** | **125** |

## Run a review

1. **Identify the candidate.** Record the service, immutable revision, environment, affected workflows, rollout limit, accountable owner and independent reviewer.
2. **Determine exposure.** Select applicable controls across the 13 sections. A static site can exclude device firmware with a reason. A payment workflow needs idempotency, provider reconciliation and ledger integrity even in a small pilot.
3. **Set targets before testing.** Record expected peak load, allowable latency and errors, data recovery objectives and escalation deadlines where relevant. Define how to measure them. Missing acceptance limits leave the affected result UNKNOWN.
4. **Copy checks into the review.** Keep each ID once. Record expected and observed results, evidence, owner and review date. Restrict sensitive artifacts and use sanitized examples. Check a box only after PASS.
5. **Make the decision.** Apply S13, record who authorized what, monitor each step and reopen affected checks when evidence changes. A passing percentage cannot override a failed release blocker.

### Phases

| Phase | First review point |
| --- | --- |
| Phase 1 (MVP) | During design and first implementation, before the relevant capability is used. |
| Phase 2 (Production) | Before live traffic or customer data, including a public MVP. |
| Phase 3 (Scale) | Before expansion in traffic, tenancy or operational complexity. |

Bring a check forward whenever the corresponding risk appears earlier. Event-specific checks such as retirement apply when that event occurs. Mark an absent capability N/A with a reviewed reason and a trigger to reconsider. Label an applicable future check LATER with a trigger and owner.

### Priorities and IDs

- **P0** blocks release until verified.
- **P1** needs a pass or a current approved exception with mitigation and expiry.
- **P2** needs a pass or a tracked improvement with owner and date.

Codes such as **S05.01** locate a subsection. Numeric IDs such as **4.3** retain the original 85 checklist references regardless of their new location. **N001–N040** cover additional controls. The release phase and priority for existing IDs follow the preceding PRR suite. The phase, priority and suggested reviewer for new checks are engineering defaults.

One subject owns each control. For example, S11 approves business recovery targets, S10 measures restoration and S13 evaluates that evidence. Store the result once and link it from related decisions. Named tools are examples unless the service has explicitly adopted them. Document equivalent controls and verify the same outcome.
