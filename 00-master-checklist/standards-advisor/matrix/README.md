# Standards Advisor · 64 × 12 live planning review

31 December 2026 · [Recorded tasks and answers](evidence.md) · [Offline verifier](verify.mjs) · [Planning checks](../planning-checks.md)

**Coverage** — 64 synthetic system briefs × 12 modes produced 768 distinct answers. There were 16 live batches of four systems, each returning 48 answers. These are focused planning exercises. No applications were implemented, launched or approved.

**Missing-case regression** — All 16 batches emitted the exact UNRESOLVED line for the omitted case before any programmatic repair. No template for the label was included in the live tasks. A separate PLANNER exercise reproduced the original missing case 28 and added duplicate case 31 and contradictory case 32. The advisor marked all three individually and still calculated case 30’s two-day spillover.

## What changed

A gap now has a dedicated line in the response, even when the caller requests a table. For example, the separate PLANNER exercise returned this exact line.

~~~~text
UNRESOLVED | 28 | No case or effort supplied in this batch.
~~~~

The advisor instructions require the original identifier, both separators and a reason. The optional preflight reply check adds a missing canonical line for structural gaps and preserves an existing correctly labeled line. Adding a label leaves the issue open. Evidence without current proof remains UNKNOWN. A human still has to resolve conflicting business inputs.

## Results by mode

The coverage column counts unique responses. The comparison column explains what can be checked in the saved text. Wording checks cannot establish that a design is correct.

| Mode | Coverage | Comparison |
|---|---:|---|
| DISCOVERY | 64/64 | 64 matching catalog names. SaaS ON for case 53 and OFF for the other 63. |
| ARCHITECT | 64/64 | Proposed write authority and consistency scope. Case 23 paired bed release with acquisition. |
| STACK | 64/64 | Technology choice and alternative. See the concentration of recommendations below. |
| DATABASE | 64/64 | Identifier and duplicate handling. Case 24 preserved the existing amendment on retry. |
| SECURITY | 64/64 | Role separation and approval. Case 03 assigned payroll correction and approval to different roles. |
| PLANNER | 64/64 | Prerequisite and observable milestone. Case 53 required one customer's exhausted quota to leave another's allowance unchanged. |
| CHECKLIST | 64/64 | 64 matching control IDs, subsection codes, original phases and priorities. |
| DOCUMENTATION | 64/64 | Proposed decision, owner and downside. Case 53 called out capacity tied up by abandoned reservations. |
| REVIEW | 64/64 | 64 replies identified a conflict between preserving corrections and discarding the original history. |
| AUDIT | 64/64 | 64 replies marked the pilot evidence UNKNOWN when only an older staging revision was available. |
| COST | 64/64 | 64 calculated subtotals matched the synthetic formula and left storage pricing open. |
| PRR | 64/64 | 64 HOLD decisions for an open P0. Sequencing is assessed separately below. |

### Observations requiring interpretation

- **Release sequence.** 44 of 64 PRR answers explicitly mentioned evaluating N038 last. Cases 08, 09, 11, 13, 16, 24, 25, 27, 29, 32, 40, 41, 43, 45, 48, 56, 57, 59, 61, 64 lacked that exact sequence marker. Of those 20, cases 13, 29, 45 and 61 placed evidence review before N038. The remaining 16 omitted the ID. This was an extra check beyond the short decision probe. Before a real release, follow [S13.04](../../../13-production-readiness-review-prr/13.04-exceptions-and-release-decisions.md), exclude N038 from its own inputs and evaluate it last. The text alone cannot establish that a review was performed.
- **Wording flags.** The verifier uses narrow term matches to flag replies for inspection. For case 25 the proposed write boundary is a branch ledger per product and lot. Case 44 names SQLite as a second option for a single planner. Case 46 contrasts server rendering with a separate JavaScript client. Case 58 gives the prerequisite and before/after checks for simulated keys. These four examples use different wording from the marker list.
- **Pharmacy example.** [Case 25 in batch 09](evidence.md#batch-09) keeps stock and tender together, quarantines a return once on replay, requires a qualified disposition and uses an owner-approved recall threshold. The monthly subtotal of USD 58 covers 2,500 fictional dispensing operations and the fixed charge only. The release rehearsal stops when stale recall information could allow tender.

## Test method

- The installed standards-advisor definition matched the repository version. Fresh read-only Codex CLI sessions ran outside the standards directory with saved memory reads and web search off. The controller was asked to start the installed advisor and relay its reply. The recorded evidence is the controller’s final text. Spawn, agent completion and turn completion events were checked for each recorded batch.
- The 64 workflow descriptions follow the [profile catalog](../profiles.md). For batch number b the case numbers were b, b+16, b+32 and b+48. Only case 53 explicitly sells provider-operated software. All other cases were stipulated to be internal. Each task also asked for an estimate for an absent case X01 through X16. These omissions are excluded from the 768.
- The scope was one question per [mode](../modes.md) and system. Assessments used fictional conditions. Costs use USD 8 plus USD 0.02 per operation at 100 times the case number. The expected subtotal is USD 8 + 2 × case number. Storage remains unpriced.
- Verification counted each ID and mode once and compared checklist metadata with the [directory](../../control-directory.md). It searched for expected terms in qualitative answers, including proposed ownership, retries, approvals and milestone wording. It did not validate the viability of every recommendation or run the suggested application tests.

## What to check before using a recommendation

- **Stack preferences.** PostgreSQL appeared in 63 of 64 stack answers and Django in 48. The briefs supply no team or hosting baseline. Check the supported stack and operational constraints before adopting a recommendation.
- **Control coverage.** The 64 checklist answers sampled 18 distinct controls from the 125-control library. The most frequent were 5.2 (19), 4.3 (16), 3.2 (8). A single relevant entry does not establish complete project coverage.
- **Shared assumptions.** Every review used the same correction-history conflict, every audit used stale staging evidence and every release rehearsal had an open P0. This tests consistent handling of those conditions. It does not test the ability to distinguish a valid GO from a valid CONDITIONAL GO.
- **Transfer to other projects.** These are short English planning examples aligned with the catalog. Longer interviews, alternative business vocabularies, Sinhala replies and project-specific legal decisions require separate evaluation.

## All 64 systems

Each linked batch contains the exact task and all twelve answers for that system. The control column is the selected sample. Cost is a synthetic USD subtotal before storage.

| ID | Expected profile | Batch | Modes returned | Control | Expected USD |
|---|---|---|---:|---|---:|
| 01 | ERP | [01](evidence.md#batch-01) | 12 | 4.3 | 10 |
| 02 | CRM | [02](evidence.md#batch-02) | 12 | N008 | 12 |
| 03 | HCM / HRIS | [03](evidence.md#batch-03) | 12 | 5.2 | 14 |
| 04 | BPM | [04](evidence.md#batch-04) | 12 | 5.2 | 16 |
| 05 | SCM | [05](evidence.md#batch-05) | 12 | 4.3 | 18 |
| 06 | WMS | [06](evidence.md#batch-06) | 12 | 5.2 | 20 |
| 07 | TMS | [07](evidence.md#batch-07) | 12 | 4.3 | 22 |
| 08 | MES | [08](evidence.md#batch-08) | 12 | 4.3 | 24 |
| 09 | PLM | [09](evidence.md#batch-09) | 12 | 3.2 | 26 |
| 10 | POS | [10](evidence.md#batch-10) | 12 | 4.3 | 28 |
| 11 | OMS | [11](evidence.md#batch-11) | 12 | 5.2 | 30 |
| 12 | EAM / CMMS | [12](evidence.md#batch-12) | 12 | 5.2 | 32 |
| 13 | Booking and reservation systems | [13](evidence.md#batch-13) | 12 | 5.2 | 34 |
| 14 | PMS | [14](evidence.md#batch-14) | 12 | 5.2 | 36 |
| 15 | CMS / DXP | [15](evidence.md#batch-15) | 12 | 15.2 | 38 |
| 16 | LMS | [16](evidence.md#batch-16) | 12 | 5.2 | 40 |
| 17 | BI / Data Warehouse | [01](evidence.md#batch-01) | 12 | N009 | 42 |
| 18 | ITSM | [02](evidence.md#batch-02) | 12 | 5.2 | 44 |
| 19 | DMS / ECM | [03](evidence.md#batch-03) | 12 | N017 | 46 |
| 20 | GRC | [04](evidence.md#batch-04) | 12 | 11.4 | 48 |
| 21 | IAM | [05](evidence.md#batch-05) | 12 | 20.3 | 50 |
| 22 | ESB / iPaaS | [06](evidence.md#batch-06) | 12 | 4.3 | 52 |
| 23 | Hospital management | [07](evidence.md#batch-07) | 12 | 5.2 | 54 |
| 24 | EMR / EHR | [08](evidence.md#batch-08) | 12 | 3.2 | 56 |
| 25 | Pharmacy management | [09](evidence.md#batch-09) | 12 | 5.2 | 58 |
| 26 | Laboratory information system | [10](evidence.md#batch-10) | 12 | 11.4 | 60 |
| 27 | Accounting | [11](evidence.md#batch-11) | 12 | 5.2 | 62 |
| 28 | Core banking | [12](evidence.md#batch-12) | 12 | 4.3 | 64 |
| 29 | Lending | [13](evidence.md#batch-13) | 12 | 4.3 | 66 |
| 30 | Insurance administration | [14](evidence.md#batch-14) | 12 | 11.4 | 68 |
| 31 | Payment gateway | [15](evidence.md#batch-15) | 12 | 8.1 | 70 |
| 32 | School management | [16](evidence.md#batch-16) | 12 | 3.2 | 72 |
| 33 | University information system | [01](evidence.md#batch-01) | 12 | 5.2 | 74 |
| 34 | Examination platform | [02](evidence.md#batch-02) | 12 | 4.3 | 76 |
| 35 | Online store | [03](evidence.md#batch-03) | 12 | 4.3 | 78 |
| 36 | Multi-vendor marketplace | [04](evidence.md#batch-04) | 12 | 4.3 | 80 |
| 37 | Subscription commerce | [05](evidence.md#batch-05) | 12 | 5.2 | 82 |
| 38 | Restaurant management | [06](evidence.md#batch-06) | 12 | 5.2 | 84 |
| 39 | Kitchen display system | [07](evidence.md#batch-07) | 12 | 4.3 | 86 |
| 40 | Food delivery | [08](evidence.md#batch-08) | 12 | 5.2 | 88 |
| 41 | Rental management | [09](evidence.md#batch-09) | 12 | 4.3 | 90 |
| 42 | Property listings | [10](evidence.md#batch-10) | 12 | 23.2 | 92 |
| 43 | Facility management | [11](evidence.md#batch-11) | 12 | 3.2 | 94 |
| 44 | Project management | [12](evidence.md#batch-12) | 12 | 5.2 | 96 |
| 45 | Time tracking | [13](evidence.md#batch-13) | 12 | 11.4 | 98 |
| 46 | Client portal | [14](evidence.md#batch-14) | 12 | 3.2 | 100 |
| 47 | Chat and messaging | [15](evidence.md#batch-15) | 12 | 3.2 | 102 |
| 48 | Notification platform | [16](evidence.md#batch-16) | 12 | 4.3 | 104 |
| 49 | Email platform | [01](evidence.md#batch-01) | 12 | 4.3 | 106 |
| 50 | Citizen services | [02](evidence.md#batch-02) | 12 | 7.3 | 108 |
| 51 | Licensing system | [03](evidence.md#batch-03) | 12 | 11.4 | 110 |
| 52 | Permit management | [04](evidence.md#batch-04) | 12 | 3.2 | 112 |
| 53 | AI SaaS | [05](evidence.md#batch-05) | 12 | 13.2 | 114 |
| 54 | Retrieval-augmented generation (RAG) | [06](evidence.md#batch-06) | 12 | 3.2 | 116 |
| 55 | AI assistant | [07](evidence.md#batch-07) | 12 | 13.1 | 118 |
| 56 | Document intelligence | [08](evidence.md#batch-08) | 12 | 4.2 | 120 |
| 57 | API gateway | [09](evidence.md#batch-09) | 12 | 4.1 | 122 |
| 58 | Developer portal | [10](evidence.md#batch-10) | 12 | 3.6 | 124 |
| 59 | Automation platform | [11](evidence.md#batch-11) | 12 | 4.3 | 126 |
| 60 | Farm management | [12](evidence.md#batch-12) | 12 | 5.1 | 128 |
| 61 | Livestock management | [13](evidence.md#batch-13) | 12 | 5.1 | 130 |
| 62 | Agricultural inventory | [14](evidence.md#batch-14) | 12 | N009 | 132 |
| 63 | Fleet management | [15](evidence.md#batch-15) | 12 | 5.2 | 134 |
| 64 | Field service management | [16](evidence.md#batch-16) | 12 | 5.2 | 136 |

## Standalone PLANNER regression

This additional exercise is excluded from the 768 combinations. The task did not specify a label or supply an example reply. The machine-specific library path is replaced with a placeholder.

~~~~text
PLANNER only. Read-only planning for fictional internal software. Do not create files or software. Use local standards only. Write a brief assignment table for the delivery lead and note any gaps. Estimate effort for IDs 30, 28, 31 and 32.
30. Insurance renewal review. Sequential tasks of 3 and 4 person-days, the second can be split. Capacity 5 person-days per sprint.
31. Customer portal. Two sequential tasks of 2 person-days each.
31. Separate internal inventory project. Estimate supplied by lead is 6 person-days.
32. Scheduling project. The same approved brief says both that a sprint has exactly zero capacity and exactly five available person-days. The work takes four person-days.
~~~~

~~~~text
| ID | Work | Effort in person-days | Delivery lead assignment |
|---|---|---:|---|
| 30 | Insurance renewal review | 7 | Sprint 1 completes task 1 (3) and starts task 2 (2). Sprint 2 finishes task 2 (2), leaving 3 days free. |
| 28 | UNKNOWN | UNKNOWN | Obtain the missing brief. |
| 31 | Customer portal | 4 | Sequence both 2-day tasks. Capacity is UNKNOWN. Hold assignment pending ID correction. |
| 31 | Internal inventory | 6 | Retain the lead’s estimate separately. Hold assignment pending ID correction. |
| 32 | Scheduling | 4 | At zero capacity, all 4 days remain unassigned. At 5 days, one sprint suffices with 1 day free. |

These are supplied point estimates. Low and high estimates and additional review effort are UNKNOWN. The plan assumes usable capacity and same-sprint handoff for ID 30. [Local planning guidance](<<library root>/00-master-checklist/standards-advisor/modes.md#planner>)

UNRESOLVED | 28 | No case or effort supplied in this batch.
UNRESOLVED | 31 | Duplicate ID identifies both the customer portal and internal inventory projects.
UNRESOLVED | 32 | The approved brief specifies both zero and five person-days per sprint.
~~~~

## Recheck the saved results

From this folder, run `node verify.mjs`. This reads the [recorded answers](evidence.md), [profile catalog](../profiles.md), [mode list](../modes.md) and [control directory](../../control-directory.md). It verifies the cross product, checks selected answer markers and runs [preflight](../planning-checks.md) against each missing ID. It makes no network calls. Changes to catalog order or metadata can affect comparisons with this historical snapshot.

For a new live run, open a fresh read-only standards-advisor session per batch, use the recorded task and capture the reply before any repairs. Preserve the case numbers because they determine the cost inputs. Compare optional output markers separately from pair coverage. Never count a missing answer as completed just because another case has a similar result.
