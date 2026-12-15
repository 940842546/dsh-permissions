# dsh-permissions

English | [中文](./README.md)

[![Awesome DSH Plugin](https://beancookie.github.io/awesome-dsh-plugin/badge.svg)](https://beancookie.github.io/awesome-dsh-plugin)
[![Awesome DSH Plugin](https://awesome-dsh-plugin.com/badge.svg)](https://awesome-dsh-plugin.com)

Claude Code-style **permission rules engine** for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (dsh). A dual-face Cordis plugin: a host engine on the `tools/pre-execute` waterfall plus a visual editor in **Settings → 权限 (Permissions)**.

## Highlights

- **Four rule tiers with strict precedence**: `hard` > `deny` > `ask` > `allow`.
- **`hard` outranks full access**: hard rules keep blocking even when the session is on the full-access preset (approval policy `never`); `ask` rules follow the session policy and auto-pass under full access.
- **Scopes**: `global` rules apply everywhere; per-`workspace` rules merge on top (deny always wins on conflict).
- **Wildcard matching** for file tools (`read`/`write`/`edit`/`glob`/`grep`/`read_image`):
  - `write(*.pem)` — path ends with `.pem`
  - `write(*secret*)` — path contains `secret`
  - `write(.ssh)` — path segment `.ssh` anywhere (case-insensitive, `\`/`/` normalized)
  - `write(C:\users\*)` — absolute-path prefix
  - bare `write` — every invocation
- **Persistence**: rules live in a self-managed JSON file (`<harness home>/dsh-permissions-state.json`) written **atomically** (tmp → backup → rename) with a `.bak` of the previous revision, and survive restarts. If the state file is corrupt at startup the plugin **recovers from `.bak`** instead of silently resetting to defaults.
- **Model transparency**: active rules are injected into the system prompt (`[active-permission-rules]`); disabled rules are omitted from that summary.
- **Visual editor**: staged (draft) editing — changes apply only after **Save & Apply**, with one-click presets (protect sensitive dirs / key files / dangerous commands).
- **Per-rule control**: disable/enable a single rule (kept, not deleted — stored with a `!` prefix) and move rules up/down (order within a group decides which rule matches first).
- **Observability**: decision log (persisted across restarts, CSV export), hit counts, rule tester, merged effective view, plus a live badge stream in the composer.
- **One-click jump**: the badge popover's "Open settings" action navigates straight to the permissions page (its own main panel, with a back-to-chat control); the popover footer also carries a quick engine switch.
- **Popover fits the viewport**: it opens upward or downward depending on the room available, caps its height, and scrolls internally instead of running off-screen. On 0.3.x it prefers the documented `useDocumentPortal` and mounts under `document.body` (immune to ancestor clipping/stacking); older hosts fall back to in-place positioning.
- **Localized prompts**: approval prompt text follows the UI language (via the `displayReason` channel).
- **Hygiene**: the settings page flags rules left behind for workspaces that no longer exist, with one-click cleanup.
- **Late-mounted services**: `workspaceRegistry` / `approval` / `systemPrompt` are resolved on first use (only successful lookups are cached), so plugin activation order no longer matters.

## Screenshots

| Top: scope & rule builder | Panels / tester / decision log | Staged saving |
|---|---|---|
| ![overview](./assets/en-01-permissions-overview.png) | ![rules](./assets/en-02-permissions-rules.png) | ![draft](./assets/en-03-permissions-draft.png) |

## Rule syntax

| Rule | Meaning |
|---|---|
| `pwsh` | every call of that tool |
| `pwsh(npm run)` | first argument starts with `npm run` |
| `write(*.pem)` | file path ends with `.pem` |
| `write(*secret*)` | file path contains `secret` |
| `write(.ssh)` | path segment `.ssh` anywhere |
| `pwsh(*)` | every call (explicit) |

Non-file tools match the raw first argument by prefix. `grep` additionally matches its `path` argument.

## Install

**Option A — official installer (recommended):**

```bash
dsh plugin add dsh-permissions
```

**Option B — manual patch row:** append the `insert` list from this repo's [`cordis.patch.yml`](./cordis.patch.yml) to your profile patch (`~/.dsh/cordis.patch.yml` or `~/.dsh/profiles/<profile>/cordis.patch.yml`), after installing the package where the profile resolves it (`~/.dsh/node_modules/dsh-permissions`):

```yaml
- insert:
    - id: permissions
      name: dsh-permissions
```

Then restart the app. The **Settings → 权限** page appears automatically; the engine starts with safe defaults (16 hard rules protecting `.ssh` / `.aws` / `.gnupg` / `AppData` / `*.pem` / `*.key` / `*.env` / `*.htpasswd`, plus `deny: pwsh(rm -rf *)`).

## Permissions page

- Engine toggle, three one-click preset cards, a point-and-click rule builder (action × tool × match mode × value → live preview), and four colored rule panels.
- All edits are **staged**: nothing affects the agent until you click **Save & Apply**; **Discard** restores the last saved state.

## Security notes

- The engine only narrows the session's existing sandbox/approval posture: `allow` skips this plugin's own ask but never bypasses the DSH sandbox or `tools.guard` guards.
- Denials surface to the model as `Error: 权限规则拒绝…` (hard: `硬规则拒绝（高于 full access，不可豁免）…`), so the agent can route around blocked calls.
- The settings route (`GET/POST /api/dperm/rules`) is the namespace owner's own endpoint — the DSH api-proxy's settings allowlist intentionally does not expose third-party namespaces.
- Those routes carry their own admission check: `connection.admit()` on current releases (which replaced `isAuthenticated` in 0.3.x), with an `isAuthenticated` fallback for older ones. When neither exists the request passes and the platform wall decides (since 0.3.0 the platform answers 401 to every unauthenticated request, loopback included). The check fails open on errors so it can never lock the settings page out.

## Compatibility

Verified against:

| DSH | Result |
|---|---|
| 0.1.0-rc.7 → 0.1.6-alpha.2 | ✅ |
| 0.1.7-alpha.1 | ✅ settings refactor (self-managed JSON) |
| 0.2.0-rc.1 / 0.2.1-alpha.1 / 0.2.2-rc.1 / 0.2.2-rc.2 | ✅ |
| **0.3.0-rc.1** | ✅ `connection.isAuthenticated` → `connection.admit` |

`npm test` includes a **contract suite**: after upgrading DSH, run it locally and it scans the installed dsh packages for every API this plugin relies on, naming anything that disappeared.

## Development / publishing

See [PUBLISH.md](./PUBLISH.md) for the release checklist and the pitfalls we hit (client package `exports` must include `./package.json`; bundle id must equal the package name; no unbounded method refs into React's `useSyncExternalStore`).

## License

MIT
