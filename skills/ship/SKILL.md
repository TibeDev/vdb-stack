---
name: ship
description: Finish completed work. Inspect the diff, commit with Conventional Commits, push when asked, merge into the development branch, and release when asked. Orchestrates existing skills instead of duplicating them.
---

# Ship

Use this skill when work is complete and the user says ship, commit, push, merge, or release.

## Preflight

1. Run `git status` and `git diff --stat`.
2. Stop if unrelated changes are present. Ask which files belong to the task.
3. Identify the current branch, the remote, and the development branch.

## Commit

1. Stage only the files that belong to the task.
2. Invoke `caveman-commit` for the message.
3. Never commit generated artifacts, secrets, or unrelated files.

## Push

Push only when the user asked to push, or when they invoked `ship` and the workflow requires it. Push to the current branch remote.

## Merge

Use `finish-branch` when the user wants the feature branch merged into the development branch. Do not merge into `main` or `master` unless the user names that target.

## Release

Use `github-release` when the user asks for a release. Do not create a tag or release as part of a normal ship.

## Safety

- Never force push without `--force-with-lease`.
- Never discard uncommitted work.
- Report the commit hash, the pushed branch, and the merge result.
