---
name: ui-check
description: Check a running UI for visual bugs in a headless browser. Warn before starting the dev server or headless browser, then screenshot the changed screens, check console errors and responsive states, report findings, and stop. Use only when the user asks for a UI check.
---

# UI check

Run every visual UI check headless. Use Playwright or the project's headless browser tool. Never open a visible browser window or GUI app. Do not use a headed browser, a display, or anything that takes focus.

Never start a dev server, headless browser, screenshot tool, or Playwright without warning the user first. Say which commands will run and which URL will be captured. State that no window opens or takes focus, but the server and browser processes will start. Wait for confirmation. If the user is busy, stop.

A static UI lint such as `npm run check:ui` is not this skill. It scans source and does not start a dev server or browser. Run it with the normal build or typecheck.

## Steps

1. Read the project `AGENTS.md` for the dev command, URL, test account, and headless browser tool.
2. Warn the user and wait for confirmation.
3. Start the dev server in the background. Wait for its ready line. Do not guess the port.
4. Open only the screens that changed or that the user named in a headless browser.
5. Capture desktop and mobile screenshots when the layout is responsive.
6. Check console errors, broken layout, overflow, missing empty and error states, focus, contrast, and overlapping text.
7. Stop the dev server and headless browser.
8. Report the screens checked, screenshot paths, console errors, layout issues, and what was not checked. Keep it short.

## Limits

- Do not fix unrelated issues found during the check. Report them.
- Do not run a full accessibility or performance audit unless asked.
- Do not claim a screenshot exists unless the file was created.
- If no headless browser tool or Playwright is available, say so and offer a code and layout review instead. Do not install a browser tool or dependency without confirmation.
- If a screen only runs in a visible GUI and cannot render headless, do not open it. Say so and offer a code and layout review instead.
- Do not start the check again after one pass unless the user asks.
