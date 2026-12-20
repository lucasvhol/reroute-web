(() => {
  // Settings of the all-in-one userscript. Every rule carries its "platform:provider" group, and each
  // platform redirects to at most one group: its stable provider (on by default), an experimental
  // viewer (off by default, enabled after a warning) or nothing. Tweaks rewrite a page to another page
  // of the same site and are all off by default. One userscript menu entry opens a centered in-page panel:
  // a search box on top, a sidebar with the site sections (social, media, reading), Tweaks (switches) and
  // Fallback, and the chosen section's rows on the right.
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
  const SECTIONS = /*SECTIONS*/[];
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
    .backdrop { position: fixed; inset: 0; z-index: 2147483647; background: rgba(0, 0, 0, .45);
      display: flex; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box;
      font: 14px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color-scheme: light dark; }
    .panel { --bg: #fff; --side: #f6f8fa; --fg: #1f2328; --muted: #656d76; --line: #d8dee4; --hover: #eaeef2;
      --accent: #0969da; --warn: #9a6700; --knob: #fff; --track: #c8d1da;
      background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px;
      box-shadow: 0 16px 48px rgba(0, 0, 0, .35); width: min(780px, 100%); box-sizing: border-box;
      height: min(580px, calc(100vh - 32px)); display: grid; grid-template-rows: auto minmax(0, 1fr) auto;
      grid-template-columns: minmax(0, 1fr); overflow: hidden; }
    @media (prefers-color-scheme: dark) {
      .panel { --bg: #1c1d21; --side: #18191c; --fg: #e8e8ea; --muted: #9a9ba1; --line: #303136; --hover: #2a2b30;
        --accent: #4493f8; --warn: #d29922; --knob: #fff; --track: #44464d; }
    }
    header { display: flex; align-items: center; gap: 14px; padding: 12px 14px 12px 20px; border-bottom: 1px solid var(--line); }
    header strong { font-size: 17px; white-space: nowrap; }
    header strong span { font-size: 13px; font-weight: 400; color: var(--muted); margin-left: 6px; }
    input[type="search"] { flex: 1; min-width: 0; box-sizing: border-box; font: inherit; color: inherit;
      background: var(--side); border: 1px solid var(--line); border-radius: 999px; padding: 7px 14px; }
    .main { display: grid; grid-template-columns: 190px minmax(0, 1fr); min-height: 0; }
    nav { background: var(--side); border-right: 1px solid var(--line); padding: 10px 8px; overflow-y: auto; }
    nav button { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; border: 0;
      border-radius: 8px; padding: 8px 10px; margin-bottom: 2px; font-size: 14px; }
    nav button:hover { background: var(--hover); }
    nav button[aria-current="true"] { background: var(--hover); font-weight: 600; box-shadow: inset 3px 0 var(--accent); }
    nav .label { flex: 1; }
    nav .count { color: var(--muted); font-size: 12px; font-weight: 400; }
    .content { overflow-y: auto; padding: 4px 24px 16px; }
    section[hidden], .row[hidden], .empty[hidden] { display: none; }
    h2 { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: .05em; color: var(--muted);
      margin: 18px 0 4px; }
    .row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 0;
      border-bottom: 1px solid var(--line); cursor: default; }
    .row:last-of-type { border-bottom: 0; }
    .text { display: flex; flex-direction: column; flex: 1; min-width: 0; }
    .searching section > p { display: none; }
    .text small, p { color: var(--muted); font-size: 12px; }
    p { margin: 14px 0 0; }
    .empty { text-align: center; margin-top: 40px; }
    select { font: inherit; font-size: 13px; color: inherit; background: var(--bg); border: 1px solid var(--line);
      border-radius: 8px; padding: 5px 8px; width: 230px; flex: none; }
    select.experimental { border-color: var(--warn); }
    select.off { color: var(--muted); }
    .switch { appearance: none; -webkit-appearance: none; flex: none; width: 40px; height: 22px; margin: 0;
      border-radius: 999px; background: var(--track); position: relative; cursor: pointer; transition: background .15s; }
    .switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%;
      background: var(--knob); transition: transform .15s; box-shadow: 0 1px 2px rgba(0, 0, 0, .3); }
    .switch:checked { background: var(--accent); }
    .switch:checked::after { transform: translateX(18px); }
    label.row { cursor: pointer; }
    footer { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-top: 1px solid var(--line); }
    footer .reset { margin-right: auto; }
    button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--line); border-radius: 8px;
      padding: 6px 12px; cursor: pointer; }
    button.primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    button.close, button.reset { border: 0; color: var(--muted); }
    button.close { font-size: 18px; padding: 2px 8px; }
    button:focus-visible, select:focus-visible, input:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
    @media (max-width: 620px) {
      .main { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
      header { gap: 8px; padding: 10px; }
      nav { display: flex; gap: 4px; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); padding: 6px; }
      nav button { width: auto; white-space: nowrap; margin: 0; }
      header strong span { display: none; }
      select { width: 46%; }
      .content { padding: 4px 14px 12px; }
    }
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

  // A row: name (and an optional note) on the left, its control on the right. `words` feed the search box.
  const settingRow = (tag, title, note, control, words) => {
    const row = h(tag, { className: 'row' },
      h('span', { className: 'text' }, h('span', { textContent: title }), ...(note ? [h('small', { textContent: note })] : [])),
      control);
    return { row, words: [title, note, ...words].join(' ').toLowerCase() };
  };

  const open = () => {
    if (host) return;
    const picked = new Map(choices);
    const tweaks = new Set(tweaksOn);
    const options = { ...fallback };
    const refreshers = [];
    const refresh = () => refreshers.forEach(fn => fn());
    const searchable = [];
    const byId = new Map(PLATFORMS.map(platform => [platform.id, platform]));
    const onCount = list => list.filter(platform => picked.get(platform.id)).length;

    // ----------------------------------------------------------------- sites
    const siteRow = platform => {
      const select = h('select', { name: platform.id, title: `${platform.title} redirect` },
        h('option', { value: '', textContent: 'Off' }),
        ...(platform.stable ? [h('option', { value: platform.stable.group, textContent: platform.stable.name })] : []),
        ...platform.experimental.map(viewer => h('option', { value: viewer.group, textContent: `${viewer.name} \u26a0` })));
      select.addEventListener('change', () => {
        const viewer = platform.experimental.find(candidate => candidate.group === select.value);
        if (!viewer || select.value === picked.get(platform.id) || confirm(warning(platform, viewer))) {
          picked.set(platform.id, select.value);
        }
        refresh();
      });
      refreshers.push(() => {
        select.value = picked.get(platform.id);
        select.className = viewers(platform).includes(select.value) ? 'experimental' : select.value ? '' : 'off';
      });
      const item = settingRow('div', platform.title, platform.stable ? '' : 'Experimental only', select,
        [platform.stable ? platform.stable.name : '', ...platform.experimental.map(viewer => viewer.name)]);
      searchable.push(item);
      return item.row;
    };
    const pages = SECTIONS.map(section => {
      const list = section.platforms.map(id => byId.get(id)).filter(Boolean);
      return {
        id: section.id, title: section.title, icon: section.icon,
        count: () => String(onCount(list)),
        content: [...list.map(siteRow),
          h('p', { textContent: '\u26a0 marks experimental viewers: they can break without notice and replace the main '
            + 'provider of their site.' })],
      };
    });

    // ---------------------------------------------------------------- tweaks
    const tweakRow = tweak => {
      const box = h('input', { type: 'checkbox', className: 'switch', name: `tweak-${tweak.id}`, role: 'switch' });
      box.addEventListener('change', () => {
        if (box.checked) tweaks.add(tweak.id);
        else tweaks.delete(tweak.id);
        refresh();
      });
      refreshers.push(() => {
        box.checked = tweaks.has(tweak.id);
      });
      const item = settingRow('label', tweak.name, tweak.description, box, [tweak.title, 'tweak']);
      searchable.push(item);
      return item.row;
    };
    const tweakTitles = [...new Set(TWEAKS.map(tweak => tweak.title))];
    pages.push({
      id: 'tweaks', title: 'Tweaks', icon: '\u{1F6E0}\uFE0F',
      count: () => (tweaks.size ? String(tweaks.size) : ''),
      content: [
        ...tweakTitles.flatMap(title => [h('h2', { textContent: title }),
          ...TWEAKS.filter(tweak => tweak.title === title).map(tweakRow)]),
        h('p', { textContent: TWEAKS.length
          ? 'Tweaks change pages within the site itself. They apply before the redirects.'
          : 'No tweaks yet.' })],
    });

    // -------------------------------------------------------------- fallback
    const option = (name, title, note, values) => {
      const select = h('select', { name: `fallback-${name}`, title },
        ...values.map(([value, text]) => h('option', { value, textContent: text })));
      select.addEventListener('change', () => {
        options[name] = select.value;
      });
      refreshers.push(() => {
        select.value = options[name];
      });
      const item = settingRow('div', title, note, select, ['fallback', 'down', ...values.map(([, text]) => text)]);
      searchable.push(item);
      return item.row;
    };
    pages.push({
      id: 'fallback', title: 'Fallback', icon: '\u{1F501}', count: () => '',
      content: [
        option('mode', 'When an alternative is down', 'What to try before going back to the original page', MODES),
        option('timeout', 'Wait for an answer', 'How long each alternative may take to answer', TIMEOUTS),
        h('p', { textContent: 'Before leaving a page, every alternative is checked at once and the first one in order '
          + 'that answers wins. When a page fails after the redirect, the next alternative is tried and, after the '
          + 'last one, the original page.' })],
    });

    // ------------------------------------------------- sidebar and sections
    let current = 0;
    const nav = h('nav', { 'aria-label': 'Settings sections' });
    const sections = pages.map((page, index) => {
      const heading = h('h2', { textContent: page.title });
      const section = h('section', { 'aria-label': page.title }, heading, ...page.content);
      const count = h('span', { className: 'count' });
      const button = h('button', { onclick: () => show(index) },
        h('span', { textContent: page.icon }), h('span', { className: 'label', textContent: page.title }), count);
      refreshers.push(() => {
        count.textContent = page.count();
      });
      nav.append(button);
      return { section, button };
    });
    const empty = h('p', { className: 'empty', textContent: 'No setting matches.', hidden: true });
    const content = h('div', { className: 'content' }, ...sections.map(({ section }) => section), empty);
    const search = h('input', { type: 'search', name: 'search', placeholder: 'Search settings',
      'aria-label': 'Search settings', autocomplete: 'off' });
    // Without a query one section shows; with one, every matching row of every section does.
    const filter = () => {
      const query = search.value.trim().toLowerCase();
      for (const { row, words } of searchable) row.hidden = Boolean(query) && !words.includes(query);
      let shown = 0;
      sections.forEach(({ section, button }, index) => {
        const hits = [...section.children].some(node => node.className === 'row' && !node.hidden);
        section.hidden = query ? !hits : index !== current;
        if (!section.hidden) shown += 1;
        button.setAttribute('aria-current', String(!query && index === current));
      });
      empty.hidden = shown > 0;
      content.className = query ? 'content searching' : 'content';
    };
    const show = index => {
      current = index;
      search.value = '';
      filter();
      content.scrollTop = 0;
    };
    search.addEventListener('input', filter);

    const panel = h('div', { className: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Reroute Web settings' },
      h('header', {},
        h('strong', { textContent: 'Reroute Web' }, h('span', { textContent: 'settings' })),
        search,
        h('button', { className: 'close', title: 'Close (Esc)', textContent: '\u2715', onclick: close })),
      h('div', { className: 'main' }, nav, content),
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
    refresh();
    show(0);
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
