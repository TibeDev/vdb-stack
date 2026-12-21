---
name: readme
description: Create or rewrite a repository README in a short, scannable, screenshot-friendly style. Use whenever the user asks to make a README, rewrite or restyle a README, make a repo look professional, add a logo or screenshots to the README, or update the project front page. Inspect the repository first, ask about optional visuals and sections, then write and preview the result.
---

# README

Write a README that someone can understand in under a minute: a clear one-line identity, a few concrete benefits, and real visuals from the project. The user is judging the repository by this file, so it must be accurate, easy to scan, and look deliberate.

## 1. Inspect the repository first

Read before asking or writing. Do not rely on the existing README alone; it may be stale or full of claims that are no longer true.

- Existing `README.md`, `CONTRIBUTING.md`, `LICENSE`, docs, and project metadata (`package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, and similar).
- What the project actually does, who it is for, and which platforms or integrations it supports.
- Install, run, build, and test commands, plus any screenshots or brand assets already in the repo, such as `assets/`, `brand/`, `docs/`, `public/`, or an app icon folder.
- Existing screenshot scripts, preview harnesses, and CI checks (for example `npm run screenshots` or `check:docs`).

List only facts you verified. If a feature or command is unclear, leave it out or ask.

## 2. Ask about optional content

Ask one concise round of questions only for things the repository cannot answer. Use the question tool when available; otherwise ask in chat. At most three questions, each with a recommended option. Skip questions when the user already answered them.

Ask about:

1. **Visuals.** Logo, hero image, screenshots, badges, or none. Ask for a **light** logo (for light mode) and a **dark** logo (for dark mode) when a logo is wanted. Offer to reuse existing assets or capture fresh screenshots when the repo has tooling for it. Never start an app, browser, or screenshot command until the user confirms; say what will open first.
2. **Optional sections.** Which sections fit this repo: Install, Quick start, Screenshots, Configuration, Docs links, Architecture, Contributing, License, Credits. Recommend a sensible default from what you found.
3. **Anything important to show or hide.** Private setup notes, unreleased features, or details the user does not want public. Skip this if nothing sensitive turned up.

Do not ask about wording, colors, or layout details you can decide from the repo and the template.

## 3. Use the template

Read [`assets/README.template.md`](assets/README.template.md) before writing. It shows the layout, section order, and comment guidance. Copy its structure; do not keep the guidance comments or unfilled placeholders in the final README.

Core rules:

- Open with a centered logo if the repo has one, using the light and dark files with `<picture>` and `prefers-color-scheme` so it follows the viewer's theme. Then the project name, a one-line tagline, and a short row of primary links (docs, marketplace, live demo, API, releases).
- Put one hero screenshot below the links when the project has a UI. A wide screenshot at `width="100%"` beats several small ones.
- Keep the intro to one or two short sentences. Say what it is and who it is for. Avoid hype.
- Use **What you get** with bold-lead bullets. Each bullet is one concrete benefit, usually one sentence. Do not list every file type, language, or dependency.
- Place a screenshot grid or table after the benefits. Use captured screenshots that are committed in the repo.
- Keep install to the smallest working command. Split platforms or channels into subsections or a table only when they differ.
- Split detailed behavior into short sections with bullets or tables. No paragraph should run longer than two or three sentences.
- Put deeper reference material behind links (docs, plugin API, agent kit, contributing guide) instead of pasting it into the README.
- Describe the project accurately. If it is general-purpose, do not narrow it to one domain; if it is strongest at one workflow, say that once in plain words.
- Use relative image and link paths that work on GitHub and in a local preview. Reuse existing assets; for new images use a committed folder such as `docs/assets/` or `assets/readme/`. Never point at absolute local paths or ignored folders like `dist/`, `target/`, or `test-results/`.
- Match the repo's voice. No invented claims, badges, feature lists, or fake counts. No emojis unless the project already uses them.

## 4. Check before finishing

- Confirm every relative image and link path exists.
- Run the repository's docs check if it has one. If it fails on an unrelated pre-existing issue, report that instead of changing unrelated files.
- Preview locally before committing or pushing. Install a renderer if none exists: run `grip README.md 6419` (install with `pipx install grip` or `pip install --user grip` when missing) and open `http://127.0.0.1:6419`, or use `npx markdown-preview` / an editor preview. Confirm the logo, hero, and screenshot table render with their images.
- If no preview is possible, say so plainly. Do not claim a visual check you did not do.

## 5. Report and commit

Report the new README path, which optional sections and visuals were included or skipped, the checks run, and anything that could not be verified.

Do not commit or push unless the user asks. When asked, use Conventional Commits and stage only the README and assets that belong to this change.
