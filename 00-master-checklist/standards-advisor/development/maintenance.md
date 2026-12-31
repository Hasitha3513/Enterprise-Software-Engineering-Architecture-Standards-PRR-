# MAINTAIN · Dependencies and existing projects

- Trace manifests, lockfiles, runtime support, licenses, transitive dependencies, deployed versions and compatibility constraints. Check official release notes and applicable advisories when currency matters. Disclose unavailable verification.
- Review necessity and alternatives before adding packages. Prefer the smallest compatible update. Inspect install scripts and lockfile changes. Keep unrelated upgrades separate. Do not disable review gates to resolve a version conflict.
- For an existing service compare approved architecture, operational evidence, open incidents and the backlog. Prioritize impact and work only within the request. Avoid unrelated cleanup.
- Run a repeatable clean install in an isolated workspace when safe, then relevant builds, integration and regression checks. Record compatibility, changes to support or licensing, remaining exposure and downgrade or recovery path.

**Controls** · 11.5, 12.2, 24.1, N028, N030, N040
