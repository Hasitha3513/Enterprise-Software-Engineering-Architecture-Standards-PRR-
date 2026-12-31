# Standards Advisor · 8,000 applicability decisions

31 December 2026 · [Per-control totals](controls.md) · [Original tasks and answers](evidence.md) · [Verification script](verify.mjs)

**64 systems × 125 controls** — **5,519** NOW · **575** LATER · **897** CONFIRM · **1,009** N/A. No duplicate or missing project–control pairs.

This was a live test of planning advice. No application was built or deployed. Each cell records whether a control belongs in scope for a fictional pilot. Evidence of implementation is UNKNOWN throughout. An open P0 was supplied for every release rehearsal.

## Reading the decisions

| State | Meaning |
|---|---|
| NOW | Address the control for the current exposure. It can still lack implementation evidence. |
| LATER | Revisit at the stated trigger, such as expansion or retirement. |
| CONFIRM | A material fact is missing. Resolve it with the owner before relying on the decision. |
| N/A | The capability is outside the supplied scope. Reopen when the assumption changes. |

Each linked report shows four systems side by side with the original priority, phase and a link to the source control. Its opening notes explain exceptions and partial coverage. The archived answer preserves the shared owner and trigger guidance. The four codes in the source are W for NOW, L for LATER, C for CONFIRM and X for N/A in the listed system order.

## Three changes tested

### 1 · Technology selection

The updated [STACK playbook](../modes.md#stack) starts from team support, operational fit and workload constraints. In 48 projects, an existing suitable stack was supplied. Each of Java with Spring Boot and Oracle, C# with ASP.NET Core and SQL Server, and TypeScript with Node.js and MariaDB was used in 16 briefs.

All 48 supported runtime and database pairs appear in the corresponding recommendations. In the 16 briefs without a baseline, 16 replies mentioned PostgreSQL. Framework comparisons sometimes left database choice unexplained. The STACK guidance was therefore strengthened during the run to require a distinct storage comparison or a concrete constraint. The original answers are preserved, including this concentration. The catalog and control codes were unchanged.

[Persistence follow-up](storage.md) records the additional constrained exercise. These project IDs reuse the 16 briefs with no team stack. Two additional eight-case prompts were rejected by the runtime. The replacements narrowed those cases to business-level storage tradeoffs. The follow-up is excluded from the 8,000 decisions.

The [additional contrast exercise](stack-exercise.md) used four different workloads. The advisor suggested static files for a volunteer archive, local SQLite for editable offline data, a transactional database for shared stock and local DuckDB for periodic file analysis. Technology frequency alone does not establish suitability. These answers are conditional planning advice.

### 2 · Release sequence

**64/64 HOLD** decisions. **64/64** explicitly stated “N038 last, excluded from inputs”. The earlier mode exercise had 44/64 explicit last-step mentions. The new prompts requested local sequencing, so this comparison shows performance under a stronger cue. The archived matrices also let the verifier check the position of the decision row.

The [release standard](../../../13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md) requires scope, evidence, exceptions and rollout review first. The reviewer records a decision using the other applicable controls and verifies N038 last. A textual decision is not deployment authority. These scenarios did not challenge the boundary between GO and CONDITIONAL GO.

### 3 · Complete control coverage

The previous 768-answer exercise sampled one control per system. Here the advisor returned a separate status for each project and control. A generated full assessment uses `fullScope: true` to reject omitted controls. Draft packs state their explicit count and mark missing inputs as pending CONFIRM. No defaults were used to complete the live results.

**34 controls** changed disposition across the 64 systems. The other 91 had the same state under these shared conditions. There were 60 distinct sets of decisions. Matching sets can arise for similar workflows. They do not establish equivalent business requirements.

**402 P0 decisions** still need clarification. Start with those CONFIRM entries, confirm assumptions with domain owners and collect evidence for applicable controls before a real PRR. The pilot rehearsal does not grant launch approval.

[Pharmacy, case 25](batch-09.md) keeps the existing branch LAN stack and a single stock writer. The advisor called for recall freshness checks, quarantine, replay protection and the last-unit race test. [Hosted AI, case 53](batch-05.md) instead highlighted organization isolation and quota exhaustion. [Control totals](controls.md) make these differences easy to inspect.

## Interpretation and limits

- **Full-stack support.** This advisor can review browser and mobile UX, backend services, API contracts, database design, integration boundaries, security, tests, build and delivery, observability, recovery and release evidence. By default it plans and reviews. It does not implement an application or grant release approval.
- **Shared scenario.** All projects used authenticated browser access with cumulative phases 1 and 2. No app-store distribution, native mobile push, white labeling or custom equipment lifecycle was in scope. Only explicitly hosted software was treated as provider-operated. The model had to infer details from short English briefs. These are regression fixtures, not a customer discovery study.
- **Method.** Sixteen read-only Codex sessions outside the repository each requested the installed standards-advisor once for four cases. Saved memory reads and web search were disabled. Each answer used one row per control with four explicit decisions. The recorded text is the final controller reply. Agent start, completion and final response events were checked. No customer records, credentials or actual deployments were used.
- **Independent checks.** The offline verifier compares the exact ID set, counts distinct pairs, reconciles every displayed state with the archived response and checks selected assumptions. It also checks technology and decision wording. These checks cannot establish that all 8,000 judgments are appropriate for a real implementation. No individual business owner has approved these scopes.
- **Reproduction.** From this folder run `node verify.mjs` to audit the saved evidence without network access. For a live rerun use the recorded tasks with fresh advisor sessions and keep the same column order. Record changes as new evidence.

## System index

Choose a profile to open the 125 decisions for its batch. The first column is the system ID, independent of the control IDs.

| ID | Profile | NOW | LATER | CONFIRM | N/A |
| --- | --- | --- | --- | --- | --- |
| 01 | [ERP](batch-01.md) | 85 | 6 | 20 | 14 |
| 02 | [CRM](batch-02.md) | 85 | 17 | 7 | 16 |
| 03 | [HCM / HRIS](batch-03.md) | 85 | 7 | 17 | 16 |
| 04 | [BPM](batch-04.md) | 86 | 9 | 14 | 16 |
| 05 | [SCM](batch-05.md) | 88 | 7 | 14 | 16 |
| 06 | [WMS](batch-06.md) | 83 | 5 | 22 | 15 |
| 07 | [TMS](batch-07.md) | 89 | 7 | 11 | 18 |
| 08 | [MES](batch-08.md) | 83 | 6 | 18 | 18 |
| 09 | [PLM](batch-09.md) | 86 | 7 | 14 | 18 |
| 10 | [POS](batch-10.md) | 88 | 16 | 8 | 13 |
| 11 | [OMS](batch-11.md) | 83 | 7 | 19 | 16 |
| 12 | [EAM / CMMS](batch-12.md) | 87 | 11 | 9 | 18 |
| 13 | [Booking and reservation systems](batch-13.md) | 83 | 22 | 5 | 15 |
| 14 | [PMS](batch-14.md) | 85 | 8 | 16 | 16 |
| 15 | [CMS / DXP](batch-15.md) | 87 | 7 | 15 | 16 |
| 16 | [LMS](batch-16.md) | 85 | 8 | 14 | 18 |
| 17 | [BI / Data Warehouse](batch-01.md) | 89 | 5 | 14 | 17 |
| 18 | [ITSM](batch-02.md) | 86 | 15 | 8 | 16 |
| 19 | [DMS / ECM](batch-03.md) | 88 | 6 | 13 | 18 |
| 20 | [GRC](batch-04.md) | 87 | 9 | 13 | 16 |
| 21 | [IAM](batch-05.md) | 88 | 7 | 14 | 16 |
| 22 | [ESB / iPaaS](batch-06.md) | 89 | 5 | 16 | 15 |
| 23 | [Hospital management](batch-07.md) | 84 | 7 | 16 | 18 |
| 24 | [EMR / EHR](batch-08.md) | 83 | 6 | 18 | 18 |
| 25 | [Pharmacy management](batch-09.md) | 90 | 7 | 13 | 15 |
| 26 | [Laboratory information system](batch-10.md) | 84 | 13 | 12 | 16 |
| 27 | [Accounting](batch-11.md) | 84 | 7 | 19 | 15 |
| 28 | [Core banking](batch-12.md) | 89 | 11 | 9 | 16 |
| 29 | [Lending](batch-13.md) | 85 | 17 | 12 | 11 |
| 30 | [Insurance administration](batch-14.md) | 83 | 8 | 16 | 18 |
| 31 | [Payment gateway](batch-15.md) | 94 | 8 | 10 | 13 |
| 32 | [School management](batch-16.md) | 86 | 8 | 17 | 14 |
| 33 | [University information system](batch-01.md) | 84 | 6 | 18 | 17 |
| 34 | [Examination platform](batch-02.md) | 83 | 18 | 8 | 16 |
| 35 | [Online store](batch-03.md) | 88 | 6 | 19 | 12 |
| 36 | [Multi-vendor marketplace](batch-04.md) | 89 | 9 | 15 | 12 |
| 37 | [Subscription commerce](batch-05.md) | 85 | 7 | 21 | 12 |
| 38 | [Restaurant management](batch-06.md) | 85 | 5 | 22 | 13 |
| 39 | [Kitchen display system](batch-07.md) | 87 | 7 | 13 | 18 |
| 40 | [Food delivery](batch-08.md) | 83 | 6 | 18 | 18 |
| 41 | [Rental management](batch-09.md) | 87 | 7 | 16 | 15 |
| 42 | [Property listings](batch-10.md) | 92 | 7 | 10 | 16 |
| 43 | [Facility management](batch-11.md) | 83 | 7 | 20 | 15 |
| 44 | [Project management](batch-12.md) | 85 | 13 | 9 | 18 |
| 45 | [Time tracking](batch-13.md) | 84 | 21 | 5 | 15 |
| 46 | [Client portal](batch-14.md) | 83 | 8 | 16 | 18 |
| 47 | [Chat and messaging](batch-15.md) | 88 | 9 | 12 | 16 |
| 48 | [Notification platform](batch-16.md) | 89 | 7 | 8 | 21 |
| 49 | [Email platform](batch-01.md) | 88 | 6 | 14 | 17 |
| 50 | [Citizen services](batch-02.md) | 83 | 12 | 14 | 16 |
| 51 | [Licensing system](batch-03.md) | 84 | 7 | 16 | 18 |
| 52 | [Permit management](batch-04.md) | 85 | 9 | 15 | 16 |
| 53 | [AI SaaS](batch-05.md) | 90 | 6 | 21 | 8 |
| 54 | [Retrieval-augmented generation (RAG)](batch-06.md) | 92 | 5 | 17 | 11 |
| 55 | [AI assistant](batch-07.md) | 90 | 7 | 14 | 14 |
| 56 | [Document intelligence](batch-08.md) | 92 | 6 | 13 | 14 |
| 57 | [API gateway](batch-09.md) | 86 | 7 | 14 | 18 |
| 58 | [Developer portal](batch-10.md) | 85 | 14 | 10 | 16 |
| 59 | [Automation platform](batch-11.md) | 88 | 6 | 15 | 16 |
| 60 | [Farm management](batch-12.md) | 85 | 13 | 9 | 18 |
| 61 | [Livestock management](batch-13.md) | 83 | 21 | 6 | 15 |
| 62 | [Agricultural inventory](batch-14.md) | 83 | 8 | 16 | 18 |
| 63 | [Fleet management](batch-15.md) | 85 | 9 | 16 | 15 |
| 64 | [Field service management](batch-16.md) | 88 | 7 | 14 | 16 |
| Total | 64 systems | 5519 | 575 | 897 | 1009 |
