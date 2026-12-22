---
name: finish-branch
description: Finish a completed feature, fix, task, or integration branch, including one in a linked worktree, by committing with /caveman-commit, pushing it, merging it into the development branch from the worktree that holds the target branch, pushing the target branch, and deleting the branch and finished worktree.
---

# Finish feature branch

Use this skill when the user says a feature is complete and wants the current feature, fix, task, or integration branch merged into the project's development branch and removed.

## Preconditions

1. Identify the repository root, main worktree, current worktree, current branch, working tree state, configured remotes, and all available local and remote branches. Run `git worktree list --porcelain` to find linked worktrees and which branch each holds.
2. Never run this workflow from `main`, `master`, or a development branch. The current branch must be a feature, fix, task, or integration branch. On a development branch, use `ship` to commit and push directly.
3. Identify the development target using the following exact candidate names, checking both local branches and remote-tracking branches:
   - `dev-branch`
   - `develop-branch`
   - `dev`
   - `develop`
4. If exactly one candidate exists, use it as the development target. If more than one candidate exists, ask the user which one is intended; do not silently choose based on precedence.
5. If none of the four candidates exists, stop and ask the user what the target development branch should be called. Use the agent's structured question/prompt UI when available and include an "I don't know" option. Do not invent a branch name or proceed with a guessed target.
6. If the user names a target branch that does not exist locally or on the configured remote, ask whether the skill should create it. Create it only with explicit user approval, based on the appropriate base branch the user confirms; then push it to the intended remote and verify it exists before continuing. Do not assume `main` or another branch is the correct base.
7. Inspect uncommitted and untracked files in the current worktree and in the worktree holding the development target. Stop for merge/rebase activity, unresolved conflicts, or untracked or uncommitted changes unrelated to the branch being finished; ask which files belong before committing. Never stash, discard, reset, clean, or silently include unrelated work. The current feature branch may contain uncommitted task changes for the commit step; the worktree holding the development target must be clean before the merge.
8. Confirm that the feature branch is not the selected development branch and that the intended remote is identifiable. Never guess a remote.

## Optional review before commit

After the preconditions pass and before committing:

1. Ask the user through the structured question UI whether to review the branch changes before committing. Recommend it for a big feature. State that the review may request structural changes.
2. Run a review only when the user approves. Do not run one by default and never run it twice.
3. When approved, load the `roast` skill and tell it the target is the full branch diff against the selected development branch, including uncommitted changes. Let `roast` ask what the user wants checked and pick the right review skill and depth. Do not ask `roast`'s target question again.
4. Run the review in a subagent with fresh context when the chosen skill requires it. The subagent reports findings and does not change files. A skill with `disable-model-invocation: true` is read from its `SKILL.md` when the host blocks invocation.
5. Present the findings. Fix them only with user approval, then rerun the project build or typecheck once and continue.
6. If the user declines the review, continue with the commit.

## Commit and publish the feature branch

1. In the worktree checked out on the feature branch, run `/caveman-commit` to create the feature commit. Stage only files that belong to the task. Do not recreate or duplicate its commit-message rules here.
2. If `/caveman-commit` is unavailable or fails, stop and report the issue.
3. Verify that the current worktree is clean and that the expected commit exists.
4. Push the feature branch to its configured remote. Do not force-push. If the push fails, stop before merging or deleting anything.

## Merge into the development branch

1. Fetch the intended remote.
2. Find the worktree that already has the selected development branch checked out. Prefer that worktree. If no worktree has it checked out, use the main worktree (the first entry from `git worktree list --porcelain`), verify it is clean, and check out the development target there. Never check out the development branch in a second worktree while another worktree holds it.
3. If the development target exists only remotely, create a local tracking branch using the correct remote-tracking ref in that target worktree.
4. Fast-forward the local development branch from its remote tracking branch. Do not reset it or discard local commits.
5. From the target worktree, merge the feature branch into the development branch using a normal merge commit (`git -C <target-worktree> merge --no-ff <feature-branch>`), unless the repository's established merge policy requires a different safe method.
6. If checkout, fast-forward, or merge fails or produces conflicts, stop. Do not resolve conflicts by guessing, and do not delete either branch or any worktree.
7. Push the updated development branch to the same remote. Do not force-push.
8. Verify that the remote development branch contains the feature commit before deleting the feature worktree or branch.

## Clean up the feature worktree and branch

Only after the merge and development-branch push have succeeded:

1. If the feature branch is checked out in a linked worktree, ask the user for explicit approval before removing that worktree. If the current session is inside it, move the session to the main worktree first.
2. Before removing, verify the worktree has no uncommitted or untracked changes. Remove it with the harness worktree tool when one exists; otherwise run `git worktree remove <worktree-path>` from another worktree. Never force-remove or discard changes without explicit confirmation. Run `git worktree prune`.
3. If the user declines worktree removal, stop cleanup and report the remaining worktree and branch.
4. Delete the local feature branch with `git branch -d <feature-branch>` from a worktree that is not on that branch. Remove its worktree first; Git refuses to delete a branch checked out in a worktree.
5. Delete the remote feature branch with `git push <remote> --delete <feature-branch>`.
6. If either deletion fails, do not force-delete. Report which branch remains and why.
7. Leave the main checkout on the development branch.

## Safety and reporting

- Never force-push, force-delete, reset, clean, or discard work as part of this workflow.
- Never switch another worktree away from a branch with uncommitted changes.
- Never delete the feature branch before verifying the merge is present on the remote development branch.
- If the repository uses a protected branch, pull request requirement, or hosted merge process, follow that process instead of bypassing it. Stop and ask for the required next step when necessary.
- Do not claim a step succeeded unless its command or tool result confirms success.
- Report the source branch, target branch, commit, push/merge result, removed worktree if any, and whether local and remote feature branches were deleted.
