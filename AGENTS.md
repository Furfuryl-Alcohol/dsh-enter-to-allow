# Agent guide

This repository is a small, dependency-free DeepSeek Harness (DSH) **Client** plugin. Read [README.md](README.md) (or [README.zh.md](README.zh.md)) first. `AGENTS.md` applies to the whole repository.

## Layout and runtime

- `client.js` is the implementation. The DSH Client module loader evaluates it directly; `require('react')` supplies React. There is no bundler, transpiler, JSX, TypeScript, or npm dependency.
- `index.js` is deliberately a no-op Host half. Approval behavior, settings, and receipts stay in the browser.
- `cordis.patch.yml` inserts the local bundle. `locale/*.json` contains Plugin Manager metadata. `icon.svg` is the return-key artwork.
- Supported DSH range is declared by `engines.dsh` in `package.json`. The verified baseline is DSH `0.3.0-rc.5`. Recheck installed package APIs instead of assuming another DSH version is compatible.
- Register resources through Cordis `ctx` (`ctx.effect`, `ctx.slots.inject`, `ctx.locale.register`); do not write directly to the Host DOM or profile files.

## Non-negotiable behavior

- **One-shot only.** Submit only the existing `allowed-once` or `rejected` outcome to the pending approval. Never auto-allow, retry an uncertain decision, add an allow-always grant, or change DSH permission policy.
- **Never bypass the guard.** Ordinary approvals use the configurable undo countdown. Tools matching `highRiskTools` require a held Enter. Keyboard activation of the focused Allow button (Tab then Enter, or holding Enter there) must follow the same state machine as the default Enter path. Pointer/direct `onAllow` activation remains explicit and immediate.
- **Respect other keyboard owners.** Plain, trusted, non-repeat, unmodified Enter only. Ignore IME composition. Editable fields, dialogs, menus, links, unrelated buttons, and native controls keep their keys. An active countdown/hold must not consume keys belonging to a dialog or other protected control.
- **Only the visible approval acts.** DSH keeps hidden session views mounted. Gate key handling on card visibility and keep focus handoff limited to an unfocused page or a control the user just activated (pointer or keyboard) to switch sessions. Do not globally steal focus from arbitrary buttons, links, or menus.
- **Cancel is not rejection.** Esc, window blur, visibility loss, or early Enter release cancels an in-progress grace window/hold without sending a decision or recording a receipt. A cancel must leave the approval waiting.
- **Keep risk classification honest.** Risk is an editable, case-insensitive tool-name policy with `*` wildcard, not semantic analysis of command contents. Unknown tools use ordinary tap-plus-undo behavior.
- **Persist data locally and minimally.** Settings/receipts use the versioned `localStorage` keys in `client.js`. Keep input normalization and bounds. Receipts are capped and may contain only time, tool name, outcome, method, risk tier, and wait duration; never commands, reasons, typed content, session IDs, call IDs, or credentials.
- **Preserve the host UI.** Render the installed `conversation.approval.card` factory and use `--dsw-alias-*` theme tokens for additions. Do not import DSH Client packages as modules. Keep `zh` and `en` dictionaries key-for-key aligned.
- **Keep privacy intact.** Never commit personal paths, usernames beyond the public repository owner, session content, settings, receipts, screenshots, temporary approval fixtures, tokens, or local logs.

## Changing code

- Edit `client.js` directly; keep it valid plain JavaScript. Keep user-facing copy in both dictionaries and update both READMEs when behavior or settings change.
- If a setting or stored shape changes incompatibly, use a new storage key/version and migrate or tolerate old values. Do not silently reinterpret existing receipts.
- Keep subfeatures inside the single Client module unless a concrete need justifies more files. Prefer small pure helpers for normalization, target classification, and timing policy.
- Use `node --check client.js` as the minimum syntax check. There is currently no checked-in automated test suite; do not claim one exists. If adding tests, use Node's built-in test runner and keep them dependency-free.
- For live verification, use a temporary approval fixture outside the tracked files, exercise the real DSH window, and clean up afterwards. Restore any temporarily disabled policy/plugin and leave test receipts/settings out of the repository.
- Update README behavior/safety tables and the package version when shipping a user-visible change. Keep commit messages focused and avoid staging generated, local, or private files.

## AI-assisted contributions

AI-assisted changes are welcome. Disclose material AI generation in the pull request or commit context, have a human review the diff, and state which DSH version was actually exercised. Do not describe a change as verified on versions or paths that were not tested.
