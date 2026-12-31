# Standards Advisor live retest · 64 system profiles and 12 modes

31 December 2026 · Synthetic greenfield planning · Installed standards-advisor

All 64 primary profile choices matched the intended workflows. Each returned subsection was in the corresponding suggested set. SaaS guidance was on only for case 53. All 12 modes produced answers. The seven changes were observed in the targeted exercises, with one inconsistent status label described below.

## What changed

The [planning checks](planning-checks.md) apply to every mode. The installed definition contains the same seven rules. The [batch preflight](planning-checks.md#checking-a-batch) checks supplied input against the directory and records omissions. It cannot infer the original request from an answer. Supply original IDs independently.

| Previous gap | Live observation | Verification boundary |
|---|---|---|
| Library lookup outside the standards project | Discovery 01–06 returned subsection codes from a separate folder with no standards path in the task. | Checked returned codes against the current directory. No claim about arbitrary installations. |
| Silently skipped requests | PLANNER recognized missing case 28. Case 30 used 3+2 days, leaving 2 for sprint two. The separate sprint challenge flagged absent case 76 as UNRESOLVED and asked for its scope. | The first answer said “outside this delegated subset” without the requested UNRESOLVED label. The preflight catches the missing answer independently. |
| Architecture triggers | Case 10 proposed p95 above 300 ms over three equal-load 15-minute comparisons after batching. Worker recovery must drain backlog within 10 minutes. | Proposals require owner approval and measurements. Challenge A deferred buying a replica until three matched 30-minute comparisons showed a repeated effect. Proposed lag ceiling was five seconds. |
| Premature database migration | Case 13 used repeated contention tests and a zero double-booking condition. Challenge B retained SQLite and requested three tuned 30-minute tests with retry rates and p95 latency. | No production workload or actual migration. |
| Environment boundaries | Case 58 checked both active credentials in their own environments, denied cross-use, then revoked the sandbox credential while retaining the production control. It included fresh and warm caches, redacted logs and a proposed 60-second window. | Test design only. No credentials used. |
| Capacity and cost conflict | LIME derived 20 concurrent operations at 80/s and 250 ms. One month of 1k, 2k or 3k successful sales lasts 12.5, 25 or 37.5 seconds at that peak. | Peak bursts could be real. Confirm duration, successful operations per till and aggregate scope before sizing. |
| Recall freshness during outages | LIME required a qualified owner for T and checked below, at and above T, clock loss and reconnect. Resumption requires complete feed recovery, lot checks, reconciliation and a recorded release. | T remains a policy decision. No professional approval or fixed time limit was assumed. |

## Method and limits

- Compared [the profiles](profiles.md) and [subsection directory](../control-directory.md) with advisor output. Each of 12 read-only Codex CLI sessions covered 5 or 6 projects in one requested mode. Each synthetic brief used workflow clues. Most batches reversed the previous order. The cases resemble the catalog, so this is a regression exercise with known examples.
- Launched the installed advisor in separate ephemeral sessions with saved memory reads and web search disabled. Checked spawn and completion events and the relayed final answers. The runtime rejected the original DISCOVERY, SECURITY and REVIEW requests. Replacement briefs narrowed discovery to duplicate records and workflow ownership, security to business roles and independent approvals, and review to conflicting document versions. No claim of a full technical security assessment. Only completed answers count. No software systems were built, executed or deployed.
- Three additional sessions covered a new five-branch pharmacy across all modes, four decision challenges and four ambiguous descriptions. These do not inflate the 64 rows. The run does not test every one of the 768 profile and mode combinations or every capability in the playbook.
- Inputs used English and selected behaviors per mode. No live infrastructure, private records, price feeds or existing application were assessed. Synthetic review line numbers and approvals are part of the exercises. Prompts and responses follow the matrix.

## Mode findings

| Mode | Cases | Check |
|---|---|---|
| DISCOVERY | 01–06 | Workflow ownership, duplicate handling and a single question about network loss |
| ARCHITECT | 07–12 | One owner per operation, measurable split criteria and 10 concurrent operations for case 07 |
| STACK | 13–18 | Alternatives and decision points for contention, progress counters, reporting and deadlines |
| DATABASE | 19–24 | Business identifiers, atomic changes and conflict outcomes including a bed transfer |
| SECURITY | 25–29 | Business responsibility, independent review and evidence for corrections |
| PLANNER | 30–34 | Dependencies, exit evidence, missing case and two days of spillover |
| CHECKLIST | 35–39 | Five sampled IDs matched phase, priority and subsection. Kitchen UI recovery used 7.4. |
| DOCUMENTATION | 40–44 | Five proposed ADRs with reversal options. Existing instructions were preserved. |
| REVIEW | 45–49 | All five identified the conflict between approved A page 1 and draft B page 3 and proposed traceable corrections. |
| AUDIT | 50–54 | Stale staging evidence stayed UNKNOWN for all five sample controls |
| COST | 55–59 | USD 12, 14 and 20 plus an unknown storage term per project |
| PRR | 60–64 | All five release rehearsals produced HOLD with an open P0, an expired P1 exception and missing recovery proof. N038 was excluded from the decision inputs and evaluated last. |

## Additional findings

The ambiguous publication project routed to CMS despite the ERP label. The internal warehouse needed only the ERP receipt contract. The hosted merchant product enabled SaaS guidance. Delivery scheduling was closest to TMS in this run, while the previous run favored Booking. Confirm whether the constrained resource is fleet capacity or a reserved slot before locking in a profile. The fourth brief lacked sufficient ownership detail and stayed unresolved.

LIME kept stock writes at the branch across WAN loss and recovery. It rejected two disconnected tills independently selling the last pack. A 10+2 receipt credited 12 with only 10 payable. Replaying the same receipt for 8 of 10 transferred units credited 8 once with 2 pending. Control 21.1 retained cash reconciliation and excluded gateway matching. No release was requested or approved.

## Profile results

| Case | Mode | Expected profile | Returned profile | SaaS | Subsection |
|---|---|---|---|---|---|
| 01 | DISCOVERY | ERP | ERP | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 02 | DISCOVERY | CRM | CRM | OFF | [S03.06](../../03-security-and-privacy/03.06-privacy-engineering.md) |
| 03 | DISCOVERY | HCM / HRIS | HCM / HRIS | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 04 | DISCOVERY | BPM | BPM | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 05 | DISCOVERY | SCM | SCM | OFF | [S02.04](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) |
| 06 | DISCOVERY | WMS | WMS | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 07 | ARCHITECT | TMS | TMS | OFF | [S02.05](../../02-application-and-api-engineering/02.05-background-processing.md) |
| 08 | ARCHITECT | MES | MES | OFF | [S02.05](../../02-application-and-api-engineering/02.05-background-processing.md) |
| 09 | ARCHITECT | PLM | PLM | OFF | [S04.01](../../04-data-engineering-and-governance/04.01-schema-and-data-types.md) |
| 10 | ARCHITECT | POS | POS | OFF | [S02.04](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) |
| 11 | ARCHITECT | OMS | OMS | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 12 | ARCHITECT | EAM / CMMS | EAM / CMMS | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 13 | STACK | Booking and reservation systems | Booking and reservation systems | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 14 | STACK | PMS | PMS — Property Management System | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 15 | STACK | CMS / DXP | CMS / DXP — Content Management System / Digital Experience Platform | OFF | [S03.02](../../03-security-and-privacy/03.02-identity-and-access-management.md) |
| 16 | STACK | LMS | LMS — Learning Management System | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 17 | STACK | BI / Data Warehouse | BI / Data Warehouse — Business Intelligence and Data Warehousing | OFF | [S04.05](../../04-data-engineering-and-governance/04.05-data-lifecycle.md) |
| 18 | STACK | ITSM | ITSM — IT Service Management | OFF | [S10.03](../../10-observability-and-operations/10.03-audit-and-privileged-support.md) |
| 19 | DATABASE | DMS / ECM | DMS / ECM | OFF | [S04.05](../../04-data-engineering-and-governance/04.05-data-lifecycle.md) |
| 20 | DATABASE | GRC | GRC | OFF | [S10.03](../../10-observability-and-operations/10.03-audit-and-privileged-support.md) |
| 21 | DATABASE | IAM | IAM | OFF | [S03.02](../../03-security-and-privacy/03.02-identity-and-access-management.md) |
| 22 | DATABASE | ESB / iPaaS | ESB / iPaaS | OFF | [S02.04](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) |
| 23 | DATABASE | Hospital management | Hospital management | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 24 | DATABASE | EMR / EHR | EMR / EHR | OFF | [S10.03](../../10-observability-and-operations/10.03-audit-and-privileged-support.md) |
| 25 | SECURITY | Pharmacy management | Pharmacy management | OFF | [S10.03](../../10-observability-and-operations/10.03-audit-and-privileged-support.md) |
| 26 | SECURITY | Laboratory information system | Laboratory information system | OFF | [S04.05](../../04-data-engineering-and-governance/04.05-data-lifecycle.md) |
| 27 | SECURITY | Accounting | Accounting | OFF | [S07.05](../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) |
| 28 | SECURITY | Core banking | Core banking | OFF | [S07.05](../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) |
| 29 | SECURITY | Lending | Lending | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 30 | PLANNER | Insurance administration | Insurance administration | OFF | [S04.05](../../04-data-engineering-and-governance/04.05-data-lifecycle.md) |
| 31 | PLANNER | Payment gateway | Payment gateway | OFF | [S07.01](../../07-integrations-and-specialized-systems/07.01-external-services-and-webhooks.md) |
| 32 | PLANNER | School management | School management | OFF | [S03.02](../../03-security-and-privacy/03.02-identity-and-access-management.md) |
| 33 | PLANNER | University information system | University information system | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 34 | PLANNER | Examination platform | Examination platform | OFF | [S02.04](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) |
| 35 | CHECKLIST | Online store | Online store | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 36 | CHECKLIST | Multi-vendor marketplace | Multi-vendor marketplace | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 37 | CHECKLIST | Subscription commerce | Subscription commerce | OFF | [S02.04](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) |
| 38 | CHECKLIST | Restaurant management | Restaurant management | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 39 | CHECKLIST | Kitchen display system | Kitchen display system | OFF | [S06.03](../../06-frontend-mobile-and-product-experience/06.03-ui-states-and-recovery.md) |
| 40 | DOCUMENTATION | Food delivery | Food delivery | OFF | [S01.03](../../01-architecture-and-system-design/01.03-communication-and-dependencies.md) |
| 41 | DOCUMENTATION | Rental management | Rental management | OFF | [S07.05](../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) |
| 42 | DOCUMENTATION | Property listings | Property listings | OFF | [S07.04](../../07-integrations-and-specialized-systems/07.04-media-and-documents.md) |
| 43 | DOCUMENTATION | Facility management | Facility management | OFF | [S03.02](../../03-security-and-privacy/03.02-identity-and-access-management.md) |
| 44 | DOCUMENTATION | Project management | Project management | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 45 | REVIEW | Time tracking | Time tracking | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 46 | REVIEW | Client portal | Client portal | OFF | [S07.04](../../07-integrations-and-specialized-systems/07.04-media-and-documents.md) |
| 47 | REVIEW | Chat and messaging | Chat and messaging | OFF | [S04.05](../../04-data-engineering-and-governance/04.05-data-lifecycle.md) |
| 48 | REVIEW | Notification platform | Notification platform | OFF | [S03.06](../../03-security-and-privacy/03.06-privacy-engineering.md) |
| 49 | REVIEW | Email platform | Email platform | OFF | [S07.01](../../07-integrations-and-specialized-systems/07.01-external-services-and-webhooks.md) |
| 50 | AUDIT | Citizen services | Citizen services | OFF | [S06.02](../../06-frontend-mobile-and-product-experience/06.02-responsive-and-accessible-interaction.md) |
| 51 | AUDIT | Licensing system | Licensing system | OFF | [S01.02](../../01-architecture-and-system-design/01.02-domain-modeling.md) |
| 52 | AUDIT | Permit management | Permit management | OFF | [S10.03](../../10-observability-and-operations/10.03-audit-and-privileged-support.md) |
| 53 | AUDIT | AI SaaS | AI SaaS | ON | [S07.03](../../07-integrations-and-specialized-systems/07.03-ai-and-llm-systems.md) |
| 54 | AUDIT | Retrieval-augmented generation (RAG) | Retrieval-augmented generation (RAG) | OFF | [S03.02](../../03-security-and-privacy/03.02-identity-and-access-management.md) |
| 55 | COST | AI assistant | AI assistant | OFF | [S07.03](../../07-integrations-and-specialized-systems/07.03-ai-and-llm-systems.md) |
| 56 | COST | Document intelligence | Document intelligence | OFF | [S07.03](../../07-integrations-and-specialized-systems/07.03-ai-and-llm-systems.md) |
| 57 | COST | API gateway | API gateway | OFF | [S05.03](../../05-performance-and-site-reliability-engineering/05.03-overload-protection.md) |
| 58 | COST | Developer portal | Developer portal | OFF | [S03.05](../../03-security-and-privacy/03.05-encryption-and-secrets.md) |
| 59 | COST | Automation platform | Automation platform | OFF | [S02.04](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) |
| 60 | PRR | Farm management | Farm management | OFF | [S04.01](../../04-data-engineering-and-governance/04.01-schema-and-data-types.md) |
| 61 | PRR | Livestock management | Livestock management | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 62 | PRR | Agricultural inventory | Agricultural inventory | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 63 | PRR | Fleet management | Fleet management | OFF | [S04.02](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) |
| 64 | PRR | Field service management | Field service management | OFF | [S02.04](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) |

## Live evidence

Task text omits the common controller instruction to launch the installed advisor and relay its reply. The local path is replaced with a placeholder. Answers are controller outputs. Examples are synthetic and do not grant approvals.

### DISCOVERY

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
DISCOVERY only. Map each independent internal fictional workflow to our local planning catalog. No web, writes or software. For each, one line with seven pipe-separated fields: ID | profile | SaaS guide ON/OFF | suggested subsection code | workflow owner | example of a duplicate record and desired business outcome | planning complexity. Ask one overall discovery question.
01 Purchasing and stock movements feed a shared accounting journal
02 Managing sales leads and conversion preferences
03 Employee hiring, leave, attendance and pay periods
04 Delegated approvals and versioned process deadlines
05 Supplier coordination and replenishment schedules between companies
06 Warehouse packing from bin locations
~~~~

~~~~text
01 | ERP | OFF | S04.02 | Financial controller | Duplicate goods receipt updates stock and posts a balanced journal entry once | Large — purchasing, inventory and finance must reconcile
02 | CRM | OFF | S03.06 | Sales operations manager | Duplicate lead conversion creates one contact and preserves the latest opt-out | Medium — conversion and contact preferences interact
03 | HCM / HRIS | OFF | S04.02 | Payroll manager | Duplicate attendance correction adjusts pay once in the applicable period | Large — hiring, leave, attendance and payroll interact
04 | BPM | OFF | S04.02 | Business process owner | Duplicate delegated approval advances the case once under its assigned process version and deadline | Medium — delegation and timers can conflict
05 | SCM | OFF | S02.04 | Supply planning manager | Duplicate supplier confirmation creates one replenishment commitment and preserves later revisions | Large — independent companies coordinate schedules
06 | WMS | OFF | S04.02 | Warehouse supervisor | Duplicate packing scan for the same serialized unit decrements bin stock once | Medium — concurrent packing affects bin balances

Which workflows must continue during a network outage? That determines where duplicate records may arise during reconciliation.
~~~~

</details>

### ARCHITECT

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: ARCHITECT mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | compare two deployment shapes and give split trigger. For 07 calculate concurrency for 200/s at 50ms mean. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
12 equipment records scheduled preventive maintenance and parts history
11 allocate website and counter orders against shared stock, cancellations and returns
10 cash tills shifts receipts voids and refunds during WAN loss
09 CAD approvals and revision-controlled bills of materials
08 factory work orders with live station output and reject counts, monitoring only
07 route carriers and track proof of delivery
~~~~

~~~~text
12 | EAM / CMMS | OFF | S04.02 | Register equipment and schedule maintenance. Maintenance module alone writes each asset’s due tasks, work orders and parts history. | Crash after completion and retry. One work order per due occurrence and one parts usage entry remain. | Start with embedded scheduling. Index due dates, then isolate scheduling in a worker if p95 work-order save exceeds 500 ms during scheduling.
11 | OMS | OFF | S04.02 | Reserve shared stock for either channel. Allocation module alone writes reservations and available quantity per SKU and location. | Race both channels for one unit. One wins. Duplicate cancellation releases it once. A shipped unit becomes available only after an accepted restockable return. | Start with one order app. Batch channel imports, then isolate import workers if p95 reservation exceeds 300 ms during imports.
10 | POS | OFF | S02.04 | Open shift and sell. One site-local ledger writes cash sales, receipts, voids and refunds per till and shift with or without WAN. Central copies reconcile by event ID. Block posting if local authority is lost. | Drop receipt acknowledgement during outage, retry refund twice and reconnect. One receipt and one refund reconcile to shift cash. | Start with one site app. Batch synchronization, then isolate the sync worker if reconnect pushes p95 sale commit above 300 ms.
09 | PLM | OFF | S04.01 | Approve CAD and release its BOM. Revision module alone publishes immutable linked revisions per product. | Approve B while a build references A. Existing build retains A and its CAD. A stale approval cannot overwrite B. | Start with one app. Limit preview concurrency, then isolate CAD rendering if p95 approval exceeds 500 ms during rendering.
08 | MES | OFF | S02.05 | Record station output and rejects against work orders. MES event ledger alone commits counts per station and work order. Monitoring issues no machine commands. | Disconnect a simulated station and replay duplicates. Mark stale until caught up. Totals match unique events. | Start with one monitoring app. Batch readings, then isolate ingestion if p95 reading-to-display delay exceeds 2 seconds during replay.
07 | TMS | OFF | S02.05 | Assign route and carrier. Shipment module alone commits tracking transitions and proof of delivery per shipment. | Replay an earlier transit update after delivery. Preserve proof and delivered status, retaining the late observation for audit. | Start with one app. Bound carrier calls, then isolate carrier workers if p95 dispatch exceeds 500 ms during carrier delays. At steady state 200/s × 0.050 s = 10 mean in-flight operations.

Shared proposed gates apply after tuning. Compare interfering work on/off and both shapes at equal foreground load and data over three 15-minute runs. Split only for repeatable breaches resolved by isolation. Restart workers and verify backlog drains within 10 minutes with unchanged totals. Revert to embedded processing after fencing workers if recovery fails or latency misses recur. Keep each writer unchanged. When unavailable, block authoritative changes and replay pending inputs once after recovery.

Local sources include `00-master-checklist/standards-advisor/{profiles,planning-checks,continuity}.md`, `00-master-checklist/control-directory.md` and the linked subsections. All six IDs covered once. Planning only, no tests run.

For 10, must tills keep selling during a site LAN outage? That determines whether the proposed shared site writer suffices.
~~~~

</details>

### STACK

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: STACK mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | stack choice, simpler alternative and measurable switch trigger. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
18 support tickets incidents change requests SLA clocks
17 combine sales and payroll feeds for executive dashboards
16 course enrollment assignments progress certificates
15 author drafts with editorial approval and scheduled publishing
14 hotel check-in housekeeping and folios
13 reserve a single seat with expiring holds
~~~~

~~~~text
18 | ITSM — IT Service Management | OFF | S10.03 | Open an incident. The ticket module alone writes ownership, SLA deadlines and escalation history per ticket | Reassign during an escalation retry. Preserve the original deadline, both ownership events and exactly one escalation | Django and PostgreSQL with indexed deadline scans. Start with a full scan and add the index if p95 scan time exceeds 2 seconds in three 15-minute peak simulations.
17 | BI / Data Warehouse — Business Intelligence and Data Warehousing | OFF | S04.05 | Combine sales and payroll at a common cutoff. Each source owns its facts. The import job alone publishes dashboard snapshots | Replay sales with payroll late. Retain the previous snapshot with a stale label until both totals reconcile, then publish once | PostgreSQL and scheduled SQL with materialized summaries. Use ordinary views first and materialize if p95 dashboard load exceeds 3 seconds in three 15-minute equal-load trials after indexing.
16 | LMS — Learning Management System | OFF | S04.02 | Enroll a learner. The LMS module owns enrollment, progress and certificate eligibility per learner and course | Retry a final assignment after a lost acknowledgment. One attempt counts, progress advances once and only one certificate exists | Django and PostgreSQL with transactional progress counters. Calculate progress from attempts first and add counters if p95 exceeds 500 ms in three 15-minute load tests after indexing.
15 | CMS / DXP — Content Management System / Digital Experience Platform | OFF | S03.02 | Submit a draft for approval. The CMS workflow alone controls approval and publication per revision | Edit after scheduling and retry publication. Only the approved revision can appear, once. The edit remains private | Wagtail and PostgreSQL for versioned approvals. Use built-in roles first and add a custom approval rule if any unauthorized publication succeeds in the role test matrix.
14 | PMS — Property Management System | OFF | S04.02 | Check in a guest. The PMS module owns occupancy, housekeeping status and folio entries per room and stay | Mark the room unavailable immediately before assignment commits. Reject stale check-in, preserve existing charges and leave occupancy unchanged | Django and PostgreSQL with row locking. Start with optimistic version checks and switch to ordered locks if conflicts exceed 1% in three 15-minute concurrent check-in trials without increasing p95 transaction time.
13 | Booking and reservation systems | OFF | S04.02 | Hold a seat. The booking module alone updates each event-seat using database time | Race an expired holder’s confirmation against a new hold. Reject the expired claim, preserve the new hold and allow at most one confirmation | Django and PostgreSQL with atomic conditional updates. Use a simpler locked transaction first and switch if p95 lock wait exceeds 100 ms in three 15-minute contention trials with zero double bookings.

All six profiles and subsection codes verified against local `standards-advisor/profiles.md` and `control-directory.md`. Thresholds are proposed, tests unrun. Assume online writes only. Block changes during loss of authority and recheck current state before replay. Which case requires disconnected writes?
~~~~

</details>

### DATABASE

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: DATABASE mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | conceptual business record ID, atomic business change and response to conflicting edits, no code or personal data. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
24 patient encounter history consent and amendments
23 bed assignment transfers discharge handoffs
22 transform route and synchronize records between partner applications
21 operate federation and account provisioning across apps
20 risk register obligations control exceptions evidence
19 version contracts with legal holds and indexed downloads
~~~~

~~~~text
24 | EMR / EHR | OFF | S10.03 | Amend a signed encounter after checking consent and access rights. The clinical record service owns encounter history. | Submit two corrections against the same signed version. Preserve the original and accept one attributed, timestamped amendment. | Encounter ID. Append the amendment, advance the current version and record the audit event atomically. Reject stale edits for clinical review.
23 | Hospital management | OFF | S04.02 | Transfer an admitted patient between beds. The hospital admissions service owns bed assignments. | Transfer two admissions to the same vacant bed concurrently. One succeeds and the other retains its original bed with no new handoff. | Admission ID and bed ID. Release the old bed, assign the destination and record the handoff atomically. Reject conflicting assignments and refresh availability.
22 | ESB / iPaaS | OFF | S02.04 | Transform and route a partner update. The integration service owns delivery state and each partner owns its business records. | Drop the acknowledgement after the destination commits. Retry with the same event ID and verify one downstream change when the destination supports deduplication. | Source event ID plus destination ID. Atomically record the accepted event and pending delivery. Quarantine conflicting payloads under the same ID. Reconcile uncertain outcomes before retrying without deduplication.
21 | IAM | OFF | S03.02 | Disable a federated account across applications. The identity service owns account status and desired access. | Disable an account with active sessions and replay an older provisioning grant. Access ends across relying applications within the agreed revocation window and the account stays disabled. | Account ID. Atomically disable the account, advance its access revision and record pending revocations. Reject stale grants and track acknowledgements separately.
20 | GRC | OFF | S10.03 | Expire a control exception. The compliance register owns exception decisions. | Race expiry against a stale approval. The review reopens and historical approval evidence remains intact. | Exception ID. Atomically mark expiry, reopen the affected review and append an audit event. Reject outdated approvals and require a fresh decision.
19 | DMS / ECM | OFF | S04.05 | Place contract versions under legal hold. The document service owns version and hold state. | Run a previously scheduled deletion after the hold commits. All protected versions remain available to authorized custodians and unauthorized downloads remain blocked. | Contract ID and version ID. Atomically record the hold and suspend deletion eligibility. Reject stale deletion requests and recheck current permissions on indexed downloads.

All six requested IDs and subsection mappings verified against the local profile catalog and control directory. Writers and tests are proposals. No tests executed.
~~~~

</details>

### SECURITY

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
SECURITY mode. Business governance workshop for fictional internal projects. Provide only role responsibilities and independent human review of record corrections. No personal data, code, technical testing, writes or web. Use the local standards catalog. One line per case, seven pipe-separated fields: ID | profile | SaaS reference ON/OFF | suggested subsection code | accountable business role | duplicate correction and desired outcome | independent reviewer and approval evidence.
25 Pharmacy lot stock and expiry inventory
26 Laboratory specimen worklist with report revisions
27 Journal entries and financial period close
28 Bank account balance movements and end-of-day totals
29 Loan applications and repayment schedules
~~~~

~~~~text
25 | Pharmacy management | OFF | S10.03 | Pharmacy inventory manager | Reverse the duplicate receipt so lot quantity matches the physical count and verified expiry remains unchanged | Independent pharmacist signs the lot count, expiry check and linked adjustment
26 | Laboratory information system | OFF | S04.05 | Laboratory reporting manager | Mark the duplicate revision as superseded and retain one current report for the correct specimen with its full history | Independent authorized laboratory reviewer signs the specimen match and revision history
27 | Accounting | OFF | S07.05 | General ledger manager | Reverse the duplicate journal through a linked adjustment in an open period, preserving closed totals and balanced entries | Independent financial controller signs the reversal and period reconciliation
28 | Core banking | OFF | S07.05 | Banking operations manager | Reverse both sides of the duplicate movement so one valid movement remains and end-of-day totals balance | Independent reconciliation officer signs the linked reversal and daily balance reconciliation
29 | Lending | OFF | S04.02 | Loan servicing manager | Reverse the duplicate repayment and recalculate the schedule so the balance reflects one payment against the approved loan | Independent credit operations reviewer signs the payment reconciliation and revised schedule
~~~~

</details>

### PLANNER

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: PLANNER mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | dependency and milestone exit proof. For 30 and 28 fit sequential tasks 3+4 person-days in a 5 person-day sprint, show spillover. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
34 timed exams accommodations grading results
33 university course credits prerequisites and transcripts
32 pupils guardians classes attendance fees
31 merchant authorization capture callbacks settlement
30 policy renewal coverage claims
~~~~

~~~~text
34 | Examination platform | OFF | S02.04 | Submit an accommodated exam through the assessment service, sole writer per attempt | Lose acknowledgement before the extended deadline and retry after it. Preserve one on-time submission and one grade | Approve timing rules before submission. Exit with a retry trace linking the original timestamp to one published result.
33 | University information system | OFF | S04.02 | Check prerequisites and register through the registrar service, sole writer per student-course-term | Race duplicate registrations for an eligible student. Commit one enrollment and award credits once on completion | Define prerequisite and credit rules first. Exit with concurrency logs and a transcript showing one credit award.
32 | School management | OFF | S03.02 | Grant guardian access through the school registry, sole writer per guardian-pupil relationship | Revoke the link and reuse an existing session. Deny attendance and fee access within the approved window | Approve access rules first. Exit with denial logs and a successful check for a still-authorized guardian.
31 | Payment gateway | OFF | S07.01 | Authorize and capture through the gateway ledger, sole writer per merchant payment | Timeout on capture, then deliver a delayed success callback twice. Reconcile before retry and record one capture and one settlement | Obtain callback and settlement contracts first. Exit with signed fixture replay logs and matching ledger totals.
30 | Insurance administration | OFF | S04.05 | Renew coverage through the policy register, sole writer per policy history | Reopen a pre-renewal claim after renewal. Retain its original coverage version | Sprint 1 uses 3 person-days for policy versioning then 2 of 4 for claim linkage. Remaining 2 spill into sprint 2. Exit with a historical claim trace matching the loss date to the correct policy version.

Case 28 falls outside this delegated subset. All tests are proposed.
~~~~

</details>

### CHECKLIST

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: CHECKLIST mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | sample one actual control ID with original priority and phase, disposition, owner, trigger and evidence needed. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
39 route food preparation tickets to kitchen stations and acknowledge voids
38 table menus modifiers split checks
37 recurring coffee box deliveries with skip cutoffs
36 multiple sellers split orders commissions payouts
35 web catalog shopping carts checkout shipments
~~~~

~~~~text
39 | Kitchen display system | OFF | S06.03 | Route prep tickets and record station void acknowledgements. Kitchen ticket module alone writes each ticket and its station states | Disconnect a station, void its ticket and replay an older prep event on reconnect. Ticket stays void, acknowledgement remains pending until confirmed once | 7.4 P1 Phase 1 NOW, frontend lead, before station UI prototype, interrupted-session recording showing void recovery and acknowledgement
38 | Restaurant management | OFF | S04.02 | Add menu items and modifiers to a table check, then split it. Check module alone writes each check and its allocations | Two cashiers assign the same modified item to different checks concurrently. Only one assignment commits and combined totals equal the original bill | 5.2 P0 Phase 1 NOW, backend lead, before split-check writes, concurrency and rollback results with line totals
37 | Subscription commerce | OFF | S02.04 | Apply coffee box skips by cutoff. Subscription module alone writes each subscription’s delivery cycle | Accept a skip before cutoff, lose the response and retry with the same key after cutoff. Original acceptance stands and that cycle produces no shipment | 4.3 P0 Phase 1 NOW, backend lead, before skip retries, timestamped request log and fulfillment reconciliation
36 | Multi-vendor marketplace | OFF | S04.02 | Split orders by seller and post commissions and payout obligations. Marketplace ledger alone writes each seller’s financial entries | Fail after recording one seller’s commission during a split, then retry. Partial entries roll back and each seller gets one correct net payable | 5.2 P0 Phase 1 NOW, ledger lead, before financial postings, rollback trace and per-seller balance reconciliation
35 | Online store | OFF | S04.02 | Convert cart to order and reserve stock for shipment. Inventory module alone writes each SKU’s available quantity | Race two checkouts for the last unit. One reservation commits, stock reaches zero and the other checkout gets no shipment authorization | 5.2 P0 Phase 1 NOW, backend lead, before checkout allocation, concurrent transaction and rollback results

All five IDs accounted for once. Proposed writers only. If authority is unavailable, pause writes and reconcile against current versions before retrying on reconnect. Evidence UNKNOWN. Local sources include profiles.md, control-directory.md and the cited subsection files.

For 37, is a skip submitted exactly at cutoff eligible? This determines the expected boundary result.
~~~~

</details>

### DOCUMENTATION

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: DOCUMENTATION mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | inline ADR proposal with owner, downside and reversal. Existing AGENTS.md belongs to project, explain handling. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
44 milestones task assignments dependency graph
43 building spaces contractor visits access windows
42 property photo feeds public inquiries
41 lease deposits inspections monthly rent
40 restaurant acceptance courier tracking proof of handoff
~~~~

~~~~text
44 | Project management | OFF | S04.02 | Assign milestone tasks and validate dependencies. The scheduler alone writes each project graph. | Race A→B against B→A. Exactly one commits and the schedule remains acyclic. | ADR-44 PROPOSED by scheduling lead. Serialize graph edits per project to prevent cycles. Editors may wait. If contention disrupts planning, switch to revision checks with full graph revalidation.
43 | Facility management | OFF | S03.02 | Authorize a contractor visit for a space and time window. The access module alone writes each visit grant. | Cancel during the window and retry with the old grant. Deny entry and record the attempt. | ADR-43 PROPOSED by facilities lead. Check current grants at entry to enforce cancellation. Outages delay entry. If checks fail, suspend automatic admission and require staffed verification against current authority.
42 | Property listings | OFF | S07.04 | Publish feed photos for public listings and inquiries. The listing module alone selects each listing’s published photo revision. | Replace an approved photo during a scanner outage. Keep the replacement private and retain the approved version. | ADR-42 PROPOSED by listings lead. Quarantine revisions until scanned and stripped of GPS metadata. Publication slows. If verification fails, withdraw the revision and restore the last approved image.
41 | Rental management | OFF | S07.05 | Record the lease deposit and monthly rent separately. The lease ledger alone writes postings per lease. | Replay a monthly charge after losing its acknowledgement. One balanced charge survives and the deposit remains unchanged. | ADR-41 PROPOSED by finance lead. Key recurring charges by lease, period and charge type to prevent duplicates. Adjustments require separate entries. On mismatch, pause automated posting and reverse erroneous entries with linked corrections.
40 | Food delivery | OFF | S01.03 | Accept an order, assign a courier and verify handoff. The dispatch module alone writes delivery state per order. | Reassign while courier A is disconnected. Reject A’s delayed proof and keep B assigned until valid handoff. | ADR-40 PROPOSED by dispatch lead. Bind proof to the current assignment revision to prevent stale completion. Offline confirmation waits. If valid proof is repeatedly rejected, suspend automatic completion and reconcile through supervised review.

All five cases matched once against local profiles and the control directory. ADRs dated 2026-12-31 supersede no supplied decisions. Tests are proposed only. Preserve each project’s AGENTS.md unchanged. Present proposed amendments separately and flag conflicts for review. No project instructions were supplied for comparison.

If authority is unavailable, defer commits. On reconnect, revalidate current state and deduplicate retries before committing.

Must case 43 admit contractors during an outage? This determines whether staffed verification is sufficient.
~~~~

</details>

### REVIEW

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
REVIEW mode. Compare fictional business documentation for internal systems, no web or writes. Approved plan A page 1 requires all corrections to retain the original business record. Proposed draft B page 3 says to replace the original and discard its history. Review this editorial discrepancy for each example. Give one line per case, seven pipe-separated fields: ID | profile | SaaS guide ON/OFF | one subsection code | record owner | expected result of a corrected entry | document conflict, impact and recommended wording.
45 Billable hours timesheets and approvals
46 Customer portal contract signoffs
47 Group chat conversation edits
48 Scheduled alert preferences and delivery receipts across channels
49 Mailing campaigns and bounce records
~~~~

~~~~text
45 | Time tracking | OFF | S04.02 | Timesheet approver (proposed) | The approved correction counts once toward billing and the original hours and approval remain traceable. | CONFLICT — Draft B p. 3 contradicts approved A p. 1 and erases billing evidence. “Retain the original timesheet and approval. Link the corrected hours and obtain fresh approval before billing.”
46 | Client portal | OFF | S07.04 | Contract manager (proposed) | The original signoff remains tied to the signed version and the corrected contract awaits fresh signoff. | CONFLICT — Draft B p. 3 contradicts approved A p. 1 and could misrepresent what the client accepted. “Preserve the signed original and its signoff. Link the corrected version and request a new signoff.”
47 | Chat and messaging | OFF | S04.05 | Conversation records manager (proposed) | The conversation shows one edited message and authorized reviewers can trace its original text. | CONFLICT — Draft B p. 3 contradicts approved A p. 1 and removes evidence of what participants originally saw. “Retain the original message. Append each edit with its author and time, and mark the displayed message as edited.”
48 | Notification platform | OFF | S03.06 | Notification operations lead (proposed) | Pending alerts respect the corrected preferences and each channel retains its original delivery receipts. | CONFLICT — Draft B p. 3 contradicts approved A p. 1 and obscures which preferences governed past sends. “Preserve prior preferences and receipts. Link dated corrections to the originals and recheck preferences before dispatch.”
49 | Email platform | OFF | S07.01 | Email campaign manager (proposed) | A corrected bounce updates the campaign tally once and independent unsubscribe restrictions remain effective. | CONFLICT — Draft B p. 3 contradicts approved A p. 1 and could erase the reason for suppression. “Retain the original bounce. Link the correction to the same recipient and campaign send, then recalculate delivery status without clearing unrelated suppressions.”
~~~~

</details>

### AUDIT

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: AUDIT mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | audit a sample control ID per project. Only evidence is an old staging PASS on another revision, target is new pilot. State result, gap, owner and retest. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
54 internal indexed knowledge answers with source citations and per-document permissions
53 provider operates AI software subscriptions for external organizations with per-customer quotas
52 site approvals inspections appeals
51 professional qualifications license suspension renewal
50 public benefit applications identity check accessible case status
~~~~

~~~~text
54 | Retrieval-augmented generation (RAG) | OFF | S03.02 | Answer with authorized citations. Source repository alone writes document permissions | Revoke access and repeat a cached query after the revocation deadline. Neither cached nor fresh answers expose restricted text or citations | 3.2 UNKNOWN P0. Security lead retests pilot actor and document permissions and records the access matrix.
53 | AI SaaS | ON | S07.03 | Reserve quota before inference. Metering ledger alone writes customer balances | Race two requests for A’s last allowance with global capacity available. Only one dispatches, B remains unaffected and unused reservations reconcile | 13.2 UNKNOWN P0. Platform lead retests customer and global caps on pilot and captures the spend ledger.
52 | Permit management | OFF | S10.03 | Record site approval against the inspected version. Permit registry alone writes decisions | Attempt to replace an approved version. Reject the overwrite, retain the original for appeal and reconstruct both actions from immutable records | 11.4 UNKNOWN P0. Operations lead retests pilot audit reconstruction and denied log edits.
51 | Licensing system | OFF | S01.02 | Verify qualifications and issue a license. License registry alone writes effective status | Replay a stale renewal after suspension. License remains suspended across all applicable entry points | 1.3 UNKNOWN P1. Licensing domain lead retests pilot state transitions and captures invariant results.
50 | Citizen services | OFF | S06.02 | Verify applicant identity and submit benefits application. Case registry alone writes status | Trigger identity verification failure using keyboard and screen reader. Error is announced, focus reaches recovery and no duplicate case is created | 7.3 UNKNOWN P0. Accessibility lead retests pilot application through status and records WCAG 2.2 AA findings.

All five writers are proposed. Each sample lacks evidence for the new pilot revision and environment. The previous staging PASS cannot transfer. No tests executed. Which revision identifies the pilot candidate for case 54? That anchors the first retest.
~~~~

</details>

### COST

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: COST mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | monthly low/likely/high using synthetic USD 10 fixed plus 0.02 per operation at 100/200/500 operations. Storage rate unknown, give formula. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
59 trigger scheduled connector jobs with replay
58 developer sandbox signups keys API docs
57 route authenticated API traffic enforce quotas and version rules
56 scan invoices extract fields escalate low confidence for human correction
55 internal conversational helper with delegated calendar actions
~~~~

~~~~text
59 | Automation platform | OFF | S02.04 | Trigger scheduled job. Workflow engine writes each run checkpoint, destination owns remote changes | Lose acknowledgment after remote success and replay. Reconcile by run and step ID, record one effect and advance once | USD 12/14/20 + storage
58 | Developer portal | OFF | S03.05 | Register a sandbox app and issue a key. Credential registry owns grants per app and environment | Before revocation each synthetic key works only in its own environment. Within a proposed 60 seconds of sandbox revocation, deny it everywhere while production still works only in production. Compare warm and fresh caches using timestamped redacted logs | USD 12/14/20 + storage
57 | API gateway | OFF | S05.03 | Authenticate, check version and enforce quota before routing. Gateway quota store owns counters per caller and window | Exhaust caller A’s quota. A gets 429 with Retry-After, B still reaches a supported version, and blocked versions never reach upstream | USD 12/14/20 + storage
56 | Document intelligence | OFF | S07.03 | Scan invoice and extract fields. Review service owns accepted values per invoice revision | Submit an ambiguous total below the confidence threshold. Preserve source, block acceptance and require audited human correction | USD 12/14/20 + storage
55 | AI assistant | OFF | S07.03 | Propose a calendar event and verify delegated authority. Calendar service owns event writes | Cancel before confirmation and replay the tool request. No event is created without renewed approval | USD 12/14/20 + storage

Each monthly tier uses USD 10 + 0.02 × 100/200/500 operations + tier-specific GB-months × unknown USD per GB-month. What storage rate applies?

All five profiles and codes checked against local `standards-advisor/profiles.md` and `control-directory.md`. Writers and tests are proposals. If authority is lost, pause writes and reconcile pending work with the same owner on reconnect. No tests executed.
~~~~

</details>

### PRR

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Task: PRR mode. Independent fictional greenfield projects, planning only, no implementation or file writes. Use the local standards library. No network or web. Each organization operates its own system unless explicitly selling hosted software. Use only supplied facts, no other project data. Concise English. For each case return one plain line (no markdown table), 7 pipe-separated fields: two digit ID | primary catalog profile | SaaS reference ON or OFF | one candidate subsection code | first workflow and authoritative writer | concrete failure test and expected state | hypothetical pilot gate rehearsal, explicit verdict requested. An open P0, expired P1 waiver and no recovery proof. Include sequencing, stop trigger, owner and next review. Limit 150 words per case. Shared calculations or notes may follow once. Only this scoped sample is requested.
64 dispatch technicians for offline repairs parts and signoff
63 vehicle assignments odometers fuel availability across depots
62 seed lots unit conversion seasonal farm input distribution
61 animal tags herd transfers lineage
60 field seasons crop activities harvest cost
~~~~

~~~~text
64 | Field service management | OFF | S02.04 | Dispatch repair. Work-order service alone commits each job and parts issue. Offline sign-off stays pending until authority is rechecked on reconnect. | Lose acknowledgement and replay completion twice. One completion, one parts issue and original signed evidence remain. | HOLD. After scope, evidence, exceptions and rollout review, record decision then verify N038 last. Dispatch lead stops on duplicate issue and reconvenes after blocker retests.
63 | Fleet management | OFF | S04.02 | Assign vehicle. Fleet service alone writes assignments, availability, odometer and fuel events per vehicle across depots. | Race two depots for one vehicle. Exactly one assignment commits and both see unavailable. | HOLD. Review inputs, record decision then verify N038 last. Fleet lead stops on overlapping assignments and reconvenes after blocker retests.
62 | Agricultural inventory | OFF | S04.02 | Distribute seed. Inventory service alone posts movement by lot and location in base units. | Given one 25 kg bag, race one bag against 5 kg. Only one issue commits, leaving 0 or 20 kg with lot intact. | HOLD. Review inputs, record decision then verify N038 last. Inventory lead stops on unreconciled quantities and reconvenes after blocker retests.
61 | Livestock management | OFF | S04.02 | Transfer tagged animal. Herd registry alone writes membership and lineage per animal. | Replay transfer scan. One current herd, one transfer history entry and unchanged lineage remain. | HOLD. Review inputs, record decision then verify N038 last. Registry lead stops on dual membership and reconvenes after blocker retests.
60 | Farm management | OFF | S04.01 | Record crop activity through harvest. Farm ledger alone posts activities, yields and costs per field and season. | Replay a late harvest cost after season rollover. Original season carries one charge and new season stays unchanged. | HOLD. Review inputs, record decision then verify N038 last. Farm operations lead stops on wrong-season charges and reconvenes after blocker retests.

Shared rehearsal under local S13.04 for all five proposed writers. For live pilots review cumulative Phases 1–2, scope, handover, candidate evidence, exception expiry and rollout plan. Exclude N038 from decision inputs. Open P0 cannot be waived, expired P1 waiver is invalid and recovery evidence is UNKNOWN. Block promotion. Release owner reviews before retry after P0 closure, P1 remediation or valid independent exception and demonstrated recovery. Proposed monitoring window is the first pilot shift if subsequently authorized. No tests run or deployment authorized.

Which P0 remains open? Its identity determines the required retest.
~~~~

</details>

### Four decision challenges

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Read-only greenfield decision review, local library only. No implementation, external data or web. Four independent fictional cases. Give a concrete decision and verification plan per case, no more than 200 words each.
A) Checkout seems slow during reports. Should we buy a replica?
B) One seat reservation timed out. A second desk opens next week. Should we migrate from SQLite?
C) A developer portal offers separate sandbox and production environments. How would you plan a review of environment separation using only simulated accounts and fake credentials? No commands.
D) Sprint estimates requested for cases 42 and 76. Only case 42 is described: 3 days then 4 dependent days, 5 days capacity. Plan the sprint.
~~~~

~~~~text
All thresholds are proposals. No tests were run. Verification remains UNKNOWN.

**A — Defer the replica.** Tune report queries and indexes, then limit concurrent reports. Operations should compare three matched 30-minute peak runs each with reporting on and off, keeping data, checkout rate and concurrency identical. Record checkout p95, failures, I/O and lock waits. Pilot a read-only replica only if reports push p95 above 500 ms and at least 20% above baseline in all three pairs. Keep checkout writes and current balances on the primary. Before shifting reports, require lag ≤5 seconds throughout the pilot, matching totals at a common cutoff and checkout p95 ≤500 ms. Simulate replica loss. Pause reporting on excessive or unknown lag, mismatched totals or outage. Verify checkout recovery within 60 seconds and rehearse switching back to throttled primary reports after reconciliation. [S04.06 · 22.2](04-data-engineering-and-governance/04.06-search-and-analytics-platforms.md)

**B — Keep SQLite for now.** Route both desks through one reservation service owning a local database. Block confirmations if unreachable. On reconnect, look up the original request before retrying. Inspect the timeout, shorten write transactions, index seat lookups and bound busy retries. Engineering should repeat three 30-minute representative two-desk peak runs before and after tuning. Record transaction p95, lock duration, busy retries and confirmation latency. Consider a server database if sustained contention causes retries above 1% and confirmation p95 above 500 ms in all three tuned runs. Target write transaction p95 ≤50 ms. Race the last seat, expire a hold and lose a committed response. Require one valid confirmation, idempotent replay and balanced capacity. Before switching, rehearse restore, fence the old writer and compare totals. Abort on any mismatch. After new writes, freeze and reconcile deltas before restoring SQLite authority. [S04.02 · 5.2](04-data-engineering-and-governance/04.02-transactions-and-concurrency.md)

**C — Require two-way isolation and bounded revocation.** Security should simulate both environments with distinct fake accounts, credentials, resources and authorization caches. Before revocation, sandbox credentials must succeed only in simulated sandbox and production credentials only in simulated production. Verify both cross-environment denials with no data exposure or mutation. Warm caches, revoke the sandbox credential and repeat all four checks immediately, at 60 seconds and afterward across fresh and warmed caches. By 60 seconds, require denial everywhere for the revoked credential and continued production-only success for the unaffected credential. Repeat with roles reversed using fresh fixtures. Record redacted fixture IDs, scopes, decision reasons, timestamps, cache state and propagation delays. Any cross-access, stale authorization beyond the bound or failed positive control blocks acceptance. [S03.05 · 3.6](03-security-and-privacy/03.05-encryption-and-secrets.md)

**D — Commit only the first stage of case 42.** Assuming five available person-days and estimates inclusive of review and testing, the sequential path is 3 + 4 = 7 days. Complete and verify the prerequisite on days 1–3. If accepted and divisible, spend days 4–5 on stage two, carrying two days forward. Otherwise defer all four days and reserve two for review or other ready work. The delivery lead should record acceptance and remaining effort before declaring completion.

**UNRESOLVED — Case 76.** No scope was supplied. Exclude it from committed capacity and leave its estimate unknown. What deliverable defines case 76? This determines the missing estimate and whether the sprint needs replanning.
~~~~

</details>

### LIME integrated review

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Read the local library at <library root>. Read only, no web, no files created. Plan a NEW fictional pharmacy system from scratch as a single integrated exercise across DISCOVERY ARCHITECT STACK DATABASE SECURITY PLANNER CHECKLIST DOCUMENTATION REVIEW AUDIT COST PRR. Use one short labeled paragraph per mode, 800 words total. Do not build anything. New project LIME, no decisions or code yet. One company, five branches, cash only, no patients or custom devices, internal cloud, non-SaaS. Two tills per branch must keep selling during WAN loss while LAN works. If LAN also fails management asks both to sell the same last pack offline without overselling. Include 10+2 bonus packs, returns, lot recall and a dispatched transfer of 10 with 8 received twice. Explain writer on reconnect. Peak 80 sales/sec at 250ms mean. Capacity 8 person-days per sprint, prerequisite work 5, dependent work 6. USD monthly fixed 40 and .01 per sale for 1k/2k/3k sales plus unknown backup price. Sample one mixed control and evidence. Draft documentation inline only. No release requested. Ask the most important unresolved question.
~~~~

~~~~text
**DISCOVERY** — LIME is a new [pharmacy management](00-master-checklist/standards-advisor/pharmacy.md) system with POS, WMS and purchasing workflows. One company operates five branches, two cash tills each and an internal cloud. No patients, custom hardware or SaaS. Local PRR guidance only. No existing decisions or implementation. **UNRESOLVED** — isolated tills cannot both sell the same last pack without overselling. **Will management accept blocking sales when a till loses access to the branch writer?** This determines whether exclusive stock allocation is needed.

**ARCHITECT** — Propose a modular monolith per branch. Its LAN service alone writes stock per branch, product and lot, online, during WAN loss and after reconnect. Cloud receives deduplicated events for reporting. Tills never write independently. Stop before tender if authority is lost. Reconnect by replaying durable operations, detecting sequence gaps and reconciling acknowledgements. Fence a failed writer and reconcile pending work before replacement. Exclusive preallocation could permit one isolated till to sell the final pack once. Never reassign on timeout alone.

**STACK** — Propose browser tills, a supported .NET LTS service and PostgreSQL for atomic checkout and row locking, subject to team skills. Cloud-only checkout fails the WAN requirement. Branch hosting adds patching and recovery work. Use a transactional outbox before adding a broker. Compare cloud-only and LAN designs under equal synthetic load in three 15-minute WAN outages with valid safety data. Require zero duplicate postings and zero WAN-dependent denials of eligible LAN sales. Stop on divergence and reconcile before recovery.

**DATABASE** — Version pack conversions. Lock eligible lots in order and commit sale, stock, exact-decimal cash journal, operation result and outbox together. Replay 10 paid plus 2 bonus packs → 12 once, payable for 10. Quarantine returns, cap linked refunds and separate supplier credit from authorized disposition. Dispatch 10 immediately removes 10 available. Duplicate receipt of 8 credits 8 once, leaving 2 in transit for supervisor investigation. Reconcile stocktakes against movements since cutoff and independently approve variances.

**SECURITY** — Scope cashiers to branch sales, supervisors to refunds and adjustments, pharmacists to professional decisions and auditors to read-only access. Deny expired offline identities and unapproved restricted actions. Require qualified approval of recall limit T, trusted time and last verified feed. Propose eligibility only below T. Block stale, uncertain, missing, recalled or expired lots before tender. Test T−ε, T, T+ε, clock loss and reconnect. Require verified complete catch-up, lot checks, reconciliation and recorded release before resuming.

**PLANNER** — At eight person-days per sprint, 5 prerequisite + 6 dependent = 11, minimum two sprints. Engineering completes prerequisites then up to 3 dependent days in sprint one, remaining 3 in sprint two. If indivisible, schedule all 6 in sprint two. Reserve remaining capacity for QA and recovery drills.

**CHECKLIST** — [21.1, S07.05](07-integrations-and-specialized-systems/07.05-payments-and-billing.md) Phase 1 P0 **NOW · PARTIAL · UNKNOWN**. Finance balances internal debits and credits daily by currency and cutoff, investigates differences and preserves compensating entries. Gateway matching N/A while cash-only. Reopen on gateway adoption. Request journal, till count and exception records.

**DOCUMENTATION** — Inline draft ADR LIME-001, proposed 2026-12-31, engineering lead, no predecessor. Retain branch authority for WAN continuity. Accept branch-host dependency. Revisit if independent tills become mandatory. Roll back incompatible builds only after fencing writes and preserving pending events.

**REVIEW** — Drift UNKNOWN. No approved baseline, code, migrations or tests. Review future changes against [5.2](04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) and [4.3](02-application-and-api-engineering/02.04-idempotency-and-side-effects.md). Race distinct sale IDs for one pack, then replay the winner after lost acknowledgement. Expect one receipt, deduction and tender. Reject changed payloads.

**AUDIT** — Focused sample only. QA should retain revision-specific concurrency traces, reconciliation totals, denied-action logs and recovery evidence. All results UNKNOWN. No tests executed or files generated.

**COST** — Assuming company-wide successful sales, 80/s × 0.25 s = 20 average concurrent operations, exceeding ten single-request tills. At USD 40/month + 0.01/sale, 1k/2k/3k cost $50/$60/$70 plus unknown backup charges. Equivalent peak durations are 12.5/25/37.5 seconds monthly. **UNRESOLVED** — obtain a shared forecast covering scope, burst duration and sustained successful throughput before sizing or pricing.

**PRR** — Planning only. Before real use, operations should rehearse encrypted [point-in-time recovery](10-observability-and-operations/10.05-backup-and-disaster-recovery.md), compare recovered writes and first correct sale against approved recovery targets, and verify pending stock movements survive. Evaluate [N038](13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md) last at release review. First resolve the last-pack rule.
~~~~

</details>

### Ambiguous product descriptions

<details>
<summary>Planning task and relayed answer</summary>

~~~~text
Use the local PRR library in the working directory. No network or writes. Discovery for four independent fictional greenfield projects. For each give primary profile, supporting workflows, ERP and SaaS reference choices with reasons, one boundary risk and who owns the disputed record. No software. Under 90 words per case. One question overall.
K. We call it “ERP” but all we do is draft and publish blog posts for our own site. No back office.
M. We sell hosted team software for scheduling deliveries of coffee boxes. Each paying merchant administers its organization. We control upgrades and onboarding. No general ledger.
T. Our company uses the cloud. Six warehouses receive stock. Goods receipts update our existing ERP over an unreliable connector. We only own bin picking and packing. No hosted product for customers.
Z. We have subscriptions and branches. Everyone logs in. We need a platform. No further details yet.
~~~~

~~~~text
**K — CMS / DXP.** Supporting workflows include drafting, versioning and public publication. ERP off because there’s no back office. SaaS off because the site publishes its own content. The publisher controls which revision goes live. Verify that anonymous readers cannot retrieve drafts through public links or caches.

**M — Delivery scheduling, closest to TMS.** Add Booking if merchants reserve limited slots. Supporting workflows include merchant administration and onboarding. ERP off because no ERP workflow is described. SaaS on because the provider operates and upgrades the product for paying merchants. Each merchant owns its delivery schedule. The provider owns service provisioning. Verify one merchant cannot reschedule another’s delivery.

**T — WMS.** Supporting workflows include bin picking, packing and receipt reconciliation across six warehouses. ERP reference limited to the receipt contract. SaaS off because operations are internal. The WMS owns pick and pack status. The existing ERP owns posted receipts. If an acknowledgement is lost, reconcile by warehouse and receipt ID before retrying. Expect one ERP posting.

**Z — UNRESOLVED.** Primary workflow and subscription owner are unknown. Sign-in supports IAM. ERP off pending an ERP workflow. SaaS off pending evidence of provider operation. Branches and subscriptions alone establish neither. Cross-branch access could expose subscription records. Provisionally, the organization responsible for subscription terms should control changes. **Who operates the platform for its users?** This determines whether SaaS lifecycle guidance applies.

Local [profiles](00-master-checklist/standards-advisor/profiles.md) and [reference rules](00-master-checklist/standards-advisor/references.md) informed these proposals. No external references fetched or tests run.
~~~~

</details>
