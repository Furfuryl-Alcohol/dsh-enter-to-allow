# Enter approval safety layer

An approval keyboard enhancement for DeepSeek Harness: **Enter still means Allow once, but ordinary requests first get a cancellable grace window, high-impact tools require holding Enter, and every decision leaves a receipt stored only on this device.**

Built for DSH `0.3.0-rc.5` (`engines.dsh: ^0.3.0-rc.5`). Pure Client plugin: no build step, third-party runtime dependency, network request, or extra model call.

## Why another Enter plugin?

Existing plugins such as `dsh-approval-enter` and `dsh-approval-hotkeys` mainly make Enter/Esc work when focus is outside the card. Other projects explore model-based risk gates or audit tabs. This version focuses on **mistake-resistant approval**:

- **Cancellable Enter**: a normal approval starts a countdown; press Esc during it to cancel without sending any decision to the Host.
- **Hold-to-confirm for high-impact tools**: a quick tap or early release does not approve. Hold Enter for the configured duration; early release, Esc, window blur, or a hidden page cancels. A normal approval's countdown is also cancelled by Esc, blur, or a hidden page.
- **Focus handoff**: when an approval card mounts or becomes visible again, focus moves to the built-in approval detail region. Even though DSH keeps hidden session views mounted, switching from the sidebar back to a session with a waiting approval no longer needs a click inside that session before Enter works. Only a session control the user just clicked or activated with Enter/Space yields focus this way; an ordinary mount does not steal focus from other buttons, links, or menus.
- **Local receipts**: keep the latest 100 decisions with time, tool name, outcome, input method, risk tier, and the configured wait.
- **Tunable settings**: click **Enter approval** in the sidebar footer to open the settings dialog.

## Behaviour

| Situation | Result |
| --- | --- |
| Ordinary approval, focus outside interactive controls, press Enter | Starts the undo countdown; submits `allowed-once` only after it expires |
| Press Esc during the countdown | Cancels the pending Enter; the approval card keeps waiting and no grant is sent |
| High-impact approval, quick tap or release Enter early | Not approved; shows that the approval is still waiting |
| High-impact approval, hold Enter for the configured duration | Submits `allowed-once`; receipt records a held Enter with its duration |
| Click Allow/Reject with the pointer (or invoke the button directly with assistive technology) | Explicit immediate decision; pointer-clicking Allow skips the undo window |
| Focus the Allow button, then press or hold Enter | Uses the same guard as the default Enter path: grace countdown for ordinary tools, required hold for high-impact tools; no bypass |
| Focus in an editor, another button, link, menu, dialog, or IME composition | Leaves the key alone; modified or repeated Enter is not approved. Dialog inputs also keep their keys during an active countdown/hold |

### Safety boundaries

- Still only the existing **one-shot** `allowed-once` / `rejected` paths. It never enables auto-allow or changes DSH permission policy.
- Only the pending approval in the currently visible session handles keys; a hidden session's waiting approval cannot capture Enter. A visually hidden live region announces the countdown/hold remaining time once per whole second, not on every 50ms progress repaint.
- Undo happens before the Client submits its decision to the Host. **Once the tool is running, approval cannot be revoked.**
- High impact is determined by an **editable tool-name policy**, not semantic analysis of command contents. Defaults: `pwsh`, `bash`, `terminal_*`, `computer_use`, `plugin_manager`, `mcp__*`. `*` is a wildcard (for example `mcp__*`). Tools not listed use tap plus the undo window.
- Settings and receipts live in this browser's `localStorage`, under `dsh-enter-to-allow.settings.v1` and `dsh-enter-to-allow.history.v1`. Receipts omit commands, reasons, session IDs, call IDs, and typed content.
- The built-in `conversation.approval.card` factory still renders the approval UI. This plugin only supplies a dynamic `allowLabel`, installs a key listener, and adds a status strip above the card.

## Settings

Click **Enter approval** in the sidebar footer:

| Setting | Default | Range / meaning |
| --- | --- | --- |
| Undo window (ms) | `1000` | `0–10000`. `0` approves ordinary requests immediately on Enter; a positive value allows Esc to cancel during the countdown |
| High-impact hold duration (ms) | `1000` | `200–10000`. Matching tools require holding Enter for this duration |
| Tools that require hold-to-confirm | `pwsh, bash, terminal_*, computer_use, plugin_manager, mcp__*` | Comma, semicolon, or whitespace separated; case-insensitive; `*` is a wildcard. Leave empty to use tap mode for every approval |

**Save settings** validates ranges and applies immediately. **Reset defaults** restores both intervals and the tool list. The receipt list below shows the latest 100 decisions, including Enter with an undo window, held Enter, clicked decisions, and Esc rejection. Clearing receipts needs a second confirming click.

## Install, update, uninstall

Clone the repository, then use **Plugins → Add plugin** in DSH and select the repository directory to install it as a local bundle:

```sh
git clone https://github.com/Furfuryl-Alcohol/dsh-enter-to-allow.git
```

The Client module is plain JavaScript; there is no build. HMR reloads `client.js` after edits. If an open window does not pick it up, reopen or refresh once. Requires DSH `0.3.0-rc.5` or a compatible `0.3.x`.

Disable or remove `@local/enter-to-allow` in **Plugins** to return to the built-in approval keyboard behaviour. Local settings/receipts do not affect DSH itself; use **Clear history** before uninstalling if desired.

## Development and layout

- `client.js` is loaded by the DSH Client module loader. It registers the guarded `conversation.composer` takeover and the `sidebar.footer.action` settings entry, with its own `enterToAllow` Chinese/English dictionaries.
- `index.js` is a no-op Host half for the bundle declaration; all behaviour stays in the browser.
- `locale/zh.json` and `locale/en.json` provide the plugin list title and description.
- `icon.svg` is the return-key icon.

Development simulations covered settings bounds, wildcard tool matching, countdown/cancellation, hold/release, focused-button keyboard guards, hidden-session isolation, cross-session focus, and receipt sanitisation/cap/persistence. Live checks covered the ordinary countdown and cancellation, high-impact hold/release, cross-session focus, settings, and receipt display. This is not an official DeepSeek project. [MIT](LICENSE) licence.
