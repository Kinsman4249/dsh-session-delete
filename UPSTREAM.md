# Upstream

- Package: `@xrn1997/dsh-session-delete`
- Pinned version: `0.23.0` (macOS `desktop` branch `macos-desktop`)
- Upstream source: https://github.com/xrn1997/dsh-session-delete
- Baseline tag: `upstream/0.23.0`
- Pristine tarball: `xrn1997-dsh-session-delete-0.23.0.tgz`
- npm shasum: `24dfa009f6d38f0303f6d12f2cefce397e9fa056`
- npm integrity:
  `sha512-2lmyDL7qOM4TT[...]+Vr6KV39dZm5A==`
- Local changes: none yet.

Profile divergence: the Linux `web` profile uses 0.22.0; the macOS `desktop`
profile docs use 0.23.0. The Linux baseline is `main` with tag
`upstream/0.22.0`; the macOS baseline is `macos-desktop` with tag
`upstream/0.23.0`. Refresh only when a DSH update causes an incompatibility.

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
