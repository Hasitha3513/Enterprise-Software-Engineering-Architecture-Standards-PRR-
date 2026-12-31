# INITIALIZE · Start or extend a workspace

- Confirm target path, project ownership, package manager, supported runtime, license and delivery units. Inspect hidden project instructions and existing manifests. If the path is populated, integrate with it and avoid scaffolding over existing files.
- Use a supported local initializer or minimal structure for the agreed stack. Inspect generated dependencies, post-install hooks and scripts. Pin reproducible versions using the project's normal lock mechanism. Keep configuration examples free of secrets and separate test infrastructure from shared environments.
- Provide the requested entry points, a local setup path and meaningful first test. Add only required modules. Choose a local data store, queue or process only when the approved design justifies it.
- Verify from the documented working directory using the existing build and test tools. Check that a second setup preserves user changes, generated artifacts are ignored and no publishing hooks execute.

**Controls** · N030, 10.1, N018, 3.6, 12.2
