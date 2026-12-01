---
name: build-and-stop
description: Implementation and review workflow for development tasks. Build to completion, verify, ask whether to run one final review, fix findings, and stop.
---

# Build and stop

This skill owns the implementation and review sequence. `full-dev` owns development-wide behavior, mode activation, code-comment policy, and dependency setup. `bug-triage` owns diagnosis.

## Workflow

1. Follow the user's explicit requirements. Use sound judgment for unspecified details and avoid unnecessary questions.
2. Implement the requested change to completion.
3. Verify with the project build, typecheck, or test command. Fix failures before the review. Do not run visual or runtime UI checks; follow the verification scope in `full-dev`.
4. For substantial changes, ask the user whether to run `cavecrew-reviewer` for the final review. Do not run it without approval. If approved and it is available, load it once for a review focused on bugs, regressions, and obvious omissions.
5. Fix issues found in that review.
6. Stop after the review and any resulting fixes. Do not start another review cycle.

## Triggers

- A bug or a failed fix goes to `bug-triage` before this workflow continues.
- A review request gets exactly one review pass.
- A request to commit, push, merge, or release goes to `ship`.

## Proportionality

- For small, isolated changes, make the change, run the relevant check, and stop. Do not inspect unrelated files or perform a full review.
- A change is not trivial because it touches few lines. Consider its functional impact.
- Run the checks needed to establish that the requested work functions. Do not turn this into repeated testing.
- Do additional investigation only when the user asks or when it is necessary to complete the task safely.

## Final explanation

- Keep the completion explanation short. Use concise bullet points and include only material changes, checks, and unresolved limits.
- Invoke `/unslop` before writing the final explanation and apply its rules.
- If `unslop` is unavailable, report that instead of copying its rules.

## Stop condition

- Small change: implement, verify, stop.
- Substantial change: implement, verify, ask about a review, review once if approved, fix findings, stop.
