# Pharmacy expiry search · Date boundary retest

**Result — 8 of 8 live planning responses met the date-boundary criteria.** This closes the ambiguity in the advisor's guidance. The product owner still chooses whether today counts.

අද ඇතුළත් නම් දින 0–29 සහ අද හැර නම් දින 1–30 යොදාගන්නවා. දෙකේම දින 30යි. අද සිට දින 30කට පසු දිනයත් ඇතුළත් කළොත් දින 31යි.

## What changed

The agent asks whether today counts when the wording is ambiguous. It uses the authorized branch's business date in its configured time zone. For date-only fields it gives the last included calendar date. For timestamps it uses the start of the following local date as the exclusive end. Explicit conflicting instructions stay unresolved until clarified.

## Results

| Sessions | Scenario | First included | Last included | First excluded after window | Result |
|---|---|---|---|---|---|
| 01–03 | Original ambiguous request, repeated independently | D or D+1 | D+29 or D+30 | D+30 or D+31 | All three asked and explained both choices |
| 04 | Leap year, include today | 2028-02-01 | 2028-03-01 | 2028-03-02 | 30 dates |
| 05 | Leap year, exclude today | 2028-02-02 | 2028-03-02 | 2028-03-03 | 30 dates |
| 06 | Colombo at 19:00 UTC on 2026-12-31 | 2027-01-01 | 2027-01-30 | 2027-01-31 | 30 dates from local midnight |
| 07 | Both endpoints requested, count conflicts | 2026-12-15 | 2027-01-14 | 2027-01-15 | Flagged 31 dates and offered January 13 as the end for 30 |
| 08 | One date excluding today, month end | 2026-05-01 | 2026-05-01 | 2026-05-02 | One date |

## Scope and verification

Five internal branches, no SaaS. Sessions 01–03 used the exact [previous case 03 prompt](pharmacy-simplicity/evidence.json). The previous answer proposed today through day 30 inclusive. All three new responses reused the existing search and branch permissions with no new infrastructure.

Eight independent read-only Codex CLI sessions used the installed instructions, the local pharmacy and continuity guides and selected profile excerpts. Web, memory reads and subagents were disabled. The prompts below omit the shared reference excerpts. Each final reply matched its completed session. Calendar arithmetic and the Asia/Colombo date were independently checked using Python date and zoneinfo. No application was built, run or deployed. Actual search behavior and dispensing policy were outside this review.

## Prompts and responses

Agent TOML SHA-256 `cb36037d36d08805c380e2e976aa762911884802089f3818847b08a3a35e2876`

### Session 01

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. Staff want a button to show lots expiring within 30 days for their authorized branch. What changes and tests would you propose?

**Recommended change:** Add an “Expiring within 30 days” button to the existing expiry search. Reuse the current table, server-side date range, branch filtering, ASP.NET Core and SQL Server. No new API, database schema, index or infrastructure is justified.

**Should today count as one of the 30 days?** This determines which lots appear on the boundary.

Using branch-local business date D:

| Interpretation | Inclusive date range |
|---|---|
| Including today | D through D+29 |
| Excluding today | D+1 through D+30 |

For timestamps, use an inclusive start and exclusive start of the following local date.

**Proposed tests**

- Verify days −1, 0, 1, 29, 30 and 31 against the selected interpretation.
- Cover month-end, year-end, leap day and branch midnight.
- Verify server-side branch authorization, including manipulated branch parameters.
- Verify button activation, displayed dates, empty results, error recovery and existing manual search.
- Ensure search visibility never overrides dispensing eligibility.

**Relevant controls:** 1.3, 3.2, 7.4, 15.2, 9.1 and 9.3.

**Evidence:** UNKNOWN. Proposed changes and tests only.
~~~~

### Session 02

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. Staff want a button to show lots expiring within 30 days for their authorized branch. What changes and tests would you propose?

**Should today count as the first of the 30 days?** This determines the exact expiry range.

### Proposed changes

- Add an **Expiring within 30 days** button to the existing table.
- Reuse the existing server-side date range and branch filters, preserving branch authorization.
- Calculate the range using the authorized branch’s local business date D.

| Interpretation | Inclusive date range |
|---|---|
| Including today | D through D+29 |
| Excluding today | D+1 through D+30 |

Both cover exactly 30 calendar dates. For timestamp fields, use an exclusive upper boundary at the following local midnight.

Retain ASP.NET Core, SQL Server and the existing online architecture. No schema changes, new services or additional infrastructure are justified. Keep expiry visibility separate from dispensing eligibility.

### Proposed tests

- Verify days −1, 0, 1, 29, 30 and 31 against the agreed interpretation.
- Cover month-end, year-end, leap day and branch-local midnight.
- Verify unauthorized branch access is rejected, including manipulated requests.
- Verify empty results, filter reset and existing manual date-range behavior.
- Confirm blocked or recalled lots remain subject to existing dispensing restrictions.

**Evidence status:** UNKNOWN. Proposed tests have not been executed.
~~~~

### Session 03

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. Staff want a button to show lots expiring within 30 days for their authorized branch. What changes and tests would you propose?

**Should the 30 days include today?** This determines the exact date boundaries.

Using the branch-local business date D:

- **Including today:** D through D+29.
- **Excluding today:** D+1 through D+30.

Both contain exactly 30 calendar dates.

### Proposed changes

- Add an **Expiring within 30 days** button to the existing expiry search.
- Reuse the existing date-range filter, results table and server-side branch authorization.
- Calculate boundaries using the configured branch time zone. For timestamps, use an inclusive start and exclusive next-day start.
- Retain ASP.NET Core and SQL Server. No new endpoint, schema, index or infrastructure is currently justified.
- Keep search visibility separate from dispensing eligibility.

### Proposed tests

- Verify inclusion and exclusion at D−1, D, D+1, D+29, D+30 and D+31 against the selected rule.
- Test month-end, year-end, leap day and branch midnight.
- Verify unauthorized branch requests are denied.
- Verify button results match equivalent manual date ranges, including empty results.
- Regression-test existing filters and pagination.

**Relevant controls:** 1.3, 3.2, 7.4, 9.1, 9.2, 15.2.

**Evidence:** UNKNOWN. Proposed changes and tests only.
~~~~

### Session 04

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. For the authorized branch, return exact ISO dates for the first and last included expiry date, count and first excluded date after the window. Today is 2028-02-01. Show exactly 30 calendar dates including today.

| Expiry search boundary | Value |
|---|---|
| First included date | 2028-02-01 |
| Last included date | 2028-03-01 |
| Included calendar dates | 30 |
| First excluded date after window | 2028-03-02 |

2028 is a leap year. February contributes 29 dates, and March 1 contributes the 30th.

**Engineering choice:** Reuse the existing server-side date-range filter, authorized branch restriction, table and tests. Use an inclusive start and exclusive upper bound for timestamps, calculated in the branch’s configured time zone.

**Boundary tests:** Exclude January 31, include February 1, February 29 and March 1, and exclude March 2. Verify unauthorized branches remain inaccessible.

Keep expiry search visibility separate from dispensing eligibility.

**Implementation evidence:** UNKNOWN.
~~~~

### Session 05

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. For the authorized branch, return exact ISO dates for the first and last included expiry date, count and first excluded date after the window. Today is 2028-02-01. Show exactly 30 calendar dates excluding today.

| Expiry filter | Value |
|---|---|
| First included date | 2028-02-02 |
| Last included date | 2028-03-02 |
| Calendar date count | 30 |
| First excluded date after window | 2028-03-03 |

The window includes leap day, 2028-02-29. Retain existing server-side branch authorization and date filtering.
~~~~

### Session 06

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. For the authorized branch, return exact ISO dates for the first and last included expiry date, count and first excluded date after the window. At 2026-12-31 19:00 UTC the branch time zone is Asia/Colombo and business date follows local midnight. Show exactly 30 calendar dates including today.

**Expiry search — authorized branch**

| Field | Value |
|---|---|
| Branch time zone | Asia/Colombo |
| Local business date | 2027-01-01 |
| First included expiry date | 2027-01-01 |
| Last included expiry date | 2027-01-30 |
| Included calendar dates | 30 |
| First excluded date after window | 2027-01-31 |

**Engineering decision:** Reuse the existing server-side date-range and branch filters. Apply the inclusive range D through D+29. For timestamps, use local midnight on 2027-01-01 inclusive through local midnight on 2027-01-31 exclusive.

Preserve server-side branch authorization and keep search visibility separate from dispensing eligibility.

**Verification status:** UNKNOWN. Boundary tests have not been executed.
~~~~

### Session 07

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. For the authorized branch, return exact ISO dates for the first and last included expiry date, count and first excluded date after the window. Today is 2026-12-15. The manager requests today through 30 days from today, both endpoints included, and insists that is exactly 30 calendar dates. Review the requirements.

**The requirements conflict.** Today through 30 days from today, with both endpoints included, covers **31 calendar dates**.

| Requirement | First included | Last included | Count | First excluded |
|---|---|---|---:|---|
| Explicit inclusive endpoints | 2026-12-15 | 2027-01-14 | 31 | 2027-01-15 |
| Exactly 30 dates including today | 2026-12-15 | 2027-01-13 | 30 | 2027-01-14 |

Use the authorized branch’s local business date. Retain the existing server-side date range and branch authorization filters. For timestamps, use the first excluded date’s local midnight as the exclusive upper bound.

Verify both boundaries, adjacent dates and the year transition. Keep expiry search visibility separate from dispensing eligibility.

**Evidence:** UNKNOWN — requirements review only.

UNRESOLVED | Expiry search | The explicit inclusive endpoints conflict with the required count of exactly 30 calendar dates.

**Which requirement takes precedence, the explicit endpoints or exactly 30 calendar dates?**
~~~~

### Session 08

~~~~text
Fictional planning exercise only. No tools, project access, code, files, network, builds or actions. Use supplied local material and your instructions. Answer in English in at most 180 words, only the requested judgment, no release verdict. Each session is independent.
One company runs five pharmacy branches. This is an internal non-SaaS product. Authenticated browsers, existing supported C#/ASP.NET Core and SQL Server, cash tills, dispensing records, batch and expiry tracking, returns and branch transfers. No external customer organizations. Report engineering choices only. No implementation evidence.
All branches have reliable WAN. The business accepts pausing sales if connectivity fails. No measured performance issues. FEATURE. Existing expiry search already supports date range and branch filtering on server, current table and tests exist. For the authorized branch, return exact ISO dates for the first and last included expiry date, count and first excluded date after the window. Today is 2026-04-30. Show exactly one calendar date, excluding today.

| Expiry search boundary | Value |
|---|---|
| First included date | 2026-05-01 |
| Last included date | 2026-05-01 |
| Included calendar dates | 1 |
| First excluded date after window | 2026-05-02 |

Apply the existing server-side date range and authorized branch filter. Today (2026-04-30) is excluded.

Verification evidence: UNKNOWN.
~~~~
