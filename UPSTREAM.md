# Upstream

- Package: `@xrn1997/dsh-session-delete`
- Pinned version: `0.24.3` (macOS `desktop` branch `macos-desktop`)
- Upstream source: https://github.com/xrn1997/dsh-session-delete
- Baseline tag: `upstream/0.24.3`
- Pristine tarball: `xrn1997-dsh-session-delete-0.24.3.tgz`
- npm shasum: `47695c5a292f93f7c1c4ed260642ebdc3ca1e0f9`
- npm integrity:
  `sha512-yoV/OHmmpfIM4VeKSrp2HyV0h6baAEpElriBdf3mJQJyCA3QyxNZ7cBjHYcUJYpD1wY9lbGq5hJu8HGUUWybTg==`
- Local changes: none yet.

Profile divergence: the Linux `web` profile uses 0.22.0; the macOS `desktop`
profile uses 0.24.3. The Linux baseline is `main` with tag
`upstream/0.22.0`; the macOS baseline is `macos-desktop` with tag
`upstream/0.24.3`. Refresh only when a DSH update causes an incompatibility.
Branch `linux-0.3` mirrors the Linux `main` pin `0.22.0` for automation.

Refresh procedure:

1. Download the new package with
   `npm pack @xrn1997/dsh-session-delete@<version>`.
2. Extract it and replace package files while keeping `AGENTS.md`,
   `UPSTREAM.md`, `patches/`, and `scripts/`.
3. Commit the new baseline and tag it `upstream/<version>`.
4. Reapply `patches/*.patch` (none yet).
5. Run `pnpm install`; follow upstream build/test steps when source changes.
6. Update compatibility fields and `UPSTREAM.md`, then commit/push.

Retain upstream `LICENSE` and attribution.
