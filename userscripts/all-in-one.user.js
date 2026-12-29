// ==UserScript==
// @name         ReRoute Web
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.7.0.10900
// @description  Redirects X / Twitter to Xitter; Instagram to Imginn; TikTok to ExportTok; Reddit to Old Reddit; News articles to archive.today (.is). Backups: Nitter (catsarch.com), Nitter (privacyredirect.com), Nitter via Fastside, KittyGram via Fastside, Urlebird, archive.today (.ph), archive.today (.li), archive.today (.md). Choose providers, experimental viewers and site tweaks in Reroute Web settings (userscript menu).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/all-in-one.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/all-in-one.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @inject-into  auto
// @match        *://*.twitter.com/*
// @match        *://*.x.com/*
// @match        *://*.instagram.com/*
// @match        *://*.tiktok.com/*
// @match        *://*.reddit.com/*
// @match        *://*.folha.uol.com.br/*
// @match        *://*.oglobo.globo.com/*
// @match        *://*.valor.globo.com/*
// @match        *://*.nytimes.com/*
// @match        *://*.bloomberg.com/*
// @match        *://*.ft.com/*
// @match        *://*.economist.com/*
// @match        *://*.wired.com/*
// @match        *://*.theatlantic.com/*
// @match        *://*.scientificamerican.com/*
// @match        *://*.hbr.org/*
// @match        *://*.washingtonpost.com/*
// @match        *://*.telegraph.co.uk/*
// @match        *://*.fortune.com/*
// @match        *://*.facebook.com/*
// @match        *://*.pinterest.com/*
// @match        *://*.pinterest.co.uk/*
// @match        *://*.pinterest.ca/*
// @match        *://*.pinterest.com.au/*
// @match        *://*.pinterest.de/*
// @match        *://*.pinterest.fr/*
// @match        *://*.pinterest.es/*
// @match        *://*.pinterest.it/*
// @match        *://*.pinterest.pt/*
// @match        *://*.pinterest.com.mx/*
// @match        *://*.pinterest.jp/*
// @match        *://*.tumblr.com/*
// @match        *://*.youtube.com/*
// @match        *://*.youtu.be/*
// @match        *://*.twitch.tv/*
// @match        *://*.bsky.app/*
// @match        *://*.t.me/*
// @match        *://*.telegram.me/*
// @match        *://*.imgur.com/*
// @match        *://*.quora.com/*
// @match        *://*.medium.com/*
// @match        *://*.fandom.com/*
// @match        *://*.genius.com/*
// @match        *://*.goodreads.com/*
// @match        *://*.pixiv.net/*
// @match        *://*.tenor.com/*
// @match        *://*.anonyig.com/*
// @match        *://*.bskyviewer.app/*
// @match        *://*.einzzcookie.org/*
// @match        *://*.peekprofile.com/*
// @match        *://*.peekvoya.com/*
// @match        *://*.tikvib.com/*
// @match        *://*.xtwitterviewer.com/*
// @match        *://*.redlib.catsarch.com/*
// @match        *://*.redlib.reallyaweso.me/*
// @match        *://*.redlib.r4fo.com/*
// @match        *://*.redlib.cow.rip/*
// @match        *://*.redlib.nadeko.net/*
// @match        *://*.redlib.privadency.com/*
// @match        *://*.redlib.tiekoetter.com/*
// @match        *://*.redlib.hbubli.cc/*
// @match        *://*.redlib.utilibre.org/*
// @match        *://*.reddit.jeremyh.xyz/*
// @match        *://*.fastsi.de/*
// @match        *://*.antifandom.com/*
// @match        *://*.md.vern.cc/*
// @match        *://*.pb.bloat.cat/*
// @match        *://*.qr.vern.cc/*
// @match        *://*.pinterest.bunk.im/*
// @match        *://*.pinterest.fsky.io/*
// @match        *://*.pinless.nadeko.net/*
// @match        *://*.pinless.pussthecat.org/*
// @match        *://*.witchsky.app/*
// @match        *://*.skyview.social/*
// @match        *://*.dumb.artemislena.eu/*
// @match        *://*.pixivfe.exozy.me/*
// @match        *://*.sp.vern.cc/*
// @match        *://*.inv.nadeko.net/*
// @match        *://*.invidious.nerdvpn.de/*
// @match        *://*.yt.chocolatemoo53.com/*
// @match        *://*.invidious.tiekoetter.com/*
// @match        *://*.biblioreads.eu.org/*
// @match        *://*.imgur.artemislena.eu/*
// @match        *://*.imginn.com/*
// @match        *://*.dumpor.io/*
// @match        *://*.kg.meowing.de/*
// @match        *://*.exporttok.com/*
// @match        *://*.urlebird.com/*
// @match        *://*.twineo.drgns.space/*
// @match        *://*.twstalker.com/*
// @match        *://*.nitter.catsarch.com/*
// @match        *://*.nitter.privacyredirect.com/*
// @match        *://*.sotwe.com/*
// @match        *://*.xitter.cf/*
// @match        *://*.archive.is/*
// @match        *://*.archive.ph/*
// @match        *://*.archive.li/*
// @match        *://*.archive.md/*
// @connect      old.reddit.com
// @connect      redlib.catsarch.com
// @connect      redlib.reallyaweso.me
// @connect      redlib.r4fo.com
// @connect      redlib.cow.rip
// @connect      redlib.nadeko.net
// @connect      redlib.privadency.com
// @connect      redlib.tiekoetter.com
// @connect      redlib.hbubli.cc
// @connect      redlib.utilibre.org
// @connect      reddit.jeremyh.xyz
// @connect      fastsi.de
// @connect      antifandom.com
// @connect      md.vern.cc
// @connect      pb.bloat.cat
// @connect      qr.vern.cc
// @connect      pinterest.bunk.im
// @connect      pinterest.fsky.io
// @connect      pinless.nadeko.net
// @connect      pinless.pussthecat.org
// @connect      bskyviewer.app
// @connect      witchsky.app
// @connect      skyview.social
// @connect      dumb.artemislena.eu
// @connect      pixivfe.exozy.me
// @connect      t.me
// @connect      sp.vern.cc
// @connect      inv.nadeko.net
// @connect      invidious.nerdvpn.de
// @connect      yt.chocolatemoo53.com
// @connect      invidious.tiekoetter.com
// @connect      biblioreads.eu.org
// @connect      imgur.artemislena.eu
// @connect      anonyig.com
// @connect      imginn.com
// @connect      dumpor.io
// @connect      kg.meowing.de
// @connect      einzzcookie.org
// @connect      exporttok.com
// @connect      urlebird.com
// @connect      www.tikvib.com
// @connect      peekprofile.com
// @connect      twineo.drgns.space
// @connect      peekvoya.com
// @connect      twstalker.com
// @connect      nitter.catsarch.com
// @connect      nitter.privacyredirect.com
// @connect      www.sotwe.com
// @connect      xitter.cf
// @connect      xtwitterviewer.com
// @connect      archive.is
// @connect      archive.ph
// @connect      archive.li
// @connect      archive.md
// ==/UserScript==

// Generated by scripts/generate_filters.py from config/redirector.toml (all-in-one) and config/experimental.toml. Do not edit.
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
  const SETUP = (() => {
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
  const RULES = [
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "except": [
   "^https?://([^/]+\\.)?reddit\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/answers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeals([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/auth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/avatar([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/chat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/coins([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/community\\-points([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/gallery([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mail([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/media([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/message/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mod([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/poll([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/rpan([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/talk([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/v1([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/vault([^\\w.%-]|$)",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(r|u|user)/[A-Za-z0-9_-]+/s/[^/?#]+/?([?#].*)?$",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "replace": [
   "https://old.reddit.com/$3"
  ],
  "providers": [
   "old"
  ],
  "group": "reddit:old"
 },
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "except": [
   "^https?://([^/]+\\.)?reddit\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/answers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/appeals([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/auth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/avatar([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/chat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/coins([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/community\\-points([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/gallery([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mail([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/media([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/message/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/mod([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/poll([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/rpan([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/talk([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/v1([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?reddit\\.com/vault([^\\w.%-]|$)",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(r|u|user)/[A-Za-z0-9_-]+/s/[^/?#]+/?([?#].*)?$",
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/(.*)$",
  "replace": [
   "https://redlib.catsarch.com/$3",
   "https://redlib.reallyaweso.me/$3",
   "https://redlib.r4fo.com/$3",
   "https://redlib.cow.rip/$3",
   "https://redlib.nadeko.net/$3",
   "https://redlib.privadency.com/$3",
   "https://redlib.tiekoetter.com/$3",
   "https://redlib.hbubli.cc/$3",
   "https://redlib.utilibre.org/$3",
   "https://reddit.jeremyh.xyz/$3"
  ],
  "providers": [
   "redlib-catsarch",
   "redlib-reallyawesome",
   "redlib-r4fo",
   "redlib-cowrip",
   "redlib-nadeko",
   "redlib-privadency",
   "redlib-tiekoetter",
   "redlib-hbubli",
   "redlib-utilibre",
   "redlib-jeremyh"
  ],
  "group": "reddit:redlib-catsarch"
 },
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "except": [
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "replace": [
   "https://old.reddit.com/comments/$3"
  ],
  "providers": [
   "old"
  ],
  "group": "reddit:old"
 },
 {
  "select": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "except": [
   "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/[^#]*[?&]new_reddit=true([&#].*)?$"
  ],
  "pattern": "^https?://((www|new|np|m|amp|i|sh)\\.)?reddit\\.com/gallery/([A-Za-z0-9]+)/?([?#].*)?$",
  "replace": [
   "https://redlib.catsarch.com/comments/$3",
   "https://redlib.reallyaweso.me/comments/$3",
   "https://redlib.r4fo.com/comments/$3",
   "https://redlib.cow.rip/comments/$3",
   "https://redlib.nadeko.net/comments/$3",
   "https://redlib.privadency.com/comments/$3",
   "https://redlib.tiekoetter.com/comments/$3",
   "https://redlib.hbubli.cc/comments/$3",
   "https://redlib.utilibre.org/comments/$3",
   "https://reddit.jeremyh.xyz/comments/$3"
  ],
  "providers": [
   "redlib-catsarch",
   "redlib-reallyawesome",
   "redlib-r4fo",
   "redlib-cowrip",
   "redlib-nadeko",
   "redlib-privadency",
   "redlib-tiekoetter",
   "redlib-hbubli",
   "redlib-utilibre",
   "redlib-jeremyh"
  ],
  "group": "reddit:redlib-catsarch"
 },
 {
  "select": "^https?://([a-z0-9-]+)\\.fandom\\.com/wiki/([^?#]+)([?#].*)?$",
  "except": [
   "^https?://(www|community|auth|about|services|static|vignette|support)\\.fandom\\.com/"
  ],
  "pattern": "^https?://([a-z0-9-]+)\\.fandom\\.com/wiki/([^?#]+)([?#].*)?$",
  "replace": [
   "https://fastsi.de/breezewiki/$1/wiki/$2",
   "https://antifandom.com/$1/wiki/$2"
  ],
  "providers": [
   "fastside",
   "antifandom"
  ],
  "group": "fandom:fastside"
 },
 {
  "select": "^https?://([a-z0-9-]+)\\.medium\\.com/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "except": [
   "^https?://(www|link|api|help|policy|glyph|miro|cdn-images-[0-9]+|cdn-static-[0-9]+)\\.medium\\.com/"
  ],
  "pattern": "^https?://([a-z0-9-]+)\\.medium\\.com/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/scribe/@$1/$2$3",
   "https://md.vern.cc/@$1/$2$3"
  ],
  "providers": [
   "fastside",
   "libmedium-vern"
  ],
  "group": "medium:fastside"
 },
 {
  "select": "^https?://([a-z0-9-]+)\\.tumblr\\.com/(post/([0-9]+(/[A-Za-z0-9-]*)?))?/?([?#].*)?$",
  "except": [
   "^https?://(www|api|assets|static|media|help|embed|safe|px|href|platform)\\.tumblr\\.com/"
  ],
  "pattern": "^https?://([a-z0-9-]+)\\.tumblr\\.com/(post/([0-9]+(/[A-Za-z0-9-]*)?))?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/priviblur/$1/$3",
   "https://pb.bloat.cat/$1/$3"
  ],
  "providers": [
   "fastside",
   "priviblur-bloat"
  ],
  "group": "tumblr:fastside"
 },
 {
  "select": "^https?://([a-z]{2})\\.quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2})\\.quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2?lang=$1",
   "https://qr.vern.cc/$2?lang=$1"
  ],
  "providers": [
   "fastside",
   "quetre-vern"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://([a-z]{2})\\.quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2})\\.quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2/$3?lang=$1",
   "https://qr.vern.cc/$2/$3?lang=$1"
  ],
  "providers": [
   "fastside",
   "quetre-vern"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.ca/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.ca/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.ca/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.co\\.uk/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.co\\.uk/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.au/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.au/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com\\.mx/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com\\.mx/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.com/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.com/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.com/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.de/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.de/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.de/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.es/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.es/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.es/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.fr/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.fr/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.fr/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.it/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.it/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.it/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.jp/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.jp/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.jp/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?pinterest\\.pt/_([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/analytics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/categories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/convert([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/discover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/edit([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/homefeed([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/ideas([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/idea\\-pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/invite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/news_hub([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/offsite([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/password([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/pin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/pin\\-builder([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/resource([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/secure([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/shopping([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/today([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?pinterest\\.pt/videos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/([A-Za-z0-9_]{3,30})(/([A-Za-z0-9_-]+))?/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/$2/$4",
   "https://pinterest.fsky.io/$2/$4",
   "https://pinless.nadeko.net/$2/$4",
   "https://pinless.pussthecat.org/$2/$4"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://([a-z]{2}\\.|www\\.)?pinterest\\.pt/pin/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://pinterest.bunk.im/pin/$2",
   "https://pinterest.fsky.io/pin/$2",
   "https://pinless.nadeko.net/pin/$2",
   "https://pinless.pussthecat.org/pin/$2"
  ],
  "providers": [
   "pinless",
   "pinless-fsky",
   "pinless-nadeko",
   "pinless-ptc"
  ],
  "group": "pinterest:pinless"
 },
 {
  "select": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "replace": [
   "https://bskyviewer.app/#reroute=https://bsky.app/profile/$2",
   "https://witchsky.app/profile/$2"
  ],
  "providers": [
   "bskyviewer",
   "witchsky"
  ],
  "group": "bluesky:bskyviewer"
 },
 {
  "select": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "replace": [
   "https://witchsky.app/profile/$2"
  ],
  "providers": [
   "witchsky"
  ],
  "group": "bluesky:witchsky"
 },
 {
  "select": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/post/([A-Za-z0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/post/([A-Za-z0-9]+)/?([?#].*)?$",
  "replace": [
   "https://bskyviewer.app/#reroute=https://bsky.app/profile/$2/post/$3",
   "https://witchsky.app/profile/$2/post/$3",
   "https://skyview.social/?url=https://bsky.app/profile/$2/post/$3"
  ],
  "providers": [
   "bskyviewer",
   "witchsky",
   "skyview"
  ],
  "group": "bluesky:bskyviewer"
 },
 {
  "select": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/post/([A-Za-z0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/post/([A-Za-z0-9]+)/?([?#].*)?$",
  "replace": [
   "https://witchsky.app/profile/$2/post/$3",
   "https://skyview.social/?url=https://bsky.app/profile/$2/post/$3"
  ],
  "providers": [
   "witchsky",
   "skyview"
  ],
  "group": "bluesky:witchsky"
 },
 {
  "select": "^https?://(www\\.)?genius\\.com/([A-Za-z0-9%-]+-lyrics)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?genius\\.com/([A-Za-z0-9%-]+-lyrics)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/dumb/$2",
   "https://dumb.artemislena.eu/$2"
  ],
  "providers": [
   "fastside",
   "dumb-artemislena"
  ],
  "group": "genius:fastside"
 },
 {
  "select": "^https?://(www\\.)?medium\\.com/(@[A-Za-z0-9._-]+|[a-z0-9-]+)/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?medium\\.com/(@[A-Za-z0-9._-]+|[a-z0-9-]+)/([A-Za-z0-9-]*-)?([0-9a-f]{10,16})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/scribe/$2/$3$4",
   "https://md.vern.cc/$2/$3$4"
  ],
  "providers": [
   "fastside",
   "libmedium-vern"
  ],
  "group": "medium:fastside"
 },
 {
  "select": "^https?://(www\\.)?pixiv\\.net/([a-z]{2}/)?(artworks|users)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?pixiv\\.net/([a-z]{2}/)?(artworks|users)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/pixivfe/$3/$4",
   "https://pixivfe.exozy.me/$3/$4"
  ],
  "providers": [
   "fastside",
   "pixivfe-exozy"
  ],
  "group": "pixiv:fastside"
 },
 {
  "select": "^https?://(www\\.)?quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?quora\\.com/([A-Za-z0-9%]+(-[A-Za-z0-9%]+)+)(/answers?/[^?#]*)?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2",
   "https://qr.vern.cc/$2"
  ],
  "providers": [
   "fastside",
   "quetre-vern"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://(www\\.)?quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?quora\\.com/(profile|topic|unanswered)/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/quetre/$2/$3",
   "https://qr.vern.cc/$2/$3"
  ],
  "providers": [
   "fastside",
   "quetre-vern"
  ],
  "group": "quora:fastside"
 },
 {
  "select": "^https?://(www\\.)?t\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?t\\.me/addemoji([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/addlist([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/addstickers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/addtheme([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/boost([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/confirmphone([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/contact([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/giftcode([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/invoice([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/joinchat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/proxy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/setlanguage([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?t\\.me/socks([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.)?t\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "replace": [
   "https://t.me/s/$2$3"
  ],
  "providers": [
   "preview"
  ],
  "group": "telegram:preview"
 },
 {
  "select": "^https?://(www\\.)?telegram\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?telegram\\.me/addemoji([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/addlist([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/addstickers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/addtheme([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/boost([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/confirmphone([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/contact([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/giftcode([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/invoice([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/joinchat([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/proxy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/setlanguage([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?telegram\\.me/socks([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.)?telegram\\.me/([A-Za-z][A-Za-z0-9_]{3,31})(/[0-9]+)?/?([?#].*)?$",
  "replace": [
   "https://t.me/s/$2$3"
  ],
  "providers": [
   "preview"
  ],
  "group": "telegram:preview"
 },
 {
  "select": "^https?://(www\\.)?tenor\\.com/([a-z]{2}(-[A-Za-z]{2})?/)?view/([A-Za-z0-9%-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?tenor\\.com/([a-z]{2}(-[A-Za-z]{2})?/)?view/([A-Za-z0-9%-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/soprano/view/$4",
   "https://sp.vern.cc/view/$4"
  ],
  "providers": [
   "fastside",
   "soprano-vern"
  ],
  "group": "tenor:fastside"
 },
 {
  "select": "^https?://(www\\.)?tumblr\\.com/([A-Za-z0-9-]+)(/[0-9]+(/[A-Za-z0-9-]*)?)?/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?tumblr\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/abuse([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/activity([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/apps([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/blog([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/dashboard([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/developers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/docs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/following([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/inbox([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/likes([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/live([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/mega\\-editor([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/new([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/press([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/reblog([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/support([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/tagged([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/tips([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?tumblr\\.com/tumblr\\-mart([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.)?tumblr\\.com/([A-Za-z0-9-]+)(/[0-9]+(/[A-Za-z0-9-]*)?)?/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/priviblur/$2$3",
   "https://pb.bloat.cat/$2$3"
  ],
  "providers": [
   "fastside",
   "priviblur-bloat"
  ],
  "group": "tumblr:fastside"
 },
 {
  "select": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [
   "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?\\?([^#]*&)?(t=[0-9hms]+)([&#].*)?$"
  ],
  "pattern": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$2",
   "https://inv.nadeko.net/watch?v=$2",
   "https://invidious.nerdvpn.de/watch?v=$2"
  ],
  "providers": [
   "fastside",
   "invidious-nadeko",
   "invidious-nerdvpn"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [
   "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?\\?([^#]*&)?(t=[0-9hms]+)([&#].*)?$"
  ],
  "pattern": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://inv.nadeko.net/watch?v=$2",
   "https://invidious.nerdvpn.de/watch?v=$2",
   "https://yt.chocolatemoo53.com/watch?v=$2",
   "https://invidious.tiekoetter.com/watch?v=$2",
   "https://fastsi.de/invidious/watch?v=$2"
  ],
  "providers": [
   "invidious-nadeko",
   "invidious-nerdvpn",
   "invidious-chocolatemoo53",
   "invidious-tiekoetter",
   "fastside"
  ],
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?\\?([^#]*&)?(t=[0-9hms]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?\\?([^#]*&)?(t=[0-9hms]+)([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$2&$4",
   "https://inv.nadeko.net/watch?v=$2&$4",
   "https://invidious.nerdvpn.de/watch?v=$2&$4"
  ],
  "providers": [
   "fastside",
   "invidious-nadeko",
   "invidious-nerdvpn"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?\\?([^#]*&)?(t=[0-9hms]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?\\?([^#]*&)?(t=[0-9hms]+)([&#].*)?$",
  "replace": [
   "https://inv.nadeko.net/watch?v=$2&$4",
   "https://invidious.nerdvpn.de/watch?v=$2&$4",
   "https://yt.chocolatemoo53.com/watch?v=$2&$4",
   "https://invidious.tiekoetter.com/watch?v=$2&$4",
   "https://fastsi.de/invidious/watch?v=$2&$4"
  ],
  "providers": [
   "invidious-nadeko",
   "invidious-nerdvpn",
   "invidious-chocolatemoo53",
   "invidious-tiekoetter",
   "fastside"
  ],
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?goodreads\\.com/((book|author|list|shelf)/show|author/list|series|work/(editions|quotes|questions)|genres|quotes)/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?goodreads\\.com/((book|author|list|shelf)/show|author/list|series|work/(editions|quotes|questions)|genres|quotes)/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/biblioreads/$2/$5",
   "https://biblioreads.eu.org/$2/$5"
  ],
  "providers": [
   "fastside",
   "biblioreads-eu"
  ],
  "group": "goodreads:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?imgur\\.com/((a|gallery|t|user)/[A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?imgur\\.com/((a|gallery|t|user)/[A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/rimgo/$2",
   "https://imgur.artemislena.eu/$2"
  ],
  "providers": [
   "fastside",
   "rimgo-artemislena"
  ],
  "group": "imgur:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?imgur\\.com/([A-Za-z0-9]{5,8})/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?imgur\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/apps([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/emerald([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/memegen([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/random([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/register([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/removal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/rules([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/signin([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/stats([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/upload([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?imgur\\.com/vidgif([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?imgur\\.com/([A-Za-z0-9]{5,8})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/rimgo/$2",
   "https://imgur.artemislena.eu/$2"
  ],
  "providers": [
   "fastside",
   "rimgo-artemislena"
  ],
  "group": "imgur:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://anonyig.com/#reroute=$2",
   "https://imginn.com/$2/"
  ],
  "providers": [
   "anonyig",
   "imginn"
  ],
  "group": "instagram:anonyig"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://dumpor.io/v/$2/",
   "https://imginn.com/$2/"
  ],
  "providers": [
   "dumpor",
   "imginn"
  ],
  "group": "instagram:dumpor"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://imginn.com/$2/",
   "https://fastsi.de/kittygram/$2"
  ],
  "providers": [
   "imginn",
   "fastside"
  ],
  "group": "instagram:imginn"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/accounts([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/api([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/challenge([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/developer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/direct([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/emails([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/graphql([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/oauth([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reel([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/session([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/tv([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/web([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?instagram\\.com/your_activity([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+)/?([?#].*)?$",
  "replace": [
   "https://kg.meowing.de/$2",
   "https://fastsi.de/kittygram/$2",
   "https://imginn.com/$2/"
  ],
  "providers": [
   "kittygram",
   "fastside",
   "imginn"
  ],
  "group": "instagram:kittygram"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://imginn.com/p/$4/",
   "https://fastsi.de/kittygram/p/$4"
  ],
  "providers": [
   "imginn",
   "fastside"
  ],
  "group": "instagram:imginn"
 },
 {
  "select": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?instagram\\.com/share([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?instagram\\.com/([A-Za-z0-9_.]+/)?(p|reels?|tv)/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://kg.meowing.de/p/$4",
   "https://fastsi.de/kittygram/p/$4",
   "https://imginn.com/p/$4/"
  ],
  "providers": [
   "kittygram",
   "fastside",
   "imginn"
  ],
  "group": "instagram:kittygram"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://einzzcookie.org/#reroute=https://www.tiktok.com/@$2/$3/$4",
   "https://exporttok.com/tiktok/viewer/@$2/$4"
  ],
  "providers": [
   "einzz",
   "exporttok"
  ],
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/viewer/@$2/$4",
   "https://urlebird.com/video/$4/"
  ],
  "providers": [
   "exporttok",
   "urlebird"
  ],
  "group": "tiktok:exporttok"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://urlebird.com/video/$4/",
   "https://exporttok.com/tiktok/viewer/@$2/$4"
  ],
  "providers": [
   "urlebird",
   "exporttok"
  ],
  "group": "tiktok:urlebird"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://www.tikvib.com/#reroute=https://www.tiktok.com/@$2/$3/$4",
   "https://exporttok.com/tiktok/viewer/@$2/$4"
  ],
  "providers": [
   "tikvib",
   "exporttok"
  ],
  "group": "tiktok:tikvib"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://einzzcookie.org/#reroute=@$2",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "providers": [
   "einzz",
   "exporttok"
  ],
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/account/$2",
   "https://urlebird.com/user/$2/"
  ],
  "providers": [
   "exporttok",
   "urlebird"
  ],
  "group": "tiktok:exporttok"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://peekprofile.com/#reroute=$2",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "providers": [
   "peekprofile",
   "exporttok"
  ],
  "group": "tiktok:peekprofile"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://urlebird.com/user/$2/",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "providers": [
   "urlebird",
   "exporttok"
  ],
  "group": "tiktok:urlebird"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://www.tikvib.com/profile/$2",
   "https://exporttok.com/tiktok/account/$2"
  ],
  "providers": [
   "tikvib",
   "exporttok"
  ],
  "group": "tiktok:tikvib"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://einzzcookie.org/#reroute=https://www.tiktok.com/@/$2/$3",
   "https://exporttok.com/tiktok/viewer/@/$3"
  ],
  "providers": [
   "einzz",
   "exporttok"
  ],
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/viewer/@/$3",
   "https://urlebird.com/video/$3/"
  ],
  "providers": [
   "exporttok",
   "urlebird"
  ],
  "group": "tiktok:exporttok"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://urlebird.com/video/$3/",
   "https://exporttok.com/tiktok/viewer/@/$3"
  ],
  "providers": [
   "urlebird",
   "exporttok"
  ],
  "group": "tiktok:urlebird"
 },
 {
  "select": "^https?://(www\\.|m\\.)?twitch\\.tv/([A-Za-z0-9_]{3,25})/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitch\\.tv/bits([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/broadcast([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/creatorcamp([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/directory([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/downloads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/drops([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/friends([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/inventory([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/moderator([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/p([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/payments([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/popout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/prime([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/store([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/subscriptions([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/turbo([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/videos([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitch\\.tv/wallet([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.)?twitch\\.tv/([A-Za-z0-9_]{3,25})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/$2",
   "https://twineo.drgns.space/$2"
  ],
  "providers": [
   "fastside",
   "twineo"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?twitch\\.tv/[A-Za-z0-9_]{3,25}/clip/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?twitch\\.tv/[A-Za-z0-9_]{3,25}/clip/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/clip/$2",
   "https://twineo.drgns.space/clip/$2"
  ],
  "providers": [
   "fastside",
   "twineo"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?twitch\\.tv/videos/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?twitch\\.tv/videos/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/videos/$2",
   "https://twineo.drgns.space/videos/$2"
  ],
  "providers": [
   "fastside",
   "twineo"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/$2",
   "https://inv.nadeko.net/$2",
   "https://invidious.nerdvpn.de/$2"
  ],
  "providers": [
   "fastside",
   "invidious-nadeko",
   "invidious-nerdvpn"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "replace": [
   "https://inv.nadeko.net/$2",
   "https://invidious.nerdvpn.de/$2",
   "https://yt.chocolatemoo53.com/$2",
   "https://invidious.tiekoetter.com/$2",
   "https://fastsi.de/invidious/$2"
  ],
  "providers": [
   "invidious-nadeko",
   "invidious-nerdvpn",
   "invidious-chocolatemoo53",
   "invidious-tiekoetter",
   "fastside"
  ],
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$3",
   "https://inv.nadeko.net/watch?v=$3",
   "https://invidious.nerdvpn.de/watch?v=$3"
  ],
  "providers": [
   "fastside",
   "invidious-nadeko",
   "invidious-nerdvpn"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://inv.nadeko.net/watch?v=$3",
   "https://invidious.nerdvpn.de/watch?v=$3",
   "https://yt.chocolatemoo53.com/watch?v=$3",
   "https://invidious.tiekoetter.com/watch?v=$3",
   "https://fastsi.de/invidious/watch?v=$3"
  ],
  "providers": [
   "invidious-nadeko",
   "invidious-nerdvpn",
   "invidious-chocolatemoo53",
   "invidious-tiekoetter",
   "fastside"
  ],
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/playlist?list=$3",
   "https://inv.nadeko.net/playlist?list=$3",
   "https://invidious.nerdvpn.de/playlist?list=$3"
  ],
  "providers": [
   "fastside",
   "invidious-nadeko",
   "invidious-nerdvpn"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "replace": [
   "https://inv.nadeko.net/playlist?list=$3",
   "https://invidious.nerdvpn.de/playlist?list=$3",
   "https://yt.chocolatemoo53.com/playlist?list=$3",
   "https://invidious.tiekoetter.com/playlist?list=$3",
   "https://fastsi.de/invidious/playlist?list=$3"
  ],
  "providers": [
   "invidious-nadeko",
   "invidious-nerdvpn",
   "invidious-chocolatemoo53",
   "invidious-tiekoetter",
   "fastside"
  ],
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "except": [
   "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?([^#]*&)?v=([A-Za-z0-9_-]{11})(&[^#]*)?&(t=[0-9hms]+)([&#].*)?$"
  ],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$3",
   "https://inv.nadeko.net/watch?v=$3",
   "https://invidious.nerdvpn.de/watch?v=$3"
  ],
  "providers": [
   "fastside",
   "invidious-nadeko",
   "invidious-nerdvpn"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "except": [
   "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?([^#]*&)?v=([A-Za-z0-9_-]{11})(&[^#]*)?&(t=[0-9hms]+)([&#].*)?$"
  ],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "replace": [
   "https://inv.nadeko.net/watch?v=$3",
   "https://invidious.nerdvpn.de/watch?v=$3",
   "https://yt.chocolatemoo53.com/watch?v=$3",
   "https://invidious.tiekoetter.com/watch?v=$3",
   "https://fastsi.de/invidious/watch?v=$3"
  ],
  "providers": [
   "invidious-nadeko",
   "invidious-nerdvpn",
   "invidious-chocolatemoo53",
   "invidious-tiekoetter",
   "fastside"
  ],
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?([^#]*&)?v=([A-Za-z0-9_-]{11})(&[^#]*)?&(t=[0-9hms]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?([^#]*&)?v=([A-Za-z0-9_-]{11})(&[^#]*)?&(t=[0-9hms]+)([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$3&$5",
   "https://inv.nadeko.net/watch?v=$3&$5",
   "https://invidious.nerdvpn.de/watch?v=$3&$5"
  ],
  "providers": [
   "fastside",
   "invidious-nadeko",
   "invidious-nerdvpn"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?([^#]*&)?v=([A-Za-z0-9_-]{11})(&[^#]*)?&(t=[0-9hms]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?([^#]*&)?v=([A-Za-z0-9_-]{11})(&[^#]*)?&(t=[0-9hms]+)([&#].*)?$",
  "replace": [
   "https://inv.nadeko.net/watch?v=$3&$5",
   "https://invidious.nerdvpn.de/watch?v=$3&$5",
   "https://yt.chocolatemoo53.com/watch?v=$3&$5",
   "https://invidious.tiekoetter.com/watch?v=$3&$5",
   "https://fastsi.de/invidious/watch?v=$3&$5"
  ],
  "providers": [
   "invidious-nadeko",
   "invidious-nerdvpn",
   "invidious-chocolatemoo53",
   "invidious-tiekoetter",
   "fastside"
  ],
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/([A-Za-z0-9.]{5,50})/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?facebook\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/ads([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/business([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/checkpoint([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/dialog([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/events([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/friends([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/fundraisers([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/gaming([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/groups([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/help([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/home\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/legal([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/login\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/marketplace([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/media([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/memories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/pages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/people([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/permalink\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/photo\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/places([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/plugins([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/policies([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/policy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/profile\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/recover([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/reels([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/saved([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/sharer([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/sharer\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/stories([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/story\\.php([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/terms([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/video([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/videos([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?facebook\\.com/watch([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/([A-Za-z0-9.]{5,50})/?([?#].*)?$",
  "replace": [
   "https://peekvoya.com/#reroute=https://www.facebook.com/$2"
  ],
  "providers": [
   "peekvoya"
  ],
  "group": "facebook:peekvoya"
 },
 {
  "select": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/profile\\.php\\?(.*&)?id=([0-9]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/profile\\.php\\?(.*&)?id=([0-9]+)([&#].*)?$",
  "replace": [
   "https://peekvoya.com/#reroute=$3"
  ],
  "providers": [
   "peekvoya"
  ],
  "group": "facebook:peekvoya"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitter\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "twstalker",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitter\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://www.sotwe.com/$2",
   "https://twstalker.com/$2"
  ],
  "providers": [
   "sotwe",
   "twstalker"
  ],
  "group": "twitter:sotwe"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitter\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?twitter\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?twitter\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://xtwitterviewer.com/twitter-profile-viewer#reroute=$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "xtwitterviewer",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "twstalker",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xtwitterviewer.com/#reroute=https://x.com/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "xtwitterviewer",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/hashtag/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/hashtag/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/search?f=tweets&q=%23$2",
   "https://nitter.catsarch.com/search?f=tweets&q=%23$2",
   "https://nitter.privacyredirect.com/search?f=tweets&q=%23$2",
   "https://fastsi.de/shitter/search?f=tweets&q=%23$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/i/status/$2",
   "https://nitter.catsarch.com/i/status/$2",
   "https://nitter.privacyredirect.com/i/status/$2",
   "https://fastsi.de/shitter/i/status/$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/search/?\\?([^#]*&)?q=([^&#]+)(&[^#]*)?(#.*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/search/?\\?([^#]*&)?q=([^&#]+)(&[^#]*)?(#.*)?$",
  "replace": [
   "https://xitter.cf/search?f=tweets&q=$3",
   "https://nitter.catsarch.com/search?f=tweets&q=$3",
   "https://nitter.privacyredirect.com/search?f=tweets&q=$3",
   "https://fastsi.de/shitter/search?f=tweets&q=$3"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?x\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "twstalker",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?x\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://www.sotwe.com/$2",
   "https://twstalker.com/$2"
  ],
  "providers": [
   "sotwe",
   "twstalker"
  ],
  "group": "twitter:sotwe"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?x\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "except": [
   "^https?://([^/]+\\.)?x\\.com/about([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/account([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/bookmarks([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/communities([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/compose([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/download([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/explore([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/grok([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/hashtag([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/home([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/i([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/intent([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/jobs([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/lists([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/login([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/logout([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/messages([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/notifications([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/premium([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/privacy([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/search([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/settings([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/share([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/signup([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/topics([^\\w.%-]|$)",
   "^https?://([^/]+\\.)?x\\.com/tos([^\\w.%-]|$)"
  ],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+)/?([?#].*)?$",
  "replace": [
   "https://xtwitterviewer.com/twitter-profile-viewer#reroute=$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "xtwitterviewer",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "twstalker",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xtwitterviewer.com/#reroute=https://x.com/$2",
   "https://nitter.catsarch.com/$2",
   "https://nitter.privacyredirect.com/$2"
  ],
  "providers": [
   "xtwitterviewer",
   "nitter-catsarch",
   "nitter-privacyredirect"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/hashtag/([^/?#]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/hashtag/([^/?#]+)/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/search?f=tweets&q=%23$2",
   "https://nitter.catsarch.com/search?f=tweets&q=%23$2",
   "https://nitter.privacyredirect.com/search?f=tweets&q=%23$2",
   "https://fastsi.de/shitter/search?f=tweets&q=%23$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/i/status/$2",
   "https://nitter.catsarch.com/i/status/$2",
   "https://nitter.privacyredirect.com/i/status/$2",
   "https://fastsi.de/shitter/i/status/$2"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/search/?\\?([^#]*&)?q=([^&#]+)(&[^#]*)?(#.*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/search/?\\?([^#]*&)?q=([^&#]+)(&[^#]*)?(#.*)?$",
  "replace": [
   "https://xitter.cf/search?f=tweets&q=$3",
   "https://nitter.catsarch.com/search?f=tweets&q=$3",
   "https://nitter.privacyredirect.com/search?f=tweets&q=$3",
   "https://fastsi.de/shitter/search?f=tweets&q=$3"
  ],
  "providers": [
   "xitter",
   "nitter-catsarch",
   "nitter-privacyredirect",
   "fastside"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://clips\\.twitch\\.tv/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://clips\\.twitch\\.tv/([A-Za-z0-9_-]+)/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/safetwitch/clip/$1",
   "https://twineo.drgns.space/clip/$1"
  ],
  "providers": [
   "fastside",
   "twineo"
  ],
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://i\\.imgur\\.com/([A-Za-z0-9]{5,8})\\.([A-Za-z0-9]{3,4})([?#].*)?$",
  "except": [],
  "pattern": "^https?://i\\.imgur\\.com/([A-Za-z0-9]{5,8})\\.([A-Za-z0-9]{3,4})([?#].*)?$",
  "replace": [
   "https://fastsi.de/rimgo/$1.$2",
   "https://imgur.artemislena.eu/$1.$2"
  ],
  "providers": [
   "fastside",
   "rimgo-artemislena"
  ],
  "group": "imgur:fastside"
 },
 {
  "select": "^https?://([^/]+\\.)?bloomberg\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?bloomberg\\.com/news/articles/[0-9]{4}-[0-9]{2}-[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?economist\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?economist\\.com/[^/?#]+/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?folha\\.uol\\.com\\.br([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.|www1\\.)?folha\\.uol\\.com\\.br/[^/?#]+/[0-9]{4}/[0-9]{2}/[^/?#]+\\.shtml/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?fortune\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?fortune\\.com/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?ft\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?ft\\.com/content/[a-fA-F0-9-]{36}/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?hbr\\.org([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?hbr\\.org/[0-9]{4}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?nytimes\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?nytimes\\.com/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^?#]+\\.html/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?oglobo\\.globo\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?oglobo\\.globo\\.com/[^?#]+/noticia/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^?#]+\\.ghtml/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?scientificamerican\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?scientificamerican\\.com/article/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?telegraph\\.co\\.uk([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?telegraph\\.co\\.uk/[^?#]+/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?theatlantic\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?theatlantic\\.com/[^?#]+/archive/[0-9]{4}/[0-9]{2}/[^?#]+/[0-9]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?valor\\.globo\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?valor\\.globo\\.com/[^?#]+/noticia/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^?#]+\\.ghtml/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?washingtonpost\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?washingtonpost\\.com/[^?#]+/[0-9]{4}/[0-9]{2}/[0-9]{2}/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 },
 {
  "select": "^https?://([^/]+\\.)?wired\\.com([^\\w.%-]|$)",
  "except": [],
  "pattern": "^http(s?://((www\\.)?wired\\.com/story/[^/?#]+/?))(\\?(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*(&(utm_[\\w-]+|fbclid|gclid|source|igsh|ttclid)=[^&#]*)*)?(#.*)?$",
  "replace": [
   "https://archive.is/timegate/http$1",
   "https://archive.ph/timegate/http$1",
   "https://archive.li/timegate/http$1",
   "https://archive.md/timegate/http$1"
  ],
  "providers": [
   "archive",
   "archive-ph",
   "archive-li",
   "archive-md"
  ],
  "group": "articles:archive"
 }
];
  const PLATFORMS = [
 {
  "id": "twitter",
  "title": "X / Twitter",
  "hosts": [
   "twitter.com",
   "x.com"
  ],
  "providers": {
   "xitter": {
    "name": "Xitter",
    "home": "https://xitter.cf"
   },
   "fastside": {
    "name": "Nitter via Fastside",
    "home": "https://fastsi.de"
   },
   "nitter-catsarch": {
    "name": "Nitter (catsarch.com)",
    "home": "https://nitter.catsarch.com"
   },
   "nitter-privacyredirect": {
    "name": "Nitter (privacyredirect.com)",
    "home": "https://nitter.privacyredirect.com"
   },
   "twstalker": {
    "name": "TwStalker",
    "home": "https://twstalker.com"
   },
   "sotwe": {
    "name": "Sotwe",
    "home": "https://www.sotwe.com"
   },
   "xtwitterviewer": {
    "name": "xTwitterViewer",
    "home": "https://xtwitterviewer.com"
   }
  },
  "instance": {
   "software": "Nitter",
   "group": "twitter:xitter",
   "prefix": "https://xitter.cf"
  },
  "stable": {
   "group": "twitter:xitter",
   "name": "Xitter"
  },
  "experimental": [
   {
    "id": "twitter-twstalker",
    "group": "twitter:twstalker",
    "name": "TwStalker"
   },
   {
    "id": "twitter-sotwe",
    "group": "twitter:sotwe",
    "name": "Sotwe"
   },
   {
    "id": "twitter-xtwitterviewer",
    "group": "twitter:xtwitterviewer",
    "name": "xTwitterViewer"
   }
  ]
 },
 {
  "id": "instagram",
  "title": "Instagram",
  "hosts": [
   "instagram.com"
  ],
  "providers": {
   "imginn": {
    "name": "Imginn",
    "home": "https://imginn.com"
   },
   "fastside": {
    "name": "KittyGram via Fastside",
    "home": "https://fastsi.de"
   },
   "dumpor": {
    "name": "Dumpor",
    "home": "https://dumpor.io"
   },
   "anonyig": {
    "name": "AnonyIG",
    "home": "https://anonyig.com"
   },
   "kittygram": {
    "name": "KittyGram (kg.meowing.de)",
    "home": "https://kg.meowing.de"
   }
  },
  "instance": {
   "software": "KittyGram",
   "group": "instagram:kittygram",
   "prefix": "https://kg.meowing.de"
  },
  "stable": {
   "group": "instagram:imginn",
   "name": "Imginn"
  },
  "experimental": [
   {
    "id": "instagram-dumpor",
    "group": "instagram:dumpor",
    "name": "Dumpor"
   },
   {
    "id": "instagram-anonyig",
    "group": "instagram:anonyig",
    "name": "AnonyIG"
   },
   {
    "id": "instagram-kittygram",
    "group": "instagram:kittygram",
    "name": "KittyGram (kg.meowing.de)"
   }
  ]
 },
 {
  "id": "tiktok",
  "title": "TikTok",
  "hosts": [
   "tiktok.com"
  ],
  "providers": {
   "exporttok": {
    "name": "ExportTok",
    "home": "https://exporttok.com"
   },
   "fastside": {
    "name": "ProxiTok via Fastside",
    "home": "https://fastsi.de"
   },
   "urlebird": {
    "name": "Urlebird",
    "home": "https://urlebird.com"
   },
   "einzz": {
    "name": "EinzzTools",
    "home": "https://einzzcookie.org"
   },
   "tikvib": {
    "name": "TikVib",
    "home": "https://www.tikvib.com"
   },
   "peekprofile": {
    "name": "PeekProfile",
    "home": "https://peekprofile.com"
   }
  },
  "instance": null,
  "stable": {
   "group": "tiktok:exporttok",
   "name": "ExportTok"
  },
  "experimental": [
   {
    "id": "tiktok-einzz",
    "group": "tiktok:einzz",
    "name": "EinzzTools"
   },
   {
    "id": "tiktok-tikvib",
    "group": "tiktok:tikvib",
    "name": "TikVib"
   },
   {
    "id": "tiktok-urlebird",
    "group": "tiktok:urlebird",
    "name": "Urlebird"
   },
   {
    "id": "tiktok-peekprofile",
    "group": "tiktok:peekprofile",
    "name": "PeekProfile"
   }
  ]
 },
 {
  "id": "reddit",
  "title": "Reddit",
  "hosts": [
   "reddit.com"
  ],
  "providers": {
   "old": {
    "name": "Old Reddit",
    "home": "https://old.reddit.com"
   },
   "fastside": {
    "name": "Redlib via Fastside",
    "home": "https://fastsi.de"
   },
   "redlib-catsarch": {
    "name": "Redlib (direct instances)",
    "home": "https://redlib.catsarch.com"
   },
   "redlib-reallyawesome": {
    "name": "Redlib (redlib.reallyaweso.me)",
    "home": "https://redlib.reallyaweso.me"
   },
   "redlib-r4fo": {
    "name": "Redlib (redlib.r4fo.com)",
    "home": "https://redlib.r4fo.com"
   },
   "redlib-cowrip": {
    "name": "Redlib (redlib.cow.rip)",
    "home": "https://redlib.cow.rip"
   },
   "redlib-nadeko": {
    "name": "Redlib (redlib.nadeko.net)",
    "home": "https://redlib.nadeko.net"
   },
   "redlib-privadency": {
    "name": "Redlib (redlib.privadency.com)",
    "home": "https://redlib.privadency.com"
   },
   "redlib-tiekoetter": {
    "name": "Redlib (redlib.tiekoetter.com)",
    "home": "https://redlib.tiekoetter.com"
   },
   "redlib-hbubli": {
    "name": "Redlib (redlib.hbubli.cc)",
    "home": "https://redlib.hbubli.cc"
   },
   "redlib-utilibre": {
    "name": "Redlib (redlib.utilibre.org)",
    "home": "https://redlib.utilibre.org"
   },
   "redlib-jeremyh": {
    "name": "Redlib (reddit.jeremyh.xyz)",
    "home": "https://reddit.jeremyh.xyz"
   }
  },
  "instance": {
   "software": "Redlib",
   "group": "reddit:redlib-catsarch",
   "prefix": "https://redlib.catsarch.com"
  },
  "stable": {
   "group": "reddit:old",
   "name": "Old Reddit"
  },
  "experimental": [
   {
    "id": "reddit-redlib",
    "group": "reddit:redlib-catsarch",
    "name": "Redlib (direct instances)"
   }
  ]
 },
 {
  "id": "articles",
  "title": "News articles",
  "hosts": [
   "folha.uol.com.br",
   "oglobo.globo.com",
   "valor.globo.com",
   "nytimes.com",
   "bloomberg.com",
   "ft.com",
   "economist.com",
   "wired.com",
   "theatlantic.com",
   "scientificamerican.com",
   "hbr.org",
   "washingtonpost.com",
   "telegraph.co.uk",
   "fortune.com"
  ],
  "providers": {
   "archive": {
    "name": "archive.today (.is)",
    "home": "https://archive.is"
   },
   "archive-ph": {
    "name": "archive.today (.ph)",
    "home": "https://archive.ph"
   },
   "archive-li": {
    "name": "archive.today (.li)",
    "home": "https://archive.li"
   },
   "archive-md": {
    "name": "archive.today (.md)",
    "home": "https://archive.md"
   },
   "smry": {
    "name": "SMRY",
    "home": "https://smry.ai"
   },
   "unwall": {
    "name": "UnWall",
    "home": "https://unwall.app"
   }
  },
  "instance": null,
  "stable": {
   "group": "articles:archive",
   "name": "archive.today (.is)"
  },
  "experimental": []
 },
 {
  "id": "facebook",
  "title": "Facebook",
  "hosts": [
   "facebook.com"
  ],
  "providers": {
   "peekvoya": {
    "name": "PeekVoya",
    "home": "https://peekvoya.com"
   }
  },
  "instance": null,
  "stable": null,
  "experimental": [
   {
    "id": "facebook",
    "group": "facebook:peekvoya",
    "name": "PeekVoya"
   }
  ]
 },
 {
  "id": "pinterest",
  "title": "Pinterest",
  "hosts": [
   "pinterest.com",
   "pinterest.co.uk",
   "pinterest.ca",
   "pinterest.com.au",
   "pinterest.de",
   "pinterest.fr",
   "pinterest.es",
   "pinterest.it",
   "pinterest.pt",
   "pinterest.com.mx",
   "pinterest.jp"
  ],
  "providers": {
   "pinless": {
    "name": "Pinless",
    "home": "https://pinterest.bunk.im"
   },
   "pinless-fsky": {
    "name": "Pinless (fsky.io)",
    "home": "https://pinterest.fsky.io"
   },
   "pinless-nadeko": {
    "name": "Pinless (nadeko.net)",
    "home": "https://pinless.nadeko.net"
   },
   "pinless-ptc": {
    "name": "Pinless (pussthecat.org)",
    "home": "https://pinless.pussthecat.org"
   }
  },
  "instance": {
   "software": "Pinless",
   "group": "pinterest:pinless",
   "prefix": "https://pinterest.bunk.im"
  },
  "stable": null,
  "experimental": [
   {
    "id": "pinterest",
    "group": "pinterest:pinless",
    "name": "Pinless"
   }
  ]
 },
 {
  "id": "tumblr",
  "title": "Tumblr",
  "hosts": [
   "tumblr.com"
  ],
  "providers": {
   "fastside": {
    "name": "PriviBlur via Fastside",
    "home": "https://fastsi.de"
   },
   "priviblur-bloat": {
    "name": "PriviBlur (bloat.cat)",
    "home": "https://pb.bloat.cat"
   }
  },
  "instance": {
   "software": "PriviBlur",
   "group": "tumblr:fastside",
   "prefix": "https://fastsi.de/priviblur"
  },
  "stable": null,
  "experimental": [
   {
    "id": "tumblr",
    "group": "tumblr:fastside",
    "name": "PriviBlur via Fastside"
   }
  ]
 },
 {
  "id": "youtube",
  "title": "YouTube",
  "hosts": [
   "youtube.com",
   "youtu.be"
  ],
  "providers": {
   "fastside": {
    "name": "Invidious via Fastside",
    "home": "https://fastsi.de"
   },
   "invidious-nadeko": {
    "name": "Invidious (official instances)",
    "home": "https://inv.nadeko.net"
   },
   "invidious-nerdvpn": {
    "name": "Invidious (invidious.nerdvpn.de)",
    "home": "https://invidious.nerdvpn.de"
   },
   "invidious-chocolatemoo53": {
    "name": "Invidious (yt.chocolatemoo53.com)",
    "home": "https://yt.chocolatemoo53.com"
   },
   "invidious-tiekoetter": {
    "name": "Invidious (invidious.tiekoetter.com)",
    "home": "https://invidious.tiekoetter.com"
   }
  },
  "instance": {
   "software": "Invidious",
   "group": "youtube:invidious-nadeko",
   "prefix": "https://inv.nadeko.net"
  },
  "stable": null,
  "experimental": [
   {
    "id": "youtube",
    "group": "youtube:fastside",
    "name": "Invidious via Fastside"
   },
   {
    "id": "youtube-invidious",
    "group": "youtube:invidious-nadeko",
    "name": "Invidious (official instances)"
   }
  ]
 },
 {
  "id": "twitch",
  "title": "Twitch",
  "hosts": [
   "twitch.tv"
  ],
  "providers": {
   "fastside": {
    "name": "SafeTwitch via Fastside",
    "home": "https://fastsi.de"
   },
   "twineo": {
    "name": "Twineo (drgns.space)",
    "home": "https://twineo.drgns.space"
   }
  },
  "instance": {
   "software": "SafeTwitch",
   "group": "twitch:fastside",
   "prefix": "https://fastsi.de/safetwitch"
  },
  "stable": null,
  "experimental": [
   {
    "id": "twitch",
    "group": "twitch:fastside",
    "name": "SafeTwitch via Fastside"
   }
  ]
 },
 {
  "id": "bluesky",
  "title": "Bluesky",
  "hosts": [
   "bsky.app"
  ],
  "providers": {
   "witchsky": {
    "name": "WitchSky",
    "home": "https://witchsky.app"
   },
   "skyview": {
    "name": "Skyview",
    "home": "https://skyview.social"
   },
   "bskyviewer": {
    "name": "BskyViewer",
    "home": "https://bskyviewer.app"
   }
  },
  "instance": null,
  "stable": null,
  "experimental": [
   {
    "id": "bluesky",
    "group": "bluesky:witchsky",
    "name": "WitchSky"
   },
   {
    "id": "bluesky-bskyviewer",
    "group": "bluesky:bskyviewer",
    "name": "BskyViewer"
   }
  ]
 },
 {
  "id": "telegram",
  "title": "Telegram",
  "hosts": [
   "t.me",
   "telegram.me"
  ],
  "providers": {
   "preview": {
    "name": "Telegram web preview",
    "home": "https://t.me"
   }
  },
  "instance": null,
  "stable": null,
  "experimental": [
   {
    "id": "telegram",
    "group": "telegram:preview",
    "name": "Telegram web preview"
   }
  ]
 },
 {
  "id": "imgur",
  "title": "Imgur",
  "hosts": [
   "imgur.com"
  ],
  "providers": {
   "fastside": {
    "name": "Rimgo via Fastside",
    "home": "https://fastsi.de"
   },
   "rimgo-artemislena": {
    "name": "Rimgo (artemislena.eu)",
    "home": "https://imgur.artemislena.eu"
   }
  },
  "instance": {
   "software": "Rimgo",
   "group": "imgur:fastside",
   "prefix": "https://fastsi.de/rimgo"
  },
  "stable": null,
  "experimental": [
   {
    "id": "imgur",
    "group": "imgur:fastside",
    "name": "Rimgo via Fastside"
   }
  ]
 },
 {
  "id": "quora",
  "title": "Quora",
  "hosts": [
   "quora.com"
  ],
  "providers": {
   "fastside": {
    "name": "Quetre via Fastside",
    "home": "https://fastsi.de"
   },
   "quetre-vern": {
    "name": "Quetre (vern.cc)",
    "home": "https://qr.vern.cc"
   }
  },
  "instance": {
   "software": "Quetre",
   "group": "quora:fastside",
   "prefix": "https://fastsi.de/quetre"
  },
  "stable": null,
  "experimental": [
   {
    "id": "quora",
    "group": "quora:fastside",
    "name": "Quetre via Fastside"
   }
  ]
 },
 {
  "id": "medium",
  "title": "Medium",
  "hosts": [
   "medium.com"
  ],
  "providers": {
   "fastside": {
    "name": "Scribe via Fastside",
    "home": "https://fastsi.de"
   },
   "libmedium-vern": {
    "name": "LibMedium (vern.cc)",
    "home": "https://md.vern.cc"
   }
  },
  "instance": {
   "software": "Scribe",
   "group": "medium:fastside",
   "prefix": "https://fastsi.de/scribe"
  },
  "stable": null,
  "experimental": [
   {
    "id": "medium",
    "group": "medium:fastside",
    "name": "Scribe via Fastside"
   }
  ]
 },
 {
  "id": "fandom",
  "title": "Fandom",
  "hosts": [
   "fandom.com"
  ],
  "providers": {
   "fastside": {
    "name": "BreezeWiki via Fastside",
    "home": "https://fastsi.de"
   },
   "antifandom": {
    "name": "BreezeWiki (antifandom.com)",
    "home": "https://antifandom.com"
   }
  },
  "instance": {
   "software": "BreezeWiki",
   "group": "fandom:fastside",
   "prefix": "https://fastsi.de/breezewiki"
  },
  "stable": null,
  "experimental": [
   {
    "id": "fandom",
    "group": "fandom:fastside",
    "name": "BreezeWiki via Fastside"
   }
  ]
 },
 {
  "id": "genius",
  "title": "Genius",
  "hosts": [
   "genius.com"
  ],
  "providers": {
   "fastside": {
    "name": "Dumb via Fastside",
    "home": "https://fastsi.de"
   },
   "dumb-artemislena": {
    "name": "Dumb (artemislena.eu)",
    "home": "https://dumb.artemislena.eu"
   }
  },
  "instance": {
   "software": "Dumb",
   "group": "genius:fastside",
   "prefix": "https://fastsi.de/dumb"
  },
  "stable": null,
  "experimental": [
   {
    "id": "genius",
    "group": "genius:fastside",
    "name": "Dumb via Fastside"
   }
  ]
 },
 {
  "id": "goodreads",
  "title": "Goodreads",
  "hosts": [
   "goodreads.com"
  ],
  "providers": {
   "fastside": {
    "name": "BiblioReads via Fastside",
    "home": "https://fastsi.de"
   },
   "biblioreads-eu": {
    "name": "BiblioReads (eu.org)",
    "home": "https://biblioreads.eu.org"
   }
  },
  "instance": {
   "software": "BiblioReads",
   "group": "goodreads:fastside",
   "prefix": "https://fastsi.de/biblioreads"
  },
  "stable": null,
  "experimental": [
   {
    "id": "goodreads",
    "group": "goodreads:fastside",
    "name": "BiblioReads via Fastside"
   }
  ]
 },
 {
  "id": "pixiv",
  "title": "Pixiv",
  "hosts": [
   "pixiv.net"
  ],
  "providers": {
   "fastside": {
    "name": "PixivFE via Fastside",
    "home": "https://fastsi.de"
   },
   "pixivfe-exozy": {
    "name": "PixivFE (exozy.me)",
    "home": "https://pixivfe.exozy.me"
   }
  },
  "instance": {
   "software": "PixivFE",
   "group": "pixiv:fastside",
   "prefix": "https://fastsi.de/pixivfe"
  },
  "stable": null,
  "experimental": [
   {
    "id": "pixiv",
    "group": "pixiv:fastside",
    "name": "PixivFE via Fastside"
   }
  ]
 },
 {
  "id": "tenor",
  "title": "Tenor",
  "hosts": [
   "tenor.com"
  ],
  "providers": {
   "fastside": {
    "name": "Soprano via Fastside",
    "home": "https://fastsi.de"
   },
   "soprano-vern": {
    "name": "Soprano (vern.cc)",
    "home": "https://sp.vern.cc"
   }
  },
  "instance": {
   "software": "Soprano",
   "group": "tenor:fastside",
   "prefix": "https://fastsi.de/soprano"
  },
  "stable": null,
  "experimental": [
   {
    "id": "tenor",
    "group": "tenor:fastside",
    "name": "Soprano via Fastside"
   }
  ]
 }
];
  const TWEAKS = [
 {
  "id": "youtube-shorts",
  "platform": "youtube",
  "title": "YouTube",
  "name": "Open Shorts as normal videos",
  "description": "youtube.com/shorts/<id> opens as youtube.com/watch?v=<id>, with the normal player.",
  "rules": [
   {
    "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/shorts/([A-Za-z0-9_-]{11})/?([?#].*)?$",
    "replace": "https://$1youtube.com/watch?v=$2"
   }
  ]
 },
 {
  "id": "youtube-subscriptions",
  "platform": "youtube",
  "title": "YouTube",
  "name": "Open Subscriptions instead of Home",
  "description": "The YouTube home page (logo, Home button, youtube.com) opens your subscriptions feed.",
  "rules": [
   {
    "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/?([?#].*)?$",
    "replace": "https://$1youtube.com/feed/subscriptions"
   }
  ]
 }
];
  const SECTIONS = [
 {
  "id": "social",
  "title": "Social",
  "icon": "social",
  "platforms": [
   "twitter",
   "instagram",
   "tiktok",
   "reddit",
   "facebook",
   "bluesky",
   "tumblr",
   "pinterest",
   "telegram"
  ]
 },
 {
  "id": "media",
  "title": "Video & images",
  "icon": "media",
  "platforms": [
   "youtube",
   "twitch",
   "imgur",
   "pixiv",
   "tenor"
  ]
 },
 {
  "id": "reading",
  "title": "Reading",
  "icon": "reading",
  "platforms": [
   "articles",
   "medium",
   "quora",
   "fandom",
   "genius",
   "goodreads"
  ]
 }
];
  // assets/icon.svg as [tag, attributes, children], drawn with DOM calls in the panel's title.
  const LOGO = [
 [
  "svg",
  {
   "width": "128",
   "height": "128",
   "viewBox": "0 0 128 128"
  },
  [
   [
    "rect",
    {
     "x": "3.16",
     "y": "3.16",
     "width": "121.68",
     "height": "121.68",
     "rx": "23.43",
     "fill": "#4f86f7",
     "stroke": "#1f2429",
     "stroke-width": "6.31"
    },
    []
   ],
   [
    "path",
    {
     "d": "M19.93 57.81A44.5 44.5 0 0 1 90.16 28M108.07 70.19A44.5 44.5 0 0 1 37.84 100",
     "fill": "none",
     "stroke": "#1f2429",
     "stroke-width": "6.31",
     "stroke-linecap": "round"
    },
    []
   ],
   [
    "path",
    {
     "d": "M84.86 33.88L98.74 35.73L95.46 22.11zM43.14 94.12L29.26 92.27L32.54 105.89z",
     "fill": "#1f2429",
     "stroke": "#1f2429",
     "stroke-width": "3",
     "stroke-linejoin": "round"
    },
    []
   ],
   [
    "path",
    {
     "d": "M64 36L86 44V62.5C86 77 77 87 64 92.5C51 87 42 77 42 62.5V44z",
     "fill": "#1f2429",
     "stroke": "#1f2429",
     "stroke-width": "3",
     "stroke-linejoin": "round"
    },
    []
   ],
   [
    "path",
    {
     "d": "M48.5 63.5C56 52.5 72 52.5 79.5 63.5C72 74.5 56 74.5 48.5 63.5z",
     "fill": "#4f86f7"
    },
    []
   ],
   [
    "circle",
    {
     "cx": "64",
     "cy": "63.5",
     "r": "5.6",
     "fill": "#1f2429"
    },
    []
   ]
  ]
 ]
];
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
})();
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
  const PROVIDERS = {"anonyig.com": {"input": "input[type=\"text\"], input[type=\"search\"], input:not([type])"}, "bskyviewer.app": {"input": "#bsky-source", "submit": "form button[type=\"submit\"]"}, "einzzcookie.org": {"input": "input[type=\"text\"], input[type=\"search\"], input[type=\"url\"], input:not([type])"}, "peekprofile.com": {"input": "input[type=\"text\"], input[type=\"search\"], input:not([type])"}, "peekvoya.com": {"input": "input[type=\"text\"], input[type=\"search\"], input[type=\"url\"], input:not([type])"}, "tikvib.com": {"input": "input[type=\"text\"], input[type=\"search\"], input[type=\"url\"], input:not([type])"}, "xtwitterviewer.com": {"input": "#main-input", "submit": "#main-action-btn"}};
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
