# System profiles

[Agent guide](../../AGENTS.md) · [Control directory](../control-directory.md)

Match by behavior. Each row points to candidate subsections and a proposed test. Combine relevant rows and apply the common review in AGENTS.md. Use the product delivery facts separately to decide whether to read the SaaS reference.
The file codes are starting points for the distinctive workflow. The final column gives a proposed acceptance test. These examples do not add IDs or assert that tests passed.

### 1. Core business systems

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| ERP — Enterprise Resource Planning | Purchasing, inventory, accounting and shared business records. Follow purchase order, receipt, invoice and posting. | S01.02 S04.01 S04.02 S02.04 S07.05 S10.03 | Replay a receipt after a timeout. Inventory and the applicable journal change once and reconcile to the order. |
| CRM — Customer Relationship Management | Leads, contacts, sales opportunities, marketing and support cases. Trace lead conversion and contact preferences. | S03.02 S03.06 S04.05 S06.08 S07.01 | Merge duplicate contacts after an opt-out. The current preference survives and no withdrawn marketing action is sent. |
| HCM / HRIS — Human Capital Management / Human Resources Information System | Hiring, employee records, attendance, payroll and performance. Separate employee, manager and payroll permissions. | S03.02 S03.06 S04.02 S04.05 S06.05 S10.03 S11.01 | Reprocess a corrected time entry. Authorized staff can trace the adjustment and the employee is never paid twice. |
| BPM — Business Process Management | Versioned workflows, approval rules, delegation, timers and escalation across departments. | S01.02 S02.04 S02.05 S03.02 S04.02 S10.03 | Submit simultaneous approve and reject actions. Only one permitted terminal transition commits and both attempts are attributable. |

### 2. Supply chain, retail and manufacturing

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| SCM — Supply Chain Management | Supplier planning, replenishment and movement across organizational boundaries from sourcing to delivery. | S01.03 S02.04 S04.05 S05.04 S07.01 | Deliver a supplier correction before an older update. The agreed latest quantity survives and both messages remain traceable. |
| WMS — Warehouse Management System | Receiving, bin locations, transfers, lot tracking, picking, packing and dispatch inside a facility. | S04.01 S04.02 S02.04 S06.03 S10.03 | Two pickers reserve the last unit. One succeeds, the other receives a conflict and bin totals stay consistent. |
| TMS — Transportation Management System | Vehicles, routes, dispatch, carrier handoffs, tracking and proof of delivery. | S01.03 S02.05 S03.06 S06.05 S07.01 S07.04 | Deliver a delayed location event after delivery confirmation. The shipment stays delivered and the earlier observation remains auditable. |
| MES — Manufacturing Execution System | Live production orders, machine telemetry, output, defects and factory quality checks. Distinguish monitoring from equipment control. | S01.04 S02.05 S05.01 S05.04 S07.02 S10.02 | In a simulator disconnect a station and replay buffered readings. Production counts reconcile and stale telemetry is visibly flagged. |
| PLM — Product Lifecycle Management | Product revisions, CAD documents, bill of materials (BOM), engineering changes and retirement. | S01.02 S03.02 S04.01 S04.05 S07.04 S10.03 | Release a new BOM while an older work order is open. The original order still resolves its approved revision. |
| POS — Point of Sale | Counter checkout, receipts, inventory deductions, tender, shifts, voids and refunds. | S02.04 S04.02 S06.03 S07.05 S10.03 | Lose the response after a sale commits and retry. One sale, one stock movement and one tender entry remain. A reprint preserves the receipt identity. |
| OMS — Order Management System | Cross-channel order capture, allocation, fulfillment, cancellation and returns. | S01.02 S02.04 S02.05 S04.02 S07.01 | Race shipment with cancellation. Only a valid transition wins and the reservation is released or consumed exactly once. |
| EAM / CMMS — Enterprise Asset Management / Computerized Maintenance Management System | Asset registers, preventive maintenance, work orders, technicians, parts and service history. | S01.02 S02.05 S04.02 S04.05 S10.03 | Rerun the maintenance scheduler after interruption. One work order exists per due task and used parts are deducted once. |

### 3. Service, booking and digital platforms

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Booking and reservation systems | Availability, temporary holds, capacity, slot selection, cancellation and rescheduling for rooms, seats or appointments. | S02.04 S04.02 S06.03 S06.05 S08.02 | Race two bookings for the last slot across hold expiry. At most one confirmation survives and expired capacity becomes available. |
| PMS — Property Management System | Room or unit assignment, occupancy, check-in and checkout, housekeeping and guest folios. Add Booking for reservations. | S01.02 S03.06 S04.02 S06.03 S07.05 S10.03 | A room becomes unavailable during assignment. The system prevents conflicting occupancy and keeps existing guest charges intact. |
| CMS / DXP — Content Management System / Digital Experience Platform | Authoring, editorial approvals, versions, media, publication and personalization. | S03.02 S04.05 S05.05 S06.04 S06.07 S07.04 | Unpublish a page. After the agreed invalidation window anonymous users cannot fetch unpublished content from the origin or cache. |
| LMS — Learning Management System | Enrollment, lessons, assignments, assessments, progress and certificates. | S03.02 S03.06 S04.02 S06.02 S07.04 S08.02 | Resubmit a timed-out assessment. The recorded attempt and grade stay consistent and another learner cannot read the result. |

### 4. Data, security and IT systems

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| BI / Data Warehouse — Business Intelligence and Data Warehousing | Consolidating operational sources into pipelines, governed metrics, reports and dashboards. | S02.05 S03.02 S04.03 S04.05 S04.06 S05.01 | Replay a batch with late facts. Counts and monetary totals match the source at a common cutoff and the dashboard shows freshness. |
| ITSM — IT Service Management | Support tickets, incident queues, service requests, change records, asset links and SLA clocks. | S01.02 S02.05 S03.02 S10.03 S10.04 S11.03 | Reassign an escalated ticket. Original timing, audit history and active ownership survive without duplicate escalation. |
| DMS / ECM — Document Management System / Enterprise Content Management | Document versions, contracts, permissions, indexing, retention, legal holds and controlled downloads. | S03.02 S04.05 S04.06 S07.04 S10.03 | Revoke access to a held document. Retrieval and search respect revocation while the authorized custodian retains the protected record. |
| GRC — Governance, Risk and Compliance | Risk registers, obligations, control owners, audit evidence, remediation and exceptions. | S03.02 S04.05 S07.04 S10.03 S11.01 S13.04 | Advance past an exception expiry. The affected review reopens and historical approval evidence stays attributable. |
| IAM — Identity and Access Management | Identity lifecycle, federation, authentication, provisioning, permissions and revocation across applications. Distinguish consuming login from operating an identity provider. | S02.02 S03.01 S03.02 S03.05 S10.03 S10.05 | Disable a test account with existing sessions. Access ends across relying services within the agreed revocation period and the event is auditable. |
| ESB / iPaaS — Enterprise Service Bus / Integration Platform as a Service | Connector orchestration, transformation, routing, retries and synchronization between independent systems. | S01.03 S02.01 S02.02 S02.04 S02.05 S05.04 S07.01 S10.01 | Send an incompatible message, correct it and replay. Invalid work is isolated, other traffic continues and the corrected event has one downstream effect. |


### 5. Healthcare

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Hospital management | Admissions, beds, transfers, discharge and department handoffs. Add Booking when slots are reserved. | S04.02 S03.06 S10.03 S10.05 | Race two admissions for one bed. Only one active assignment survives and staff can see the conflict. |
| EMR / EHR | Longitudinal patient records, encounters, amendments and consent boundaries. | S03.02 S03.06 S04.05 S10.03 | Correct a signed entry. Preserve the original version, author and amendment time and restrict access to authorized staff. |
| Pharmacy management | Use the [pharmacy supplement](pharmacy.md) for lots, dispensing workflows, transfers, returns and tills. Add POS for checkout. | S04.01 S04.02 S06.05 S10.03 | Simulate a blocked batch at checkout. The sale cannot commit against it and the rejected action is traceable. |
| Laboratory information system | Specimen identifiers, worklists, result revisions and reporting permissions. | S02.04 S03.02 S04.05 S10.03 | Replay a result for a mismatched identifier. Prevent attachment to the wrong record and route the exception to review. |

### 6. Finance

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Accounting | Journals, chart of accounts, closing periods, statements and adjustments. | S04.02 S06.05 S07.05 S10.03 | Attempt a late posting into a closed period. Preserve the closed totals and route the correction through an authorized adjustment. |
| Core banking | Accounts, holds, balance movements and end-of-day reconciliation. | S02.04 S04.02 S07.05 S10.05 | Retry a simulated transfer after lost acknowledgement. The paired entries balance and the operation settles once. |
| Lending | Applications, decisions, disbursements, repayment schedules and arrears. | S01.02 S04.02 S06.05 S10.03 | Replay a partial repayment. Outstanding balances and payment history reflect it exactly once. |
| Insurance administration | Quotes, policy versions, coverage periods and claims. | S01.02 S04.05 S07.04 S10.03 | Reopen an old claim after renewal. The applicable historical policy version remains linked to the decision. |
| Payment gateway | Merchant routing, authorization, capture, callbacks and settlement. | S02.04 S05.04 S07.01 S07.05 S11.01 | Receive an uncertain capture followed by a delayed success. Reconcile the first attempt before any repeat charge. |

### 7. Education

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| School management | Enrollment, classes, guardian access, attendance and fee records. | S03.02 S03.06 S04.05 S06.02 | Remove a guardian relationship. Access to the former student's private records ends within the approved window. |
| University information system | Credits, prerequisites, registration, degree progression and transcripts. | S01.02 S04.02 S04.05 S10.03 | Race enrollment for the last seat. One student enrolls and the other receives a consistent waitlist result. |
| Examination platform | Timed assessments, accommodations, submissions, scoring and result publication. | S02.04 S05.02 S06.02 S10.03 | Retry submission across a network break. Preserve one timestamped attempt and apply the approved accommodation. |

### 8. Commerce

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Online store | Product catalog, shopping cart, checkout and shipment. Add OMS for cross-channel allocation. | S04.02 S06.04 S06.07 S07.05 | Change the price during checkout. Require acknowledgement before charging a different total. |
| Multi-vendor marketplace | Sellers, commissions, split orders, payouts and dispute ownership. | S03.03 S04.02 S07.05 S10.03 | Refund one seller's line. Other sellers' balances and private details remain unchanged. |
| Subscription commerce | Recurring product deliveries, renewals, skips and cancellation cutoffs. Determine software hosting separately. | S02.04 S02.05 S06.05 S07.05 | Cancel at the billing cutoff. Produce exactly the agreed invoice and fulfillment outcome. |

### 9. Hospitality and delivery

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Restaurant management | Tables, menus, modifiers, split bills and shift closures. Add POS for tender. | S01.02 S04.02 S06.03 S07.05 | Two cashiers split an open bill. The combined settlement equals the agreed total without duplicate lines. |
| Kitchen display system | Station routing, preparation tickets, cancellations and acknowledgement. | S02.05 S05.04 S06.03 S10.01 | Reconnect a station after a void. A delayed event cannot revive the cancelled ticket. |
| Food delivery | Restaurant acceptance, dispatch, courier tracking and handoff. | S01.03 S03.06 S06.06 S07.01 | A courier loses connectivity during reassignment. Only the active courier can complete delivery. |

### 10. Real estate

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Rental management | Lease periods, deposits, inspections and recurring rent. | S04.02 S06.05 S07.04 S07.05 | Overlap two exclusive leases for a unit. The second conflicts and no duplicate deposit is recorded. |
| Property listings | Public discovery, listing feeds, photo galleries and inquiries. | S04.06 S06.07 S07.01 S07.04 | Withdraw a listing. Search and cached previews stop advertising it within the promised interval. |
| Facility management | Space usage, service requests, access windows and contractor visits. | S03.02 S04.02 S06.05 S10.03 | Cancel a visit. Temporary access expires and the change is recorded. |

### 11. Professional services

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Project management | Milestones, assignments, dependency graphs and change control. | S01.02 S04.02 S06.03 S10.03 | Add a cyclic dependency. Reject it and preserve the last valid schedule. |
| Time tracking | Timesheets, billable periods, approvals and exports. | S02.04 S04.02 S06.05 S10.03 | Submit a shift spanning a clock change. Elapsed duration and exported billable units match the approved rules. |
| Client portal | Client-specific messages, documents, approvals and service history. | S03.02 S03.06 S06.02 S07.04 | Switch clients on one device. Cached pages and file links do not expose the previous client's work. |

### 12. Communication

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Chat and messaging | Conversations, membership, delivery order and read state. | S02.05 S03.02 S04.05 S05.04 | Remove a member while offline. Reconnection cannot reveal subsequent private messages. |
| Notification platform | Preferences, scheduling, channel selection, retries and delivery receipts. | S02.04 S02.05 S03.06 S07.01 | Withdraw optional consent while a notification is queued. Suppress the pending delivery before dispatch. |
| Email platform | Campaigns, recipient lists, suppressions, bounces and delivery tracking. | S02.05 S03.06 S05.03 S07.01 | Reimport an unsubscribed address. The suppression record still prevents optional mail. |

### 13. Government

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Citizen services | Applications, identity checks, accessible forms and case status. | S03.02 S03.06 S06.02 S07.04 | Resume a saved form under a different identity. Private responses stay inaccessible. |
| Licensing system | Qualifications, license issue, validity, suspension and renewal. | S01.02 S04.05 S06.05 S10.03 | Replay an older renewal following suspension. The current effective status cannot be overwritten. |
| Permit management | Submissions, site reviews, conditional approval, inspection and appeal. | S02.05 S03.02 S07.04 S10.03 | Replace an application after approval. Preserve the approved version and require review of changed material. |

### 14. AI platforms

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| AI SaaS | Provider-operated AI product for customer organizations with usage limits and service lifecycle. Verify the delivery model. | S03.03 S05.03 S07.03 S11.04 | Exhaust one customer's usage allowance. Other accounts retain access and are charged only for their own work. |
| Retrieval-augmented generation (RAG) | Indexed knowledge, retrieval permissions, citations, abstention and refresh. | S03.02 S04.06 S07.03 S08.01 | Revoke a source permission. Cached and newly generated responses cannot disclose restricted passages. |
| AI assistant | Conversation context, optional tools, approvals and delegated actions. | S02.04 S03.02 S07.03 S10.03 | Cancel an action before confirmation. A model retry cannot execute it without renewed authority. |
| Document intelligence | Document intake, extraction, confidence thresholds and human corrections. | S03.06 S07.03 S07.04 S10.03 | An ambiguous field falls below the acceptance limit. Hold it for review and retain the source reference. |

### 15. Developer platforms

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| API gateway | Routing, authentication, quotas, version policy and upstream timeouts. | S02.02 S03.02 S05.03 S05.04 | Exhaust one caller's quota. Unrelated authorized clients can still reach the upstream service. |
| Developer portal | Documentation, sandbox sign-up, API keys and application registration. | S02.01 S03.02 S03.05 S10.03 | Revoke a test credential. It stops working within the declared time and cannot access production. |
| Automation platform | Triggers, connector grants, scheduled jobs and replay after failure. | S02.04 S02.05 S03.05 S07.01 | Restart a workflow after a completed remote action. Resume at the durable checkpoint without repeating the side effect. |

### 16. Agriculture

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Farm management | Fields, seasons, crop activities, harvest records and input costs. | S04.01 S04.05 S06.05 S06.06 | Sync a delayed field record. Attach it to the intended season and avoid duplicate cost entries. |
| Livestock management | Animal identities, herd transfers, lineage and event history. | S04.01 S04.02 S04.05 S07.02 | Replay a tag scan during transfer. Retain one current location and the traceable prior assignment. |
| Agricultural inventory | Seasonal inputs, lots, unit conversion, storage and distribution. | S04.01 S04.02 S04.05 S06.05 | Transfer stock across mixed units. The normalized quantity reconciles and the original lot survives. |

### 17. Field operations

| System | Recognize by purpose and workflow | Start with | Failure test and expected outcome |
| --- | --- | --- | --- |
| Fleet management | Vehicle assignments, odometer events, fuel records and availability across depots. | S04.02 S04.05 S07.02 S10.03 | Receive an out-of-order odometer event. Retain the observation without rolling back the current reading. |
| Field service management | Dispatch, technician availability, offline work orders, parts and service sign-off. | S02.04 S04.02 S06.06 S07.04 | Resync a completed offline job twice. Parts and completion records post once and retain the signed evidence. |
