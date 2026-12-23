window.__ModuleLoader__.load({
  id: '@local/enter-to-allow',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const SLOT = 'conversation.composer';
    const SETTINGS_SLOT = 'sidebar.footer.action';
    const NS = 'enterToAllow';
    const PRIORITY = 0;
    const SETTINGS_KEY = 'dsh-enter-to-allow.settings.v1';
    const HISTORY_KEY = 'dsh-enter-to-allow.history.v1';
    const HISTORY_LIMIT = 100;
    const DEFAULT_HIGH_RISK = ['pwsh', 'bash', 'terminal_*', 'computer_use', 'plugin_manager', 'mcp__*'];
    const DEFAULTS = Object.freeze({ undoMs: 1000, holdMs: 1000, highRiskTools: Object.freeze(DEFAULT_HIGH_RISK.slice()) });
    const LIMITS = Object.freeze({ undoMs: [0, 10000], holdMs: [200, 10000] });
    const RECEIPT_METHODS = new Set(['enter', 'hold', 'click-allow', 'click-reject', 'escape']);

    const ZH = {
      allowEnter: '允许一次 (Enter)',
      holdEnter: '按住 Enter {seconds} 秒允许',
      graceCountdown: '即将允许 · {seconds}s · Esc 撤销',
      holdCountdown: '继续按住 · {seconds}s',
      committing: '正在允许…',
      cancelled: '已取消，审批仍在等待',
      highRiskHint: '高影响工具：按住 Enter {seconds} 秒确认，松开或按 Esc 取消',
      graceHint: '已收到 Enter。按 Esc 可撤销；点击主按钮可立即放行',
      holdHint: '正在按住确认；提前松开 Enter 或按 Esc 取消',
      announceGrace: '将在 {seconds} 秒后允许。按 Esc 撤销。',
      announceHold: '请继续按住 Enter，还需 {seconds} 秒。',
      escalation: '工具 {toolName} 请求越权执行',
      settingsButton: '回车审批',
      settingsTitle: '回车审批安全设置',
      settingsIntro: '默认按 Enter 允许当前请求。可以调整撤销窗口，并让高影响工具需要按住确认。所有设置只保存在这台设备。',
      undoLabel: '可撤销窗口（毫秒）',
      undoHelp: '普通审批按 Enter 后等待多久再放行。0 表示立即放行；等待期间按 Esc 撤销。',
      holdLabel: '高影响工具按住时长（毫秒）',
      holdHelp: '匹配高影响工具时，需要连续按住 Enter 达到这个时长。提前松开或按 Esc 取消。',
      riskLabel: '需要按住确认的工具',
      riskHelp: '用逗号或空格分隔；支持 * 通配符，例如 pwsh、mcp__*。清空后所有审批都使用轻点模式。',
      save: '保存设置',
      saved: '已保存并生效',
      saveFailed: '无法保存到本地存储',
      reset: '恢复默认',
      resetDone: '已恢复默认值并生效',
      rangeError: '请输入范围内的有效毫秒数：撤销窗口 0–10000，按住时长 200–10000。',
      clearHistory: '清空记录',
      confirmClear: '再点一次确认清空',
      cleared: '记录已清空',
      historyTitle: '最近审批回执',
      historyEmpty: '还没有通过此插件完成的审批。',
      historyPrivacy: '仅保存在本机浏览器：只记录时间、工具名、结果和操作方式，不保存命令、理由、会话或输入内容。',
      close: '关闭',
      decisionAllowed: '已允许一次',
      decisionRejected: '已拒绝',
      methodEnter: 'Enter',
      methodHold: '按住 Enter',
      methodClickAllow: '点击允许',
      methodClickReject: '点击拒绝',
      methodEscape: 'Esc',
      receiptEnterWindow: 'Enter · {seconds}s 撤销窗口',
      receiptHold: '按住 Enter · {seconds}s',
      riskHighBadge: '高影响',
      riskNormalBadge: '普通',
    };
    const EN = {
      allowEnter: 'Allow once (Enter)',
      holdEnter: 'Hold Enter for {seconds}s to allow',
      graceCountdown: 'Allowing in {seconds}s · Esc to cancel',
      holdCountdown: 'Keep holding · {seconds}s',
      committing: 'Allowing…',
      cancelled: 'Cancelled. The approval is still waiting.',
      highRiskHint: 'High-impact tool: hold Enter for {seconds}s to confirm; release or press Esc to cancel.',
      graceHint: 'Enter received. Press Esc to cancel, or click the primary button to allow immediately.',
      holdHint: 'Hold to confirm. Release Enter early or press Esc to cancel.',
      announceGrace: 'Allowing in {seconds} seconds. Press Escape to cancel.',
      announceHold: 'Keep holding Enter for {seconds} seconds.',
      escalation: 'Tool {toolName} requests privileged execution',
      settingsButton: 'Enter approval',
      settingsTitle: 'Enter approval safety settings',
      settingsIntro: 'Enter allows the current request. Tune the undo window and require a hold for high-impact tools. Settings stay on this device.',
      undoLabel: 'Undo window (ms)',
      undoHelp: 'How long a normal approval waits after Enter before it is sent. 0 sends immediately; press Esc during the wait to cancel.',
      holdLabel: 'High-impact hold duration (ms)',
      holdHelp: 'For a matching high-impact tool, Enter must be held for this long. Release early or press Esc to cancel.',
      riskLabel: 'Tools that require hold-to-confirm',
      riskHelp: 'Separate with commas or spaces; * is a wildcard, for example pwsh or mcp__*. Leave empty to use tap mode for every approval.',
      save: 'Save settings',
      saved: 'Saved and applied',
      saveFailed: 'Could not save to local storage',
      reset: 'Reset defaults',
      resetDone: 'Defaults restored and applied',
      rangeError: 'Enter valid milliseconds: undo window 0–10000, hold duration 200–10000.',
      clearHistory: 'Clear history',
      confirmClear: 'Click again to clear',
      cleared: 'History cleared',
      historyTitle: 'Recent approval receipts',
      historyEmpty: 'No approvals have been completed through this plugin yet.',
      historyPrivacy: 'Stored only in this browser: time, tool name, result, and action method. Commands, reasons, sessions, and typed content are not saved.',
      close: 'Close',
      decisionAllowed: 'Allowed once',
      decisionRejected: 'Rejected',
      methodEnter: 'Enter',
      methodHold: 'Hold Enter',
      methodClickAllow: 'Clicked Allow',
      methodClickReject: 'Clicked Reject',
      methodEscape: 'Esc',
      receiptEnterWindow: 'Enter · {seconds}s undo window',
      receiptHold: 'Held Enter · {seconds}s',
      riskHighBadge: 'High impact',
      riskNormalBadge: 'Standard',
    };

    function say(tr, key, params) {
      let value;
      try { value = tr(key, params); } catch { value = undefined; }
      if (typeof value !== 'string' || value === key) {
        value = EN[key] ?? key;
        if (params !== undefined) {
          value = value.replace(/\{(\w+)\}/g, (whole, name) => params[name] === undefined ? whole : String(params[name]));
        }
      }
      return value;
    }

    function clampNumber(value, min, max, fallback) {
      if (value === null || value === undefined || value === '') return fallback;
      const number = Number(value);
      if (!Number.isFinite(number)) return fallback;
      return Math.min(max, Math.max(min, Math.round(number)));
    }

    function normalizeToolList(value) {
      let parts = [];
      if (Array.isArray(value)) parts = value;
      else if (typeof value === 'string') parts = value.split(/[\s,;]+/);
      const seen = new Set();
      const result = [];
      for (const part of parts) {
        if (part === null || part === undefined) continue;
        const token = String(part).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 128);
        if (token === '') continue;
        const folded = token.toLowerCase();
        if (seen.has(folded)) continue;
        seen.add(folded);
        result.push(token);
        if (result.length >= 64) break;
      }
      return result;
    }

    function normalizeSettings(raw) {
      const source = raw !== null && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
      return {
        undoMs: clampNumber(source.undoMs, LIMITS.undoMs[0], LIMITS.undoMs[1], DEFAULTS.undoMs),
        holdMs: clampNumber(source.holdMs, LIMITS.holdMs[0], LIMITS.holdMs[1], DEFAULTS.holdMs),
        highRiskTools: source.highRiskTools === undefined
          ? DEFAULT_HIGH_RISK.slice()
          : normalizeToolList(source.highRiskTools),
      };
    }

    function toolMatches(pattern, toolName) {
      const escaped = String(pattern).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      try { return new RegExp(`^${escaped}$`, 'i').test(String(toolName ?? '')); } catch { return false; }
    }

    function riskLevelFor(toolName, settings) {
      const normalized = normalizeSettings(settings);
      return normalized.highRiskTools.some((pattern) => toolMatches(pattern, toolName)) ? 'high' : 'normal';
    }

    function sanitizeToolName(value) {
      const text = typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim() : '';
      return (text || 'unknown').slice(0, 64);
    }

    function normalizeHistory(raw) {
      if (!Array.isArray(raw)) return [];
      const result = [];
      for (const entry of raw.slice(0, HISTORY_LIMIT)) {
        if (entry === null || typeof entry !== 'object') continue;
        if (entry.outcome !== 'allowed-once' && entry.outcome !== 'rejected') continue;
        if (!RECEIPT_METHODS.has(entry.method)) continue;
        if (!Number.isFinite(entry.at)) continue;
        result.push({
          id: typeof entry.id === 'string' ? entry.id.slice(0, 80) : `${Math.round(entry.at)}-${result.length}`,
          at: Math.round(entry.at),
          tool: sanitizeToolName(entry.tool),
          outcome: entry.outcome,
          method: entry.method,
          risk: entry.risk === 'high' ? 'high' : 'normal',
          waitMs: clampNumber(entry.waitMs, 0, 10000, 0),
        });
      }
      return result;
    }

    function readStorage(storage, key) {
      try {
        const raw = storage.getItem(key);
        return raw === null ? null : JSON.parse(raw);
      } catch { return null; }
    }

    let memorySettings = normalizeSettings(readStorage(window.localStorage, SETTINGS_KEY));
    let memoryHistory = normalizeHistory(readStorage(window.localStorage, HISTORY_KEY));
    const storeListeners = new Set();

    function notifyStore() {
      for (const listener of Array.from(storeListeners)) {
        try { listener(); } catch { /* a closed view must not block the others */ }
      }
    }

    function reloadStore() {
      memorySettings = normalizeSettings(readStorage(window.localStorage, SETTINGS_KEY));
      memoryHistory = normalizeHistory(readStorage(window.localStorage, HISTORY_KEY));
    }

    function saveSettings(next) {
      const normalized = normalizeSettings(next);
      try { window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(normalized)); } catch { return null; }
      memorySettings = normalized;
      notifyStore();
      return normalized;
    }

    function clearHistory() {
      memoryHistory = [];
      try { window.localStorage.removeItem(HISTORY_KEY); } catch { /* memory is cleared for this view */ }
      notifyStore();
    }

    function recordReceipt(entry) {
      const clean = normalizeHistory([{
        ...entry,
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      }])[0];
      if (clean === undefined) return;
      memoryHistory = [clean, ...memoryHistory].slice(0, HISTORY_LIMIT);
      try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(memoryHistory)); } catch { /* keep the in-memory receipt */ }
      notifyStore();
    }

    function usePluginStore(which) {
      const [, refresh] = React.useState(0);
      React.useEffect(() => {
        const notify = () => refresh((value) => value + 1);
        storeListeners.add(notify);
        const onStorage = (event) => {
          if (event.key === SETTINGS_KEY || event.key === HISTORY_KEY || event.key === null) {
            reloadStore();
            notify();
          }
        };
        window.addEventListener('storage', onStorage);
        return () => {
          storeListeners.delete(notify);
          window.removeEventListener('storage', onStorage);
        };
      }, []);
      return which === 'settings' ? memorySettings : memoryHistory;
    }

    function formatSeconds(ms) {
      return (Math.max(0, Number(ms) || 0) / 1000).toFixed(1);
    }

    function readDraftNumber(value, min, max) {
      if (typeof value !== 'string' || value.trim() === '') return null;
      const number = Number(value);
      if (!Number.isFinite(number)) return null;
      const rounded = Math.round(number);
      return rounded < min || rounded > max ? null : rounded;
    }

    function isPlainKey(event, key) {
      if (event === null || typeof event !== 'object') return false;
      if (event.defaultPrevented || event.isTrusted !== true) return false;
      if (event.key !== key || event.repeat) return false;
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return false;
      if (event.isComposing || event.keyCode === 229) return false;
      return true;
    }

    const ALWAYS_RESERVED = [
      'input', 'textarea', 'select', 'option', 'button', 'a[href]', 'summary',
      'audio[controls]', 'video[controls]',
      '[contenteditable]:not([contenteditable="false"])',
      '[role="button"]', '[role="link"]', '[role="checkbox"]', '[role="switch"]',
      '[role="menuitem"]', '[role="menuitemcheckbox"]', '[role="menuitemradio"]',
      '[role="option"]', '[role="tab"]', '[role="textbox"]', '[role="searchbox"]',
      '[role="combobox"]', '[role="listbox"]', '[role="slider"]', '[role="spinbutton"]',
      '[role="radio"]', '[role="dialog"]', 'dialog[open]', '[aria-modal="true"]',
    ].join(',');
    const OUTSIDE_RESERVED = `${ALWAYS_RESERVED},[tabindex],[role="treeitem"],[role="gridcell"],[role="row"],[aria-haspopup]`;
    const EDITABLE_OR_MODAL = 'input,textarea,select,option,[contenteditable]:not([contenteditable="false"]),[role="dialog"],dialog[open],[aria-modal="true"]';
    const ACTIVATION_GRACE_MS = 1200;

    function canTakeEnter(event, insideApproval) {
      if (!isPlainKey(event, 'Enter')) return false;
      const target = event.target;
      if (target !== null && typeof target === 'object' && typeof target.closest === 'function') {
        if (target.closest(ALWAYS_RESERVED) !== null) return false;
        if (!insideApproval && target.closest(OUTSIDE_RESERVED) !== null) return false;
      }
      return true;
    }

    function consumeKey(event) {
      event.preventDefault();
      if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
      else event.stopPropagation();
    }

    function isAllowControl(target, root, allowLabel) {
      if (target === null || typeof target !== 'object' || typeof target.closest !== 'function') return false;
      if (root === null || typeof root.contains !== 'function') return false;
      const button = target.closest('button');
      if (button === null || !root.contains(button)) return false;
      const text = String(button.textContent ?? '').replace(/\s+/g, ' ').trim();
      return text !== '' && text === String(allowLabel ?? '').replace(/\s+/g, ' ').trim();
    }

    function targetClosest(target, selector) {
      return target !== null && typeof target === 'object' && typeof target.closest === 'function'
        ? target.closest(selector)
        : null;
    }

    function selectPendingApproval({ pendingInteraction }) {
      if (pendingInteraction === undefined || pendingInteraction === null) return null;
      if (pendingInteraction.kind !== 'approval' || typeof pendingInteraction.answer !== 'function') return null;
      return pendingInteraction;
    }

    const CSS = `
.eta-side-action{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;padding:6px 8px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;white-space:nowrap;}
.eta-side-action:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);color:var(--dsw-alias-label-primary);}
.eta-hint{box-sizing:border-box;width:100%;max-width:var(--dsh-chat-content-width,820px);margin:0 auto;display:flex;align-items:center;gap:10px;padding:8px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;}
.eta-hint--warn{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 45%,var(--dsw-alias-border-l1));color:var(--dsw-alias-state-warn-primary);}
.eta-hint--live{color:var(--dsw-alias-label-primary);}
.eta-progress{flex:1 1 90px;min-width:60px;height:4px;border-radius:999px;overflow:hidden;background:var(--dsw-alias-border-l1);}
.eta-progress>span{display:block;height:100%;border-radius:inherit;background:var(--dsw-alias-brand-primary);transition:width 60ms linear;}
.eta-hint--warn .eta-progress>span{background:var(--dsw-alias-state-warn-primary);}
.eta-sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important;}
.eta-backdrop{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:24px;background:color-mix(in srgb,var(--dsw-alias-bg-base) 55%,transparent);backdrop-filter:blur(3px);}
.eta-dialog{box-sizing:border-box;width:min(620px,100%);max-height:min(760px,calc(100dvh - 48px));overflow:auto;padding:24px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 18px 48px rgb(0 0 0 / 22%);font-size:13px;line-height:20px;outline:none;}
.eta-dialog-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;}
.eta-dialog-title{margin:0;font-size:18px;line-height:26px;font-weight:600;letter-spacing:0;}
.eta-dialog-intro{margin:8px 0 0;color:var(--dsw-alias-label-secondary);}
.eta-icon-btn{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);width:28px;height:28px;border-radius:8px;font-size:20px;line-height:24px;cursor:pointer;flex:none;}
.eta-icon-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);}
.eta-form{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px;}
.eta-field{display:flex;flex-direction:column;gap:6px;min-width:0;}
.eta-field--full{grid-column:1 / -1;}
.eta-field label{color:var(--dsw-alias-label-primary);font-weight:600;}
.eta-input{box-sizing:border-box;width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:8px 10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;outline:none;}
.eta-input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 20%,transparent);}
.eta-help{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;}
.eta-actions{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px;margin-top:2px;}
.eta-btn{appearance:none;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:7px 13px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-weight:500;cursor:pointer;white-space:nowrap;}
.eta-btn:hover{background:var(--dsw-alias-bg-layer-2);}
.eta-btn--primary{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1));font-weight:600;}
.eta-btn--primary:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,var(--dsw-alias-bg-layer-1));}
.eta-btn--danger{color:var(--dsw-alias-state-error-primary);}
.eta-btn:disabled{opacity:.5;cursor:default;}
.eta-side-action:focus-visible,.eta-icon-btn:focus-visible,.eta-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.eta-save-status{margin-left:auto;color:var(--dsw-alias-state-success-primary);font-size:12px;min-height:18px;}
.eta-save-status--error{color:var(--dsw-alias-state-error-primary);}
.eta-divider{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:22px 0 16px;}
.eta-history-head{display:flex;align-items:center;justify-content:space-between;gap:12px;}
.eta-history-title{margin:0;font-size:15px;line-height:22px;font-weight:600;}
.eta-history-count{color:var(--dsw-alias-label-secondary);font-weight:400;margin-left:6px;font-size:12px;}
.eta-history{list-style:none;padding:0;margin:12px 0 0;display:flex;flex-direction:column;gap:6px;}
.eta-receipt{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);}
.eta-receipt-main{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;}
.eta-receipt-detail{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:12px;}
.eta-badge{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;font-size:11px;line-height:18px;font-weight:500;margin-right:6px;border:1px solid var(--dsw-alias-border-l1);}
.eta-badge--allow{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,transparent);}
.eta-badge--reject{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 35%,transparent);}
.eta-receipt-time{color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;font-variant-numeric:tabular-nums;}
.eta-empty{margin:12px 0 0;padding:16px;border:1px dashed var(--dsw-alias-border-l2);border-radius:8px;color:var(--dsw-alias-label-secondary);text-align:center;}
.eta-privacy{margin:10px 0 0;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:17px;}
@media (max-width:560px){.eta-form{grid-template-columns:1fr;}.eta-receipt{grid-template-columns:minmax(0,1fr) auto;}.eta-receipt-detail{grid-column:1 / -1;grid-row:2;}.eta-save-status{flex-basis:100%;margin-left:0;}}
`;

    function SidebarGlyph() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 2.5, y: 5.5, width: 19, height: 13, rx: 3.5, stroke: 'currentColor', strokeWidth: 1.7 }),
        h('path', { d: 'M15.5 9.5V12.2C15.5 13.2 14.7 14 13.7 14H8', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M10.3 11.6L7.9 14L10.3 16.4', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function receiptMethod(tr, receipt) {
      if (receipt.method === 'enter' && receipt.waitMs > 0) return say(tr, 'receiptEnterWindow', { seconds: formatSeconds(receipt.waitMs) });
      if (receipt.method === 'hold') return say(tr, 'receiptHold', { seconds: formatSeconds(receipt.waitMs) });
      if (receipt.method === 'enter') return say(tr, 'methodEnter');
      if (receipt.method === 'click-allow') return say(tr, 'methodClickAllow');
      if (receipt.method === 'click-reject') return say(tr, 'methodClickReject');
      return say(tr, 'methodEscape');
    }

    function receiptTime(at) {
      const date = new Date(at);
      const now = new Date();
      const sameDay = date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate();
      try {
        return sameDay
          ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          : date.toLocaleString([], { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      } catch { return new Date(at).toISOString(); }
    }

    function SettingsDialog(props) {
      const tr = props.tr;
      const settings = usePluginStore('settings');
      const history = usePluginStore('history');
      const [draft, setDraft] = React.useState(() => ({
        undoMs: String(settings.undoMs),
        holdMs: String(settings.holdMs),
        highRiskTools: settings.highRiskTools.join(', '),
      }));
      const [status, setStatus] = React.useState(null);
      const [confirmClear, setConfirmClear] = React.useState(false);
      const dialogRef = React.useRef(null);
      const previousFocusRef = React.useRef(null);

      React.useEffect(() => {
        previousFocusRef.current = document.activeElement;
        const dialog = dialogRef.current;
        const first = dialog?.querySelector('input');
        if (first && typeof first.focus === 'function') {
          try { first.focus({ preventScroll: true }); } catch { /* pointer users can still focus manually */ }
        }
        return () => {
          const previous = previousFocusRef.current;
          if (previous && previous.isConnected && typeof previous.focus === 'function') {
            try { previous.focus({ preventScroll: true }); } catch { /* the opener may be gone after HMR */ }
          }
        };
      }, []);

      const update = (field, value) => {
        setDraft((current) => ({ ...current, [field]: value }));
        setStatus(null);
      };

      const save = () => {
        const undoMs = readDraftNumber(draft.undoMs, LIMITS.undoMs[0], LIMITS.undoMs[1]);
        const holdMs = readDraftNumber(draft.holdMs, LIMITS.holdMs[0], LIMITS.holdMs[1]);
        if (undoMs === null || holdMs === null) {
          setStatus({ tone: 'error', text: say(tr, 'rangeError') });
          return;
        }
        const saved = saveSettings({ undoMs, holdMs, highRiskTools: normalizeToolList(draft.highRiskTools) });
        if (saved === null) {
          setStatus({ tone: 'error', text: say(tr, 'saveFailed') });
          return;
        }
        setDraft({ undoMs: String(saved.undoMs), holdMs: String(saved.holdMs), highRiskTools: saved.highRiskTools.join(', ') });
        setStatus({ tone: 'ok', text: say(tr, 'saved') });
      };

      const reset = () => {
        const saved = saveSettings({ undoMs: DEFAULTS.undoMs, holdMs: DEFAULTS.holdMs, highRiskTools: DEFAULT_HIGH_RISK.slice() });
        if (saved === null) {
          setStatus({ tone: 'error', text: say(tr, 'saveFailed') });
          return;
        }
        setDraft({ undoMs: String(saved.undoMs), holdMs: String(saved.holdMs), highRiskTools: saved.highRiskTools.join(', ') });
        setConfirmClear(false);
        setStatus({ tone: 'ok', text: say(tr, 'resetDone') });
      };

      const clear = () => {
        if (!confirmClear) {
          setConfirmClear(true);
          return;
        }
        clearHistory();
        setConfirmClear(false);
        setStatus({ tone: 'ok', text: say(tr, 'cleared') });
        if (dialogRef.current !== null) {
          try { dialogRef.current.focus({ preventScroll: true }); } catch { /* focus is best-effort */ }
        }
      };

      React.useEffect(() => {
        // Capture on document so Escape still works after a clicked control
        // becomes disabled (for example, the now-empty history button).
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            props.onClose();
            return;
          }
          if (event.key !== 'Tab' || dialogRef.current === null) return;
          const focusable = Array.from(dialogRef.current.querySelectorAll('button:not(:disabled), input:not(:disabled), [href], select:not(:disabled), textarea:not(:disabled)'))
            .filter((node) => node.getClientRects().length > 0);
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
          }
        };
        document.addEventListener('keydown', onKeyDown, true);
        return () => { document.removeEventListener('keydown', onKeyDown, true); };
      }, [props.onClose]);

      const submit = (event) => {
        event.preventDefault();
        save();
      };

      const statusNode = status === null
        ? h('span', { className: 'eta-save-status', role: 'status', 'aria-live': 'polite' })
        : h('span', { className: `eta-save-status${status.tone === 'error' ? ' eta-save-status--error' : ''}`, role: 'status', 'aria-live': 'polite' }, status.text);

      const receipts = history.length === 0
        ? h('p', { className: 'eta-empty' }, say(tr, 'historyEmpty'))
        : h('ul', { className: 'eta-history' }, history.map((receipt) => {
          const allowed = receipt.outcome === 'allowed-once';
          const detail = `${receiptMethod(tr, receipt)} · ${say(tr, receipt.risk === 'high' ? 'riskHighBadge' : 'riskNormalBadge')}`;
          return h('li', { className: 'eta-receipt', key: receipt.id },
            h('div', { className: 'eta-receipt-main' },
              h('span', { className: `eta-badge ${allowed ? 'eta-badge--allow' : 'eta-badge--reject'}` }, say(tr, allowed ? 'decisionAllowed' : 'decisionRejected')),
              receipt.tool),
            h('div', { className: 'eta-receipt-detail', title: detail }, detail),
            h('time', { className: 'eta-receipt-time', dateTime: new Date(receipt.at).toISOString() }, receiptTime(receipt.at)));
        }));

      return h('div', { className: 'eta-backdrop', onPointerDown: (event) => { if (event.target === event.currentTarget) props.onClose(); } },
        h('div', {
          ref: dialogRef, className: 'eta-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'eta-settings-title', tabIndex: -1,
        },
        h('div', { className: 'eta-dialog-head' },
          h('div', null,
            h('h2', { id: 'eta-settings-title', className: 'eta-dialog-title' }, say(tr, 'settingsTitle')),
            h('p', { className: 'eta-dialog-intro' }, say(tr, 'settingsIntro'))),
          h('button', { type: 'button', className: 'eta-icon-btn', title: say(tr, 'close'), 'aria-label': say(tr, 'close'), onClick: props.onClose }, '×')),
        h('form', { className: 'eta-form', onSubmit: submit },
          h('div', { className: 'eta-field' },
            h('label', { htmlFor: 'eta-undo-ms' }, say(tr, 'undoLabel')),
            h('input', { id: 'eta-undo-ms', className: 'eta-input', type: 'number', min: LIMITS.undoMs[0], max: LIMITS.undoMs[1], step: 50, value: draft.undoMs, onChange: (event) => update('undoMs', event.target.value) }),
            h('span', { className: 'eta-help' }, say(tr, 'undoHelp'))),
          h('div', { className: 'eta-field' },
            h('label', { htmlFor: 'eta-hold-ms' }, say(tr, 'holdLabel')),
            h('input', { id: 'eta-hold-ms', className: 'eta-input', type: 'number', min: LIMITS.holdMs[0], max: LIMITS.holdMs[1], step: 50, value: draft.holdMs, onChange: (event) => update('holdMs', event.target.value) }),
            h('span', { className: 'eta-help' }, say(tr, 'holdHelp'))),
          h('div', { className: 'eta-field eta-field--full' },
            h('label', { htmlFor: 'eta-risk-tools' }, say(tr, 'riskLabel')),
            h('input', { id: 'eta-risk-tools', className: 'eta-input', type: 'text', autoComplete: 'off', spellCheck: false, value: draft.highRiskTools, onChange: (event) => update('highRiskTools', event.target.value) }),
            h('span', { className: 'eta-help' }, say(tr, 'riskHelp'))),
          h('div', { className: 'eta-field eta-field--full eta-actions' },
            h('button', { type: 'submit', className: 'eta-btn eta-btn--primary' }, say(tr, 'save')),
            h('button', { type: 'button', className: 'eta-btn', onClick: reset }, say(tr, 'reset')),
            statusNode)),
        h('hr', { className: 'eta-divider' }),
        h('div', { className: 'eta-history-head' },
          h('h3', { className: 'eta-history-title' }, say(tr, 'historyTitle'), h('span', { className: 'eta-history-count' }, String(history.length))),
          h('button', { type: 'button', className: 'eta-btn eta-btn--danger', disabled: history.length === 0, onClick: clear }, say(tr, confirmClear ? 'confirmClear' : 'clearHistory'))),
        receipts,
        h('p', { className: 'eta-privacy' }, say(tr, 'historyPrivacy'))));
    }

    function EnterSettingsAction(props) {
      const tr = props.tr;
      const [open, setOpen] = React.useState(false);
      const Portal = props.useDocumentPortal();
      const label = say(tr, 'settingsButton');
      return h(React.Fragment, null,
        h('style', { key: 'eta-sidebar-style' }, CSS),
        h('button', {
          type: 'button', className: 'eta-side-action', title: label, 'aria-label': label,
          'aria-haspopup': 'dialog', 'aria-expanded': open, onClick: () => setOpen(true),
        }, h(SidebarGlyph), props.wide ? h('span', null, label) : null),
        open ? h(Portal, null, h(SettingsDialog, { tr, onClose: () => setOpen(false) })) : null);
    }

    /**
     * Guarded Enter/Esc handling around the installed approval card.
     * Normal tools get a cancellable grace window; configured high-impact
     * tools require a held Enter. The actual grant is still one-shot.
     */
    function EnterApprovalPanel(props) {
      const approval = props.matched;
      const tr = props.tr;
      const settings = usePluginStore('settings');
      const [phase, setPhaseState] = React.useState('idle');
      const [remaining, setRemaining] = React.useState(0);
      const [notice, setNotice] = React.useState(null);
      const rootRef = React.useRef(null);
      const visibleRef = React.useRef(false);
      const allowLabelRef = React.useRef('');
      const activationRef = React.useRef(null);
      const phaseRef = React.useRef('idle');
      const deadlineRef = React.useRef(0);
      const durationRef = React.useRef(0);
      const settingsRef = React.useRef(settings);
      const trRef = React.useRef(tr);
      const rejectIntentRef = React.useRef('click-reject');
      const actionsRef = React.useRef({});
      settingsRef.current = settings;
      trRef.current = tr;

      const risk = riskLevelFor(approval.toolName, settings);
      const riskRef = React.useRef(risk);
      riskRef.current = risk;

      function setPhase(next) {
        phaseRef.current = next;
        setPhaseState(next);
      }

      function finish(outcome, method, waitMs) {
        if (!approval.answerable || phaseRef.current === 'committing') return Promise.resolve();
        const riskAtAction = riskRef.current;
        setNotice(null);
        setPhase('committing');
        setRemaining(0);
        let settled;
        try { settled = approval.answer(outcome); } catch {
          setPhase('idle');
          return Promise.resolve();
        }
        const receipt = {
          at: Date.now(), tool: approval.toolName, outcome, method, risk: riskAtAction,
          waitMs: Math.max(0, Math.round(Number(waitMs) || 0)),
        };
        try { Promise.resolve(settled).then(() => { recordReceipt(receipt); }, () => {}); }
        catch { recordReceipt(receipt); }
        return Promise.resolve(settled);
      }

      function cancelPending() {
        if (phaseRef.current !== 'grace' && phaseRef.current !== 'holding') return false;
        setPhase('idle');
        setRemaining(0);
        durationRef.current = 0;
        setNotice('cancelled');
        return true;
      }

      function begin(kind, duration) {
        setNotice(null);
        deadlineRef.current = Date.now() + duration;
        durationRef.current = duration;
        setRemaining(duration);
        setPhase(kind);
      }

      const completeTimer = () => {
        if (phaseRef.current === 'grace') finish('allowed-once', 'enter', durationRef.current);
        else if (phaseRef.current === 'holding') finish('allowed-once', 'hold', durationRef.current);
      };

      actionsRef.current = {
        cancelPending,
        completeTimer,
        confirmFromButton: () => finish('allowed-once', 'click-allow', 0),
        rejectFromButton: () => {
          const intent = rejectIntentRef.current;
          rejectIntentRef.current = 'click-reject';
          return finish('rejected', intent === 'escape' ? 'escape' : 'click-reject', 0);
        },
        allowImmediately: () => finish('allowed-once', 'enter', 0),
        allowByEnter: (kind) => finish('allowed-once', kind === 'holding' ? 'hold' : 'enter', durationRef.current),
      };

      React.useEffect(() => {
        const root = rootRef.current;
        const previous = document.activeElement;
        let moved = false;
        let observer = null;
        let lastVisible = null;
        const findTarget = () => root !== null && typeof root.querySelector === 'function'
          ? (root.querySelector('[data-approval-scroll]') ?? root.querySelector('[role="group"][tabindex="0"]'))
          : null;
        const target = findTarget();

        const isRecentActivation = (current) => {
          const activation = activationRef.current;
          if (activation === null || activation.target === null || Date.now() > activation.until) return false;
          const activated = activation.target;
          return activated === current
            || (typeof current.contains === 'function' && current.contains(activated))
            || (typeof activated.contains === 'function' && activated.contains(current));
        };

        const focusApproval = (fromVisibility) => {
          if (target === null || typeof target.focus !== 'function') return false;
          const current = document.activeElement;
          if (root.contains(current)) return false;
          const protectedFocus = current !== null && typeof current.closest === 'function'
            && current.closest(EDITABLE_OR_MODAL) !== null;
          if (protectedFocus) return false;
          // Do not pull focus from ordinary buttons, links or menus when an
          // approval merely appears. On a hidden-to-visible transition, only
          // follow a control the user just activated (the session they chose).
          const interactive = current !== null && typeof current.closest === 'function'
            && current.closest(OUTSIDE_RESERVED) !== null;
          if (interactive) {
            if (fromVisibility !== true || !isRecentActivation(current)) return false;
            activationRef.current = null;
          }
          try {
            target.focus({ preventScroll: true });
            moved = true;
            return true;
          } catch { return false; }
        };

        const visible = target === null || typeof target.getClientRects !== 'function' || target.getClientRects().length > 0;
        visibleRef.current = visible;
        if (visible) {
          focusApproval(false);
          lastVisible = true;
        }

        // DSH keeps session views mounted when switching in the sidebar. The
        // approval therefore needs to take focus again whenever its card
        // becomes visible, not only on its first mount.
        if (target !== null && typeof IntersectionObserver === 'function') {
          const observed = typeof target.closest === 'function' ? (target.closest('[data-approval-key]') ?? target) : target;
          observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                visibleRef.current = true;
                if (lastVisible !== true) focusApproval(true);
                lastVisible = true;
              } else {
                visibleRef.current = false;
                lastVisible = false;
              }
            }
          });
          observer.observe(observed);
        }

        return () => {
          if (observer !== null) observer.disconnect();
          visibleRef.current = false;
          if (moved && previous && previous !== document.body && previous.isConnected && typeof previous.focus === 'function') {
            try { previous.focus({ preventScroll: true }); } catch { /* its owner may have unmounted */ }
          }
        };
      }, [approval.key]);

      React.useEffect(() => {
        const onKeyDown = (event) => {
          const root = rootRef.current;
          const target = event.target;
          const inside = root !== null && target !== null && typeof target === 'object'
            && typeof root.contains === 'function' && root.contains(target);
          const editableOrModal = targetClosest(target, EDITABLE_OR_MODAL) !== null;

          // Session rows and other navigation controls can be activated with
          // Enter/Space. Remember a recent deliberate activation so that an
          // approval made visible by that action may follow the keyboard.
          if (!inside && !editableOrModal && (event.key === 'Enter' || event.key === ' ') && event.isTrusted === true
            && targetClosest(target, OUTSIDE_RESERVED) !== null) {
            activationRef.current = { target, until: Date.now() + ACTIVATION_GRACE_MS };
          }
          if (!visibleRef.current) return;
          if (editableOrModal) return;

          const phase = phaseRef.current;
          if (phase === 'grace' || phase === 'holding') {
            const outsideControl = !inside && targetClosest(target, OUTSIDE_RESERVED) !== null;
            if (outsideControl) return;
            const allowButton = inside && isAllowControl(target, root, allowLabelRef.current);
            if (event.key === 'Escape' && isPlainKey(event, 'Escape')) {
              consumeKey(event);
              actionsRef.current.cancelPending();
              return;
            }
            if (event.key === 'Enter' && event.isTrusted === true) {
              // Keep Enter on the guarded Allow button inside the countdown
              // (no immediate native click). Other buttons/links stay native.
              const otherControl = inside && !allowButton && targetClosest(target, ALWAYS_RESERVED) !== null;
              if (otherControl) return;
              consumeKey(event);
              return;
            }
          }
          if (phase === 'committing' || !approval.answerable) return;
          if (event.key === 'Escape') {
            if (inside && isPlainKey(event, 'Escape')) rejectIntentRef.current = 'escape';
            return;
          }
          if (!isPlainKey(event, 'Enter')) return;
          const allowButton = inside && isAllowControl(target, root, allowLabelRef.current);
          if (!allowButton && !canTakeEnter(event, inside)) return;
          const cfg = settingsRef.current;
          const high = riskLevelFor(approval.toolName, cfg) === 'high';
          consumeKey(event);
          if (high) begin('holding', cfg.holdMs);
          else if (cfg.undoMs <= 0) actionsRef.current.allowImmediately();
          else begin('grace', cfg.undoMs);
        };

        const onKeyUp = (event) => {
          if (event.key !== 'Enter') return;
          if (phaseRef.current === 'holding') {
            if (!visibleRef.current) return;
            const root = rootRef.current;
            const target = event.target;
            const inside = root !== null && target !== null && typeof target === 'object'
              && typeof root.contains === 'function' && root.contains(target);
            if (targetClosest(target, EDITABLE_OR_MODAL) !== null) return;
            if (!inside && targetClosest(target, OUTSIDE_RESERVED) !== null) return;
            if (typeof event.preventDefault === 'function') event.preventDefault();
            if (Date.now() >= deadlineRef.current) actionsRef.current.completeTimer();
            else actionsRef.current.cancelPending();
          }
        };

        const cancelIfPending = () => {
          if (phaseRef.current === 'grace' || phaseRef.current === 'holding') actionsRef.current.cancelPending();
        };
        const onVisibility = () => { if (document.visibilityState === 'hidden') cancelIfPending(); };
        const onPointerDown = (event) => {
          rejectIntentRef.current = 'click-reject';
          activationRef.current = { target: event.target ?? null, until: Date.now() + ACTIVATION_GRACE_MS };
        };

        window.addEventListener('keydown', onKeyDown, true);
        window.addEventListener('keyup', onKeyUp, true);
        window.addEventListener('blur', cancelIfPending);
        window.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
          window.removeEventListener('keydown', onKeyDown, true);
          window.removeEventListener('keyup', onKeyUp, true);
          window.removeEventListener('blur', cancelIfPending);
          window.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('visibilitychange', onVisibility);
        };
      }, [approval]);

      React.useEffect(() => {
        if (phase !== 'grace' && phase !== 'holding') return undefined;
        const tick = () => {
          if (phaseRef.current !== phase) return;
          const left = deadlineRef.current - Date.now();
          setRemaining(Math.max(0, left));
          if (left <= 0) actionsRef.current.completeTimer();
        };
        tick();
        const timer = window.setInterval(tick, 50);
        return () => { window.clearInterval(timer); };
      }, [phase, approval]);

      let allowLabel;
      let hint = null;
      const holdSeconds = formatSeconds(settingsRef.current.holdMs);
      if (phase === 'committing') {
        allowLabel = say(tr, 'committing');
      } else if (phase === 'grace') {
        const seconds = formatSeconds(remaining);
        allowLabel = say(tr, 'graceCountdown', { seconds });
        const progress = durationRef.current > 0 ? Math.max(0, Math.min(100, (remaining / durationRef.current) * 100)) : 0;
        hint = { tone: 'live', text: say(tr, 'graceHint'), progress };
      } else if (phase === 'holding') {
        const seconds = formatSeconds(remaining);
        allowLabel = say(tr, 'holdCountdown', { seconds });
        const progress = durationRef.current > 0 ? Math.max(0, Math.min(100, 100 - (remaining / durationRef.current) * 100)) : 100;
        hint = { tone: 'warn', text: say(tr, 'holdHint'), progress };
      } else if (notice === 'cancelled') {
        allowLabel = risk === 'high' ? say(tr, 'holdEnter', { seconds: holdSeconds }) : say(tr, 'allowEnter');
        hint = { tone: 'warn', text: say(tr, 'cancelled') };
      } else if (risk === 'high') {
        allowLabel = say(tr, 'holdEnter', { seconds: holdSeconds });
        hint = { tone: 'warn', text: say(tr, 'highRiskHint', { seconds: holdSeconds }) };
      } else {
        allowLabel = say(tr, 'allowEnter');
      }
      allowLabelRef.current = allowLabel;

      let announcement = null;
      if (phase === 'grace' || phase === 'holding') {
        // Announce whole seconds only, not every 50 ms progress repaint.
        const seconds = Math.max(1, Math.ceil(remaining / 1000));
        announcement = say(tr, phase === 'grace' ? 'announceGrace' : 'announceHold', { seconds });
      }

      const reason = approval.displayReason === undefined
        ? approval.reason
        : props.resolveReason(approval.displayReason);

      const card = props.renderFactorySlot('conversation.approval.card', {
        requestKey: approval.key,
        title: reason ?? say(tr, 'escalation', { toolName: approval.toolName }),
        ...(approval.callId === undefined ? {} : { callId: approval.callId }),
        allowLabel,
        canAnswer: () => approval.answerable,
        onAllow: () => actionsRef.current.confirmFromButton(),
        onReject: () => actionsRef.current.rejectFromButton(),
      });

      const hintNode = hint === null ? null : h('div', {
        className: `eta-hint eta-hint--${hint.tone}`, role: 'status', 'aria-live': 'polite',
      },
      hint.progress === undefined ? null : h('span', { className: 'eta-progress', 'aria-hidden': true }, h('span', { style: { width: `${hint.progress}%` } })),
      h('span', null, hint.text));

      return h(React.Fragment, null,
        h('style', { key: 'eta-approval-style' }, CSS),
        h('span', { key: 'eta-announcement', className: 'eta-sr-only', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }, announcement ?? ''),
        hintNode,
        h('div', { key: 'eta-approval-root', ref: rootRef, style: { display: 'contents' } }, card));
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const tr = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'enter-to-allow: dictionaries');
        ctx.slots.inject(SLOT, () => ctx.slots.register({
          name: SLOT,
          priority: PRIORITY,
          select: selectPendingApproval,
          locale: NS,
          inject: () => ({
            tr,
            resolveReason: (reason) => ctx.locale.resolveText(reason),
          }),
        }, EnterApprovalPanel));
        ctx.slots.inject(SETTINGS_SLOT, () => ctx.slots.register({
          name: SETTINGS_SLOT,
          id: 'enter-to-allow',
          order: 20,
          locale: NS,
          inject: () => ({ tr }),
        }, EnterSettingsAction));
      },
    };
  },
});
