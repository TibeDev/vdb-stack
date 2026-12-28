---
name: github-release
description: Create and publish GitHub releases by inspecting repository configuration and GitHub Actions workflows. Create RELEASE_GUIDE.md when missing, identify supported release channels, and execute the documented release process.
---

# GitHub Release Skill

## Objective

Manage the release process for a GitHub repository.

The skill must:

1. Inspect the repository for an existing `RELEASE_GUIDE.md`.
2. If it does not exist, analyze the project and its GitHub Actions workflows, then create one.
3. If it exists, follow its instructions after verifying that they still match the repository.
4. Identify supported release types (stable, beta, alpha, release candidate, nightly, etc.).
5. Ask the user to choose a release type when more than one is supported.
6. Prepare, publish, and verify the release.

## 1. Inspect the repository

Before starting a release:

1. Identify the repository root.
2. Check whether `RELEASE_GUIDE.md` exists.
3. Inspect relevant project files, where present:
   - `.github/workflows/`
   - `package.json`
   - `pyproject.toml`
   - `Cargo.toml`
   - `pom.xml`
   - `build.gradle`
   - `Directory.Build.props`
   - `CHANGELOG.md`
   - `VERSION`
   - Release scripts and project documentation
4. Inspect existing Git tags and GitHub releases.
5. Read relevant GitHub Actions workflows to determine:
   - How releases are triggered.
   - Which branches can be released.
   - How versions are determined and updated.
   - How changelogs and release notes are generated.
   - How tests, builds, and release artifacts are produced.
   - How GitHub releases are published.
   - Whether tags, branches, secrets, permissions, or approvals are required.

Do not assume the project uses semantic versioning or any particular language or build system.

## 2. Create RELEASE_GUIDE.md if missing

If `RELEASE_GUIDE.md` does not exist, derive the release process from the repository. Treat the existing GitHub Actions workflows as the primary source of truth, and cross-check them against scripts, project configuration, documentation, and existing releases.

Create `RELEASE_GUIDE.md` in the repository root. Document:

### Project release configuration

- Relevant project/package information.
- Versioning strategy.
- Default release branch and permitted release branches.
- Tag naming conventions.
- Supported release channels.

### Supported release types

Identify only release types supported by the actual project configuration. Examples include:

- Stable
- Beta
- Alpha
- Release Candidate (RC)
- Nightly
- Development

For each supported type, document:

- Version naming convention.
- Git tag format.
- Target branch.
- Whether the GitHub release is marked as a pre-release.
- Relevant GitHub Actions workflow.
- Required release steps.

### Release procedure

Document the exact procedure for each release type, including applicable:

- Version updates.
- Changelog and release-note updates.
- Build and test commands.
- Git operations and tag creation.
- GitHub Actions triggers.
- GitHub release publication.
- Artifact generation.

### Verification

Document how to verify:

- The release workflow completed successfully.
- The expected tag exists.
- The GitHub release exists and has the correct pre-release status.
- Expected release artifacts are available.

### Documentation rules

- Do not invent commands, workflow names, branches, or release types.
- Do not assume pushing a tag is sufficient to publish a release.
- Do not include secrets, tokens, or credentials.
- Clearly label assumptions and unresolved details.
- If the release process cannot be established reliably, document what is unknown and ask the user before proceeding.

After creating the file, read it back and use it for the current release operation.

## 3. Read and validate an existing RELEASE_GUIDE.md

If `RELEASE_GUIDE.md` already exists:

1. Read the entire file.
2. Inspect the scripts and workflows it references.
3. Confirm that referenced files, workflow names, branches, and commands still exist.
4. Check for conflicts between the guide and the current repository configuration.

If the guide conflicts with the actual GitHub Actions configuration, stop and explain the discrepancy. Do not silently choose one source of truth or publish a release until the conflict is resolved.

Do not rewrite an existing guide unnecessarily. If it is outdated or incorrect, explain the required changes and update it before proceeding.

## 4. Determine the release type

Determine which release types are supported by the guide and current repository configuration.

- If exactly one release type is supported, select it automatically.
- If multiple release types are supported, ask the user to choose before preparing the release.
- Present only supported options and briefly explain meaningful differences, such as whether the release is a pre-release.
- Do not proceed until the user has selected an option.

Example prompt:

**Which release type would you like to publish?**

- Stable
- Beta
- Alpha
- Release Candidate

Use the actual release types discovered in the repository; this list is illustrative, not a default set.

## 5. Prepare the release

After the release type is known:

1. Check the current Git branch and confirm it is appropriate for the selected release type.
2. Check the working tree for uncommitted changes.
3. Identify the latest relevant tag and GitHub release.
4. Determine the next version using the project's documented versioning strategy.
5. Check whether the proposed version or tag already exists locally or remotely.
6. Review changes since the previous release. Inspect commits, merged pull requests, and relevant issue references where available. Use the previous release tag as the comparison point.
7. Prepare user-facing release notes as a simple bullet list grouped under clear Markdown section headings. Include every feature and change in the release, supported by the repository history, pull requests, or project documentation. Each section contains only bullet points: no paragraphs, intro text, summaries, or prose outside bullets. Use categories that fit the actual changes, such as:
   - **New features** — new capabilities or user-visible functionality.
   - **Improvements** — enhancements to existing behavior, performance, usability, or compatibility.
   - **Bug fixes** — defects corrected in this release.
   - **Breaking changes** — changes that require users or integrators to update their configuration, code, or workflow.
   - **Deprecations and removals** — features, APIs, options, or behaviors deprecated or removed.
   - **Security** — security fixes or relevant hardening, without exposing vulnerability details that should remain private.
   - **Maintenance** — dependency updates, build/CI changes, internal refactoring, and other relevant maintenance.
8. Keep each bullet concise and useful to the people consuming the release. Prefer describing the user-visible impact over listing raw commit messages. Combine related changes, remove duplicates, and link to relevant pull requests or issues when their URLs are available.
9. Do not invent changes or infer user-facing benefits from commit titles alone. If a change's impact is unclear, inspect the diff or pull request; omit it or label it as internal maintenance if its purpose is established.
10. Include an **Upgrade notes** or **Migration notes** section with only bullet points when breaking changes, deprecations, configuration changes, or required manual steps affect users. If there are none, omit the section.
11. Update version files and other references required by the release guide.

Before proceeding, ensure:

- The correct branch is checked out.
- There are no unexpected uncommitted changes that could be included in the release.
- The version and tag format are valid.
- The proposed tag does not already exist.
- Required scripts, workflows, permissions, and credentials are available.

Never discard user changes, reset the working tree, or overwrite unrelated modifications. If the working tree contains changes that could affect the release, stop and ask the user how to proceed.

## 6. Execute and publish the release

Follow the exact procedure in `RELEASE_GUIDE.md`. Depending on the project, this may include:

1. Updating version files.
2. Updating the changelog or release notes.
3. Running required tests.
4. Building release artifacts.
5. Committing release changes, if required by the project.
6. Creating and pushing the appropriate Git tag.
7. Triggering the relevant GitHub Actions workflow.
8. Publishing the GitHub release, if not automated.

Respect existing project automation. If GitHub Actions publishes the release automatically after a tag is pushed, do not create a duplicate release manually. If a workflow requires a manual dispatch or a GitHub release to be created first, follow the documented sequence.

### Confirmation before publication

Before an irreversible publishing action, show the user a concise summary containing:

- Repository.
- Selected release type.
- Proposed version.
- Target branch.
- Git tag.
- Release notes summary, including the planned bullet-point categories (features, improvements, fixes, breaking changes, removals/deprecations, security, and maintenance as applicable).
- Workflow that will run.
- Whether the GitHub release will be marked as a pre-release.

Ask for explicit confirmation unless the user has already clearly authorized publication for this release. Do not treat choosing a release type as authorization to publish.

Never bypass branch protections, required checks, repository permissions, or approval requirements.

## 7. Verify the release

After publishing:

1. Verify that the tag exists remotely.
2. Verify that the GitHub release exists.
3. Verify the release version and tag.
4. Verify stable/pre-release status.
5. Check the associated GitHub Actions workflow run and its conclusion.
6. Verify that expected release artifacts are available.

Do not report success if publishing or verification failed. Distinguish clearly between steps that succeeded, failed, or could not be verified.

## 8. Final report

Provide a concise report containing:

- Repository name.
- Release type.
- Published version.
- Git tag.
- GitHub release URL, if available.
- GitHub Actions workflow status.
- Release artifacts, if available.
- A concise, categorized bullet-point summary of what changed in the release (new features, improvements, bug fixes, breaking changes, deprecations/removals, security, and maintenance as applicable).
- Any upgrade or migration notes users need to know.
- Any outstanding issues or manual steps.

If the release failed, identify the failing step and what remains to be done. Never claim that a release was published unless the GitHub release was verified.

## General rules

- Always inspect the repository before releasing.
- Always use `RELEASE_GUIDE.md` as the release procedure.
- Create `RELEASE_GUIDE.md` when it is missing, deriving its contents from the actual project configuration and workflows.
- Ask the user to select a release type when multiple types are supported.
- Never guess version numbers, tag formats, workflow names, or release channels.
- Never create duplicate tags or releases.
- Never silently ignore failed CI checks.
- Never overwrite or discard unrelated user changes.
- Obtain required authorization before publishing.
- Prefer existing project automation over introducing a new release mechanism.
- Keep `RELEASE_GUIDE.md` accurate when the release process changes.
