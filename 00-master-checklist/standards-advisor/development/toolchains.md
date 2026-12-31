# Stack-specific implementation choices

Inspect the checked-in wrappers, manifests, lockfiles and actual CI commands before selecting a tool. Examples are conditional. Never install every option or silently switch a supported project. Prefer official documentation for the version in use.

| Target | First evidence | Implementation and verification |
|---|---|---|
| React, Next.js, Vue, Nuxt, Angular, Svelte | Router, framework configuration, rendered boundary, design tokens | Reuse the current styling and component library. Keep server-only modules private. Run the locked package manager's type, lint, component, browser and build scripts. |
| Node.js with Express, Fastify or NestJS | Workspace manifest, validation middleware, persistence adapter | Preserve request lifecycle, error translation and shutdown behavior. Exercise service and route contracts using the target runner. |
| Django, FastAPI or Flask | Python environment, settings, migration tooling | Select test settings explicitly. Follow established synchronous or asynchronous boundaries. Check generated migrations and isolated transaction tests. |
| Spring Boot or ASP.NET Core | Maven or Gradle wrapper, solution files, SDK pins | Honor dependency injection and transaction boundaries. Test request validation, configuration binding and persistence in a test profile. |
| Laravel, Go or Rust | Composer lock, Go modules or Cargo workspace | Use framework migrations or the project's database tools. Run scoped framework tests, `go test` or Cargo tests after inspecting build hooks. |
| Flutter, React Native, Kotlin or Swift | SDK pins, flavors, variants, platform schemes | Choose a development target. Run analyzer or type checks, widget or view tests and simulator smoke checks. Do not distribute signed builds. |
| Relational and document databases | Provider version, migration history, indexes, ORM mappings | Respect actual provider constraints. Compare execution plans, consistency and replay behavior using matching test engines. Check Prisma, TypeORM, EF Core, Hibernate or SQLAlchemy output where present. |
| Redis, brokers, managed identity or cloud services | Service contract, environment separation and local emulation | Verify expiry, delivery guarantees, duplicate handling, authorization and recovery with isolated fixtures. Separate simulation from provider evidence. |
| Docker, CI and infrastructure tooling | Build context, workflow permissions and state destination | Validate configuration and build locally where safe. Confirm secret boundaries and obtain necessary release authority before applying changes. |

For maintenance, record old and proposed versions, reason, compatibility, license, supported lifecycle, lock changes and verification evidence. An unavailable SDK leaves the corresponding check UNKNOWN.
