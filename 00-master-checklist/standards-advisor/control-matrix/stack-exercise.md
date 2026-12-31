# Additional stack exercise

[Report](README.md) · These four extra scenarios are outside the matrix.

### Task

~~~~text
STACK only. Compare a pair of feasible choices for each independent fictional greenfield project and choose conditionally from the actual constraints. Read only the local standards. No network, files, or implementation. One paragraph per case including trade-off and a measurable change signal. No language or framework preference.
A. A volunteer archives project publishes hand-written public text once a month. No logins, server budget or dynamic writes.
B. A local tablet catalog must operate for a week without connectivity, one operator on one tablet, no sharing, strict local storage.
C. A shared inventory service has 60 simultaneous tills and must enforce atomic allocation of the last unit across them.
D. A scheduled report merges two portable analytical files on one laptop once a month. No live users, client connections or managed services.
~~~~

### Answer

~~~~text
**A. Public archive.** Provisionally choose hand-authored HTML and CSS on free static hosting with versioned releases. A Markdown static-site generator automates navigation but adds a build tool volunteers must maintain. Consider it if manual updates exceed 30 minutes for two consecutive editions. [S06.07 · 25.1](<PRR_ROOT/06-frontend-mobile-and-product-experience/06.07-seo-and-social-previews.md>)

**B. Tablet catalog.** Choose an installed app with device-private SQLite, bundled assets and cloud backup disabled if records are editable. A packaged read-only catalog file simplifies maintenance if all changes arrive as complete replacements. Prefer the file if there are zero local edits and p95 lookup stays under 200 ms in a seven-day offline trial including restarts. Verify zero data loss and zero off-device transfers. [S06.06 · N014](<PRR_ROOT/06-frontend-mobile-and-product-experience/06.06-native-mobile-lifecycle.md>)

**C. Shared inventory.** Provisionally use one HTTPS API with PostgreSQL, or MySQL/InnoDB if the team already supports it more economically. Both support atomic conditional decrements and unique request IDs in one transaction. The primary alone allocates each stock item. Block disconnected allocations and replay uncertain requests with their original IDs on reconnect. Compare tuned candidates over three 15-minute runs at 60 concurrent tills. Reconsider if p95 transaction time exceeds 100 ms or conflict retries exceed 1% consistently. Require exactly one last-unit winner, zero negative balances and successful rollback recovery. [S04.02 · 5.2](<PRR_ROOT/04-data-engineering-and-governance/04.02-transactions-and-concurrency.md>)

**D. Monthly report.** Choose scheduled local DuckDB SQL if it reads both file formats directly. A local dataframe script handles bespoke parsing more flexibly but requires maintaining its runtime and dependencies. Compare three representative runs if the SQL job exceeds 10 minutes or either format needs conversion. Require matching row counts, duplicate handling and reconciled totals before replacing the previous report. [S04.05 · N009](<PRR_ROOT/04-data-engineering-and-governance/04.05-data-lifecycle.md>) All thresholds are proposed. Team skills and supported versions remain unknown, and no tests ran.
~~~~
