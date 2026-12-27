# AGENTS.md

dsh-session-delete is a pinned copy of upstream npm package
@xrn1997/dsh-session-delete@0.24.3 (macOS branch); the local package name is
`@Kinsman4249/dsh-session-delete`.
Upstream source repo: https://github.com/xrn1997/dsh-session-delete.
Baseline tag: upstream/0.24.3.

Commands:
  pnpm install
  node --check lib/index.js
  # Upstream build/test commands when source changes are made:
  # pnpm build, pnpm test

Install into DSH:
  dsh plugin --profile <profile> add ~/github/dsh-session-delete
  or plugin_manager install_bundle with the absolute repo path.

Do not auto-update from npm. Refresh only when a DSH update causes an incompatibility:
  scripts/refresh-npm.sh <new-version>
  reapply patches/*.patch (none yet)
  pnpm install
  pnpm build / pnpm test when source changes
  update compatibility fields
  commit and tag the new baseline

Supply chain:
- Pin exact versions; keep pnpm-lock.yaml.
- Review install/build scripts and all third-party code for malicious code
  before the first run.
- Check the code for malware every time a new version is downloaded from npm,
  git, or any other source, before running it.
- Never run an automatic latest update.

Boundaries:
- Keep AGENTS.md, UPSTREAM.md, patches/, scripts/ repo-owned.
- Keep LICENSE and upstream attribution.
- The npm tarball carries built `lib/`; upstream source/build configs are not
  in the tarball. Fetch upstream when a source change needs a build.
- Local changes: none yet.
- Upstream 0.24.3 declares `engines.dsh` `>=0.2.2-rc.2 <0.5.0-0`, accepting
  DSH 0.4.0-rc.1, and reads workspace directories through
  `registry.environments.mainDirectory(defaultEnvironmentId)` with a legacy
  `workspace.path` fallback.
- Legacy branch `linux-0.3` holds 0.22.0 for Linux web on DSH
  0.3.0-rc.4/rc.5; current `main` and `macos-desktop` target 0.24.3 for DSH
  0.4.0-rc.1.
