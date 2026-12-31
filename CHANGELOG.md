# Changelog

All notable changes to this repository are documented in this file.

## [Unreleased]

## [0.27.0] - 2026-12-31

### Changed

- Local package version now tracks release tags (0.26.7 for v0.26.7); release workflow validates and stamps npm plugin versions.

## [0.26.7] - 2026-12-29

### Changed

- Regression-tested on DSH 0.4.0-rc.2 macOS desktop on 2026-12-29 and added the rc.2 row to the README DSH compatibility table.

## [0.26.6] - 2026-12-28

## [0.26.5] - 2026-12-27

## [0.26.4] - 2026-12-27

### Changed

- Updated README.md compatibility table, badge, and Compatibility section to personal testing only: DSH 0.4.0-rc.1 macOS desktop and 0.3.0-rc.5 Linux web; removed upstream desktop and isolated-home Web version claims.
- Updated LICENSE copyright holder and package.json author to Kinsman4249/Ethan Antonio while preserving upstream attribution.

## [0.26.3] - 2026-12-27

### Changed

- Added a `## Pinning for cybersecurity` note to README.md explaining that upstream npm package @xrn1997/dsh-session-delete@0.24.3 is pinned for cybersecurity reasons, the automated tooling chain checks downloaded upstream code, and there are no local code changes.
- Corrected the README.md Changes bullet to state there are no local code changes and upstream 0.24.3 includes the workspace-environment migration.
- Genericized README install directions with direct GitHub and local-clone options using `<profile>` and `<path-to-repo>` placeholders.

## [0.26.2] - 2026-12-27

### Changed

- Added upstream attribution link to README.md naming xrn1997/dsh-session-delete and npm package @xrn1997/dsh-session-delete@0.24.3.

## [0.26.1] - 2026-12-27

### Added

- Added a `## DSH compatibility` table to README.md mapping tested DSH versions to release/branch and verification notes.

## [0.26.0] - 2026-12-27

### Changed

- Added template scaffolding: `.github/workflows/release.yml` (bundles `.tar.gz` and `.zip` release assets), `lint-ascii.yml`, issue templates, PR template, `.gitattributes`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md`.

## [0.25.1] - 2026-12-27

### Changed

- Added a "Changes in this fork" section to README.md highlighting the package rename, English-only rewrite, icon wiring, pinned-copy changes, and release history.

## [0.25.0] - 2026-12-27

### Changed

- Renamed the package to `@Kinsman4249/dsh-session-delete`; updated the bundle row, client module id, plugin and host export names, type declarations, package metadata, and README install commands.
- Rewrote README.md in English-only direct voice.
- Wired the existing icon.svg into exports metadata.

## [0.24.4] - 2026-12-27

### Changed

- Refreshed to upstream 0.24.3 and migrated workspace directory reads through
  `registry.environments.mainDirectory(defaultEnvironmentId)` with a legacy
  `workspace.path` fallback; syntax checks pass and live `/list` route returns
  200 on DSH 0.4.0-rc.1.
- Promoted the refreshed 0.24.3 history to default `main`; legacy branch
  `linux-0.3` keeps 0.22.0 for Linux web on DSH 0.3.0-rc.4/rc.5.

## [0.24.3] - 2026-12-27

### Changed

- Refreshed the macOS `desktop` branch from npm package
  `@xrn1997/dsh-session-delete@0.24.3`; baseline tag `upstream/0.24.3`.
- Upstream declares `engines.dsh` `>=0.2.2-rc.2 <0.5.0-0`, accepting DSH
  0.4.0-rc.1, and reads workspace directories through
  `registry.environments.mainDirectory(defaultEnvironmentId)` with a legacy
  `workspace.path` fallback.
- Upstream README records Web compatibility through 0.4.0-alpha.1, including
  workspace environment migration and project ordering.
- No local patches to reapply.
- Verified on DSH 0.4.0-rc.1: `lib/index.js`, `lib/client.js`, and
  `lib/search-worker.js` syntax checks pass; the live `/list` route returns
  HTTP 200 on a throwaway Host.

## [0.23.0] - 2026-12-25

### Added

- macOS `desktop` branch `macos-desktop` with pristine npm package
  `@xrn1997/dsh-session-delete@0.23.0`; baseline tag `upstream/0.23.0`.

## [0.22.0] - 2026-12-25

### Added

- Created the pinned copy of npm package
  `@xrn1997/dsh-session-delete@0.22.0`; baseline tag `upstream/0.22.0`.
- Recorded the macOS 0.23.0 profile divergence in `UPSTREAM.md`.
