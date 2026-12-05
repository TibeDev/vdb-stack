---
name: finish-branch
description: Finish a completed feature branch by committing with /caveman-commit, pushing it, merging it into the development branch, pushing the target branch, and deleting the feature branch locally and remotely.
---

# Finish feature branch

Use this skill when the user says a feature is complete and wants the current feature branch merged into the project's development branch and removed.

## Preconditions

1. Identify the repository root, current branch, working tree state, configured remotes, and all available local and remote branches.
2. Never run this workflow from `main`, `master`, or a development branch. The current branch must be a feature or task branch. On a development branch, use `ship` to commit and push directly.
3. Identify the development target using the following exact candidate names, checking both local branches and remote-tracking branches:
   - `dev-branch`
   - `develop-branch`
   - `dev`
   - `develop`
4. If exactly one candidate exists, use it as the development target. If more than one candidate exists, ask the user which one is intended; do not silently choose based on precedence.
5. If none of the four candidates exists, stop and ask the user what the target development branch should be called. Use the agent's structured question/prompt UI when available and include an "I don't know" option. Do not invent a branch name or proceed with a guessed target.
6. If the user names a target branch that does not exist locally or on the configured remote, ask whether the skill should create it. Create it only with explicit user approval, based on the appropriate base branch the user confirms; then push it to the intended remote and verify it exists before continuing. Do not assume `main` or another branch is the correct base.
7. Do not proceed if there are uncommitted changes, untracked files, merge/rebase activity, unresolved conflicts, or other work that could be lost. Do not stash, discard, reset, clean, or silently include unrelated work. Explain the blocker and ask the user how to proceed.
8. Confirm that the feature branch is not the selected development branch and that the intended remote is identifiable. Never guess a remote.

## Optional structural review

After the preconditions pass and before the commit:

1. Ask the user through the structured question UI whether to run a `thermo-nuclear-code-quality-review` on this branch before merging. Recommend it for a big feature. State that the review is strict and may request structural changes.
2. Run it only when the user approves. Do not run it by default and never run it twice.
3. Run the review in a subagent with fresh context. The subagent reads and applies the `thermo-nuclear-code-quality-review` skill to the full branch diff against the selected development branch, including uncommitted changes. It reports findings and does not change files. That skill sets `disable-model-invocation: true`; if the host blocks it, the subagent reads its `SKILL.md` directly and follows it.
4. Present the findings. Fix them only with user approval, then rerun the project build or typecheck once and continue.
5. If the user declines, continue with the commit.

## Commit and publish the feature branch

1. Run `/caveman-commit` to create the feature commit using that workflow's conventions. Do not recreate or duplicate its commit-message rules here.
2. If `/caveman-commit` is unavailable or fails, stop and report the issue.
3. Verify that the working tree is clean and that the expected commit exists.
4. Push the feature branch to its configured remote. Do not force-push. If the push fails, stop before merging or deleting anything.

## Merge into the development branch

1. Fetch the intended remote.
2. Check out the selected development branch. If it exists only remotely, create a local tracking branch using the correct remote-tracking ref.
3. Fast-forward the local development branch from its remote tracking branch. Do not reset it or discard local commits.
4. Merge the feature branch into the development branch using a normal merge commit (`git merge --no-ff <feature-branch>`), unless the repository's established merge policy requires a different safe method.
5. If checkout, fast-forward, or merge fails or produces conflicts, stop. Do not resolve conflicts by guessing, and do not delete either branch.
6. Push the updated development branch to the same remote. Do not force-push.
7. Verify that the remote development branch contains the feature commit before deleting the feature branch.

## Delete the feature branch

Only after the merge and development-branch push have succeeded:

1. Delete the local feature branch with `git branch -d <feature-branch>`.
2. Delete the remote feature branch with `git push <remote> --delete <feature-branch>`.
3. If either deletion fails, do not force-delete. Report which branch remains and why.
4. Leave the working tree on the development branch.

## Safety and reporting

- Never force-push, force-delete, reset, clean, or discard work as part of this workflow.
- Never delete the feature branch before verifying the merge is present on the remote development branch.
- If the repository uses a protected branch, pull request requirement, or hosted merge process, follow that process instead of bypassing it. Stop and ask for the required next step when necessary.
- Do not claim a step succeeded unless its command or tool result confirms success.
- Report the source branch, target branch, commit, push/merge result, and whether local and remote feature branches were deleted.
