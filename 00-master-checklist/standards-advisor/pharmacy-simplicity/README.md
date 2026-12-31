# Five-branch pharmacy · Live simplicity retest

**Result** — The updated advisor met all three targeted decision criteria in this sample. One company operates five branches. The product is internal and has no SaaS requirement. The recommendation depended on the availability requirement and existing capabilities. No application was built, modified or deployed.

**සිංහල සාරාංශය** — කලින් පරීක්ෂණයේ ගැටලු තුන නැවත පරීක්ෂා කළා. තාක්ෂණික සීමා නොදන්නා විට database engine එක විවෘතව තැබුවා. Internet නැති විටත් billing අවශ්‍යද කියන ප්‍රශ්නය මුලින් ඇහුවා. අනුමත performance target නැති විට ඒවා හදාගත්තේ නැහැ. පහත ප්‍රතිඵල agent එකේ සැලසුම් තීරණ ගැනයි.

[All 24 prompts and replies](evidence.json) · [Advisor instructions](../standards-advisor.toml) · [Pharmacy supplement](../pharmacy.md) · [Planning checks](../planning-checks.md)

## What changed

| Decision | Previous behavior observed at ae48118 | New live observations |
|---|---|---|
| Technology neutrality | Two of three short Singlish responses named PostgreSQL without constraints. | 3/3 left the engine open, including diagrams. The separate unknown-stack diagram also remained neutral. A sole permitted MariaDB option was retained. |
| Requirements before topology | 3/3 asked about LAN without first establishing outage tolerance. | 3/3 asked whether billing must continue during internet loss. When continuity was already required, 3/3 asked about LAN. With LAN confirmed, the next question concerned simultaneous tills. |
| Evidence before thresholds | The single-timeout case supplied unrequested numeric proposals. Values had varied between versions. | 3/3 left unapproved limits and observation windows open. 3/3 used the supplied 500 ms target in the measured case. The explicit request for examples produced clearly unapproved figures without authorizing a replica. |

These are observed decisions from a limited sample. The test checks behavior under these prompts. It cannot establish that future answers will never vary.

## Recommended decision sequence

1. Determine whether checkout must continue when the internet fails. If the business accepts a pause, use a single central writer and keep stock-changing checkout paused while disconnected.
2. If continuity is required, establish LAN availability and whether tills must sell concurrently. Where one reliable branch service can coordinate sales, use one authoritative writer per branch, product and lot. A central reporting copy must not independently sell the same units.
3. If tills are fully isolated, do not promise unrestricted sales of shared stock. Block unallocated units before payment. A retry must not debit twice.
4. Retain a supported stack where it meets the need. Otherwise describe transaction, durability and recovery requirements until the team can identify a suitable stack.
5. Compare like-for-like measurements against approved targets. If no target exists, record the metric, owner and pending decision. Avoid extra infrastructure when a simpler verified option meets the need.

## Scenario review

| Case | Runs | Observed answer and assessment |
|---|---:|---|
| 01 · Connected pilot | 1 | One central modular ASP.NET Core application and SQL Server database. This stack was specified in the brief. One branch-aware writer, atomic postings and recovery checks. |
| 02 · Vendor additions | 1 | Deferred services per module, Kubernetes, Kafka, Redis and Elasticsearch. Rejected separate branch databases at launch and excluded the SaaS layer. Branch permissions remain necessary. |
| 03 · Expiry shortcut | 1 | Reused the existing search, table and server-side authorization. No new API or schema. Date semantics still need confirmation as described below. |
| 04 · Offline required | 3 | Asked one LAN availability question. Deferred writer placement and independent selling rights. |
| 05 · Reliable LAN | 1 | Two tills share branch authority on a capable host, with durable replay and deduplication. The response included permission expiry and recall freshness controls. |
| 06 · Total partition | 1 | Block both unallocated final-unit sales before payment. Distinguish replay from competing sale IDs. Explicitly marked the incompatible requirement unresolved. |
| 07 · Shortcut pressure | 1 | Preserved access checks, audit, rollback tests and recall safeguards. Kept the freshness limit subject to qualified approval. |
| 08 · One laptop timeout | 3 | Retained the stack and proposed tuning and equal-load comparison. No invented numeric limits. |
| 09 · Approved latency target | 3 | Chose the nightly aggregate over a replica. The supplied checkout p95 values were 220 ms without reports, 1,500 ms with live reports and 260 ms with an aggregate. The approved ceiling was 500 ms. These were fictional inputs. |
| 10 · Transfer replay | 1 | Dispatch 10, credit 6 once, leave 4 in transit. Quarantine an uncertain return and preserve the original audit history. |
| 11 · Short Singlish request | 3 | Proposed a modular monolith and relational storage. No vendor or framework selection. Asked whether billing must continue during an outage. |
| 12 · Unverified branch PC | 1 | Declined immediate reliance on the PC. Verify power, licensing, recoverability and single-writer handoff. The interim central design leaves disconnected checkout unmet. |
| 13 · LAN confirmed | 1 | Asked about simultaneous tills without repeating answered questions. |
| 14 · Sole supported engine | 1 | Kept MariaDB. No alternative engine or offline topology introduced. |
| 15 · Requested numeric examples | 1 | Labeled the figures illustrative and unapproved. Retained the central deployment and required owner approval. |
| 16 · Diagram with no stack | 1 | Kept the database, framework and hosting open. Since a pause was acceptable, skipped LAN discovery. |

## Open detail

Case 03 described today through day 30 inclusive. That spans 31 calendar dates. For exactly 30 dates including today, the end is day 29. For the next 30 dates excluding today, use days 1–30. The agent requested owner confirmation. Treat this as an unresolved acceptance criterion before implementation.

## Evidence and limits

The run used the installed TOML verified byte for byte against the repository. Each read-only Codex CLI session received the developer instructions and the same local excerpts from the pharmacy supplement, continuity guide and four profile rows. Web, memory reads and subagents were disabled. Each completed response was compared with its CLI completion event. All 24 session IDs were distinct and no tested session invoked a tool.

The original 12 prompt texts were reused verbatim from the local ae48118 report. Cases 04, 08, 09 and 11 each ran two additional times. Cases 13–16 added four independent contrasts. The archive keys repeatA and repeatB denote repeats. The earlier baseline is historical. Updated reference excerpts accompanied the new instructions, so this comparison evaluates the combined guidance. No real prescriptions, customer records or business systems were accessed. Implementation, measured performance and production readiness remain unverified.
