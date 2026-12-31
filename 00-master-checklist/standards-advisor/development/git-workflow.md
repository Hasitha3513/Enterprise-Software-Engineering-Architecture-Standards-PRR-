# GIT · Preserve repository ownership

- Confirm repository root, branch, upstream, remote and current status. Review staged, unstaged and untracked files. Distinguish user edits, generated artifacts and the requested change set.
- Use the existing workflow. Create a branch when requested or required by the project. Stage intended paths or hunks only and inspect the staged diff, whitespace and sensitive content. Preserve unrelated staged changes outside the commit.
- Respect hooks and protection rules. Do not reset, force-push, discard changes, rewrite history or bypass checks as a shortcut. On conflict compare both intended behaviors, preserve work and rerun affected checks.
- Commit, push, open a pull request or merge only within the user's authorization for those actions. Check deployment triggers before publishing. A local commit does not imply authorization to push. After push compare the expected commit with the remote ref and report remaining changes.

**Controls** · 17.1, 17.2, 10.2, 3.6
