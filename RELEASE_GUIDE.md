# Release Guide

## Project release configuration

- Project: `vdb-stack`, a collection of agent skills and an OpenCode workflow. There is no package manifest, compiled artifact, or release script.
- Versioning: semantic versioning for stable releases (`vMAJOR.MINOR.PATCH`); dated pre-releases for nightly builds (`vMAJOR.MINOR.PATCH-nightly.YYYYMMDD`). The first release is `v1.0.0`.
- Default release branch: `master`.
- Tag format: `vMAJOR.MINOR.PATCH` for stable, `vMAJOR.MINOR.PATCH-nightly.YYYYMMDD` for nightly.
- Supported channels: stable and nightly.
- Publishing: manual GitHub releases created from `master` with the `gh` CLI. No GitHub Actions release workflow exists.

## Supported release types

### Stable

- Version convention: `vMAJOR.MINOR.PATCH`.
- Git tag: annotated tag `vMAJOR.MINOR.PATCH` on the release commit.
- Target branch: `master`.
- GitHub release: published, not marked as a pre-release.
- Workflow: none; publication is manual with `gh release create`.

### Nightly

- Version convention: `vMAJOR.MINOR.PATCH-nightly.YYYYMMDD` using the release date.
- Git tag: annotated tag `vMAJOR.MINOR.PATCH-nightly.YYYYMMDD` on the release commit.
- Target branch: `master`.
- GitHub release: published and marked as a pre-release with `--prerelease`.
- Workflow: none; publication is manual with `gh release create`.

## Release procedure

1. Confirm `master` is checked out and the working tree is clean.
2. Sync with the remote: `git fetch origin` and `git status`.
3. Review commits since the previous tag, or the full history for the first release.
4. Choose the next semantic version and confirm the tag does not exist locally or remotely: `git ls-remote --tags origin`.
5. Run the lightweight checks:
   ```bash
   bash -n skills/vdb-stack-setup/setup.sh opencode/install.sh
   ```
6. Commit any release-preparation changes and push `master`:
   ```bash
   git push origin master
   ```
7. Create and push the annotated tag:
   ```bash
   git tag -a vX.Y.Z -m "Release vX.Y.Z"
   git push origin vX.Y.Z
   ```
8. Publish the GitHub release with categorized, bullet-only notes (clear section headings, no paragraphs):
   ```bash
   gh release create vX.Y.Z --title "vX.Y.Z" --notes-file <notes-file> --target master
   ```
   For a nightly release, use the nightly tag in `vX.Y.Z` and add `--prerelease`:
   ```bash
   gh release create vX.Y.Z-nightly.YYYYMMDD --title "vX.Y.Z-nightly.YYYYMMDD" --notes-file <notes-file> --target master --prerelease --latest=false
   ```

## Verification

```bash
git ls-remote --tags origin
gh release view vX.Y.Z
gh release list --limit 5
```

Confirm the remote tag exists, the release is published with the correct pre-release status (stable: not a pre-release; nightly: pre-release), and the release points at the expected `master` commit. There are no release artifacts to verify.

## Assumptions

This repository had no tags, releases, version files, changelogs, or GitHub Actions release workflows when this guide was created. The manual semantic-versioning process above is the documented convention for future releases.
