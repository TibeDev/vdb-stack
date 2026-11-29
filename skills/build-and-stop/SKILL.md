---
name: build-and-stop
description: Implementation and review workflow for development tasks. Build to completion, perform one proportionate final review, fix findings, and stop.
---

# Build and stop

This skill owns the implementation and review sequence. `full-dev` owns development-wide behavior, mode activation, code-comment policy, and shared skill dependency setup. Do not duplicate those rules here.

## Workflow

1. Follow the user's explicit requirements. Use sound judgment for unspecified details and avoid unnecessary questions.
2. Implement the requested change to completion.
3. For substantial changes, perform one final review focused on bugs, regressions, and obvious omissions.
4. Fix issues found in that review.
5. Stop after the review and any resulting fixes. Do not start another review cycle.

## Proportionality

- For small, isolated changes, make the change and stop. Do not inspect unrelated files, run unnecessary tests, or perform a full review.
- A change is not automatically trivial because it touches only a few lines. Consider its functional impact and complexity.
- Run tests or other checks that are necessary to establish that the requested work functions. Do not turn this into repeated testing or an open-ended quality-assurance cycle.
- Do additional investigation, testing, or review only when the user asks for it or when it is necessary to complete the requested task safely.

## Final explanation

- Keep the completion explanation short. Use concise bullet points and include only material changes, relevant checks, and unresolved limitations.
- Before writing the final explanation, explicitly invoke `/unslop` and apply its rules to the explanation.
- `full-dev` is responsible for ensuring that the pstack `unslop` skill is installed globally. If it is unavailable, ask the parent workflow to install it before composing the explanation. Do not reproduce the unslop rules in this skill.

## Stop condition

- Small change: implement, then stop.
- Substantial change: implement, review once, fix findings, then stop.
