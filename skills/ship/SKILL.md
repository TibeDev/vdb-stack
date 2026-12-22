---
name: ship
description: Finish completed work. Inspect the diff, commit with Conventional Commits, push when asked or when the user says done, merge a feature branch into the development branch including from a linked worktree, and release when asked.
---

# Ship

Use this skill when work is complete and the user says done, finished, ship, commit, push, merge, or release.

## Preflight

1. Run `git status` and `git diff --stat`.
2. Stop if unrelated changes are present. Ask which files belong to the task.
3. Identify the current branch, the remote, the development branch, and linked worktrees with `git worktree list --porcelain`. Identify the worktree holding the development branch and confirm it is clean before a merge.
4. If there are no changes to commit and no feature branch commits to merge, report that and stop.

## Intent

- Commit only: commit and stop. Do not push or merge.
- Push only: push the current branch and stop.
- Done, finished, ship, or merge: use the branch routing below.
- Release: use `github-release` after the work is committed.

## Branch routing

Development branches are `dev-branch`, `develop-branch`, `dev`, and `develop`.

- On `main` or `master`: stop and ask. Never commit directly to either branch.
- On a development branch: commit and push. Do not merge or delete the branch.
- On a feature, fix, task, or integration branch: run `finish-branch`. In a linked worktree, it commits and pushes from the current worktree, merges from the worktree holding the development branch, asks before removing the finished worktree, and deletes the branch.
- On any other branch: ask which route to use.

When the user says done or finished, treat that as approval to push and, on a feature branch, to merge and delete through `finish-branch`.

## Commit

1. Stage only the files that belong to the task.
2. Invoke `caveman-commit` for the message.
3. Never commit generated artifacts, secrets, or unrelated files.

## Push

Push to the current branch remote when the user asks to push, says done or finished, or invokes `ship` for a feature branch. Do not force push.

## Merge

Use `finish-branch` when the current branch is a feature, fix, task, or integration branch and the user says done, finished, ship, or merge. Do not commit before it when merging; `finish-branch` owns the feature-branch commit and the linked-worktree merge flow. Never check out the development branch in a second worktree while another worktree holds it. Do not merge into `main` or `master` unless the user names that target.

## Release

Use `github-release` when the user asks for a release. Do not create a tag or release as part of a normal ship.

## Safety

- Never force push without `--force-with-lease`.
- Never discard uncommitted work or remove a finished worktree without explicit approval.
- Report the commit hash, the pushed branch, the merge result, and any removed worktree.
