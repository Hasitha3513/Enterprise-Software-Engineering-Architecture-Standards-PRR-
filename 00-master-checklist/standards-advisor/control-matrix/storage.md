# Storage alternatives · Follow-up

[Report](README.md) · The first stack answers sometimes compared frameworks using the same database. This follow-up tests independent storage choices with simplified business descriptions and no approved technologies. These extra exercises add no cells to the control matrix.

## Group 1

~~~~text
Read-only STACK workshop, conceptual business tradeoffs only. Use local modes.md. No implementation, files, tools outside local reading or personal data. No existing approved database. For each planning case compare two candidate storage choices and one deciding business criterion. Keep it to one plain line per number.
49 Email newsletter preferences
34 Examination scheduling
19 Contract version library
04 Team approval routing
53 Hosted AI product usage totals
38 Restaurant split bills
23 Hospital room occupancy calendar
08 Manufacturing output reports
~~~~

### Answer

~~~~text
49 Email newsletter preferences — Prefer the email provider’s preference store for one sending channel or a relational consent register when multiple senders must honor the same opt-out. Decide by the longest unsubscribe delay across senders.
34 Examination scheduling — Prefer a relational database for concurrent bookings or an embedded database for a single scheduler. Decide by the number of staff editing the timetable simultaneously.
19 Contract version library — Prefer versioned object storage for large archives or database attachments for smaller collections restored with their records. Compare annual cost at the required retention period.
04 Team approval routing — Prefer a relational database for shared approval rules or a document store for self-contained requests. Decide by how many pending requests must change together when authority transfers.
53 Hosted AI product usage totals — Prefer a transactional usage ledger for billable totals or a columnar warehouse for aggregate reporting. Decide by whether every billed unit must reconcile to an individual usage event.
38 Restaurant split bills — Prefer an embedded transactional database for one till or a shared relational database for multiple tills. Decide by how many tills can settle the same bill simultaneously.
23 Hospital room occupancy calendar — Prefer a shared relational database for live assignments or a calendar service for indicative availability. Decide by whether simultaneous bookings must be rejected before confirmation.
08 Manufacturing output reports — Prefer dated files for periodic reports or a columnar warehouse for interactive comparisons. Decide by the maximum acceptable wait for a full-year production report.
~~~~

## Group 2

~~~~text
Read-only STACK workshop, conceptual business tradeoffs only. Use local modes.md. No implementation, files, tools outside local reading or personal data. No existing approved database. For each planning case compare two candidate storage choices and one deciding business criterion. Keep it to one plain line per number.
57 API service configuration
42 Property listing photos
27 Accounting period close
12 Equipment maintenance schedules
61 Herd record history
46 Client contract library
31 Payment settlement summaries
16 Course attendance certificates
~~~~

### Answer

~~~~text
57 API service configuration — Use versioned files if changes can wait for release, or a managed configuration store if the required update time is shorter than the release cycle.
42 Property listing photos — Compare object storage with a managed image library on total monthly cost at expected gallery views and image sizes.
27 Accounting period close — Use a relational ledger for direct balance checks or an append-only journal for historical reconstruction, depending on whether auditors need every intermediate balance.
12 Equipment maintenance schedules — Use an embedded database for one scheduler or a shared relational database if multiple dispatchers must reschedule the same equipment concurrently.
61 Herd record history — Use relational movement records for location history or an append-only event store if auditors must reconstruct what staff knew before each correction.
46 Client contract library — Use versioned object storage for straightforward retention or a document management repository if legal staff must place and release holds independently.
31 Payment settlement summaries — Use immutable report files for fixed statements or relational summary tables if finance needs to investigate discrepancies by transaction.
16 Course attendance certificates — Use archived PDFs for proof of original issuance or a certificate registry if verifiers need current revocation status.
~~~~
