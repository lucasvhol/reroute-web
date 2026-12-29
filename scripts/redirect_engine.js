// Script port of the AdGuard $urltransform rules generated from config/redirector.toml, shared by the
// userscripts and the uBlock Origin scriptlet. It mirrors AdGuard's documented behaviour, which
// tests/test_rules.py also simulates: a rule is skipped when one of its value-specific exceptions
// matches the original URL, selected rules are chained in lexicographic order, and the result is
// re-matched until it stops changing.
//
// Each rule carries its provider's replacement followed by the provider's fallbacks, which give an
// ordered list of alternatives for the visited page. Before leaving, the script checks every
// alternative's home page at once (the visited URL is not sent) and goes to the first one in order
// that answers, without waiting for slower ones further down the list. Results are cached for a
// while. When every alternative is down, the original page is kept.
//
// Where the userscript manager shares storage across sites (GM_getValue/GM_setValue), the script
// also runs on the alternatives' pages and checks the page it lands on. A server error, a rate limit,
// a missing page or a shutdown notice there sends the user on to the next alternative, and after the
// last one back to the original page, which is then kept.
//
// The all-in-one userscript's settings panel stores the fallback mode under "fallback":
//   all      try every alternative in turn, then the original page (default)
//   primary  only the main alternative, then the original page
//   direct   go to the main alternative without any check (fastest, like the AdGuard lists)
// and how long a check may take (`timeout`, milliseconds).
//
// A page that the browser comes back to within a few seconds of being redirected away is kept, so a
// provider that sends the user straight back (as Telegram does for non-channel previews) cannot
// cause a loop. A page opened from one of its own providers (its referrer) is kept for the same reason.
// A kept page stays kept while the site rewrites its own URL, and a link on a provider's page to the
// original of that same page ("Open on X") opens the original.
//
// The all-in-one userscript also passes tweaks, which rewrite a page to another page of the same site
// (a YouTube Short to its normal video page). They apply first, without any check, and the redirect
// rules then see the rewritten URL. Its settings script also passes hooks (all optional):
//   skip(url)       whether to leave a page alone (paused, or on the user's exceptions list)
//   trusted         origins never checked: the user's own instances
//   notice(url, onCancel)  shows that alternatives are being checked; returns a function that hides it
//   start(api)      called once with { onProvider, original, openOriginal } for the userscript menu
(() => {
  'use strict';
  const SETUP = /*RULES*/[];
  const { rules: RULE_DATA, tweaks: TWEAK_DATA = [], ...HOOKS } = Array.isArray(SETUP) ? { rules: SETUP } : SETUP;
  const skip = HOOKS.skip || (() => false);
  const trusted = HOOKS.trusted || [];
  const notice = HOOKS.notice || (() => () => {});
  const TWEAKS = TWEAK_DATA.map(tweak => ({ pattern: new RegExp(tweak.pattern), replace: tweak.replace }));
  const tweak = url => TWEAKS.reduce((current, rule) => current.replace(rule.pattern, rule.replace), url);
  const RULES = RULE_DATA.map(rule => ({
    select: new RegExp(rule.select, 'i'),
    except: rule.except.map(source => new RegExp(source, 'i')),
    pattern: new RegExp(rule.pattern),
    replace: rule.replace,
  }));
  const UP_TTL = 30 * 60 * 1000;
  const DOWN_TTL = 10 * 60 * 1000;
  // A failed request, a rate limit or a server error is often over a moment later.
  const BRIEF_TTL = 60 * 1000;
  // A provider that missed the time limit is not waited for again until this has passed.
  const SLOW_TTL = 5 * 60 * 1000;
  const STORE = 'reroute-web:health';
  const CHAIN = 'reroute-web:chain';
  const KEEP = 'reroute-web:keep';
  const CHAIN_TTL = 60 * 1000;
  const CHECK_TTL = 5 * 60 * 1000;
  const originOf = url => {
    const match = /^https?:\/\/[^/?#]+/i.exec(String(url));
    return match ? match[0].toLowerCase() : '';
  };
  // ------------------------------------------------------------ rule engine
  // `isDown(origin)` picks the first replacement whose provider is not known to be down.
  const transformOnce = (url, isDown, state) => {
    const selected = RULES.filter(rule =>
      rule.select.test(url) && !rule.except.some(exception => exception.test(url)));
    return selected.reduce((current, rule) => {
      const replacement = rule.replace.find(candidate => !isDown(originOf(candidate)));
      if (replacement === undefined) {
        state.exhausted = true;
        return current;
      }
      if (rule.replace.length > 1) state.failover = true;
      return current.replace(rule.pattern, replacement);
    }, url);
  };
  // Returns { url, failover } for the final URL, or null when nothing applies, the rules loop,
  // or every provider of a matching rule is down.
  const transform = (url, isDown) => {
    const state = { failover: false, exhausted: false };
    const seen = [url];
    for (let i = 0; i < 4; i++) {
      const next = transformOnce(seen[seen.length - 1], isDown, state);
      if (next === seen[seen.length - 1]) {
        if (state.exhausted || next === url || !/^https?:\/\//.test(next)) return null;
        return { url: next, failover: state.failover };
      }
      if (seen.includes(next)) return null;
      seen.push(next);
    }
    return null;
  };
  // --------------------------------------------------------------- storage
  // The manager's storage is shared by every site the script runs on. Without it (uBlock Origin,
  // @grant none) the site's own localStorage is used, and pages are not checked after landing.
  const gmGet = typeof GM_getValue === 'function' ? GM_getValue : null;
  const gmSet = typeof GM_setValue === 'function' ? GM_setValue : null;
  const shared = Boolean(gmGet && gmSet);
  const load = key => {
    try {
      const value = shared ? gmGet(key, null) : JSON.parse(localStorage.getItem(key));
      return value && typeof value === 'object' ? value : null;
    } catch {
      return null;
    }
  };
  const save = (key, value) => {
    try {
      if (shared) gmSet(key, value);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be disabled; the state then lasts for this page only.
    }
  };
  // -------------------------------------------------------------- settings
  const settings = (() => {
    const saved = (gmGet && load('fallback')) || {};
    const timeout = Number(saved.timeout);
    return {
      mode: ['all', 'primary', 'direct'].includes(saved.mode) ? saved.mode : 'all',
      timeout: timeout >= 500 && timeout <= 15000 ? timeout : 2500,
    };
  })();
  // ---------------------------------------------------------- health cache
  // Read again before each use: other tabs write to it, and an in-app page can stay open for hours.
  let health = load(STORE) || {};
  const refreshHealth = () => {
    health = load(STORE) || health;
  };
  const remember = (origin, up, brief = false) => {
    refreshHealth();
    health[origin] = { up, at: Date.now(), ...(brief && { brief }) };
    for (const [key, entry] of Object.entries(health)) {
      if (!entry || Date.now() - entry.at > UP_TTL) delete health[key];
    }
    save(STORE, health);
  };
  const known = (origin, up) => {
    if (trusted.includes(origin)) return up === true;
    const entry = health[origin];
    if (!entry || entry.up !== up) return false;
    const ttl = up === 'slow' ? SLOW_TTL : up ? UP_TTL : entry.brief ? BRIEF_TTL : DOWN_TTL;
    return Date.now() - entry.at < ttl;
  };
  const isDown = origin => known(origin, false);
  // ----------------------------------------------------------------- probe
  // A userscript manager's cross-origin request sees the status code. Elsewhere a no-cors fetch
  // only tells whether the server answered. A request blocked by the page's Content Security
  // Policy says nothing about the provider, so it counts as up.
  const gmRequest = (() => {
    if (typeof GM !== 'undefined' && GM && typeof GM.xmlHttpRequest === 'function') return GM.xmlHttpRequest;
    if (typeof GM_xmlhttpRequest === 'function') return GM_xmlhttpRequest;
    return null;
  })();
  const canFetch = typeof fetch === 'function' && typeof AbortController === 'function';
  const blockedByPolicy = new Set();
  if (!gmRequest && canFetch && typeof document !== 'undefined') {
    document.addEventListener('securitypolicyviolation', event => {
      blockedByPolicy.add(originOf(event.blockedURI));
    }, true);
  }
  // Resolves true (up), false (down), 'failed' (down, maybe only for a moment) or 'slow' (no answer in
  // time). A slow provider is not cached as down: busy instances such as Xitter often answer a moment later.
  // It is remembered as slow, so the next pages do not wait for it again when a faster one is up.
  const downStatus = status => status >= 500 || [404, 410, 429, 451].includes(status);
  const briefStatus = status => status >= 500 || status === 429;
  // Cloudflare answers with this header when it wants to check the browser. The provider behind it
  // works, and the browser passes the check once the page is opened, whatever the status code says.
  const isChallenge = response => /^cf-mitigated:\s*challenge/im.test(response.responseHeaders || '');
  const probe = url => new Promise(resolve => {
    let settled = false;
    const done = up => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(up);
    };
    const timer = setTimeout(() => done('slow'), settings.timeout);
    if (gmRequest) {
      gmRequest({
        method: 'HEAD',
        url,
        anonymous: true,
        timeout: settings.timeout,
        onload: response => {
          if (isChallenge(response)) return done(true);
          if (!response.status || briefStatus(response.status)) return done('failed');
          done(!downStatus(response.status));
        },
        onerror: () => done('failed'),
        ontimeout: () => done('slow'),
      });
      return;
    }
    const controller = new AbortController();
    setTimeout(() => controller.abort(), settings.timeout);
    fetch(url, { method: 'HEAD', mode: 'no-cors', credentials: 'omit', cache: 'no-store', signal: controller.signal })
      .then(() => done(true), () => setTimeout(() => {
        if (controller.signal.aborted) done('slow');
        else done(blockedByPolicy.has(originOf(url)) || 'failed');
      }, 50));
  });
  const canProbe = Boolean(gmRequest) || canFetch;
  // ---------------------------------------------------------- alternatives
  // The alternatives for a page, in order: the main provider's URL, then each fallback's. A rule
  // whose provider has no fallback for this route yields a single alternative.
  const alternativesOf = href => {
    const list = [];
    const skip = new Set();
    for (;;) {
      const result = transform(href, origin => skip.has(origin));
      if (!result || skip.has(originOf(result.url))) break;
      list.push(result.url);
      if (!result.failover || settings.mode !== 'all') break;
      skip.add(originOf(result.url));
    }
    return list;
  };
  // Resolves with the alternatives to use: the first one whose provider answers, then those still to
  // try. The list is empty when every provider is down. Every unknown provider is checked at the same
  // time, and the answer comes as soon as the ones before it failed.
  // When none answers in time but some were only slow, the first slow one is used: the landing check
  // moves on from it if it really is broken. A slow one that was passed over comes next in line, so a
  // preferred provider is still tried when the faster one turns out to be broken.
  const firstUp = urls => new Promise(resolve => {
    const state = urls.map(url => {
      const origin = originOf(url);
      if (known(origin, true)) return true;
      if (known(origin, 'slow')) return 'slow';
      return isDown(origin) ? false : null;
    });
    let finished = false;
    const pick = index => {
      const passedOver = urls.filter((url, i) => i < index && state[i] === 'slow');
      return index < 0 ? [] : [urls[index], ...passedOver, ...urls.slice(index + 1)];
    };
    const decide = () => {
      if (finished) return;
      for (let i = 0; i < state.length; i++) {
        if (state[i] === null) return;
        if (state[i] === true) {
          finished = true;
          return resolve(pick(i));
        }
      }
      finished = true;
      resolve(pick(state.indexOf('slow')));
    };
    // Alternatives after the first one known to be up are never needed.
    const needed = state.indexOf(true) < 0 ? state.length : state.indexOf(true);
    const pending = new Map();
    state.forEach((value, i) => {
      if (value !== null || i >= needed) return;
      const origin = originOf(urls[i]);
      if (!pending.has(origin)) {
        pending.set(origin, probe(`${origin}/`).then(up => {
          if (up === 'slow') {
            remember(origin, 'slow');
            return up;
          }
          remember(origin, up === true, up === 'failed');
          return up === true;
        }));
      }
      pending.get(origin).then(up => {
        state[i] = up;
        decide();
      });
    });
    decide();
  });
  // Calls `navigate(target, rest, original)` with the first alternative that answers, the ones after
  // it and the page to come back to. When none answers, a tweaked page goes to `local(page)`, and an
  // untweaked one calls `stay()`. The user can stop a check that takes long, which calls `cancel()`.
  const resolveTarget = (href, navigate, stay, local = stay, cancel = stay) => {
    refreshHealth();
    const tweaked = tweak(href);
    const fallBack = tweaked === href ? stay : () => local(tweaked);
    const urls = alternativesOf(tweaked);
    if (!urls.length) return fallBack();
    if (urls.length === 1 || settings.mode === 'direct' || !canProbe) {
      return isDown(originOf(urls[0])) && settings.mode !== 'direct' ? fallBack() : navigate(urls[0], urls.slice(1), tweaked);
    }
    let cancelled = false;
    const hide = notice(tweaked, () => {
      cancelled = true;
      cancel();
    });
    firstUp(urls).then(([first, ...rest]) => {
      hide();
      if (cancelled) return;
      if (first) navigate(first, rest, tweaked);
      else fallBack();
    });
  };
  // Whether a page is tweaked or redirected.
  const wants = url => {
    if (skip(url)) return false;
    const tweaked = tweak(url);
    return tweaked !== url || Boolean(transform(tweaked, () => false));
  };
  // ------------------------------------------------------- landing checks
  // Before leaving, the original page and the alternatives still to try are stored under the target
  // URL. The page that loads there looks itself up: by URL, else by origin, else (after a provider
  // such as Fastside forwarded to an instance) by the referrer, which is still the page that left.
  const follow = shared && settings.mode !== 'direct';
  const chains = () => {
    const all = load(CHAIN) || {};
    for (const [key, entry] of Object.entries(all)) {
      if (!entry || Date.now() - entry.at > (entry.ttl || CHAIN_TTL)) delete all[key];
    }
    return all;
  };
  const startChain = (original, target, rest, from = original, ttl = CHAIN_TTL) => {
    if (!follow) return;
    const all = chains();
    all[target] = { original, from, rest, at: Date.now(), ttl };
    save(CHAIN, all);
  };
  const findChain = href => {
    const all = chains();
    if (all[href]) return [href, all[href]];
    const newest = test => Object.entries(all).filter(test).sort((a, b) => b[1].at - a[1].at)[0] || null;
    const referrer = originOf(typeof document !== 'undefined' ? document.referrer : '');
    return newest(([target]) => originOf(target) === originOf(href))
      || (referrer ? newest(([, entry]) => originOf(entry.from) === referrer) : null);
  };
  const endChain = key => {
    const all = chains();
    delete all[key];
    save(CHAIN, all);
  };
  // An error page is short and says so in its text or title. Longer pages are content, which may
  // well mention "server error" without being one.
  const ERROR_TEXT = new RegExp([
    'server error', 'internal error', 'try again later', 'too many requests', 'rate.?limit', 'bad gateway',
    'service unavailable', 'gateway time.?out', 'temporarily unavailable', 'something went wrong',
    'page not found', 'not found', 'instance (?:is )?(?:down|unavailable)', 'error 5\\d\\d',
    'service (?:is )?(?:suspended|discontinued|shut ?down)', 'unavailable for legal reasons',
  ].join('|'), 'i');
  // A notice that the whole service is offline for legal reasons, such as nitter.net's since the X Corp.
  // letters, is served in place of every page and can be longer than an error page. Posts and articles
  // discuss the same subject, so it only counts on a page without the parts every working viewer has.
  const NOTICE_TEXT = /cease[\s-]+and[\s-]+desist|permanent\s+takedown/i;
  const VIEWER_PARTS = 'nav, form, input, article, video';
  const statusOf = () => {
    try {
      const entry = performance.getEntriesByType('navigation')[0];
      return (entry && entry.responseStatus) || 0;
    } catch {
      return 0;
    }
  };
  const failedStatus = downStatus;
  const bodyText = () => (document.body ? document.body.innerText || document.body.textContent || '' : '').trim();
  const isShutdownNotice = () => {
    const body = bodyText();
    return body.length < 5000 && NOTICE_TEXT.test(body) && !document.querySelector(VIEWER_PARTS);
  };
  const looksBroken = () => {
    if (failedStatus(statusOf()) || isShutdownNotice()) return true;
    const body = bodyText();
    if (body.length < 3000 && ERROR_TEXT.test(document.title || '')) return true;
    return body.length < 600 && ERROR_TEXT.test(body);
  };
  // Cloudflare's check page, which reloads the provider's page once the browser passes. Ordinary pages
  // can carry Cloudflare scripts too, but only the check page sets these options.
  const isBotCheck = () => [...(document.scripts || [])].some(script => script.textContent.includes('_cf_chl_opt'));
  // What a page redirects to, checks aside. Two URLs of one page (twitter.com and x.com, with or without
  // tracking parameters) lead to the same place.
  const destinationOf = url => {
    const tweaked = tweak(url);
    const result = transform(tweaked, () => false);
    return result ? result.url : tweaked;
  };
  const withoutQuery = url => String(url).split(/[?#]/)[0];
  const samePage = (a, b) => a === b || destinationOf(a) === destinationOf(b);
  const markKeep = url => save(KEEP, { url, at: Date.now() });
  const kept = url => {
    const keep = load(KEEP);
    if (!keep || !keep.url || Date.now() - keep.at > CHAIN_TTL || !samePage(keep.url, url)) return false;
    save(KEEP, {});
    return true;
  };
  // Moves on from a broken alternative: to the next one whose provider is not known to be down,
  // else back to the original page.
  const moveOn = (key, entry) => {
    const status = statusOf();
    if (briefStatus(status)) remember(originOf(location.href), false, true);
    else if (status === 451 || isShutdownNotice()) remember(originOf(location.href), false);
    const rest = entry.rest.filter(url => !isDown(originOf(url)));
    endChain(key);
    if (rest.length) {
      startChain(entry.original, rest[0], rest.slice(1), location.href);
      location.replace(rest[0]);
    } else {
      markKeep(entry.original);
      location.replace(entry.original);
    }
  };
  // The original of the page a redirect landed on, kept in the tab for the menu's "Open original once".
  const ORIGINAL = 'reroute-web:original';
  const rememberOriginal = (key, original) => {
    if (!HOOKS.start) return;
    try {
      // A search box viewer changes its address as it goes, so there the site alone has to match.
      const anywhere = key.includes('#reroute=');
      sessionStorage.setItem(ORIGINAL, JSON.stringify({ page: withoutQuery(location.href), original, anywhere }));
    } catch {
      // No sessionStorage: the original is then worked out from the address, where that is possible.
    }
  };
  const checkLanding = () => {
    if (!follow || typeof document === 'undefined') return;
    const found = findChain(location.href);
    if (!found) return;
    const [key, entry] = found;
    // The status code is known before the page renders; the page text once it has. A 429 or 503 can
    // also be a bot check, which only the page itself tells.
    const status = statusOf();
    if (failedStatus(status) && status !== 429 && status !== 503) return moveOn(key, entry);
    let done = false;
    const inspect = final => {
      if (done) return;
      if (isBotCheck()) {
        // Leave the page to the user, and keep the chain for the page that loads after the check.
        done = true;
        endChain(key);
        startChain(entry.original, key, entry.rest, entry.from, CHECK_TTL);
        rememberOriginal(key, entry.original);
        return;
      }
      if (looksBroken()) {
        done = true;
        moveOn(key, entry);
      } else if (final) {
        done = true;
        remember(originOf(location.href), true);
        rememberOriginal(key, entry.original);
        endChain(key);
      }
    };
    if (document.readyState === 'complete') return inspect(true);
    document.addEventListener('DOMContentLoaded', () => inspect(false), { once: true });
    window.addEventListener('load', () => setTimeout(() => inspect(true), 500), { once: true });
  };
  // ------------------------------------------------------------ loop guard
  // The last redirect is kept per tab and site in sessionStorage.
  const LAST = 'reroute-web:last';
  const LOOP_WINDOW = 15 * 1000;
  const markLeaving = from => {
    try {
      sessionStorage.setItem(LAST, JSON.stringify({ from, at: Date.now() }));
    } catch {
      // No sessionStorage: no loop guard, as before.
    }
  };
  const cameBack = url => {
    try {
      const last = JSON.parse(sessionStorage.getItem(LAST));
      return Boolean(last) && last.from === url && Date.now() - last.at < LOOP_WINDOW;
    } catch {
      return false;
    }
  };
  // A page opened from one of its own providers is kept: a "view original" link on the provider,
  // or a provider or another extension sending the user back, would otherwise loop. The loop guard
  // above cannot see this when the way back lands on another host or comes after its time window.
  const fromProvider = url => {
    const referrer = originOf(typeof document !== 'undefined' ? document.referrer : '');
    return Boolean(referrer) && RULES.some(rule => rule.select.test(url)
      && !rule.except.some(exception => exception.test(url))
      && rule.replace.some(candidate => originOf(candidate) === referrer));
  };
  // Whether `url` is the original of the provider's page at `here`: the "Open on X" link of a profile
  // on Xitter, but not a link to another post, which is redirected like any other. Query parameters
  // the provider adds are ignored; those that name the page (?v=) have to match. A search box viewer's
  // address does not tell which page it shows, so there every link to its own site is an original.
  const isOriginalOf = (url, here) => {
    if (originOf(url) === originOf(here)) return false;
    const plain = address => withoutQuery(address).replace(/\/+$/, '').toLowerCase();
    const query = address => (String(address).split('#')[0].split('?')[1] || '').split('&').filter(Boolean);
    return RULES.some(rule => rule.select.test(url) && !rule.except.some(exception => exception.test(url))
      && rule.replace.some(replacement => {
        const target = url.replace(rule.pattern, replacement);
        if (originOf(target) !== originOf(here)) return false;
        if (target.includes('#reroute=')) return true;
        const present = query(here);
        return plain(target) === plain(here) && query(target).every(part => present.includes(part));
      }));
  };
  // ------------------------------------------------------------ navigation
  // The original page this document stays on: kept on purpose, or still waiting for the checks. Sites
  // call history.replaceState for the page they are already on, which must not redirect it again.
  let held = null;
  const isHeld = (url, replacing = false) => held !== null
    && (samePage(held, url) || (replacing && withoutQuery(held) === withoutQuery(url)));
  // Page load: leave before the page renders.
  const leave = (target, rest, original = location.href) => {
    markLeaving(location.href);
    startChain(original, target, rest);
    location.replace(target);
  };
  // UnYouTube Experience offers the same YouTube rewrites (Shorts, Home). The first script to rewrite
  // a page leaves a note in the tab's sessionStorage, and the other then does not navigate again.
  // Both scripts share this key and format. The note only counts for this page load and target.
  const CLAIM = 'userscripts:redirect';
  const CLAIM_TTL = 1500;
  const claim = target => {
    try {
      const page = performance.timeOrigin;
      const last = JSON.parse(sessionStorage.getItem(CLAIM));
      if (last && last.target === target && last.page === page && Date.now() - last.at < CLAIM_TTL) return false;
      sessionStorage.setItem(CLAIM, JSON.stringify({ target, page, at: Date.now() }));
    } catch {
      // No sessionStorage: both scripts may navigate, to the same page.
    }
    return true;
  };
  const rewrite = target => {
    if (claim(target)) location.replace(target);
  };
  if (wants(location.href)) {
    const start = location.href;
    held = start;
    if (!kept(start) && !cameBack(start) && !fromProvider(tweak(start))) {
      // The user can move on inside the site while the checks run; that page is then handled on its own.
      const stillHere = go => (...args) => {
        if (isHeld(location.href, true)) go(...args);
      };
      resolveTarget(start, stillHere(leave), () => {}, stillHere(rewrite));
    }
  } else {
    checkLanding();
  }
  // In-app navigation (X, Instagram, TikTok, Reddit and YouTube are single-page apps). AdGuard
  // only sees page loads, so this goes further than the filter lists on purpose.
  const check = () => {
    if (!wants(location.href)) held = null;
    else if (!isHeld(location.href)) {
      held = location.href;
      resolveTarget(location.href, leave, () => {}, rewrite);
    }
  };
  const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const navigation = window.navigation || page.navigation;
  const pageHistory = page.history || history;
  // The userscript menu: what page this one stands for, and a way back to it for one visit.
  let passing = null; // the original the user asked for, let through by the navigation listener
  if (HOOKS.start) {
    const originalOf = (here, candidates) => {
      try {
        const last = JSON.parse(sessionStorage.getItem(ORIGINAL));
        if (last && (last.anywhere || last.page === withoutQuery(here))) return last.original;
      } catch {
        // Nothing remembered for this tab.
      }
      // Most viewers keep the site's own paths, so the same path there is tried.
      const path = here.slice(originOf(here).length);
      return candidates.map(host => `https://${host}${path}`).find(url => isOriginalOf(url, here)) || null;
    };
    HOOKS.start({
      onProvider: RULES.some(rule => rule.replace.some(url => originOf(url) === originOf(location.href)))
        && !RULES.some(rule => rule.select.test(location.href)),
      original: candidates => originalOf(location.href, candidates),
      openOriginal: url => {
        passing = url;
        markKeep(url);
        location.assign(url);
      },
    });
  }
  // Links to the original of a provider's page, in a new tab too: the page that opens is kept.
  if (shared && typeof document !== 'undefined') {
    const keepOriginal = event => {
      const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      const link = path.find(node => node && node.tagName === 'A' && node.href);
      if (link && isOriginalOf(String(link.href), location.href)) markKeep(String(link.href));
    };
    document.addEventListener('click', keepOriginal, true);
    document.addEventListener('auxclick', keepOriginal, true);
  }
  if (navigation && typeof navigation.addEventListener === 'function') {
    // Navigation API: works from an isolated content-script world too.
    let keep = null; // a destination whose providers are all down, let through once
    navigation.addEventListener('navigate', event => {
      if (!event.cancelable || event.hashChange || event.downloadRequest !== null) return;
      const destination = event.destination.url;
      if (destination === passing) return;
      if (destination === keep) {
        keep = null;
        return;
      }
      if (!wants(destination) || isHeld(destination, event.navigationType === 'replace')) return;
      if (isOriginalOf(destination, location.href)) {
        markKeep(destination);
        return;
      }
      event.preventDefault();
      resolveTarget(destination, (target, rest, original) => {
        markLeaving(destination);
        startChain(original, target, rest);
        location.assign(target);
      }, () => {
        keep = destination;
        location.assign(destination);
      }, target => {
        if (claim(target)) location.assign(target);
      }, () => {
        markKeep(destination);
        keep = destination;
        location.assign(destination);
      });
    });
    navigation.addEventListener('navigatesuccess', check);
  } else {
    // Older browsers: patch the page's history, reachable with @grant none or through unsafeWindow.
    for (const method of ['pushState', 'replaceState']) {
      const native = pageHistory[method];
      if (typeof native !== 'function') continue;
      pageHistory[method] = function (...args) {
        const result = native.apply(this, args);
        check();
        return result;
      };
    }
    page.addEventListener('popstate', check);
  }
})();
