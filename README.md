# Session Delete

[![CI](https://github.com/Kinsman4249/dsh-session-delete/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Kinsman4249/dsh-session-delete/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@Kinsman4249/dsh-session-delete.svg)](https://www.npmjs.com/package/@Kinsman4249/dsh-session-delete)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Tested with DSH 0.2.2-rc.2 to 0.4.0-alpha.1](https://img.shields.io/badge/DSH-0.2.2--rc.2%20to%200.4.0--alpha.1-brightgreen)](#compatibility)

Session Delete adds the missing delete action to DeepSeek Harness (DSH). Stock DSH only archives sessions. This plugin moves them to a local trash where you can restore them any time. Permanent deletion is a separate, explicit action, and the trash never expires on its own.

Package name: `@Kinsman4249/dsh-session-delete` (upstream package `@xrn1997/dsh-session-delete`). Upstream source: [xrn1997/dsh-session-delete](https://github.com/xrn1997/dsh-session-delete); this repo is a pinned copy of npm package `@xrn1997/dsh-session-delete@0.24.3`.

## Changes in this fork

- Package renamed to `@Kinsman4249/dsh-session-delete`; bundle row, client module id, plugin and host export names, type declarations, metadata, and install docs updated.
- README rewritten English-only in direct practical voice.
- Existing icon.svg wired through exports metadata; metadata URLs point to Kinsman4249.
- Pinned copy of upstream 0.24.3 with no local code changes; upstream 0.24.3 includes the workspace-environment migration.
- Release history and tags are in [CHANGELOG.md](CHANGELOG.md); legacy `linux-0.3` keeps 0.22.0 for DSH 0.3.

## Pinning for cybersecurity

This repo pins upstream npm package `@xrn1997/dsh-session-delete@0.24.3` for cybersecurity reasons. The automated tooling chain checks downloaded upstream code to prevent upstream attacks, and the local repo keeps the reviewed version fixed. No local code changes.

## DSH compatibility

Tested DeepSeek Harness versions and the release/branch to use for each:

| DSH version | Release/branch to use | Verification notes |
|---|---|---|
| `0.4.0-rc.1` | `main`, release `v0.26.1` (package `0.24.3`) | Live `/list` route returns 200; workspace environment migration verified |
| `0.3.0-rc.4` / `rc.5` | `linux-0.3` branch, package `0.22.0` | Legacy Linux web pin for DSH 0.3 |
| `0.2.2-rc.2`, `0.2.2-rc.3`, `0.2.2-rc.5` | `main`, release `v0.26.1` (package `0.24.3`) | Desktop testing in Compatibility section |
| `0.2.2-rc.2`, `0.2.3-alpha.4`, `0.3.0-rc.1` through `0.3.0-rc.3`, `0.4.0-alpha.1` | `main`, release `v0.26.1` (package `0.24.3`) | Isolated-home Web testing in Compatibility section |

![Trash panel](docs/screenshots/screenshot-01.png)

_The Trash panel has Trash, Archive, and Maintenance tabs._

- Requirements: DSH (compatible window in [Compatibility](#compatibility)) and `Node.js >= 24`.
- Data: the trash stays on this machine (see [Data storage and security](#data-storage-and-security)).

## Contents

- [Install](#install)
- [Quick start](#quick-start)
- [Features](#features)
- [Compatibility](#compatibility)
- [Data storage and security](#data-storage-and-security)
- [Configurable items](#configurable-items)
- [FAQ](#faq)
- [Docs](#docs)
- [Contributing and license](#contributing-and-license)

## Install

### Direct from GitHub (no clone needed)

- DSH UI: Plugins -> Add plugin -> Git repository, paste `https://github.com/Kinsman4249/dsh-session-delete.git`.
- CLI: `dsh plugin --profile <profile> add git+https://github.com/Kinsman4249/dsh-session-delete.git`.

### From a local clone

```bash
git clone https://github.com/Kinsman4249/dsh-session-delete.git <path-to-repo>
dsh plugin --profile <profile> add <path-to-repo>
```

### Published npm package

```bash
dsh plugin --profile <profile> add @Kinsman4249/dsh-session-delete
```

After installing, check the sidebar for Trash. If the entry doesn't appear, HMR isn't active, or the Node half changed, restart the host.

- npm (recommended): prebuilt output, installs quickly.
- GitHub Release: download `Kinsman4249-dsh-session-delete-<version>.tgz` from Releases and install it offline. Don't use URL `add`; bundled pnpm fails when pulling a tarball.
- Offline install: `pnpm pack` a tarball, then run `dsh plugin --profile <profile> add ./Kinsman4249-dsh-session-delete-<version>.tgz`.

Uninstall removes only the plugin: `dsh plugin --profile <profile> remove @Kinsman4249/dsh-session-delete`. Existing trash under `$DSH_HOME/session-trash/` isn't cleaned automatically.

## Quick start

1. Move one session: session row menu -> "Move to trash". The session's group (including sub-sessions) moves to trash together. A 6-second "Undo" toast appears at the top; click it to restore.
2. Batch move: row menu -> "Multi-select", with the currently selectable rows checked by default. Check the list in the floating bar, then click "Move to trash".
3. Browse and restore: open the sidebar Trash entry and switch between "Trash | Archive | Maintenance" at the top. The left column groups sessions by project, the right previews the body, and "Restore" on a row sends the session back to its original project.
4. Permanent delete: single items and "Empty trash..." both require a second confirmation before space is released.
5. Maintenance and settings: use Maintenance to move by condition, clean orphans, edit configurable items, or configure [Agent permissions](#agent-permissions).

## Features

### Move to trash and undo

- Immediate move: use the row menu or drag a session to the sidebar Trash entry; no confirmation dialog. Moving the current session closes the conversation, and undo reopens it.
- Whole-group move: includes all sub-sessions and preserves fork branches. Running sessions have a greyed-out menu item, and drag-and-drop shakes and rejects them. If any member is running, the whole group stays in place.

### Batch actions and write progress

![Session row menu](docs/screenshots/screenshot-02.png)

_The session row menu: after the host's own actions, this plugin adds "Multi-select" and a red "Move to trash" row._

![Multi-select batch mode](docs/screenshots/screenshot-03.png)

_Multi-select batch mode: the floating bar totals selected items and sub-sessions, and the selected list expands in screen order._

- Host-list batch: click "Move to trash" or drag one checked session to the sidebar Trash entry to move the whole batch immediately; undo is available for 6 seconds. `Shift`+click checks or unchecks a range based on the starting state.
- Expand to read: on wide screens, the button left of the tabs collapses or expands the session list. Bind a key to "Trash - focus search box" under the host's Settings -> General -> Interaction and shortcuts; pressing it expands the list and focuses the search box (unbound by default). The list stays expanded during multi-select.
- In-panel batch: "Preview" only changes the details and doesn't change the selection; Select all affects visible rows only, while batch actions include hidden selections that you can cancel in the bottom bar.
- Multi-select shortcuts: `Esc` exits (narrow-screen preview returns to the list), `Ctrl/Cmd+A` selects all, `Delete` or `Backspace` moves to trash (permanent delete inside trash). `Ctrl/Cmd+Enter` restores or unarchives, `X` enters and checks the current row, and `Shift+Up/Down` checks a range.
- Failures stay isolated: when a host-list batch fails, the selection shrinks to the failed items, and clicking again retries only those. In-panel failures land on their own rows.
- Visible write progress: while batch restore and permanent delete, emptying trash, or maintenance condition moves are in flight, the confirmation shows how many items the server is processing, the current step, and elapsed time. Single-item restore has no confirmation dialog; undo-banner restore also shows progress. Writes queued behind others show only "queued" and don't reuse another operation's progress.

### Panel, search, and details

- Two-column panel: a light shelf list on the left, details on the right, grouped by project, with a draggable divider (drill-down on narrow screens). The list column width flows with the panel (272-340px). The shelf top holds the search box and sort / collapse / multi-select toolbar; the bottom holds the move total and the empty-trash entry.
- Archive tab: parallel to Trash. Archived sessions can be previewed read-only, unarchived in one step, or moved to trash. The archive list uses a single read from the host projection cache (server doesn't paginate) and renders progressively by group. If you move an archived session to trash and undo, it returns to Archive.
- Search by title, session id, and body: both views share one search box (`Esc` clears; multi-select mode keeps the search box and query, and hits collapse into a selectable list). It finds sessions by title, session id, and user / assistant body text. Title and session id hits return all at once; body hits append as the scan keeps paging. Selecting a hit previews it, and you can restore, unarchive, or permanently delete it directly. No index is built; logs are scanned on demand. Unreadable or oversized sessions are listed separately as "not searched", not "none".
- Read the body before deciding: details reconstruct the full conversation (questions, assistant text and thinking, tool calls and results, injected context, system messages, and compaction markers). Long sessions can page with "Load earlier". Title and metadata stay fixed at the top while the body scrolls; under the title only project, model, "Session info", and "Sub-sessions" entries remain. The view level and question index switches stay fixed at the top right. The full properties table and counts sit in a right-edge popover; project, model, session id, and trash directory can be copied with one click. The body has four levels: "Compact / Standard / Detailed / Fully expanded". The default Standard folds consecutive steps into one "Work steps" row; click to list summaries and read the original text item by item. Each round's question is numbered, and steps and replies align with the question text; hover shows the full date. On narrow screens, the step summary starts on a new line and replies collapse their indent. User / assistant messages, fenced code blocks, and tool arguments / results can all be copied with one click (truncated blocks say they're truncated). The right-edge question index lists each question in timeline order; click one to jump to it (always present on wide panels; open the drawer with the top-right switch on narrow panels). Click "Sub-sessions" to view the list on the right; closing or going back keeps the parent session's reading position. Images zoom, and files download.
- Restore and permanent delete: "Restore" sends the session back to its original project (if the original workspace is gone, it goes to "Ungrouped"). "Permanent delete" and "Empty trash..." release space permanently, and both share the second confirmation.
- Feedback entry: "Feedback" at the top right of the panel header opens this plugin's new GitHub issue page in a new tab.

![Details: right-edge question index and per-message / code-block copy](docs/screenshots/screenshot-06.png)

_Details support the question index and copying pieces one at a time._

### Manual maintenance and configurable items

![Maintenance tab](docs/screenshots/screenshot-04.png)

_Maintenance has batch actions, checks and cleanup, and settings._

![Configurable items](docs/screenshots/screenshot-05.png)

_Configurable items can be edited and saved directly._

- Fully manual: opening Maintenance sends no requests; checks are read-only and don't scan automatically. The settings subpage subscribes to config only when you open it.
- Move to trash by condition: filter by ID prefix, title, or source, and include sub-sessions on confirmation. If members or workspace ownership change, the system skips that group; preview again.
- Orphan sessions / orphan attachments and request image cache / projection cache: group by project, preview inline, then clean. On hosts with a cold-log write-back surface, the projection cache also has cursor-based warm-up (`0.3.0` onward has no such surface, so the entry is hidden).

### Agent permissions

Maintenance -> Agent permissions is off by default. Turning off the master switch keeps your choices; "Disable all" disables each item. Without the tools service, only the UI is available.

Upgrades from 0.21.0 keep the old authorization; review the scope and switch to the new names in the table below. Permissions cover all workspaces in the current profile plus unassigned sessions. `dsd_list` returns project directory identifiers and workspace IDs to the model.

| Full tool name | Purpose | Arguments |
|---|---|---|
| `dsd_list` | View trash | Optional `limit` (default 25, max 100), `cursor` |
| `dsd_preview` | Preview move scope (live sessions only) | Session ID |
| `dsd_move` | Move to trash | Session ID |
| `dsd_restore` | Restore | Trash entry ID |
| `dsd_purge` | Confirm in session or verify directly in trash | Trash entry ID |

`dsd_list` with no arguments gets the first page; use `nextCursor` to keep reading until `null`. The others take `ids` (1-100) and report `ok` per item. A missing preview returns `sessiondelete/not-found`. Successful items include project, workspace, time, size, `isSeeded`, `archived`, `live`, and `independentBranches` recorded on `parentSession` (no body; doesn't change fork / rewind lifecycle). Write operations protect the calling session; emptying and maintenance must be done manually.

The first four have deny, ask, and allow. Permanent delete has three modes:

- Deny (`deny`, default): don't register the tool.
- Confirm in session (recommended) (`confirm`): small batches delete after confirmation on the question card and aren't affected by `never`. Over limit, closed, timed out, or without UI means no delete; the receipt offers a one-click "Check in trash", and refusal means no delete and no code.
- Verify only in trash (`manual`): never deletes directly; the receipt offers a one-click jump to trash verification (with a backup code). Switch to deny before rolling back to an older version.

The old `agent.purge: ask` reads back as in-session confirmation.

`manual-required` receipts include `reason`, expiry, and `selectionCode`. With `layout`, click "Check in trash" to jump directly (if the whole batch is valid and nothing else is selected, it goes straight to "Selected only"; otherwise it falls into the import box for confirmation). Click "Show all" to add selections; deletion happens only after confirmation. Codes last 30 minutes, keep 20 copies, and expire when permissions change or the host restarts.

### Permanent delete and languages

- Permanent-delete confirmation shows the space released for one item, the batch count, or the empty-trash warning.
- Languages and fallback: UI and error messages follow the host language (matching the host's eight built-in languages; others fall back to English). If the service is unavailable, they fall back to built-in Chinese. If the channel probe doesn't pass, no entries are registered.

## Compatibility

Source of truth: `engines.dsh` and `xrn1997.dshReleases` in `package.json`. This section mirrors them.

- Supported range: `>=0.2.2-rc.2 <0.5.0-0` (prereleases participate in matching). Upgrade DSH first, then update the plugin. Installers before `0.2.1-alpha.4` don't check `engines.dsh`, so a successful install isn't supported.
- Desktop testing covers DSH `0.2.2-rc.2` / `rc.3` / `rc.5`.
- Isolated-home Web testing covers `0.2.2-rc.2`, `0.2.3-alpha.4`, `0.3.0-rc.1` / `rc.2` / `rc.3` / `rc.4` / `rc.5`, and `0.4.0-alpha.1`. That release checked configurable items, Agent permissions, and tool hot-switching; the last three generations checked route auth, move, undo toast, restore, permanent delete, and maintenance checks. `0.3.0-rc.4` also checked Agent tool registration, permission conflicts, pagination, one-time approval, and undo authorization; `0.3.0-rc.5` / `0.4.0-alpha.1` also checked page loading, entry mounting, unarchive, maintenance read checks, and config / permission reads. The latter also checked permission saving, workspace environment migration, project ordering, and move / restore / permanent delete.

Behavior differences inside the window (by host version, not plugin version):

| Host version | Difference |
|---|---|
| `0.3.0 onward (including prereleases)` | The host removed the cache service's cold-log write-back surface; Maintenance doesn't show the "Warm projection cache" entry (other title / sub-agent name / archive fast paths work as usual). |

## Data storage and security

Source of truth: `ARCHITECTURE.md` invariants and `src/server/services/trash/`. This section is the user-facing view.

| Item | Rule |
|---|---|
| Local trash | `$DSH_HOME/session-trash/` (default `~/.dsh/session-trash/`), on the same volume as sessions. Moving in and out renames the whole directory atomically. |
| Trash list | This plugin's own storage domain (media under `$DSH_HOME/storages/`). Session files carry `id` and `cwd`, so losing the list doesn't affect identification or restore; the plugin reconciles with the trash directory before reading. |
| Retention | Never expires automatically; no day or size limit. Releasing space is an explicit action. |
| Attachments | Moving doesn't touch attachments. Permanent delete cleans session-exclusive image and plain-file copies inside `.dsh` (including filename aliases), keeping shared copies and source files. Deleting exclusive images clears the shared request image cache. Hard-refresh after upgrading; old pages only clear image copies. |
| Projection cache | The host cache only writes and doesn't delete: permanent delete also removes the deleted session's own records. Existing orphans and warm-up are manual actions in the panel's Maintenance tab (derived data, rebuildable). |
| Network | The plugin works locally. After Agent authorization, the host may send titles, identifiers, and operation results to the model. |

## Configurable items

Maintenance -> Configurable items and Agent permissions write only on save. "Restore inherited" previews first; leaving the subpage discards the draft. When externally updated, you can discard changes; numeric values can be saved with an explicit override, and permissions need to be reselected item by item. If the host has no `configForms`, edit the current profile's `cordis.patch.yml` and restart. Source of truth: `src/server/config.ts`; the table below mirrors the defaults.

| Key | Default | Effect |
|---|---|---|
| `orphanPreviewLimit` | `200` | Number of entries in the "orphan attachments" preview list (counts and bytes still report the full total) |
| `maxAttachmentBytes` | `20971520` (20 MiB) | Byte limit for a single attachment response |
| `maxJsonRefBytes` | `10485760` (10 MiB) | Byte limit for one JSON reference source when no session corpus interface exists |

On activation, `null` for numeric items takes the default; a non-integer or out-of-range value makes plugin activation fail. Unknown keys are ignored and logged by the host.

## FAQ

**No Trash in the sidebar or "Move to trash" in the session menu after installing?**
First confirm the host has recomposed (HMR); otherwise restart the host. If it's still absent, the data-channel probe didn't pass. The hidden entry expresses "unavailable" and doesn't affect host stability.

**The sidebar row doesn't disappear right away after moving to trash?**
The plugin removes the row only after confirming the host list actually removed it. A brief leftover clears after refreshing the page.

**Why can't a running session move to trash?**
Its row menu item is greyed out. If an invisible sub-session is running, the server rejects the whole group and returns the original text. The plugin doesn't stop the task for you; stop it first, then move to trash.

**Batch move / restore only partly succeeded?**
Results are returned per item and failures stay isolated. Failed items stay in place and show the original text. Retry and selection rules are above.

**Can a session in trash still be restored after deleting its workspace?**
Yes. Restore still puts it back on disk, under "Ungrouped".

**File download failed; where do I see why?**
The server response is checked before saving; the original failure text appears on the attachment row, so an error page isn't saved as a file.

**I manually moved the session directory back to `sessions/`; why isn't it in the list?**
Moving it back by hand isn't a restore. The next list read reconciles that row away; click "Restore" in the panel instead.

**Using the Web UI through a LAN IP or custom domain: the entry doesn't appear or says validation failed?**
Identity checks are handled by the host. Add the domain or IP to the host's `client-connection` `trustedHosts`, keep the original `Host` in the reverse proxy, and bind to a specific IP. Cross-origin attachment requests are rejected; the host can first return plain-text 403, and once the plugin's same-origin check runs it returns a 403 failure envelope.

## Docs

- [AGENTS.md](AGENTS.md): development, gates, live verification, and releases
- [ARCHITECTURE.md](ARCHITECTURE.md): structure, dependency direction, and invariants
- [CHANGELOG.md](CHANGELOG.md): released changes and upgrade notes
- [docs/adr/README.md](docs/adr/README.md): decision records and tradeoffs

## Contributing and license

Issues are welcome (external PRs aren't treated as feature requests); read [AGENTS.md](AGENTS.md) first.

- Main code is open source under [Apache-2.0](LICENSE).
- Some UI and Markdown rendering controls are derived from DeepSeek Harness (MIT license); inline third-party license notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
