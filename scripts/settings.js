(() => {
  // Settings of the all-in-one userscript. Every rule carries its "platform:provider" group, and each
  // platform redirects to at most one group: its stable provider (on by default), an experimental
  // viewer (off by default, enabled after a warning) or nothing. Tweaks rewrite a page to another page
  // of the same site and are all off by default. One userscript menu entry opens a small in-page panel
  // with three tabs: Sites (a searchable drop-down per platform), Tweaks (checkboxes) and Fallback.
  // Choices are kept in the manager's storage, so they apply on every site after the page reloads.
  //
  // Storage keys (unchanged from the earlier menus, so existing choices carry over):
  //   "experimental"  ids of enabled experimental viewers (the first one of a platform wins)
  //   "disabled"      ids of stable platforms switched off
  //   "fallback"      { mode, timeout }: what the redirect engine does when an alternative is down
  //   "tweaks"        ids of enabled tweaks
  const RULES = /*RULES*/[];
  const PLATFORMS = /*PLATFORMS*/[];
  const TWEAKS = /*TWEAKS*/[];
  const KEY = 'experimental';
  const OFF = 'disabled';
  const TWEAK_KEY = 'tweaks';
  const get = (key, fallback) => {
    try {
      return typeof GM_getValue === 'function' ? GM_getValue(key, fallback) : fallback;
    } catch {
      return fallback;
    }
  };
  const read = key => {
    const value = get(key, []);
    return Array.isArray(value) ? value : [];
  };
  const viewers = platform => platform.experimental.map(viewer => viewer.group);
  // The group a platform redirects to, or '' when it is off.
  const choiceOf = (platform, enabled, off) => {
    const viewer = platform.experimental.find(candidate => enabled.includes(candidate.id));
    if (viewer) return viewer.group;
    return platform.stable && !off.has(platform.id) ? platform.stable.group : '';
  };
  const defaultOf = platform => (platform.stable ? platform.stable.group : '');
  const stored = read(KEY);
  const disabled = new Set(read(OFF));
  const choices = new Map(PLATFORMS.map(platform => [platform.id, choiceOf(platform, stored, disabled)]));
  const groups = new Set(choices.values());
  const tweaksOn = new Set(read(TWEAK_KEY).filter(id => TWEAKS.some(tweak => tweak.id === id)));
  // Fallback options. The redirect engine reads the same key and applies the same defaults.
  const MODES = [
    ['all', 'Try all alternatives'],
    ['primary', 'Main alternative only'],
    ['direct', 'No checks (fastest)'],
  ];
  const TIMEOUTS = [['1500', 'Fast (1.5 s)'], ['2500', 'Normal (2.5 s)'], ['5000', 'Patient (5 s)']];
  const FALLBACK_DEFAULTS = { mode: 'all', timeout: '2500' };
  const fallback = (() => {
    const saved = get('fallback', {}) || {};
    return {
      mode: MODES.some(([value]) => value === saved.mode) ? saved.mode : FALLBACK_DEFAULTS.mode,
      timeout: TIMEOUTS.some(([value]) => value === String(saved.timeout)) ? String(saved.timeout) : FALLBACK_DEFAULTS.timeout,
    };
  })();

  const save = (picked, tweaks, options) => {
    const experimental = [];
    const off = [];
    for (const platform of PLATFORMS) {
      const group = picked.get(platform.id) ?? choices.get(platform.id);
      const viewer = platform.experimental.find(candidate => candidate.group === group);
      if (viewer) experimental.push(viewer.id);
      else if (platform.stable && group === '') off.push(platform.id);
    }
    GM_setValue(KEY, experimental);
    GM_setValue(OFF, off);
    GM_setValue(TWEAK_KEY, TWEAKS.filter(tweak => tweaks.has(tweak.id)).map(tweak => tweak.id));
    GM_setValue('fallback', { mode: options.mode, timeout: Number(options.timeout) });
    location.reload();
  };

  const warning = (platform, viewer) => `Enable the experimental ${platform.title} to ${viewer.name} redirect?\n\n`
    + 'Experimental viewers may be closed-source, run on a single instance or fill in a search box '
    + 'for you. Their URL patterns are not all verified in a live browser, and they can break or '
    + 'disappear without notice.'
    + (platform.stable ? `\n\nIt replaces the stable ${platform.stable.name} redirect.` : '');

  const CSS = `
    :host { all: initial; }
    .backdrop { position: fixed; inset: 0; z-index: 2147483647; background: rgba(0, 0, 0, .35);
      display: flex; align-items: flex-start; justify-content: flex-end; padding: 16px; box-sizing: border-box;
      font: 13px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color-scheme: light dark; }
    .panel { --bg: #fff; --fg: #1f2328; --muted: #656d76; --line: #d0d7de; --soft: #f6f8fa; --accent: #0969da;
      --warn: #9a6700; background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 10px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, .3); width: 390px; max-width: 100%; height: min(560px, calc(100vh - 32px));
      display: flex; flex-direction: column; overflow: hidden; }
    @media (prefers-color-scheme: dark) {
      .panel { --bg: #1c2128; --fg: #e6edf3; --muted: #9198a1; --line: #3d444d; --soft: #262c36; --accent: #4493f8;
        --warn: #d29922; }
    }
    header, footer { display: flex; align-items: center; gap: 8px; padding: 10px 14px; }
    header strong { flex: 1; font-size: 14px; }
    footer { border-top: 1px solid var(--line); justify-content: flex-end; }
    footer .reset { margin-right: auto; }
    [role="tablist"] { display: flex; gap: 2px; padding: 0 10px; border-bottom: 1px solid var(--line); }
    [role="tab"] { border: 0; border-bottom: 2px solid transparent; border-radius: 0; padding: 6px 10px;
      color: var(--muted); }
    [role="tab"][aria-selected="true"] { color: var(--fg); border-bottom-color: var(--accent); font-weight: 600; }
    .count { font-weight: 400; color: var(--muted); margin-left: 4px; }
    .body { flex: 1; overflow-y: auto; padding: 4px 14px 12px; }
    .body[hidden] { display: none; }
    input[type="search"] { box-sizing: border-box; width: 100%; margin: 8px 0 2px; font: inherit; color: inherit;
      background: var(--soft); border: 1px solid var(--line); border-radius: 6px; padding: 5px 8px; }
    h2, summary { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em;
      color: var(--muted); margin: 12px 0 2px; }
    summary { cursor: pointer; }
    label.row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 3px 0; }
    label.row[hidden] { display: none; }
    select { font: inherit; color: inherit; background: var(--bg); border: 1px solid var(--line); border-radius: 6px;
      padding: 3px 6px; width: 200px; }
    select.experimental { border-color: var(--warn); }
    select.off { color: var(--muted); }
    label.tweak { display: grid; grid-template-columns: auto 1fr; gap: 0 8px; padding: 6px 0; cursor: pointer; }
    label.tweak input { margin: 2px 0 0; }
    label.tweak small, p { color: var(--muted); font-size: 12px; }
    label.tweak small { grid-column: 2; }
    p { margin: 10px 0 0; }
    .empty { text-align: center; margin-top: 24px; }
    button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--line); border-radius: 6px;
      padding: 4px 10px; cursor: pointer; }
    button.primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    button.close, button.reset { border: 0; padding: 2px 6px; color: var(--muted); }
    button:focus-visible, select:focus-visible, input:focus-visible, summary:focus-visible {
      outline: 2px solid var(--accent); outline-offset: 1px; }
  `;

  // Built with DOM calls only: pages such as X and YouTube enforce Trusted Types, which reject innerHTML.
  const h = (tag, props = {}, ...children) => {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(props)) {
      if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
      else if (name === 'role' || name.startsWith('aria-')) element.setAttribute(name, value);
      else element[name] = value;
    }
    element.append(...children);
    return element;
  };

  const style = root => {
    // A constructed stylesheet is not blocked by a page's style-src CSP; a <style> element is the fallback.
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS);
      root.adoptedStyleSheets = [sheet];
    } catch {
      root.append(h('style', { textContent: CSS }));
    }
  };

  let host = null;
  const close = () => {
    if (host) host.remove();
    host = null;
  };

  const open = () => {
    if (host) return;
    const picked = new Map(choices);
    const tweaks = new Set(tweaksOn);
    const options = { ...fallback };
    const refreshers = [];
    const refresh = () => refreshers.forEach(fn => fn());

    // ----------------------------------------------------------------- Sites
    const rows = [];
    const row = platform => {
      const select = h('select', { name: platform.id, title: `${platform.title} redirect` },
        h('option', { value: '', textContent: 'Off' }),
        ...(platform.stable ? [h('option', { value: platform.stable.group, textContent: platform.stable.name })] : []),
        ...platform.experimental.map(viewer => h('option', { value: viewer.group, textContent: `${viewer.name} \u26a0` })));
      const show = () => {
        select.value = picked.get(platform.id);
        select.className = viewers(platform).includes(select.value) ? 'experimental' : select.value ? '' : 'off';
      };
      select.addEventListener('change', () => {
        const viewer = platform.experimental.find(candidate => candidate.group === select.value);
        if (!viewer || select.value === picked.get(platform.id) || confirm(warning(platform, viewer))) {
          picked.set(platform.id, select.value);
        }
        refresh();
      });
      refreshers.push(show);
      const label = h('label', { className: 'row' }, h('span', { textContent: platform.title }), select);
      // Searched by the platform's name and every provider it offers.
      const words = [platform.title, platform.stable ? platform.stable.name : '', ...platform.experimental.map(v => v.name)]
        .join(' ').toLowerCase();
      rows.push({ platform, label, select, words });
      return label;
    };
    const stable = PLATFORMS.filter(platform => platform.stable);
    const extra = PLATFORMS.filter(platform => !platform.stable);
    const onCount = list => list.filter(platform => picked.get(platform.id)).length;
    const stableHeading = h('h2', {});
    const extraSummary = h('summary', {});
    // Experimental-only platforms start folded, unless one of them is on.
    const more = h('details', { open: onCount(extra) > 0 }, extraSummary, ...extra.map(row));
    const noMatch = h('p', { className: 'empty', textContent: 'No site matches.', hidden: true });
    const search = h('input', { type: 'search', name: 'search', placeholder: 'Find a site or provider\u2026',
      'aria-label': 'Find a site or provider', autocomplete: 'off' });
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      let shown = 0;
      for (const { label, words } of rows) {
        label.hidden = Boolean(query) && !words.includes(query);
        if (!label.hidden) shown += 1;
      }
      if (query && rows.some(({ platform, label }) => !platform.stable && !label.hidden)) more.open = true;
      stableHeading.hidden = !rows.some(({ platform, label }) => platform.stable && !label.hidden);
      more.hidden = !rows.some(({ platform, label }) => !platform.stable && !label.hidden);
      noMatch.hidden = shown > 0;
    });
    refreshers.push(() => {
      stableHeading.textContent = `Main sites \u00b7 ${onCount(stable)} of ${stable.length} on`;
      extraSummary.textContent = `More sites (experimental) \u00b7 ${onCount(extra)} of ${extra.length} on`;
    });
    const sites = h('div', {}, search, stableHeading, ...stable.map(row), ...(extra.length ? [more] : []), noMatch,
      h('p', { textContent: '\u26a0 Experimental viewers can break without notice and replace the main provider '
        + 'of their site.' }));

    // ---------------------------------------------------------------- Tweaks
    const tweakRow = tweak => {
      const box = h('input', { type: 'checkbox', name: `tweak-${tweak.id}` });
      box.addEventListener('change', () => {
        if (box.checked) tweaks.add(tweak.id);
        else tweaks.delete(tweak.id);
        refresh();
      });
      refreshers.push(() => {
        box.checked = tweaks.has(tweak.id);
      });
      return h('label', { className: 'tweak' }, box, h('span', { textContent: tweak.name }),
        h('small', { textContent: tweak.description }));
    };
    const tweakGroups = [...new Set(TWEAKS.map(tweak => tweak.title))];
    const tweakPage = h('div', {},
      ...tweakGroups.flatMap(title => [h('h2', { textContent: title }),
        ...TWEAKS.filter(tweak => tweak.title === title).map(tweakRow)]),
      h('p', { textContent: TWEAKS.length
        ? 'Tweaks change pages within the site itself. They apply before the redirects, so with a redirect on '
          + 'they shape the page you land on.'
        : 'No tweaks yet.' }));

    // -------------------------------------------------------------- Fallback
    const option = (name, title, values) => {
      const select = h('select', { name: `fallback-${name}`, title },
        ...values.map(([value, text]) => h('option', { value, textContent: text })));
      select.addEventListener('change', () => {
        options[name] = select.value;
      });
      refreshers.push(() => {
        select.value = options[name];
      });
      return h('label', { className: 'row' }, h('span', { textContent: title }), select);
    };
    const fallbackPage = h('div', {},
      h('h2', { textContent: 'When an alternative is down' }),
      option('mode', 'Fallback', MODES),
      option('timeout', 'Wait for an answer', TIMEOUTS),
      h('p', { textContent: 'Before leaving a page, every alternative is checked at once and the first one in order '
        + 'that answers wins. When a page fails after the redirect, the next alternative is tried and, after the '
        + 'last one, the original page.' }));

    // ------------------------------------------------------------------ Tabs
    const pages = [['sites', 'Sites', sites], ['tweaks', 'Tweaks', tweakPage], ['fallback', 'Fallback', fallbackPage]];
    const tabs = [];
    const showTab = index => {
      tabs.forEach(({ tab, body }, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        body.hidden = i !== index;
      });
    };
    const tabList = h('div', { role: 'tablist', 'aria-label': 'Settings sections' });
    pages.forEach(([id, title, content], index) => {
      const count = h('span', { className: 'count' });
      const tab = h('button', { role: 'tab', id: `tab-${id}`, 'aria-controls': `page-${id}`, onclick: () => showTab(index) },
        title, count);
      const body = h('div', { className: 'body', role: 'tabpanel', id: `page-${id}`, 'aria-labelledby': `tab-${id}` }, content);
      tab.title = title;
      tabs.push({ tab, body });
      tabList.append(tab);
      if (id === 'sites') refreshers.push(() => { count.textContent = String(onCount(PLATFORMS)); });
      if (id === 'tweaks') refreshers.push(() => { count.textContent = tweaks.size ? String(tweaks.size) : ''; });
    });
    tabList.addEventListener('keydown', event => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const current = tabs.findIndex(({ tab }) => tab.tabIndex === 0);
      const next = (current + step + tabs.length) % tabs.length;
      showTab(next);
      tabs[next].tab.focus();
    });

    const panel = h('section', { className: 'panel', role: 'dialog', 'aria-label': 'Reroute Web settings' },
      h('header', {},
        h('strong', { textContent: 'Reroute Web' }),
        h('button', { className: 'close', title: 'Close', textContent: '\u2715', onclick: close })),
      tabList,
      ...tabs.map(({ body }) => body),
      h('footer', {},
        h('button', { className: 'reset', title: 'Main sites on, everything else off', textContent: 'Defaults',
          onclick: () => {
            for (const platform of PLATFORMS) picked.set(platform.id, defaultOf(platform));
            tweaks.clear();
            Object.assign(options, FALLBACK_DEFAULTS);
            refresh();
          } }),
        h('button', { textContent: 'Cancel', onclick: close }),
        h('button', { className: 'primary', textContent: 'Save & reload', onclick: () => save(picked, tweaks, options) })));
    const backdrop = h('div', { className: 'backdrop', onclick: event => {
      if (event.target === backdrop) close();
    } }, panel);
    backdrop.addEventListener('keydown', event => {
      if (event.key === 'Escape') close();
    });
    showTab(0);
    refresh();
    host = h('div', { id: 'reroute-web-settings' });
    const root = host.attachShadow({ mode: 'open' });
    style(root);
    root.append(backdrop);
    (document.body || document.documentElement).append(host);
    search.focus();
  };

  if (typeof GM_registerMenuCommand === 'function' && typeof GM_setValue === 'function') {
    GM_registerMenuCommand('\u2699 Reroute Web settings', open);
  }
  const enabled = new Set(tweaksOn);
  return {
    rules: RULES.filter(rule => groups.has(rule.group)),
    tweaks: TWEAKS.filter(tweak => enabled.has(tweak.id)).flatMap(tweak => tweak.rules),
  };
})()
