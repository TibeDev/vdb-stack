---
name: ui-design
description: Route UI design work. Ask whether to start a new direction or full redesign, improve the current UI, or refine the current UI with unslop, then load exactly one design skill and stop after the design pass.
---

# UI design router

Use this skill for UI design, UI review, UI improvement, or a new page, tab, or section.

Do not use it for a broken UI. Load `ui-check` for that instead.

## 1. Read the project design context

Read `DESIGN_SYSTEM.md` when it exists and reuse its tokens and components. Read `DESIGN.md` or `PRODUCT.md` when the project has them.

## 2. Ask one question

Use the structured question UI when available:

- Start a new direction or full redesign: load `impeccable`.
- Improve the current UI: load `better-interface` from the `jakubkrehel/skills` collection. After it ranks the issues, load only the targeted `better-*` skill for the chosen area.
- Refine the current UI: load `unslop` from `heydamir/unslop`. It keeps the content and structure, then fixes AI-looking tells pass by pass: spacing, color, icons, copy, type, layout, details, visuals, motion.

Include an "I don't know" option. When chosen, inspect the project and recommend one path.

## 3. Load exactly one path

- Do not load `impeccable`, `better-interface` and `unslop` together. Exactly one path per UI task.
- Do not run `ui-check` from this skill.
- Load `unslop` only on the refine-current-UI path, or when the user explicitly asks to unslop, polish or clean up a screen so it stops looking AI-generated.
- Do not load `design-taste-frontend` from this skill. It is a separate new-build skill.

If a routed skill is missing, report the exact missing skill and the install command. Do not pretend it loaded.

## 4. Stop after the design pass

Finish the requested design work, then stop. Report the files changed, the design direction, and what still needs visual verification. Do not start a build, UI check, commit, or merge.
