# MOBILE · Device and platform behavior

- Inspect supported OS versions, app identity, native modules, permissions and build variants. Follow native or cross-platform conventions. Keep signing material outside the repository. Use test builds and avoid store publication.
- Implement safe local storage, session cleanup, deep-link validation, explicit offline status and version compatibility. Distinguish queued intent from committed work. Reconcile pending actions against current authority and permissions after reconnect.
- Verify denied permissions, process termination, expired tokens, interrupted sync, older client upgrades and duplicate notification delivery on a supported simulator or device. Check accessibility and narrow layouts.
- Report exact targets and OS versions tested. A web build does not establish native support. Mark untested devices and store checks outstanding.

**Controls** · 19.1, 19.2, 19.3, 19.4, N014, 7.3
