// Search box handoff for viewers that have no deep links, only a search box (EinzzTools, PeekVoya,
// AnonyIG and others in config/experimental.toml). A redirect rule sends the browser to
// https://<viewer>/#reroute=<value>; on that page this script removes the fragment, types <value>
// into the viewer's search box and submits it. It reads nothing else from the page and sends
// nothing anywhere: the viewer receives <value> only through its own form.
//
// Many viewers sit behind a Cloudflare or Turnstile check that reloads the page once it passes. The
// value is therefore kept in the tab's sessionStorage for this site (not in the URL) until it has been
// typed in, so the handoff picks it up again on the page that loads after the check.
//
// The same code ships in the userscripts, the uBO scriptlet and, joined into one line, AdGuard
// `#%#` rules. Every statement therefore ends with a semicolon and comments are whole lines.
(() => {
  'use strict';
  const PROVIDERS = /*HANDOFF*/{};
  const MARK = '#reroute=';
  const KEY = 'reroute-web:handoff';
  // How long the value waits for a search box, across reloads such as a bot check.
  const PENDING_TTL = 90 * 1000;
  const host = String(location.hostname || '').replace(/^www\./, '');
  const hash = String(location.hash || '');
  const config = Object.prototype.hasOwnProperty.call(PROVIDERS, host) ? PROVIDERS[host] : null;
  if (!config) return;
  const storage = (() => {
    try {
      return typeof sessionStorage === 'undefined' ? null : sessionStorage;
    } catch (error) {
      return null;
    }
  })();
  const remember = pending => {
    try {
      if (!storage) return;
      if (pending) storage.setItem(KEY, JSON.stringify(pending));
      else storage.removeItem(KEY);
    } catch (error) {
      // Storage full or blocked: the handoff still works when no reload comes in between.
    }
  };
  const recall = () => {
    try {
      const pending = storage ? JSON.parse(storage.getItem(KEY)) : null;
      if (pending && typeof pending.value === 'string' && Date.now() - pending.at < PENDING_TTL) return pending;
    } catch (error) {
      // Unreadable entry: dropped below.
    }
    remember(null);
    return null;
  };
  const valid = value => Boolean(value) && value.length <= 512 && !/[\u0000-\u001f]/.test(value);
  let pending = null;
  if (hash.startsWith(MARK)) {
    let value = '';
    try {
      value = decodeURIComponent(hash.slice(MARK.length)).trim();
    } catch (error) {
      return;
    }
    if (!valid(value)) return;
    pending = { value, at: Date.now() };
    remember(pending);
    history.replaceState(history.state, '', location.pathname + location.search);
  } else {
    pending = recall();
    if (!pending || !valid(pending.value)) return;
  }
  const value = pending.value;
  const visible = element => element.getClientRects().length > 0 && !element.disabled && !element.readOnly;
  const first = selector => Array.from(document.querySelectorAll(selector)).find(visible);
  const fill = input => {
    const prototype = Object.getPrototypeOf(input);
    const descriptor = Object.getOwnPropertyDescriptor(prototype, 'value');
    if (descriptor && descriptor.set) descriptor.set.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const submit = input => {
    const scope = input.form || input.parentElement;
    // A submit button first: forms often also hold "Paste" or "Clear" buttons (type="button").
    const near = selector => (scope ? Array.from(scope.querySelectorAll(selector)).find(visible) : null);
    const button = (config.submit && first(config.submit))
      || near('button[type="submit"], input[type="submit"], button:not([type])')
      || near('button');
    if (button) {
      button.click();
    } else if (input.form && typeof input.form.requestSubmit === 'function') {
      input.form.requestSubmit();
    } else {
      const init = { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true };
      input.dispatchEvent(new KeyboardEvent('keydown', init));
      input.dispatchEvent(new KeyboardEvent('keyup', init));
    }
  };
  let done = false;
  const attempt = () => {
    if (done) return true;
    const input = first(config.input);
    if (!input) return false;
    done = true;
    // Typed in once only: a viewer that reloads on submit must not get the value again.
    remember(null);
    input.focus();
    fill(input);
    setTimeout(() => submit(input), 250);
    return true;
  };
  const start = () => {
    if (attempt()) return;
    const observer = new MutationObserver(() => {
      if (attempt()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
    setTimeout(() => observer.disconnect(), Math.max(0, pending.at + PENDING_TTL - Date.now()));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
