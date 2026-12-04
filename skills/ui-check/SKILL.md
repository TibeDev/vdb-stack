---
name: ui-check
description: Check a running UI for visual bugs. Warn before opening the app or browser, then start the project, screenshot the changed screens, check console errors and responsive states, report findings, and stop. Use only when the user asks for a UI check.
---

# UI check

Never start a dev server, app, browser, screenshot tool, or Playwright without warning the user first. Say which command will run, which URL or window will open, and that it may take focus. Wait for confirmation. If the user is busy, stop.

A static UI lint such as `npm run check:ui` is not this skill. It scans source and does not open the app. Run it with the normal build or typecheck.

## Steps

1. Read the project `AGENTS.md` for the dev command, URL, test account, and browser tool.
2. Warn the user and wait for confirmation.
3. Start the dev server in the background. Wait for its ready line. Do not guess the port.
4. Open only the screens that changed or that the user named.
5. Capture desktop and mobile screenshots when the layout is responsive.
6. Check console errors, broken layout, overflow, missing empty and error states, focus, contrast, and overlapping text.
7. Stop the dev server and browser.
8. Report the screens checked, screenshot paths, console errors, layout issues, and what was not checked. Keep it short.

## Limits

- Do not fix unrelated issues found during the check. Report them.
- Do not run a full accessibility or performance audit unless asked.
- Do not claim a screenshot exists unless the file was created.
- If no browser tool or display is available, say so and offer a code and layout review instead.
- Do not start the check again after one pass unless the user asks.
