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
  //   "panel"         { layout, sizes }: the panel's own layout and size, kept without Save
  //   "instances"     { platform id: { url, on } }: the user's own instances ("My instance")
  //   "order"         { group: { order, off } }: provider ids of its backups, in order, and those left out
  //   "exceptions"    addresses that are never redirected, one per item, as typed
  //   "paused"        time (ms) until which nothing is redirected
  const RULES = /*RULES*/[];
  const PLATFORMS = /*PLATFORMS*/[];
  const TWEAKS = /*TWEAKS*/[];
  const SECTIONS = /*SECTIONS*/[];
  // assets/icon.svg as [tag, attributes, children], drawn with DOM calls in the panel's title.
  const LOGO = /*LOGO*/[];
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
  const ownGroup = platform => `${platform.id}:own`;
  const object = key => {
    const value = get(key, {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  };
  // An instance address as an https URL without a trailing slash, or '' when it is not one.
  const instanceUrl = text => {
    const typed = String(text || '').trim();
    const url = (/^https?:\/\//i.test(typed) ? typed : `https://${typed}`).replace(/\/+$/, '');
    return /^https?:\/\/[a-z0-9.-]+(:[0-9]+)?(\/[\w.~/-]*)?$/i.test(url) ? url : '';
  };
  const instances = object('instances');
  // The group a platform redirects to, or '' when it is off.
  const choiceOf = (platform, enabled, off) => {
    const own = platform.instance && instances[platform.id];
    if (own && own.on && instanceUrl(own.url)) return ownGroup(platform);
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
  const FALLBACK_DEFAULTS = { mode: 'all', timeout: '2500', notice: true };
  const fallback = (() => {
    const saved = get('fallback', {}) || {};
    return {
      mode: MODES.some(([value]) => value === saved.mode) ? saved.mode : FALLBACK_DEFAULTS.mode,
      timeout: TIMEOUTS.some(([value]) => value === String(saved.timeout)) ? String(saved.timeout) : FALLBACK_DEFAULTS.timeout,
      notice: saved.notice !== false,
    };
  })();
  const order = object('order');
  const exceptions = read('exceptions').filter(line => typeof line === 'string');

  // ------------------------------------------------------------- exceptions
  // "x.com/nasa" covers that profile and everything under it, "reddit.com" the whole site; "*" stands
  // for one part of a path. x.com and twitter.com are the same site.
  const exceptionPattern = line => {
    const match = /^(?:https?:\/\/)?(?:www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)((?:\/[^\s?#]*)?)(?:[?#]\S*)?$/i.exec(line.trim());
    if (!match) return null;
    const quote = text => text.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    const host = /^(x|twitter)\.com$/i.test(match[1]) ? '(?:x|twitter)\\.com' : quote(match[1]);
    const path = quote(match[2].replace(/\/+$/, '')).replace(/\*/g, '[^/?#]*');
    return new RegExp(`^https?://(?:[^/?#]+\\.)?${host}(?::[0-9]+)?${path}(?:[/?#]|$)`, 'i');
  };
  const excepted = exceptions.map(exceptionPattern).filter(Boolean);
  const pausedUntil = () => {
    const until = Number(get('paused', 0));
    return until > Date.now() ? until : 0;
  };
  const clock = time => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // ------------------------------------------------------------------ rules
  // The rules of the chosen groups, with each group's backups in the user's order. "My instance" copies
  // the rules of a group that runs the same software and has no backups: it is not checked either.
  const orderedReplace = rule => {
    const { order: ids = [], off = [] } = order[rule.group] || {};
    if (!Array.isArray(ids) || !Array.isArray(off)) return rule.replace;
    const place = id => (ids.includes(id) ? ids.indexOf(id) : ids.length);
    const backups = rule.providers.map((id, index) => ({ id, url: rule.replace[index] })).slice(1)
      .filter(({ id }) => !off.includes(id))
      .sort((a, b) => place(a.id) - place(b.id));
    return [rule.replace[0], ...backups.map(({ url }) => url)];
  };
  const ownRules = platform => {
    const url = instanceUrl(instances[platform.id].url);
    const { group, prefix } = platform.instance;
    return RULES.filter(rule => rule.group === group).flatMap(rule => {
      const template = rule.replace.find(candidate => candidate.startsWith(`${prefix}/`));
      return template ? [{ ...rule, group: ownGroup(platform), replace: [url + template.slice(prefix.length)] }] : [];
    });
  };
  const ownPlatforms = PLATFORMS.filter(platform => choices.get(platform.id) === ownGroup(platform));
  const activeRules = [
    ...RULES.filter(rule => groups.has(rule.group)).map(rule => ({ ...rule, replace: orderedReplace(rule) })),
    ...ownPlatforms.flatMap(ownRules),
  ];
  const groupName = group => {
    const [id, providerId] = String(group).split(':');
    const platform = PLATFORMS.find(candidate => candidate.id === id);
    if (!platform) return 'an alternative';
    return providerId === 'own' ? 'your instance' : platform.providers[providerId].name;
  };

  const save = ({ picked, tweaks, options, own, backups, lines }) => {
    const experimental = [];
    const off = [];
    for (const platform of PLATFORMS) {
      const group = picked.get(platform.id) ?? choices.get(platform.id);
      const viewer = platform.experimental.find(candidate => candidate.group === group);
      if (own[platform.id]) own[platform.id].on = group === ownGroup(platform);
      if (viewer) experimental.push(viewer.id);
      else if (platform.stable && group === '') off.push(platform.id);
    }
    GM_setValue(KEY, experimental);
    GM_setValue(OFF, off);
    GM_setValue(TWEAK_KEY, TWEAKS.filter(tweak => tweaks.has(tweak.id)).map(tweak => tweak.id));
    GM_setValue('fallback', { mode: options.mode, timeout: Number(options.timeout), notice: options.notice });
    GM_setValue('instances', own);
    GM_setValue('order', backups);
    GM_setValue('exceptions', lines);
    location.reload();
  };

  // ------------------------------------------------------- export and import
  const strings = value => Array.isArray(value) && value.length <= 2000
    && value.every(item => typeof item === 'string' && item.length <= 2000);
  const record = check => value => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
    && Object.values(value).every(check);
  const PORTABLE = {
    experimental: strings,
    disabled: strings,
    tweaks: strings,
    exceptions: strings,
    fallback: value => record(() => true)(value) && MODES.some(([mode]) => mode === value.mode),
    instances: record(value => Boolean(value) && typeof value.on === 'boolean' && Boolean(instanceUrl(value.url))),
    order: record(value => Boolean(value) && strings(value.order) && strings(value.off)),
    panel: value => record(() => true)(value) && ['window', 'compact'].includes(value.layout),
  };
  const exported = () => {
    const settings = {};
    for (const key of Object.keys(PORTABLE)) {
      const value = get(key, null);
      if (value !== null) settings[key] = value;
    }
    return JSON.stringify({ app: 'reroute-web', format: 1, settings }, null, 2);
  };
  // The settings of an exported file, or null when it is not one. Unknown or damaged parts are left out.
  const imported = text => {
    try {
      const { app, settings } = JSON.parse(text);
      if (app !== 'reroute-web' || !settings || typeof settings !== 'object') return null;
      const valid = Object.entries(PORTABLE).filter(([key, check]) => key in settings && check(settings[key]));
      return valid.length ? valid.map(([key]) => [key, settings[key]]) : null;
    } catch {
      return null;
    }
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
      box-shadow: 0 16px 48px rgba(0, 0, 0, .35); width: 780px; height: 580px; box-sizing: border-box;
      min-width: 340px; min-height: 320px; max-width: 100%; max-height: 100%; resize: both;
      display: grid; grid-template-rows: auto minmax(0, 1fr) auto; grid-template-columns: minmax(0, 1fr); overflow: hidden; }
    .backdrop.compact { align-items: flex-start; justify-content: flex-end; background: rgba(0, 0, 0, .25); }
    .panel.compact { width: 420px; height: 600px; border-radius: 12px; }
    svg.icon { width: 18px; height: 18px; flex: none; }
    svg.logo { width: 26px; height: 26px; flex: none; border-radius: 7px; }
    .brand { display: flex; align-items: center; gap: 10px; }
    @media (prefers-color-scheme: dark) {
      .panel { --bg: #1c1d21; --side: #18191c; --fg: #e8e8ea; --muted: #9a9ba1; --line: #303136; --hover: #2a2b30;
        --accent: #4493f8; --warn: #d29922; --knob: #fff; --track: #44464d; }
    }
    header { display: flex; align-items: center; gap: 14px; padding: 12px 14px 12px 20px; border-bottom: 1px solid var(--line); }
    header strong { font-size: 17px; white-space: nowrap; }
    header strong span { font-size: 13px; font-weight: 400; color: var(--muted); margin-left: 6px; }
    header .tool { border: 0; color: var(--muted); padding: 5px; display: flex; border-radius: 8px; }
    header .tool:hover { background: var(--hover); color: var(--fg); }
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
    nav svg.icon { color: var(--muted); }
    nav button[aria-current="true"] svg.icon { color: var(--accent); }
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
    input[type="text"], textarea { font: inherit; font-size: 13px; color: inherit; background: var(--bg); box-sizing: border-box;
      border: 1px solid var(--line); border-radius: 8px; padding: 6px 8px; width: 100%; margin-top: 6px; }
    textarea { min-height: 130px; resize: vertical; font-family: ui-monospace, Consolas, monospace; }
    input.bad, textarea.bad { border-color: var(--warn); }
    input[hidden], .note[hidden] { display: none; }
    .note { color: var(--warn); }
    .buttons { display: flex; gap: 6px; flex: none; align-items: center; }
    .buttons button { padding: 4px 9px; font-size: 13px; }
    .buttons button:disabled { opacity: .35; cursor: default; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    footer { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-top: 1px solid var(--line); }
    footer .reset { margin-right: auto; }
    button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--line); border-radius: 8px;
      padding: 6px 12px; cursor: pointer; }
    button.primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    button.close, button.reset { border: 0; color: var(--muted); }
    button:focus-visible, select:focus-visible, input:focus-visible, textarea:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
  `;

  // One-column layout: the compact corner panel, and the window on narrow screens.
  const narrow = scope => `
    ${scope} .main { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
    ${scope} header { gap: 8px; padding: 10px; }
    ${scope} nav { display: flex; gap: 2px; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); padding: 4px; }
    ${scope} nav button { flex: 1 0 auto; width: auto; min-width: 48px; flex-direction: column; gap: 3px; margin: 0; padding: 6px 4px;
      font-size: 11px; text-align: center; white-space: nowrap; }
    ${scope} nav .count { display: none; }
    ${scope} nav button[aria-current="true"] { box-shadow: inset 0 -2px var(--accent); }
    ${scope} header strong span { display: none; }
    ${scope} select { width: 46%; }
    ${scope} .content { padding: 4px 14px 12px; }`;
  const STYLES = `${CSS}${narrow('.panel.compact')}\n    @media (max-width: 620px) {${narrow('.panel')}\n    }`;

  // Line icons (24 x 24, stroked with the text color), drawn as SVG elements: no emoji, no HTML strings.
  const ICONS = {
    social: [['path', { d: 'M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z' }]],
    media: [['rect', { x: '3', y: '5', width: '18', height: '14', rx: '3' }], ['path', { d: 'M10 9v6l5-3z' }]],
    reading: [['path', { d: 'M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3z' }],
      ['path', { d: 'M21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z' }]],
    tweaks: [['path', { d: 'M4 7h9M17 7h3M4 17h3M11 17h9' }], ['circle', { cx: '15', cy: '7', r: '2' }],
      ['circle', { cx: '9', cy: '17', r: '2' }]],
    fallback: [['path', { d: 'M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9' }], ['path', { d: 'M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2' }]],
    exceptions: [['circle', { cx: '12', cy: '12', r: '8.5' }], ['path', { d: 'M6.2 6.2l11.6 11.6' }]],
    data: [['path', { d: 'M8 20V5M4.5 8.5L8 5l3.5 3.5M16 4v15M12.5 15.5L16 19l3.5-3.5' }]],
    close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
    window: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2.5' }], ['path', { d: 'M9 4v16' }]],
    compact: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2.5' }], ['rect', { x: '12', y: '7', width: '6', height: '10', rx: '1' }]],
  };
  const SVG = 'http://www.w3.org/2000/svg';
  const draw = ([tag, attributes, children = []]) => {
    const node = document.createElementNS(SVG, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    for (const child of children) node.append(draw(child));
    return node;
  };
  const icon = name => draw(['svg', { class: 'icon', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
  ICONS[name] || []]);
  const logo = () => {
    if (!LOGO.length) return document.createElement('span');
    const [, attributes, children] = LOGO[0];
    return draw(['svg', { ...attributes, class: 'logo', 'aria-hidden': 'true' }, children]);
  };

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

  const style = (root, css = STYLES) => {
    // A constructed stylesheet is not blocked by a page's style-src CSP; a <style> element is the fallback.
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
      root.adoptedStyleSheets = [sheet];
    } catch {
      root.append(h('style', { textContent: css }));
    }
  };

  // ----------------------------------------------------------------- notices
  // A small message in the page's corner, with one button. Returns a function that removes it.
  const TOAST_CSS = `
    :host { all: initial; }
    div { position: fixed; right: 16px; bottom: 16px; z-index: 2147483647; display: flex; align-items: center; gap: 12px;
      max-width: calc(100vw - 32px); box-sizing: border-box; padding: 10px 12px 10px 16px; border-radius: 10px;
      font: 14px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: #1c1d21; color: #e8e8ea; border: 1px solid #44464d; box-shadow: 0 8px 24px rgba(0, 0, 0, .35); }
    button { font: inherit; color: inherit; background: transparent; border: 1px solid #5a5c64; border-radius: 8px;
      padding: 4px 10px; cursor: pointer; white-space: nowrap; }
    button:focus-visible { outline: 2px solid #4493f8; }`;
  let hideToast = () => {};
  const toast = (text, label, onclick, duration = 0) => {
    hideToast();
    const parent = document.documentElement;
    if (!parent) return () => {};
    const box = h('div', { id: 'reroute-web-notice' });
    const hide = () => box.remove();
    hideToast = hide;
    const root = box.attachShadow({ mode: 'open' });
    style(root, TOAST_CSS);
    root.append(h('div', { role: 'status' }, h('span', { textContent: text }),
      h('button', { textContent: label, onclick: () => {
        hide();
        onclick();
      } })));
    parent.append(box);
    if (duration) setTimeout(hide, duration);
    return hide;
  };
  // Quick checks show nothing.
  const NOTICE_DELAY = 400;
  const notice = (url, onCancel) => {
    if (!fallback.notice) return () => {};
    const rule = activeRules.find(candidate => new RegExp(candidate.select, 'i').test(url)
      && new RegExp(candidate.pattern).test(url));
    let hide = () => {};
    const timer = setTimeout(() => {
      hide = toast(`Redirecting to ${groupName(rule && rule.group)}\u2026`, 'Stay here', onCancel);
    }, NOTICE_DELAY);
    return () => {
      clearTimeout(timer);
      hide();
    };
  };

  // -------------------------------------------------------- pause and original
  let engine = null;
  // twitter.com only sends the browser on to x.com.
  const sourceHosts = PLATFORMS.flatMap(platform => platform.hosts.filter(name => name !== 'twitter.com')).flatMap(name => [name, `www.${name}`]);
  const PAUSE = 60 * 60 * 1000;
  const resume = () => {
    GM_setValue('paused', 0);
    location.reload();
  };
  const togglePause = () => {
    if (pausedUntil()) return resume();
    const until = Date.now() + PAUSE;
    GM_setValue('paused', until);
    return toast(`Redirects are paused until ${clock(until)}.`, 'Resume', resume, 6000);
  };
  const openOriginal = () => {
    const url = engine.original(sourceHosts);
    if (url) engine.openOriginal(url);
    else toast('The original of this page is not known.', 'OK', () => {}, 5000);
  };

  let host = null;
  let opener = null;
  const close = () => {
    if (host) host.remove();
    host = null;
    // Back to where the keyboard was on the page.
    if (opener && opener.isConnected && typeof opener.focus === 'function') opener.focus();
    opener = null;
  };

  // A row: name (and an optional note) on the left, its control on the right. `words` feed the search box.
  const settingRow = (tag, title, note, control, words) => {
    const row = h(tag, { className: 'row' },
      h('span', { className: 'text' }, h('span', { textContent: title }), ...(note ? [h('small', { textContent: note })] : [])),
      control);
    return { row, words: [title, note, ...words].join(' ').toLowerCase() };
  };

  // Opens the panel, or brings it back when the page removed it (single-page apps re-render their DOM).
  const open = () => {
    if (host && host.isConnected) return;
    host = null;
    const picked = new Map(choices);
    const tweaks = new Set(tweaksOn);
    const options = { ...fallback };
    const own = JSON.parse(JSON.stringify(instances));
    const backups = JSON.parse(JSON.stringify(order));
    let lines = [...exceptions];
    const refreshers = [];
    const refresh = () => refreshers.forEach(fn => fn());
    const searchable = [];
    const byId = new Map(PLATFORMS.map(platform => [platform.id, platform]));
    const onCount = list => list.filter(platform => picked.get(platform.id)).length;

    // ----------------------------------------------------------------- sites
    const siteRow = platform => {
      const select = h('select', { name: platform.id, 'aria-label': `${platform.title} redirect` },
        h('option', { value: '', textContent: 'Off' }),
        ...(platform.stable ? [h('option', { value: platform.stable.group, textContent: platform.stable.name })] : []),
        ...platform.experimental.map(viewer => h('option', { value: viewer.group, textContent: `${viewer.name} \u26a0` })),
        ...(platform.instance ? [h('option', { value: ownGroup(platform), textContent: 'My instance\u2026' })] : []));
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
      if (platform.instance) {
        const address = h('input', { type: 'text', name: `instance-${platform.id}`, spellcheck: false, autocomplete: 'off',
          'aria-label': `Address of your ${platform.instance.software} instance`,
          placeholder: `Your ${platform.instance.software} instance, e.g. https://example.org`,
          value: (own[platform.id] || {}).url || '' });
        address.addEventListener('input', () => {
          address.className = '';
          if (address.value.trim()) own[platform.id] = { url: address.value.trim(), on: false };
          else delete own[platform.id];
        });
        refreshers.push(() => {
          address.hidden = picked.get(platform.id) !== ownGroup(platform);
        });
        addresses.set(platform.id, address);
        item.row.children[0].append(address);
      }
      searchable.push(item);
      return item.row;
    };
    const addresses = new Map();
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
      id: 'tweaks', title: 'Tweaks', icon: 'tweaks',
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
      const select = h('select', { name: `fallback-${name}`, 'aria-label': title },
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
    const noticeBox = h('input', { type: 'checkbox', className: 'switch', name: 'fallback-notice', role: 'switch' });
    noticeBox.addEventListener('change', () => {
      options.notice = noticeBox.checked;
    });
    refreshers.push(() => {
      noticeBox.checked = options.notice;
    });
    const noticeRow = settingRow('label', 'Show a notice while checking',
      'With a button to stay on the original page', noticeBox, ['fallback', 'cancel']);
    searchable.push(noticeRow);
    // Backups of one site at a time: their order, whether they are used and how the last check went.
    const backupsOf = group => {
      const ids = [...new Set(RULES.filter(rule => rule.group === group).flatMap(rule => rule.providers.slice(1)))];
      const saved = (backups[group] || {}).order || [];
      const place = id => (saved.includes(id) ? saved.indexOf(id) : saved.length);
      return ids.sort((a, b) => place(a) - place(b));
    };
    const health = get('reroute-web:health', {}) || {};
    const statusOf = home => {
      const entry = health[String(home).toLowerCase()];
      if (!entry) return 'Not checked recently';
      const minutes = Math.round((Date.now() - entry.at) / 60000);
      const state = entry.up === true ? 'Up' : entry.up === 'slow' ? 'Slow' : 'Down';
      return `${state}, checked ${minutes < 1 ? 'just now' : `${minutes} min ago`}`;
    };
    const siteSelect = h('select', { name: 'backup-site', 'aria-label': 'Site whose backups to change' });
    const backupList = h('div', { className: 'backups' });
    let backupSite = '';
    const drawBackups = () => {
      const sites = PLATFORMS.filter(platform => backupsOf(picked.get(platform.id)).length);
      if (!sites.some(platform => platform.id === backupSite)) backupSite = sites.length ? sites[0].id : '';
      siteSelect.replaceChildren(...sites.map(platform => h('option', { value: platform.id, textContent: platform.title })));
      siteSelect.value = backupSite;
      if (!backupSite) return backupList.replaceChildren(h('p', { textContent: 'No chosen site has backups.' }));
      const platform = byId.get(backupSite);
      const group = picked.get(backupSite);
      const ids = backupsOf(group);
      const off = new Set((backups[group] || {}).off || []);
      const change = (nextIds, nextOff) => {
        backups[group] = { order: nextIds, off: [...nextOff] };
        drawBackups();
      };
      const swap = (index, by) => {
        const next = [...ids];
        [next[index], next[index + by]] = [next[index + by], next[index]];
        change(next, off);
      };
      const main = platform.providers[group.split(':')[1]];
      return backupList.replaceChildren(
        settingRow('div', main.name, `Main alternative. ${statusOf(main.home)}`, h('span'), []).row,
        ...ids.map((id, index) => {
          const { name, home } = platform.providers[id];
          const use = h('input', { type: 'checkbox', className: 'switch', name: `backup-${id}`, role: 'switch', checked: !off.has(id),
            'aria-label': `Use ${name}` });
          use.addEventListener('change', () => {
            if (use.checked) off.delete(id);
            else off.add(id);
            change(ids, off);
          });
          return settingRow('div', `${index + 1}. ${name}`, statusOf(home), h('span', { className: 'buttons' },
            h('button', { name: `up-${id}`, textContent: '\u2191', 'aria-label': `Move ${name} up`, disabled: index === 0,
              onclick: () => swap(index, -1) }),
            h('button', { name: `down-${id}`, textContent: '\u2193', 'aria-label': `Move ${name} down`,
              disabled: index === ids.length - 1, onclick: () => swap(index, 1) }),
            use), []).row;
        }));
    };
    siteSelect.addEventListener('change', () => {
      backupSite = siteSelect.value;
      drawBackups();
    });
    refreshers.push(drawBackups);
    const backupRow = settingRow('div', 'Backups of', 'Tried in this order when the main alternative is down', siteSelect,
      ['fallback', 'backup', 'order', 'status']);
    searchable.push(backupRow);
    pages.push({
      id: 'fallback', title: 'Fallback', icon: 'fallback', count: () => '',
      content: [
        option('mode', 'When an alternative is down', 'What to try before going back to the original page', MODES),
        option('timeout', 'Wait for an answer', 'How long each alternative may take to answer', TIMEOUTS),
        noticeRow.row,
        h('p', { textContent: 'Before leaving a page, every alternative is checked at once and the first one in order '
          + 'that answers wins. When a page fails after the redirect, the next alternative is tried and, after the '
          + 'last one, the original page.' }),
        backupRow.row, backupList],
    });

    // ------------------------------------------------------------ exceptions
    const list = h('textarea', { name: 'exceptions', spellcheck: false, 'aria-label': 'Addresses that are never redirected',
      placeholder: 'x.com/nasa\nreddit.com/r/python\nyoutube.com/@*' });
    const wrong = h('small', { className: 'note', hidden: true });
    const readLines = () => {
      lines = list.value.split('\n').map(line => line.trim()).filter(Boolean);
      const bad = lines.filter(line => !exceptionPattern(line));
      list.className = bad.length ? 'bad' : '';
      wrong.hidden = !bad.length;
      wrong.textContent = bad.length ? `Not an address: ${bad.join(', ')}` : '';
      return !bad.length;
    };
    list.addEventListener('input', readLines);
    refreshers.push(() => {
      list.value = lines.join('\n');
    });
    const thisPage = (engine && engine.original(sourceHosts)) || location.href;
    const exceptionRow = settingRow('div', 'Never redirect', 'One address per line. An address covers everything under it; '
      + '* stands for one part of a path.', h('span'), ['exceptions', 'exclude', 'allow']);
    exceptionRow.row.children[0].append(list, wrong);
    searchable.push(exceptionRow);
    pages.push({
      id: 'exceptions', title: 'Exceptions', icon: 'exceptions', count: () => (lines.length ? String(lines.length) : ''),
      content: [exceptionRow.row, h('div', { className: 'actions' },
        h('button', { name: 'except-page', textContent: 'Add this page', title: thisPage, onclick: () => {
          const line = thisPage.split(/[?#]/)[0].replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');
          readLines();
          if (!lines.includes(line)) lines.push(line);
          refresh();
          readLines();
        } }))],
    });

    // ----------------------------------------------------- export and import
    const message = h('p', { textContent: '', role: 'status' });
    const load = text => {
      const found = imported(text);
      if (!found) {
        message.textContent = 'That is not a ReRoute Web settings file.';
        return;
      }
      if (!confirm(`Replace your current settings with the ${found.length} groups of settings in this file?`)) return;
      for (const [key, value] of found) GM_setValue(key, value);
      location.reload();
    };
    const file = h('input', { type: 'file', name: 'import-file', accept: '.json,application/json', hidden: true,
      onchange: () => {
        if (file.files && file.files[0]) file.files[0].text().then(load);
      } });
    const dataRow = settingRow('div', 'Move your settings', 'A file with everything in this panel, for another browser or as a copy. '
      + 'Changes not saved yet are not in it.', h('span'), ['export', 'import', 'backup file', 'copy']);
    searchable.push(dataRow);
    pages.push({
      id: 'data', title: 'Export', icon: 'data', count: () => '',
      content: [dataRow.row, h('div', { className: 'actions' },
        h('button', { name: 'export', textContent: 'Export to a file', onclick: () => {
          const url = URL.createObjectURL(new Blob([exported()], { type: 'application/json' }));
          h('a', { href: url, download: 'reroute-web-settings.json' }).click();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
        } }),
        h('button', { name: 'import', textContent: 'Import a file', onclick: () => file.click() }), file), message],
    });

    // ------------------------------------------------- sidebar and sections
    let current = 0;
    const nav = h('nav', { 'aria-label': 'Settings sections' });
    const sections = pages.map((page, index) => {
      const heading = h('h2', { textContent: page.title });
      const section = h('section', { 'aria-label': page.title }, heading, ...page.content);
      const count = h('span', { className: 'count' });
      const button = h('button', { onclick: () => show(index) },
        icon(page.icon), h('span', { className: 'label', textContent: page.title }), count);
      refreshers.push(() => {
        count.textContent = page.count();
      });
      nav.append(button);
      return { section, button };
    });
    const empty = h('p', { className: 'empty', textContent: 'No setting matches.', hidden: true });
    const until = pausedUntil();
    const paused = until ? [h('div', { className: 'row' },
      h('span', { className: 'text', textContent: `Redirects are paused until ${clock(until)}.` }),
      h('button', { name: 'resume', textContent: 'Resume', onclick: resume }))] : [];
    const content = h('div', { className: 'content' }, ...paused, ...sections.map(({ section }) => section), empty);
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

    // Layout ("window" in the middle of the page, or "compact" in the corner) and each layout's size are
    // kept as soon as they change, apart from Save: they are about the panel, not the redirects.
    const view = { layout: 'window', sizes: {}, ...(get('panel', {}) || {}) };
    if (!['window', 'compact'].includes(view.layout)) view.layout = 'window';
    const keepView = () => {
      try {
        GM_setValue('panel', view);
      } catch {
        // The layout then lasts for this page only.
      }
    };
    const layoutButton = h('button', { className: 'tool', name: 'layout' });
    const panel = h('div', { className: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'ReRoute Web settings' },
      h('header', {},
        h('span', { className: 'brand' }, logo(),
          h('strong', { textContent: 'ReRoute Web' }, h('span', { textContent: 'settings' }))),
        search,
        layoutButton,
        h('button', { className: 'tool close', name: 'close', title: 'Close (Esc)', 'aria-label': 'Close', onclick: close }, icon('close'))),
      h('div', { className: 'main' }, nav, content),
      h('footer', {},
        h('button', { className: 'reset', title: 'Main sites on, everything else off', textContent: 'Defaults',
          onclick: () => {
            for (const platform of PLATFORMS) picked.set(platform.id, defaultOf(platform));
            tweaks.clear();
            Object.assign(options, FALLBACK_DEFAULTS);
            for (const group of Object.keys(backups)) delete backups[group];
            refresh();
          } }),
        h('button', { textContent: 'Cancel', onclick: close }),
        h('button', { className: 'primary', textContent: 'Save & reload', onclick: () => {
          const missing = PLATFORMS.find(platform => picked.get(platform.id) === ownGroup(platform)
            && !instanceUrl((own[platform.id] || {}).url));
          if (missing) {
            show(pages.findIndex(page => page.id === SECTIONS.find(section => section.platforms.includes(missing.id)).id));
            const address = addresses.get(missing.id);
            address.className = 'bad';
            address.focus();
          } else if (!readLines()) {
            show(pages.findIndex(page => page.id === 'exceptions'));
            list.focus();
          } else {
            // Addresses typed for a site that uses another alternative are kept only when valid.
            for (const id of Object.keys(own)) if (!instanceUrl(own[id].url)) delete own[id];
            save({ picked, tweaks, options, own, backups, lines });
          }
        } })));
    // Closes on a click outside the panel, but not when a drag that began inside (resizing, selecting
    // text) ends outside it.
    let pressedOutside = false;
    const backdrop = h('div', { className: 'backdrop',
      onpointerdown: event => {
        pressedOutside = event.target === backdrop;
      },
      onclick: event => {
        if (event.target === backdrop && pressedOutside) close();
        pressedOutside = false;
      } }, panel);
    backdrop.addEventListener('keydown', event => {
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab') return;
      // Tab goes round inside the panel, never to the page behind it.
      const stops = [...panel.querySelectorAll('button, select, input, textarea')]
        .filter(node => !node.disabled && node.getClientRects().length > 0);
      const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
      if (event.target !== edge) return;
      event.preventDefault();
      (event.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
    });
    const applyLayout = () => {
      const compact = view.layout === 'compact';
      panel.className = compact ? 'panel compact' : 'panel';
      backdrop.className = compact ? 'backdrop compact' : 'backdrop';
      const size = view.sizes[view.layout] || {};
      panel.style.width = size.width ? `${size.width}px` : '';
      panel.style.height = size.height ? `${size.height}px` : '';
      layoutButton.title = compact ? 'Switch to the window layout' : 'Switch to the compact corner layout';
      layoutButton.setAttribute('aria-label', layoutButton.title);
      layoutButton.replaceChildren(icon(compact ? 'window' : 'compact'));
    };
    layoutButton.addEventListener('click', () => {
      view.layout = view.layout === 'compact' ? 'window' : 'compact';
      keepView();
      applyLayout();
    });
    applyLayout();
    // The panel can be resized from its bottom-right corner; the size is kept per layout.
    if (typeof ResizeObserver === 'function') {
      let timer = 0;
      let first = true;
      new ResizeObserver(() => {
        if (first) {
          first = false;
          return;
        }
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (!host) return;
          view.sizes[view.layout] = { width: Math.round(panel.offsetWidth), height: Math.round(panel.offsetHeight) };
          keepView();
        }, 300);
      }).observe(panel);
    }
    refresh();
    show(0);
    opener = document.activeElement || null;
    host = h('div', { id: 'reroute-web-settings' });
    // The host covers the viewport by itself, so page styles on <body> (transforms, overflow, hidden
    // children) cannot move or hide the panel. Styles set through the CSSOM are allowed by any CSP.
    for (const [name, value] of [['all', 'initial'], ['position', 'fixed'], ['inset', '0'], ['z-index', '2147483647'],
      ['display', 'block'], ['visibility', 'visible'], ['opacity', '1'], ['pointer-events', 'auto']]) {
      host.style.setProperty(name, value, 'important');
    }
    // Keys typed in the panel stay in the panel: YouTube, X and others have single-key shortcuts
    // ("/" moves focus to their own search box, "k" or "f" control the player).
    for (const type of ['keydown', 'keyup', 'keypress']) host.addEventListener(type, event => event.stopPropagation());
    const root = host.attachShadow({ mode: 'open' });
    style(root);
    root.append(backdrop);
    // Outside <body>, which some sites re-render or restyle.
    document.documentElement.append(host);
    search.focus();
  };
  const safeOpen = () => {
    try {
      open();
    } catch (error) {
      console.error('[ReRoute Web] The settings panel could not open:', error);
      if (host) host.remove();
      host = null;
    }
  };

  const enabled = new Set(tweaksOn);
  return {
    skip: url => pausedUntil() > 0 || excepted.some(pattern => pattern.test(url)),
    trusted: ownPlatforms.map(platform => /^https?:\/\/[^/]+/i.exec(instanceUrl(instances[platform.id].url))[0].toLowerCase()),
    notice,
    start: api => {
      engine = api;
      if (typeof GM_registerMenuCommand !== 'function' || typeof GM_setValue !== 'function') return;
      GM_registerMenuCommand('\u2699 Reroute Web settings', safeOpen);
      if (api.onProvider) GM_registerMenuCommand('Open original once', openOriginal);
      GM_registerMenuCommand(pausedUntil() ? 'Resume redirects' : 'Pause redirects for 1 hour', togglePause);
    },
    rules: activeRules,
    tweaks: TWEAKS.filter(tweak => enabled.has(tweak.id)).flatMap(tweak => tweak.rules),
  };
})()
