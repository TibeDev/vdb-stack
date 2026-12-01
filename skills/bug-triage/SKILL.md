---
name: bug-triage
description: Diagnose a bug before changing code. Reproduce it, find the first wrong state, fix the root cause once, verify, and stop. Use for a bug report, a regression, or after one fix still fails.
---

# Bug triage

Use this skill when the user reports a bug, a regression, or says a fix still fails. `build-and-stop` owns normal implementation. This skill owns diagnosis.

## Rules

- Read only the files on the failing path. Use `grep` or `rg` to find them; do not scan the repository.
- Reproduce the failure before editing. If you cannot reproduce it, say what you tried and what you need.
- Find the first place the system enters a wrong state. Fix that place. Do not patch the last visible symptom.
- A guard is valid only when the state it handles is legitimate. Otherwise remove the source of the bad state.
- Keep the fix small. Do not refactor unrelated code.
- Run the project check once after the fix. If it fails, fix it and run again.
- Add a regression test only when a cheap local test target exists.
- After the same correction twice, add a check that prevents it: a type, a lint rule, or a test.
- After one repair cycle, stop. If the bug remains, report the evidence instead of trying random changes.

## Steps

1. State the expected behavior and the actual behavior in one line each.
2. Find the failing path with `rg`.
3. Read the smallest range that shows the flow.
4. Name the first wrong state and the code that creates it.
5. Apply the smallest fix at that point.
6. Run the project build, typecheck, or test command from `AGENTS.md`. Do not run visual or runtime UI checks (dev servers, `tauri dev`, `check:ui`, browser automation) unless the user asked; follow the verification scope in `full-dev`.
7. Report the root cause, the change, the check, and any remaining limit.

## Output

Keep the report short. Name the root cause and the verification command. Do not write a long incident narrative unless the user asks.
