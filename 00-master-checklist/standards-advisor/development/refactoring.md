# REFACTOR · Preserve observable behavior

- Record public types, protocol shapes, permissions, errors, ordering, transaction boundaries and externally visible events. Capture characterization tests before changing internal structure.
- Identify the module that owns the invariant. Remove duplicated rules through that boundary. Move one responsibility at a time and keep compatibility adapters until consumers have moved. Avoid incidental formatting or dependency changes.
- Compare approved decisions with imports and actual writes. Flag forbidden dependencies, a second writer or unexpected remote calls. A new boundary requires an explicit design decision.
- Run contract and regression tests against old and new behavior. Compare event counts and serialized results. Separate intentional changes into a clearly identified feature or migration.

**Controls** · 1.1, 1.3, 9.1, 9.3, 17.3, N028
