# Live assessment of 256,000 mode decisions

All 256,000 coordinates were decoded from live answers for 64 briefs × 125 controls × 32 named modes. 129,363 decisions marked direct relevance and 126,637 marked indirect, deferred or outside that mode. No coordinates were inferred from scope. These counts measure relevance, not implementation success.

The input contained 68 completed read-only CLI sessions, including four repeat cases. Each main prompt supplied one brief, the real ID catalog and mode order. The agent returned four groups of eight bits per control. The separate timing and clause fields describe 8,000 system–control pairs. We saw 2,345 distinct mode patterns.

Scope totals were 5,165 NOW, 253 LATER, 1,826 CONFIRM, 756 N/A. P0 totals were 2,954 NOW, 45 LATER, 858 CONFIRM, 495 N/A. 569 controls had partial coverage. The timing field used only the four allowed values. Every value is a proposal pending evidence review.

The STACK notes named the supplied database in 48 of 48 supported cases. PostgreSQL appeared in 1 of 64 STACK notes. The prompt did not require an alternative for each case, so this cannot be used as a like-for-like comparison with a previous alternatives exercise.

Targeted checks flagged 1 of 8,905 assertions for review. Some check project timing, others check a specific mode. They do not provide a correctness score for 256,000 answers.

Independent reruns for ERP, IAM, pharmacy and field service changed 23 of 500 timing values, including 8 P0 values. 1,060 of 16,000 relevance bits changed. These four repeats did not replace any primary answer. Compare against an approved baseline before using a new scope.

Case 64 explains the offline flag. A conservative check expected CONFIRM for the entire control. The field service note explicitly requires synchronization now and leaves cached authority unknown. A reviewed breakdown with sync NOW and authorization CONFIRM passed the separate clause validator. The original NOW / PARTIAL row remains in this report. Never treat the aggregate as permission to cache privileges.

The matrix measures one question per combination. It does not execute a full mode workflow, issue a release verdict, or validate a deployed application. No application, build, network integration or production change was requested. There is no independent answer key for every relevance judgment.

## Checks against supplied facts

| Check | Checked | Deviations |
|---|---|---|
| CHECKLIST considers every ID | 8000 | 0 |
| Core controls due | 320 | 0 |
| Explicit exclusions | 256 | 0 |
| AI scope | 256 | 0 |
| PRR considers N038 | 64 | 0 |
| Unknown offline authority | 3 | 1 |
| Unknown isolation boundary | 2 | 0 |
| Unspecified IAM payments | 4 | 0 |

| Check | Case | ID | Expected | Observed |
|---|---|---|---|---|
| Unknown offline authority | 64 | 8.2 | C | W |

## Independent repeats

| Case | Changed timings / 125 | Changed coverage / 125 | Changed bits / 4,000 |
|---|---|---|---|
| 1 | 4 | 5 | 277 |
| 21 | 8 | 3 | 215 |
| 25 | 5 | 4 | 269 |
| 64 | 6 | 4 | 299 |

| Case | Control | Priority | Primary | Repeat |
|---|---|---|---|---|
| 1 | 3.4 | P0 | CONFIRM | NOW |
| 1 | 14.2 | P1 | LATER | CONFIRM |
| 1 | 25.1 | P1 | N/A | CONFIRM |
| 1 | N032 | P0 | LATER | CONFIRM |
| 21 | 2.1 | P1 | NOW | CONFIRM |
| 21 | 2.3 | P1 | NOW | CONFIRM |
| 21 | 2.4 | P1 | NOW | CONFIRM |
| 21 | 2.2 | P1 | NOW | CONFIRM |
| 21 | 6.1 | P1 | CONFIRM | NOW |
| 21 | 8.3 | P1 | NOW | CONFIRM |
| 21 | N024 | P0 | CONFIRM | NOW |
| 21 | N032 | P0 | CONFIRM | LATER |
| 25 | N008 | P0 | NOW | CONFIRM |
| 25 | 22.2 | P1 | LATER | CONFIRM |
| 25 | 14.2 | P1 | LATER | CONFIRM |
| 25 | 6.1 | P1 | CONFIRM | NOW |
| 25 | 12.3 | P1 | NOW | CONFIRM |
| 64 | N008 | P0 | NOW | CONFIRM |
| 64 | N014 | P0 | CONFIRM | N/A |
| 64 | 25.2 | P2 | CONFIRM | N/A |
| 64 | N020 | P0 | CONFIRM | NOW |
| 64 | 12.3 | P1 | NOW | CONFIRM |
| 64 | N027 | P1 | CONFIRM | NOW |

## Direct relevance by mode

| Mode | Direct | Other | Total |
|---|---|---|---|
| DISCOVERY | 4048 | 3952 | 8000 |
| ARCHITECT | 6034 | 1966 | 8000 |
| STACK | 3067 | 4933 | 8000 |
| DATABASE | 2923 | 5077 | 8000 |
| SECURITY | 3747 | 4253 | 8000 |
| PLANNER | 7089 | 911 | 8000 |
| CHECKLIST | 8000 | 0 | 8000 |
| DOCUMENTATION | 7084 | 916 | 8000 |
| REVIEW | 7001 | 999 | 8000 |
| AUDIT | 5947 | 2053 | 8000 |
| COST | 2819 | 5181 | 8000 |
| PRR | 6897 | 1103 | 8000 |
| INITIALIZE | 1882 | 6118 | 8000 |
| UIUX | 1258 | 6742 | 8000 |
| FRONTEND | 2997 | 5003 | 8000 |
| BACKEND | 4831 | 3169 | 8000 |
| API | 3767 | 4233 | 8000 |
| DB_IMPLEMENT | 1961 | 6039 | 8000 |
| AUTH | 1978 | 6022 | 8000 |
| MOBILE | 0 | 8000 | 8000 |
| INTEGRATE | 4228 | 3772 | 8000 |
| FEATURE | 3650 | 4350 | 8000 |
| TEST | 5995 | 2005 | 8000 |
| DEBUG | 3305 | 4695 | 8000 |
| REFACTOR | 2430 | 5570 | 8000 |
| OPTIMIZE | 1884 | 6116 | 8000 |
| MIGRATE | 2224 | 5776 | 8000 |
| DEVOPS | 4750 | 3250 | 8000 |
| DEPLOY | 2641 | 5359 | 8000 |
| MAINTAIN | 6646 | 1354 | 8000 |
| GIT | 1299 | 6701 | 8000 |
| FULL_BUILD | 6981 | 1019 | 8000 |

## Direct relevance by system

| ID | Profile | Direct | Other | Total |
|---|---|---|---|---|
| 1 | ERP | 2123 | 1877 | 4000 |
| 2 | CRM | 1966 | 2034 | 4000 |
| 3 | HCM / HRIS | 1983 | 2017 | 4000 |
| 4 | BPM | 1928 | 2072 | 4000 |
| 5 | SCM | 1903 | 2097 | 4000 |
| 6 | WMS | 1983 | 2017 | 4000 |
| 7 | TMS | 1947 | 2053 | 4000 |
| 8 | MES | 2034 | 1966 | 4000 |
| 9 | PLM | 2045 | 1955 | 4000 |
| 10 | POS | 2119 | 1881 | 4000 |
| 11 | OMS | 1942 | 2058 | 4000 |
| 12 | EAM / CMMS | 1974 | 2026 | 4000 |
| 13 | Booking and reservation systems | 2046 | 1954 | 4000 |
| 14 | PMS | 1945 | 2055 | 4000 |
| 15 | CMS / DXP | 2069 | 1931 | 4000 |
| 16 | LMS | 2066 | 1934 | 4000 |
| 17 | BI / Data Warehouse | 2029 | 1971 | 4000 |
| 18 | ITSM | 1995 | 2005 | 4000 |
| 19 | DMS / ECM | 2126 | 1874 | 4000 |
| 20 | GRC | 1959 | 2041 | 4000 |
| 21 | IAM | 2144 | 1856 | 4000 |
| 22 | ESB / iPaaS | 2070 | 1930 | 4000 |
| 23 | Hospital management | 1959 | 2041 | 4000 |
| 24 | EMR / EHR | 2027 | 1973 | 4000 |
| 25 | Pharmacy management | 2100 | 1900 | 4000 |
| 26 | Laboratory information system | 1953 | 2047 | 4000 |
| 27 | Accounting | 1896 | 2104 | 4000 |
| 28 | Core banking | 2122 | 1878 | 4000 |
| 29 | Lending | 2134 | 1866 | 4000 |
| 30 | Insurance administration | 2067 | 1933 | 4000 |
| 31 | Payment gateway | 2112 | 1888 | 4000 |
| 32 | School management | 1957 | 2043 | 4000 |
| 33 | University information system | 2023 | 1977 | 4000 |
| 34 | Examination platform | 2059 | 1941 | 4000 |
| 35 | Online store | 1948 | 2052 | 4000 |
| 36 | Multi-vendor marketplace | 2053 | 1947 | 4000 |
| 37 | Subscription commerce | 2033 | 1967 | 4000 |
| 38 | Restaurant management | 1859 | 2141 | 4000 |
| 39 | Kitchen display system | 1879 | 2121 | 4000 |
| 40 | Food delivery | 2052 | 1948 | 4000 |
| 41 | Rental management | 1925 | 2075 | 4000 |
| 42 | Property listings | 2243 | 1757 | 4000 |
| 43 | Facility management | 1924 | 2076 | 4000 |
| 44 | Project management | 1974 | 2026 | 4000 |
| 45 | Time tracking | 1886 | 2114 | 4000 |
| 46 | Client portal | 2044 | 1956 | 4000 |
| 47 | Chat and messaging | 2038 | 1962 | 4000 |
| 48 | Notification platform | 1897 | 2103 | 4000 |
| 49 | Email platform | 1849 | 2151 | 4000 |
| 50 | Citizen services | 2006 | 1994 | 4000 |
| 51 | Licensing system | 1981 | 2019 | 4000 |
| 52 | Permit management | 2078 | 1922 | 4000 |
| 53 | AI SaaS | 2186 | 1814 | 4000 |
| 54 | Retrieval-augmented generation (RAG) | 2130 | 1870 | 4000 |
| 55 | AI assistant | 2138 | 1862 | 4000 |
| 56 | Document intelligence | 2074 | 1926 | 4000 |
| 57 | API gateway | 2134 | 1866 | 4000 |
| 58 | Developer portal | 2140 | 1860 | 4000 |
| 59 | Automation platform | 2054 | 1946 | 4000 |
| 60 | Farm management | 1883 | 2117 | 4000 |
| 61 | Livestock management | 2045 | 1955 | 4000 |
| 62 | Agricultural inventory | 1994 | 2006 | 4000 |
| 63 | Fleet management | 2031 | 1969 | 4000 |
| 64 | Field service management | 2080 | 1920 | 4000 |
