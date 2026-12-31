# DEVOPS · Build and delivery configuration

- Inspect pipeline triggers, credential boundaries, expected artifacts, supported platforms and infrastructure state ownership. Separate validation, build, publishing, promotion and deployment. Avoid granting write privileges to untrusted changes.
- Use reproducible installs, pinned tools, minimal runtime images, nonprivileged processes and runtime configuration checks. Keep secrets out of builds, caches and logs. Preserve dependency provenance and scanning gates.
- Validate syntax and build an isolated artifact when authorized. Check health, shutdown, resource limits and previous-version compatibility. Verify relevant infrastructure diffs without applying them to shared targets.
- Flag auto-deploying branches, external registries and destructive plans before triggering them. Shipping artifacts or changing shared infrastructure is a separate action. Hand off deployment evidence to [DEPLOY](deployment.md).

**Controls** · 10.1, 10.2, 10.3, N018, N019, 24.1
