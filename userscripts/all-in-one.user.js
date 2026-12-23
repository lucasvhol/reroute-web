// ==UserScript==
// @name         ReRoute Web
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.6.4.10805
// @description  Redirects X / Twitter to Xitter; Instagram to Imginn; TikTok to ExportTok; Reddit to Old Reddit; News articles to archive.today (.is). Backups: XCancel, nitter.net, Nitter via Fastside, KittyGram via Fastside, ProxiTok via Fastside, archive.today (.ph), archive.today (.li), archive.today (.md). Choose providers, experimental viewers and site tweaks in Reroute Web settings (userscript menu).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/all-in-one.user.js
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
// @match        *://*.xcancel.com/*
// @match        *://*.nitter.net/*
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
// @connect      xcancel.com
// @connect      nitter.net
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
//
// The all-in-one userscript also passes tweaks, which rewrite a page to another page of the same site
// (a YouTube Short to its normal video page). They apply first, without any check, and the redirect
// rules then see the rewritten URL.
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
  "group": "bluesky:bskyviewer"
 },
 {
  "select": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?bsky\\.app/profile/([A-Za-z0-9.:_-]+)/?([?#].*)?$",
  "replace": [
   "https://witchsky.app/profile/$2"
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
  "group": "tumblr:fastside"
 },
 {
  "select": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$2",
   "https://fastsi.de/piped/watch?v=$2"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.)?youtu\\.be/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://inv.nadeko.net/watch?v=$2",
   "https://invidious.nerdvpn.de/watch?v=$2",
   "https://yt.chocolatemoo53.com/watch?v=$2",
   "https://invidious.tiekoetter.com/watch?v=$2",
   "https://fastsi.de/invidious/watch?v=$2"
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
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/viewer/@$2/$4",
   "https://fastsi.de/proxitok/@$2/video/$4"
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
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@([\\w.-]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/account/$2",
   "https://fastsi.de/proxitok/@$2"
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
  "group": "tiktok:einzz"
 },
 {
  "select": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?tiktok\\.com/@/(video|photo)/([0-9]+)/?([?#].*)?$",
  "replace": [
   "https://exporttok.com/tiktok/viewer/@/$3"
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
  "group": "twitch:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(@[A-Za-z0-9_.-]+|channel/UC[A-Za-z0-9_-]{22})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/$2"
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
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/(shorts|live)/([A-Za-z0-9_-]{11})/?([?#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$3",
   "https://fastsi.de/piped/watch?v=$3"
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
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/playlist\\?(.*&)?list=([A-Za-z0-9_-]+)([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/playlist?list=$3",
   "https://fastsi.de/piped/playlist?list=$3"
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
  "group": "youtube:invidious-nadeko"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "replace": [
   "https://fastsi.de/invidious/watch?v=$3",
   "https://fastsi.de/piped/watch?v=$3"
  ],
  "group": "youtube:fastside"
 },
 {
  "select": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.)?youtube\\.com/watch\\?(.*&)?v=([A-Za-z0-9_-]{11})([&#].*)?$",
  "replace": [
   "https://inv.nadeko.net/watch?v=$3",
   "https://invidious.nerdvpn.de/watch?v=$3",
   "https://yt.chocolatemoo53.com/watch?v=$3",
   "https://invidious.tiekoetter.com/watch?v=$3",
   "https://fastsi.de/invidious/watch?v=$3"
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
  "group": "facebook:peekvoya"
 },
 {
  "select": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/profile\\.php\\?(.*&)?id=([0-9]+)([&#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|m\\.|web\\.|mbasic\\.)?facebook\\.com/profile\\.php\\?(.*&)?id=([0-9]+)([&#].*)?$",
  "replace": [
   "https://peekvoya.com/#reroute=$3"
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
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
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
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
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
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xtwitterviewer.com/#reroute=https://x.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?twitter\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?twitter\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/i/status/$2",
   "https://xcancel.com/i/status/$2",
   "https://nitter.net/i/status/$2",
   "https://fastsi.de/shitter/i/status/$2"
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
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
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
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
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
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://twstalker.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:twstalker"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2",
   "https://fastsi.de/shitter/$2"
  ],
  "group": "twitter:xitter"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/([A-Za-z0-9_]+/status/[0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xtwitterviewer.com/#reroute=https://x.com/$2",
   "https://xcancel.com/$2",
   "https://nitter.net/$2"
  ],
  "group": "twitter:xtwitterviewer"
 },
 {
  "select": "^https?://(www\\.|mobile\\.)?x\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "except": [],
  "pattern": "^https?://(www\\.|mobile\\.)?x\\.com/i/web/status/([0-9]+)(/[a-z]+(/[0-9]+)?)?/?([?#].*)?$",
  "replace": [
   "https://xitter.cf/i/status/$2",
   "https://xcancel.com/i/status/$2",
   "https://nitter.net/i/status/$2",
   "https://fastsi.de/shitter/i/status/$2"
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
  "group": "articles:archive"
 }
];
  const PLATFORMS = [
 {
  "id": "twitter",
  "title": "X / Twitter",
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
  "stable": {
   "group": "articles:archive",
   "name": "archive.today (.is)"
  },
  "experimental": []
 },
 {
  "id": "facebook",
  "title": "Facebook",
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
   "version": "1.1",
   "width": "2048",
   "height": "2048",
   "viewBox": "0 0 2048 2048"
  },
  [
   [
    "path",
    {
     "d": "M294,0c328.44,0,656.88,0,990.29,0C1448.51,0,1607.76,0,1767,0c-.66,.99-1.32,1.98-2,3c-2.63,.29-5.03,.38-7.66,.34c-.4,0-.4,0-2.4,0c-2.62,0-5.24-.02-7.85-.05c-1.82,0-3.63-.01-5.44-.01c-4.78-.01-9.56-.04-14.34-.07c-4.87-.03-9.74-.05-14.61-.06c-9.57-.04-19.13-.09-28.7-.15c.33,1.32,.66,2.64,1,4c0-.66,0-1.32,0-2c.5-.16,.5-.16,3-1c-.33,1.32-.66,2.64-1,4c.64-.33,1.28-.66,1.94-1c2.63-1.28,2.96-1,6.06-1c.66,.99,1.32,1.98,2,3c2.79,.79,5.1,1,8,1c2,.65,4,1.32,6,2c4.67,1.17,4.67,1.17,7,0c.45,.5,.91,.99,1.38,1.5C1721,15,1721,15,1723,15c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c.33-.66,.66-1.32,1-2c0,.66,0,1.32,0,2c.62,.07,.62,.07,3.75,.44c2.82,.35,5.52,.76,8.25,1.56c0,.66,0,1.32,0,2c1.32-.33,2.64-.66,4-1c.33,.66,.66,1.32,1,2c2.32,.41,4.66,.74,7,1c0,.66,0,1.32,0,2c.58-.21,1.16-.41,1.75-.62c2.77-.47,3.9,.19,6.25,1.62c0,.66,0,1.32,0,2c.8,.1,1.61,.21,2.44,.31c11.66,2.25,11.66,2.25,15.56,6.69c.66-.33,1.32-.66,2-1c0,.66,0,1.32,0,2c.89,.12,1.77,.25,2.69,.38c4.99,.94,9.11,2.74,13.31,5.62c0,.66,0,1.32,0,2c1.16,.25,2.31,.5,3.5,.75c4.46,1.11,8.61,2.77,12.5,5.25c.33,.66,.66,1.32,1,2c1.65,0,3.3,0,5,0c0,.99,0,1.98,0,3c.91,.29,1.82,.58,2.75,.88c2.57,.89,4.86,1.83,7.25,3.12c0,.66,0,1.32,0,2c1.98,.66,3.96,1.32,6,2c0,.66,0,1.32,0,2c1.32-.33,2.64-.66,4-1c0,.99,0,1.98,0,3c.97,.27,1.94,.54,2.94,.81c1.01,.39,2.02,.79,3.06,1.19c.33,.99,.66,1.98,1,3c.8,.12,1.61,.25,2.44,.38c.84,.2,1.69,.41,2.56,.62c.33,.66,.66,1.32,1,2c1.98,1.05,3.97,2.05,6,3c0,.66,0,1.32,0,2c.28,.13,.28,.13,1.69,.81c2.51,1.29,4.89,2.74,7.31,4.19c.7,.31,1.4,.62,2.13,.94c2.3,1.3,3.31,2.95,4.87,5.06c.99,.33,1.98,.66,3,1c0,.66,0,1.32,0,2c.58,.29,1.16,.58,1.75,.88c2.08,1.04,4.17,2.08,6.25,3.12c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c2.27,2.16,4.43,4.39,6.56,6.69c1.44,1.31,1.44,1.31,3.31,2.14c2.53,1.39,3.87,2.99,5.69,5.23c3.11,3.83,3.11,3.83,6.44,4.94c1.5,1.53,1.5,1.53,3.12,3.49c4.08,4.81,8.51,9.21,13.01,13.64c4.87,4.79,9.58,9.55,13.87,14.87c.34,.34,.34,.34,2.06,2.06c1.94,1.94,1.94,1.94,4.07,4.63C1944,160,1944,160,1946,161c.43,.74,.87,1.49,1.31,2.25c1.69,2.75,1.69,2.75,4.25,5.31c2.18,2.18,3.18,3.72,4.44,6.44c.66,.33,1.32,.66,2,1c0,.99,0,1.98,0,3c.66,0,1.32,0,2,0c0,.99,0,1.98,0,3c.99,.33,1.98,.66,3,1c.33,.99,.66,1.98,1,3c.66,.33,1.32,.66,2,1c.15,.5,.15,.5,.94,3c.17,.5,.17,.5,1.06,3c.99,.33,1.98,.66,3,1c.33,1.65,.66,3.3,1,5c.66,0,1.32,0,2,0c.13,.48,.13,.48,.81,2.94c.39,1.01,.79,2.02,1.19,3.06c.99,.33,1.98,.66,3,1c1.39,1.96,1.39,1.96,2.69,4.38c.43,.79,.87,1.58,1.32,2.39C1984,215,1984,215,1984,218c.66,0,1.32,0,2,0c3.61,6.45,7.05,12.97,10.38,19.56c.35,.71,.71,1.41,1.08,2.13c2.54,5.07,2.54,5.07,2.54,7.31c.66,0,1.32,0,2,0c0,1.32,0,2.64,0,4c.66,.33,1.32,.66,2,1c2,3,2,3,2,7c.66,.33,1.32,.66,2,1c1.19,2.23,2.27,4.45,3.31,6.75c.31,.68,.62,1.35,.94,2.05c2.86,6.3,5.38,12.7,7.75,19.2c.42,1.15,.84,2.31,1.28,3.5c2.69,7.46,5.24,14.97,7.72,22.5c1.97,5.91,1.97,5.91,2.69,7.89c2.45,6.91,3.89,13.99,5.37,21.17c.51,2.45,1.02,4.9,1.54,7.35c.12,.57,.12,.57,.73,3.48c.54,2.5,1.12,4.98,1.76,7.45c1,4.02,1.77,8.03,2.47,12.1c.07,.37,.07,.37,.4,2.25c.65,3.81,1.23,7.59,1.6,11.44c.44,3.88,1.26,7.16,2.44,10.87c-.33,.33-.66,.66-1,1c.14,.67,.28,1.34,.43,2.03c.74,3.84,.71,7.61,.7,11.5c0,.87,0,1.73,0,2.62c.01,2.91,0,5.82,0,8.73c0,2.11,0,4.22,0,6.34c.01,5.83,.01,11.67,0,17.5c0,6.34,.01,12.67,.01,19.01c.01,11.11,.01,22.23,.01,33.34c-.01,11.93,0,23.86,0,35.79c0,.75,0,1.5,0,2.28c0,3.07,0,6.13,0,9.2c.01,32,.02,64.01,.02,96.02c0,3.44,0,6.89,0,10.34c0,.85,0,1.71,0,2.59c0,18.94,0,37.88,0,56.83c0,7.79,0,15.59,.01,23.39c0,.43,0,.43,0,2.61c0,49.38,.01,98.75,.01,148.13c0,1.85,0,3.7,0,5.55c0,8.34,0,16.69,0,25.04c0,3.72,0,7.44,0,11.16c0,1.86,0,3.73,0,5.59c-.01,58.9,0,117.8,.02,176.7c0,14.84,0,29.68,.01,44.52c0,.46,0,.46,0,2.77c0,28.16,.01,56.31,.01,84.47c0,.88,0,1.77,0,2.68c0,19.4,0,38.8,0,58.21c0,6.94,0,13.88,0,20.83c0,1.72,0,3.45,0,5.18c0,27.53,0,55.06,.01,82.59c.01,27.73,.01,55.46,.01,83.19c0,3.83,0,7.66-.01,11.49c0,.38,0,.38,0,2.28c0,11.89,.01,23.79,.01,35.68c.01,11.7,.01,23.39,0,35.08c0,6.26,0,12.52,.01,18.77c0,5.69,0,11.39-.01,17.08c0,2.04,0,4.09,.01,6.14c.02,10.09-.02,19.84-2.26,29.75c.66,.33,1.32,.66,2,1c-.66,0-1.32,0-2,0c.03,1,.06,1.99,.09,3.02c-.09,4.03-.66,7.79-1.46,11.73c-.29,1.43-.57,2.86-.85,4.29c-.14,.68-.27,1.37-.41,2.07c-.46,2.35-.85,4.71-1.24,7.08c-2.21,12.22-5.43,24.32-8.55,36.34c-.66,2.81-1.13,5.62-1.58,8.47c-.66,0-1.32,0-2,0c-.1,.68-.2,1.36-.3,2.05c-.9,5.64-2.19,10.6-4.43,15.83c-1.74,4.28-3.21,8.63-4.71,13c-4.34,12.5-9.52,24.28-15.52,36.06c-1.01,2-2,4-2.98,6.01c-11.64,23.71-25.57,45.68-41.06,67.05c-.25,.34-.25,.34-1.5,2.08c-6.14,8.51-12.58,16.48-19.82,24.09c-2.21,2.33-4.34,4.7-6.43,7.14c-2.94,3.41-6.1,6.56-9.31,9.71c-1.77,1.81-3.39,3.66-5,5.61c-5.74,6.67-12.46,12.44-18.94,18.37c-.93,.85-1.85,1.71-2.81,2.59c-5.88,5.36-11.98,10.43-18.19,15.41c-.43,.35-.43,.35-2.62,2.12c-.81,.64-1.61,1.28-2.44,1.94c-.72,.57-1.43,1.14-2.16,1.73C1870,1958,1870,1958,1868,1958c0,.66,0,1.32,0,2c-1.68,1.2-3.42,2.31-5.19,3.38c-3.84,2.33-7.32,4.8-10.81,7.62c-2.05,1.44-4.11,2.86-6.19,4.25c-1.04,.71-2.09,1.41-3.17,2.14C1840,1979,1840,1979,1838,1979c0,.66,0,1.32,0,2c-5.75,3-5.75,3-8,3c0,.66,0,1.32,0,2c-1.29,.67-2.58,1.34-3.87,2c-.72,.37-1.44,.74-2.18,1.13c-1.95,.87-1.95,.87-3.95,.87c-.33,.66-.66,1.32-1,2c-1.98,1.03-3.98,2.03-6,3c-.99,.66-1.98,1.32-3,2c-.99,0-1.98,0-3,0c.33,.99,.66,1.98,1,3c-.64,.05-1.28,.1-1.93,.15c-.42,.04-.42,.04-2.51,.23c-.82,.06-1.64,.13-2.49,.21c-.69,.13-1.37,.27-2.07,.41c-.33,.66-.66,1.32-1,2c-3.38,2.36-6.88,3.73-10.75,5.11c-4.95,1.95-9.63,4.53-14.35,6.98c-1.9,.91-1.9,.91-5.02,1.91c-2.88,1-2.88,1-4.88,3c-.99,0-1.98,0-3,0c-.66,.66-1.32,1.32-2,2c-.66,0-1.32,0-2,0c-.62,.33-1.24,.66-1.87,1c-2.13,1-2.13,1-6.13,1c0,.66,0,1.32,0,2c-.99-.33-1.98-.66-3-1c-.33,.99-.66,1.98-1,3c-1.32,0-2.64,0-4,0c-1.34,.32-2.67,.66-4,1c-.99,0-1.98,0-3,0c-.33,.99-.66,1.98-1,3c-4.75,1-4.75,1-7,1c-.66,.33-1.32,.66-2,1c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0c0,.66,0,1.32,0,2c-.6,.14-1.2,.29-1.81,.44c-1.75,.45-3.48,.99-5.19,1.56c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0c-.33,.99-.66,1.98-1,3c-2.76,.6-5.16,1-8,1c-2.19,1-2.19,1-4,2c-.33-.33-.66-.66-1-1c-.99,.33-1.98,.66-3,1c-.66,0-1.32,0-2,0c-.66,.66-1.32,1.32-2,2c-.99,0-1.98,0-3,0c-.53,.15-.53,.15-3.19,.94c-6.35,1.77-12.22,2.06-18.81,2.06c-2.83,.45-5.28,1.09-8,2c-6.41,.93-12.82,1.14-19.29,1.13c-.88,0-1.76,0-2.68,0c-2.95,0-5.9,0-8.85,0c-2.16,0-4.31,0-6.46,0c-5.93,0-11.85,0-17.78,0c-6.44,0-12.88,0-19.33,0c-11.29,.01-22.59,.01-33.88,0c-12.12,0-24.24,0-36.36,0c-.76,0-1.53,0-2.32,0c-3.12,0-6.23,0-9.35,0c-29.04,.01-58.08,.01-87.12,.01c-.43,0-.43,0-2.6,0c-.44,0-.44,0-2.62,0c-26.24-.01-52.48-.01-78.72-.01c-1.76,0-3.51,0-5.27,0c-7.06,0-14.11,0-21.17,.01c-19.73,0-39.46,0-59.19,0c-.9,0-1.8,0-2.73,0c-28.63,0-57.26,0-85.89-.01c-.47,0-.47,0-2.82,0c-15.08,0-30.16,0-45.25,0c-59.84,0-119.68,0-179.52,0c-15.09,0-30.17,0-45.26,0c-.46,0-.46,0-2.81,0c-28.61,.01-57.22,.01-85.83,.01c-.45,0-.45,0-2.72,0c-19.7,0-39.41,0-59.11-.01c-7.05,0-14.1,0-21.15,0c-1.75,0-3.51,0-5.26,0c-26.24,0-52.48,0-78.72,.01c-.87,0-1.73,0-2.61,0c-.86,0-1.72,0-2.61,0c-28.94,0-57.89,0-86.83-.01c-3.11,0-6.21,0-9.31,0c-.38,0-.38,0-2.31,0c-12.09,0-24.19,0-36.28,0c-11.87,.01-23.75,0-35.62,0c-6.36,0-12.72,0-19.07,0c-5.78,0-11.55,0-17.32,0c-2.09,0-4.17,0-6.26,0c-2.81,0-5.62,0-8.44,0c-.82,0-1.64,0-2.48,0c-5.57-.02-5.57-.02-7.8-1.13c0-.66,0-1.32,0-2c-.97,.19-1.94,.37-2.94,.56c-4.44,.66-8.64,.09-13.06-.56c0-.66,0-1.32,0-2c-.8,.23-1.61,.45-2.44,.69c-4.09,.36-6.37-.53-10.14-1.93c-2.53-.79-4.78-1.07-7.42-1.26c-4.2-.32-7.72-1.25-11.66-2.68c-7.39-2.59-15.1-4.28-22.71-6.07c-2.63-.75-2.63-.75-4.85-1.9c-.3-.14-.3-.14-1.78-.85c-.66,.33-1.32,.66-2,1c0-.66,0-1.32,0-2c-2.64-.33-5.28-.66-8-1c0-.66,0-1.32,0-2c-.86-.12-1.72-.23-2.61-.36c-3.44-.65-6.39-1.66-9.64-2.95c-1.13-.45-2.26-.89-3.43-1.35c-2.06-.83-4.12-1.67-6.18-2.52c-3.58-1.49-6.73-2.75-10.58-3.38c-3.02-.52-3.47-1.31-5.56-3.44c-1.67-1.01-1.67-1.01-3.52-1.91c-.69-.35-1.39-.69-2.1-1.05c-.75-.36-1.5-.72-2.27-1.09c-.77-.39-1.55-.77-2.35-1.17c-2.48-1.22-4.96-2.44-7.45-3.65c-2.46-1.21-4.93-2.43-7.39-3.64c-1.53-.76-3.07-1.51-4.6-2.26c-6.66-3.28-12.83-7.16-18.94-11.35c-2.61-1.76-5.06-3.22-7.88-4.63C207,1979,207,1979,206,1977c-1.32-.7-2.65-1.36-4-2c-7.93-4.91-15.46-10.52-23-16c-.69-.5-1.37-1-2.08-1.51c-2.13-1.55-4.24-3.11-6.36-4.68c-.65-.47-1.3-.95-1.97-1.44c-3.19-2.37-6.1-4.81-8.88-7.67c-2.76-2.85-5.67-5.32-8.79-7.79c-6.39-5.15-12.13-10.86-17.9-16.69c-1.78-1.79-3.56-3.57-5.34-5.36c-5.25-5.26-10.42-10.53-15.25-16.19c-1.37-1.6-2.79-3.15-4.24-4.69c-5.1-5.42-9.76-10.86-14.04-16.96c-1.61-2.26-3.24-4.47-4.92-6.67c-5.95-7.77-11.53-15.66-16.75-23.94c-3.3-5.23-3.3-5.23-5.48-7.41c-3-4.62-3-4.62-3-7c-.66-.33-1.32-.66-2-1c-1.25-1.74-1.25-1.74-2.56-3.87c-.22-.35-.22-.35-1.32-2.12C57,1822,57,1822,56,1819c-1.29-1.37-2.62-2.71-4-4c.33-.99,.66-1.98,1-3c-.99-.33-1.98-.66-3-1c0-.99,0-1.98,0-3c-1.02-2.02-1.02-2.02-2.37-4.25c-1.69-2.9-2.99-5.5-3.82-8.75c-.27-.99-.53-1.98-.81-3c-.66-.33-1.32-.66-2-1c-.93-1.88-1.77-3.81-2.56-5.75c-.44-1.05-.87-2.09-1.32-3.17C36,1779,36,1779,35.47,1776.17c-.15-.71-.31-1.43-.47-2.17c-.66-.33-1.32-.66-2-1c-1.66-3.6-2.95-7.35-4.3-11.08c-.66-1.81-1.33-3.61-2.01-5.4c-3.68-9.97-6.78-20.11-9.88-30.27c-.21-.7-.43-1.41-.65-2.14c-2.49-8.13-4.75-16.18-6.38-24.54c-.82-2.7-1.62-3.82-3.78-5.57c.66-.66,1.32-1.32,2-2c-.99-.66-1.98-1.32-3-2c-.7-2.66-.78-5.24-1-8c-.33,0-.66,0-1,0c.01,1.24,.01,2.49,.02,3.77c.01,4.7,.03,9.4,.03,14.09c.01,2.02,.02,4.04,.03,6.06c.04,9.95,.05,19.89-.46,29.83c-.03,.7-.06,1.4-.09,2.12c-.21,3.53-.52,5.11-2.53,8.13c0-328.19,0-656.38,0-989.55C0,598.99,0,446.49,0,294c2.35,3.52,2.27,5.04,2.32,9.22c.02,1.28,.04,2.56,.06,3.88c.01,1.4,.02,2.79,.03,4.19c.02,1.43,.04,2.86,.06,4.29c.05,3.77,.09,7.53,.13,11.29c.04,3.84,.09,7.69,.14,11.53c.1,7.53,.18,15.07,.26,22.6c2.3-2.3,2.32-3.01,2.63-6.12c.06-.64,.06-.64,.37-3.88c.99-.33,1.98-.66,3-1c.12-.64,.24-1.28,.37-1.94c.16-.87,.33-1.73,.51-2.62c.08-.43,.08-.43,.49-2.57c1.03-4.69,2.41-9.25,3.92-13.81c.22-.67,.44-1.33,.66-2.02c.45-1.36,.91-2.72,1.37-4.08c1.45-4.48,1.71-8.21,1.68-12.96c2-3,2-3,4-5c-.66-.33-1.32-.66-2-1c.99-.99,1.98-1.98,3-3c-.33-.99-.66-1.98-1-3c.47-.33,.95-.66,1.44-1c1.99-2.56,2.03-4.83,2.31-7.99c.32-2.55,1.16-4.69,2.25-7.01c.66,0,1.32,0,2,0c2.65-9.18,2.65-9.18,3.38-12.94c.8-2.65,2.16-4.7,3.62-7.06c1.02-1.99,2.02-3.99,3-6c.66,0,1.32,0,2,0c.27-.87,.54-1.73,.81-2.62C44,250,44,250,45.56,246.94C47,244,47,244,47.44,241.6c.6-2.78,1.55-4.67,3-7.1c1.8-3.11,3.24-6.15,4.56-9.5c.66-.66,1.32-1.32,2-2c.33-.99,.66-1.98,1-3c.99-.33,1.98-.66,3-1c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c-.23-.72-.45-1.44-.69-2.19c-.41-3.69,.45-4.9,2.69-7.81c1.65-1.35,3.32-2.69,5-4c3.85-4.17,3.85-4.17,4.44-7.37c.82-3.85,3.01-6.68,5.56-9.63c.66-.33,1.32-.66,2-1c.33-.66,.66-1.32,1-2c.66,.33,1.32,.66,2,1c.29-.76,.58-1.53,.88-2.31C88,179,88,179,90,176c.66,0,1.32,0,2,0c.25-.72,.5-1.44,.75-2.19c1.36-3.06,3.14-5.22,5.25-7.81c.33-.99,.66-1.98,1-3c.99-.33,1.98-.66,3-1c1.03-1.31,2.03-2.65,3-4c.66-.33,1.32-.66,2-1c.33-.99,.66-1.98,1-3c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66-.66,1.32-1.32,2-2c0-.99,0-1.98,0-3c2.97-3.4,5.98-5.94,10-8c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0-1.98,0-3.96,0-6c.39-.07,.39-.07,2.38-.44c3.83-.82,4.37-1.18,6.62-4.56c.99-.33,1.98-.66,3-1c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c-.33-.99-.66-1.98-1-3c4.39-4,4.39-4,6-5c.99,.33,1.98,.66,3,1c-.33-1.32-.66-2.64-1-4c1.65,0,3.3,0,5,0c.27-.58,.54-1.15,.81-1.75c2.43-4.6,4.24-6.6,9.19-8.25c.66,0,1.32,0,2,0c.21-.62,.41-1.24,.63-1.87c1.92-2.98,4.04-3.26,7.37-4.13c0-1.32,0-2.64,0-4c.99-.33,1.98-.66,3-1c.7-.74,1.4-1.48,2.13-2.25c5.04-4.83,10.8-8.21,17.87-8.75c.33-.99,.66-1.98,1-3c1.32-.37,2.66-.71,4-1c.33-.66,.66-1.32,1-2c.99-.66,1.98-1.32,3-2c.33-.99,.66-1.98,1-3c1.13-.12,2.27-.25,3.44-.37c.59-.11,.59-.11,3.56-.63c.33-.66,.66-1.32,1-2c2.13-1.28,4.24-2.47,6.44-3.62c.6-.33,1.2-.65,1.81-.99C229.74,55,229.74,55,232,55c.33-.66,.66-1.32,1-2c2.56-.62,2.56-.62,5-1c.33-1.32,.66-2.64,1-4c.66,0,1.32,0,2,0c.33,.33,.66,.66,1,1c.33-.99,.66-1.98,1-3c1.65,0,3.3,0,5,0c.33-.66,.66-1.32,1-2c2-.68,4-1.35,6-2c.33-.33,.33-.33,2-2c1.98-.71,3.98-1.39,6-2c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c.33-.66,.66-1.32,1-2c5.29-4,5.29-4,10-4c1.56-1.44,1.56-1.44,3-3c3.09-1.03,4.77-1,8-1c.33-.66,.66-1.32,1-2c1.84-1.84,4.57-2.22,7-3c.33,.33,.66,.66,1,1c.66-.66,1.32-1.32,2-2c2.13,.37,2.13,.37,4,1c-.33-.99-.66-1.98-1-3c3.3,0,6.6,0,10,0c.33-.66,.66-1.32,1-2c.66,.33,1.32,.66,2,1c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c.66-.66,1.32-1.32,2-2c1.32,0,2.64,0,4,0c2.33-.96,4.53-2.08,6.78-3.22c2.59-.91,3.64-.47,6.22,.22c2.25-1.94,2.25-1.94,4-4c.33,.33,.66,.66,1,1c.66-.66,1.32-1.32,2-2c2.06,.38,2.06,.38,4,1c.33,0,.66,0,1,0c0-.66,0-1.32,0-2c2.05-.23,4.1-.46,6.15-.68C358,5,358,5,359,4c-5.72-.77-11.35-1.05-17.12-1c-9.64,.04-19.25-.23-28.88-.5c-1.76-.05-3.52-.1-5.27-.14c-4.25-.12-8.49-.24-12.73-.36c-.33-.66-.66-1.32-1-2ZM1677,2c-.33,.5-.33,.5-2,3c3.01,.93,3.87,1.04,7,0c.33-.99,.66-1.98,1-3c-2.87-.19-2.87-.19-6,0ZM353,7c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0Zm-6,1c1,3,1,3,1,3Zm-6,2c1,2,1,2,1,2Zm-7,2c0,.66,0,1.32,0,2c.66-.33,1.32-.66,2-1c-.66-.33-1.32-.66-2-1ZM211,65c1,2,1,2,1,2ZM189,80c1,2,1,2,1,2Zm-4,2c0,.66,0,1.32,0,2c.66-.33,1.32-.66,2-1c-.66-.33-1.32-.66-2-1Zm-2,2c1,2,1,2,1,2Zm-2,1c1,3,1,3,1,3Zm-20,16c1,2,1,2,1,2ZM3,363c1,2,1,2,1,2ZM1,377c0,5,0,10,0,15c.66-.33,1.32-.66,2-1c-.33-4.67-.67-9.33-1-14c-.33,0-.66,0-1,0Zm0,16c1,2,1,2,1,2ZM1,1658c0,.66,0,1.32,0,2c.66-.33,1.32-.66,2-1c-.66-.33-1.32-.66-2-1Zm0,4c1,3,1,3,1,3Zm3,10c1,3,1,3,1,3Zm1,5c1,2,1,2,1,2Zm1,6c1,2,1,2,1,2Zm1,4c1,2,1,2,1,2Zm1674,354c.33,.66,.66,1.32,1,2c.33-.66,.66-1.32,1-2c-.66,0-1.32,0-2,0Z",
     "fill": "#4169E8"
    },
    []
   ],
   [
    "path",
    {
     "d": "M294,0c328.44,0,656.88,0,990.29,0C1448.51,0,1607.76,0,1767,0c-.66,.99-1.32,1.98-2,3c-2.63,.29-5.03,.38-7.66,.34c-.4,0-.4,0-2.4,0c-2.62,0-5.24-.02-7.85-.05c-1.82,0-3.63-.01-5.44-.01c-4.78-.01-9.56-.04-14.34-.07c-4.87-.03-9.74-.05-14.61-.06c-9.57-.04-19.13-.09-28.7-.15c.33,1.32,.66,2.64,1,4c0-.66,0-1.32,0-2c.5-.16,.5-.16,3-1c-.33,1.32-.66,2.64-1,4c.64-.33,1.28-.66,1.94-1c2.63-1.28,2.96-1,6.06-1c.66,.99,1.32,1.98,2,3c2.79,.79,5.1,1,8,1c2,.65,4,1.32,6,2c4.67,1.17,4.67,1.17,7,0c.45,.5,.91,.99,1.38,1.5C1721,15,1721,15,1723,15c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c.33-.66,.66-1.32,1-2c0,.66,0,1.32,0,2c.62,.07,.62,.07,3.75,.44c2.82,.35,5.52,.76,8.25,1.56c0,.66,0,1.32,0,2c1.32-.33,2.64-.66,4-1c.33,.66,.66,1.32,1,2c2.32,.41,4.66,.74,7,1c0,.66,0,1.32,0,2c.58-.21,1.16-.41,1.75-.62c2.77-.47,3.9,.19,6.25,1.62c0,.66,0,1.32,0,2c.8,.1,1.61,.21,2.44,.31c11.66,2.25,11.66,2.25,15.56,6.69c.66-.33,1.32-.66,2-1c0,.66,0,1.32,0,2c.89,.12,1.77,.25,2.69,.38c4.99,.94,9.11,2.74,13.31,5.62c0,.66,0,1.32,0,2c1.16,.25,2.31,.5,3.5,.75c4.46,1.11,8.61,2.77,12.5,5.25c.33,.66,.66,1.32,1,2c1.65,0,3.3,0,5,0c0,.99,0,1.98,0,3c.91,.29,1.82,.58,2.75,.88c2.57,.89,4.86,1.83,7.25,3.12c0,.66,0,1.32,0,2c1.98,.66,3.96,1.32,6,2c0,.66,0,1.32,0,2c1.32-.33,2.64-.66,4-1c0,.99,0,1.98,0,3c.97,.27,1.94,.54,2.94,.81c1.01,.39,2.02,.79,3.06,1.19c.33,.99,.66,1.98,1,3c.8,.12,1.61,.25,2.44,.38c.84,.2,1.69,.41,2.56,.62c.33,.66,.66,1.32,1,2c1.98,1.05,3.97,2.05,6,3c0,.66,0,1.32,0,2c.28,.13,.28,.13,1.69,.81c2.51,1.29,4.89,2.74,7.31,4.19c.7,.31,1.4,.62,2.13,.94c2.3,1.3,3.31,2.95,4.87,5.06c.99,.33,1.98,.66,3,1c0,.66,0,1.32,0,2c.58,.29,1.16,.58,1.75,.88c2.08,1.04,4.17,2.08,6.25,3.12c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c2.27,2.16,4.43,4.39,6.56,6.69c1.44,1.31,1.44,1.31,3.31,2.14c2.53,1.39,3.87,2.99,5.69,5.23c3.11,3.83,3.11,3.83,6.44,4.94c1.5,1.53,1.5,1.53,3.12,3.49c4.08,4.81,8.51,9.21,13.01,13.64c4.87,4.79,9.58,9.55,13.87,14.87c.34,.34,.34,.34,2.06,2.06c1.94,1.94,1.94,1.94,4.07,4.63C1944,160,1944,160,1946,161c.43,.74,.87,1.49,1.31,2.25c1.69,2.75,1.69,2.75,4.25,5.31c2.18,2.18,3.18,3.72,4.44,6.44c.66,.33,1.32,.66,2,1c0,.99,0,1.98,0,3c.66,0,1.32,0,2,0c0,.99,0,1.98,0,3c.99,.33,1.98,.66,3,1c.33,.99,.66,1.98,1,3c.66,.33,1.32,.66,2,1c.15,.5,.15,.5,.94,3c.17,.5,.17,.5,1.06,3c.99,.33,1.98,.66,3,1c.33,1.65,.66,3.3,1,5c.66,0,1.32,0,2,0c.13,.48,.13,.48,.81,2.94c.39,1.01,.79,2.02,1.19,3.06c.99,.33,1.98,.66,3,1c1.39,1.96,1.39,1.96,2.69,4.38c.43,.79,.87,1.58,1.32,2.39C1984,215,1984,215,1984,218c.66,0,1.32,0,2,0c3.61,6.45,7.05,12.97,10.38,19.56c.35,.71,.71,1.41,1.08,2.13c2.54,5.07,2.54,5.07,2.54,7.31c.66,0,1.32,0,2,0c0,1.32,0,2.64,0,4c.66,.33,1.32,.66,2,1c2,3,2,3,2,7c.66,.33,1.32,.66,2,1c1.19,2.23,2.27,4.45,3.31,6.75c.31,.68,.62,1.35,.94,2.05c2.86,6.3,5.38,12.7,7.75,19.2c.42,1.15,.84,2.31,1.28,3.5c2.69,7.46,5.24,14.97,7.72,22.5c1.97,5.91,1.97,5.91,2.69,7.89c2.45,6.91,3.89,13.99,5.37,21.17c.51,2.45,1.02,4.9,1.54,7.35c.12,.57,.12,.57,.73,3.48c.54,2.5,1.12,4.98,1.76,7.45c1,4.02,1.77,8.03,2.47,12.1c.07,.37,.07,.37,.4,2.25c.65,3.81,1.23,7.59,1.6,11.44c.44,3.88,1.26,7.16,2.44,10.87c-.33,.33-.66,.66-1,1c.14,.67,.28,1.34,.43,2.03c.74,3.84,.71,7.61,.7,11.5c0,.87,0,1.73,0,2.62c.01,2.91,0,5.82,0,8.73c0,2.11,0,4.22,0,6.34c.01,5.83,.01,11.67,0,17.5c0,6.34,.01,12.67,.01,19.01c.01,11.11,.01,22.23,.01,33.34c-.01,11.93,0,23.86,0,35.79c0,.75,0,1.5,0,2.28c0,3.07,0,6.13,0,9.2c.01,32,.02,64.01,.02,96.02c0,3.44,0,6.89,0,10.34c0,.85,0,1.71,0,2.59c0,18.94,0,37.88,0,56.83c0,7.79,0,15.59,.01,23.39c0,.43,0,.43,0,2.61c0,49.38,.01,98.75,.01,148.13c0,1.85,0,3.7,0,5.55c0,8.34,0,16.69,0,25.04c0,3.72,0,7.44,0,11.16c0,1.86,0,3.73,0,5.59c-.01,58.9,0,117.8,.02,176.7c0,14.84,0,29.68,.01,44.52c0,.46,0,.46,0,2.77c0,28.16,.01,56.31,.01,84.47c0,.88,0,1.77,0,2.68c0,19.4,0,38.8,0,58.21c0,6.94,0,13.88,0,20.83c0,1.72,0,3.45,0,5.18c0,27.53,0,55.06,.01,82.59c.01,27.73,.01,55.46,.01,83.19c0,3.83,0,7.66-.01,11.49c0,.38,0,.38,0,2.28c0,11.89,.01,23.79,.01,35.68c.01,11.7,.01,23.39,0,35.08c0,6.26,0,12.52,.01,18.77c0,5.69,0,11.39-.01,17.08c0,2.04,0,4.09,.01,6.14c.02,10.09-.02,19.84-2.26,29.75c.66,.33,1.32,.66,2,1c-.66,0-1.32,0-2,0c.03,1,.06,1.99,.09,3.02c-.09,4.03-.66,7.79-1.46,11.73c-.29,1.43-.57,2.86-.85,4.29c-.14,.68-.27,1.37-.41,2.07c-.46,2.35-.85,4.71-1.24,7.08c-2.21,12.22-5.43,24.32-8.55,36.34c-.66,2.81-1.13,5.62-1.58,8.47c-.66,0-1.32,0-2,0c-.1,.68-.2,1.36-.3,2.05c-.9,5.64-2.19,10.6-4.43,15.83c-1.74,4.28-3.21,8.63-4.71,13c-4.34,12.5-9.52,24.28-15.52,36.06c-1.01,2-2,4-2.98,6.01c-11.64,23.71-25.57,45.68-41.06,67.05c-.25,.34-.25,.34-1.5,2.08c-6.14,8.51-12.58,16.48-19.82,24.09c-2.21,2.33-4.34,4.7-6.43,7.14c-2.94,3.41-6.1,6.56-9.31,9.71c-1.77,1.81-3.39,3.66-5,5.61c-5.74,6.67-12.46,12.44-18.94,18.37c-.93,.85-1.85,1.71-2.81,2.59c-5.88,5.36-11.98,10.43-18.19,15.41c-.43,.35-.43,.35-2.62,2.12c-.81,.64-1.61,1.28-2.44,1.94c-.72,.57-1.43,1.14-2.16,1.73C1870,1958,1870,1958,1868,1958c0,.66,0,1.32,0,2c-1.68,1.2-3.42,2.31-5.19,3.38c-3.84,2.33-7.32,4.8-10.81,7.62c-2.05,1.44-4.11,2.86-6.19,4.25c-1.04,.71-2.09,1.41-3.17,2.14C1840,1979,1840,1979,1838,1979c0,.66,0,1.32,0,2c-5.75,3-5.75,3-8,3c0,.66,0,1.32,0,2c-1.29,.67-2.58,1.34-3.87,2c-.72,.37-1.44,.74-2.18,1.13c-1.95,.87-1.95,.87-3.95,.87c-.33,.66-.66,1.32-1,2c-1.98,1.03-3.98,2.03-6,3c-.99,.66-1.98,1.32-3,2c-.99,0-1.98,0-3,0c.33,.99,.66,1.98,1,3c-.64,.05-1.28,.1-1.93,.15c-.42,.04-.42,.04-2.51,.23c-.82,.06-1.64,.13-2.49,.21c-.69,.13-1.37,.27-2.07,.41c-.33,.66-.66,1.32-1,2c-3.38,2.36-6.88,3.73-10.75,5.11c-4.95,1.95-9.63,4.53-14.35,6.98c-1.9,.91-1.9,.91-5.02,1.91c-2.88,1-2.88,1-4.88,3c-.99,0-1.98,0-3,0c-.66,.66-1.32,1.32-2,2c-.66,0-1.32,0-2,0c-.62,.33-1.24,.66-1.87,1c-2.13,1-2.13,1-6.13,1c0,.66,0,1.32,0,2c-.99-.33-1.98-.66-3-1c-.33,.99-.66,1.98-1,3c-1.32,0-2.64,0-4,0c-1.34,.32-2.67,.66-4,1c-.99,0-1.98,0-3,0c-.33,.99-.66,1.98-1,3c-4.75,1-4.75,1-7,1c-.66,.33-1.32,.66-2,1c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0c0,.66,0,1.32,0,2c-.6,.14-1.2,.29-1.81,.44c-1.75,.45-3.48,.99-5.19,1.56c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0c-.33,.99-.66,1.98-1,3c-2.76,.6-5.16,1-8,1c-2.19,1-2.19,1-4,2c-.33-.33-.66-.66-1-1c-.99,.33-1.98,.66-3,1c-.66,0-1.32,0-2,0c-.66,.66-1.32,1.32-2,2c-.99,0-1.98,0-3,0c-.53,.15-.53,.15-3.19,.94c-6.35,1.77-12.22,2.06-18.81,2.06c-2.83,.45-5.28,1.09-8,2c-6.41,.93-12.82,1.14-19.29,1.13c-.88,0-1.76,0-2.68,0c-2.95,0-5.9,0-8.85,0c-2.16,0-4.31,0-6.46,0c-5.93,0-11.85,0-17.78,0c-6.44,0-12.88,0-19.33,0c-11.29,.01-22.59,.01-33.88,0c-12.12,0-24.24,0-36.36,0c-.76,0-1.53,0-2.32,0c-3.12,0-6.23,0-9.35,0c-29.04,.01-58.08,.01-87.12,.01c-.43,0-.43,0-2.6,0c-.44,0-.44,0-2.62,0c-26.24-.01-52.48-.01-78.72-.01c-1.76,0-3.51,0-5.27,0c-7.06,0-14.11,0-21.17,.01c-19.73,0-39.46,0-59.19,0c-.9,0-1.8,0-2.73,0c-28.63,0-57.26,0-85.89-.01c-.47,0-.47,0-2.82,0c-15.08,0-30.16,0-45.25,0c-59.84,0-119.68,0-179.52,0c-15.09,0-30.17,0-45.26,0c-.46,0-.46,0-2.81,0c-28.61,.01-57.22,.01-85.83,.01c-.45,0-.45,0-2.72,0c-19.7,0-39.41,0-59.11-.01c-7.05,0-14.1,0-21.15,0c-1.75,0-3.51,0-5.26,0c-26.24,0-52.48,0-78.72,.01c-.87,0-1.73,0-2.61,0c-.86,0-1.72,0-2.61,0c-28.94,0-57.89,0-86.83-.01c-3.11,0-6.21,0-9.31,0c-.38,0-.38,0-2.31,0c-12.09,0-24.19,0-36.28,0c-11.87,.01-23.75,0-35.62,0c-6.36,0-12.72,0-19.07,0c-5.78,0-11.55,0-17.32,0c-2.09,0-4.17,0-6.26,0c-2.81,0-5.62,0-8.44,0c-.82,0-1.64,0-2.48,0c-5.57-.02-5.57-.02-7.8-1.13c0-.66,0-1.32,0-2c-.97,.19-1.94,.37-2.94,.56c-4.44,.66-8.64,.09-13.06-.56c0-.66,0-1.32,0-2c-.8,.23-1.61,.45-2.44,.69c-4.09,.36-6.37-.53-10.14-1.93c-2.53-.79-4.78-1.07-7.42-1.26c-4.2-.32-7.72-1.25-11.66-2.68c-7.39-2.59-15.1-4.28-22.71-6.07c-2.63-.75-2.63-.75-4.85-1.9c-.3-.14-.3-.14-1.78-.85c-.66,.33-1.32,.66-2,1c0-.66,0-1.32,0-2c-2.64-.33-5.28-.66-8-1c0-.66,0-1.32,0-2c-.86-.12-1.72-.23-2.61-.36c-3.44-.65-6.39-1.66-9.64-2.95c-1.13-.45-2.26-.89-3.43-1.35c-2.06-.83-4.12-1.67-6.18-2.52c-3.58-1.49-6.73-2.75-10.58-3.38c-3.02-.52-3.47-1.31-5.56-3.44c-1.67-1.01-1.67-1.01-3.52-1.91c-.69-.35-1.39-.69-2.1-1.05c-.75-.36-1.5-.72-2.27-1.09c-.77-.39-1.55-.77-2.35-1.17c-2.48-1.22-4.96-2.44-7.45-3.65c-2.46-1.21-4.93-2.43-7.39-3.64c-1.53-.76-3.07-1.51-4.6-2.26c-6.66-3.28-12.83-7.16-18.94-11.35c-2.61-1.76-5.06-3.22-7.88-4.63C207,1979,207,1979,206,1977c-1.32-.7-2.65-1.36-4-2c-7.93-4.91-15.46-10.52-23-16c-.69-.5-1.37-1-2.08-1.51c-2.13-1.55-4.24-3.11-6.36-4.68c-.65-.47-1.3-.95-1.97-1.44c-3.19-2.37-6.1-4.81-8.88-7.67c-2.76-2.85-5.67-5.32-8.79-7.79c-6.39-5.15-12.13-10.86-17.9-16.69c-1.78-1.79-3.56-3.57-5.34-5.36c-5.25-5.26-10.42-10.53-15.25-16.19c-1.37-1.6-2.79-3.15-4.24-4.69c-5.1-5.42-9.76-10.86-14.04-16.96c-1.61-2.26-3.24-4.47-4.92-6.67c-5.95-7.77-11.53-15.66-16.75-23.94c-3.3-5.23-3.3-5.23-5.48-7.41c-3-4.62-3-4.62-3-7c-.66-.33-1.32-.66-2-1c-1.25-1.74-1.25-1.74-2.56-3.87c-.22-.35-.22-.35-1.32-2.12C57,1822,57,1822,56,1819c-1.29-1.37-2.62-2.71-4-4c.33-.99,.66-1.98,1-3c-.99-.33-1.98-.66-3-1c0-.99,0-1.98,0-3c-1.02-2.02-1.02-2.02-2.37-4.25c-1.69-2.9-2.99-5.5-3.82-8.75c-.27-.99-.53-1.98-.81-3c-.66-.33-1.32-.66-2-1c-.93-1.88-1.77-3.81-2.56-5.75c-.44-1.05-.87-2.09-1.32-3.17C36,1779,36,1779,35.47,1776.17c-.15-.71-.31-1.43-.47-2.17c-.66-.33-1.32-.66-2-1c-1.66-3.6-2.95-7.35-4.3-11.08c-.66-1.81-1.33-3.61-2.01-5.4c-3.68-9.97-6.78-20.11-9.88-30.27c-.21-.7-.43-1.41-.65-2.14c-2.49-8.13-4.75-16.18-6.38-24.54c-.82-2.7-1.62-3.82-3.78-5.57c.66-.66,1.32-1.32,2-2c-.99-.66-1.98-1.32-3-2c-.7-2.66-.78-5.24-1-8c-.33,0-.66,0-1,0c.01,1.24,.01,2.49,.02,3.77c.01,4.7,.03,9.4,.03,14.09c.01,2.02,.02,4.04,.03,6.06c.04,9.95,.05,19.89-.46,29.83c-.03,.7-.06,1.4-.09,2.12c-.21,3.53-.52,5.11-2.53,8.13c0-328.19,0-656.38,0-989.55C0,598.99,0,446.49,0,294c2.35,3.52,2.27,5.04,2.32,9.22c.02,1.28,.04,2.56,.06,3.88c.01,1.4,.02,2.79,.03,4.19c.02,1.43,.04,2.86,.06,4.29c.05,3.77,.09,7.53,.13,11.29c.04,3.84,.09,7.69,.14,11.53c.1,7.53,.18,15.07,.26,22.6c2.3-2.3,2.32-3.01,2.63-6.12c.06-.64,.06-.64,.37-3.88c.99-.33,1.98-.66,3-1c.12-.64,.24-1.28,.37-1.94c.16-.87,.33-1.73,.51-2.62c.08-.43,.08-.43,.49-2.57c1.03-4.69,2.41-9.25,3.92-13.81c.22-.67,.44-1.33,.66-2.02c.45-1.36,.91-2.72,1.37-4.08c1.45-4.48,1.71-8.21,1.68-12.96c2-3,2-3,4-5c-.66-.33-1.32-.66-2-1c.99-.99,1.98-1.98,3-3c-.33-.99-.66-1.98-1-3c.47-.33,.95-.66,1.44-1c1.99-2.56,2.03-4.83,2.31-7.99c.32-2.55,1.16-4.69,2.25-7.01c.66,0,1.32,0,2,0c2.65-9.18,2.65-9.18,3.38-12.94c.8-2.65,2.16-4.7,3.62-7.06c1.02-1.99,2.02-3.99,3-6c.66,0,1.32,0,2,0c.27-.87,.54-1.73,.81-2.62C44,250,44,250,45.56,246.94C47,244,47,244,47.44,241.6c.6-2.78,1.55-4.67,3-7.1c1.8-3.11,3.24-6.15,4.56-9.5c.66-.66,1.32-1.32,2-2c.33-.99,.66-1.98,1-3c.99-.33,1.98-.66,3-1c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c-.23-.72-.45-1.44-.69-2.19c-.41-3.69,.45-4.9,2.69-7.81c1.65-1.35,3.32-2.69,5-4c3.85-4.17,3.85-4.17,4.44-7.37c.82-3.85,3.01-6.68,5.56-9.63c.66-.33,1.32-.66,2-1c.33-.66,.66-1.32,1-2c.66,.33,1.32,.66,2,1c.29-.76,.58-1.53,.88-2.31C88,179,88,179,90,176c.66,0,1.32,0,2,0c.25-.72,.5-1.44,.75-2.19c1.36-3.06,3.14-5.22,5.25-7.81c.33-.99,.66-1.98,1-3c.99-.33,1.98-.66,3-1c1.03-1.31,2.03-2.65,3-4c.66-.33,1.32-.66,2-1c.33-.99,.66-1.98,1-3c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66-.66,1.32-1.32,2-2c0-.99,0-1.98,0-3c2.97-3.4,5.98-5.94,10-8c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0-1.98,0-3.96,0-6c.39-.07,.39-.07,2.38-.44c3.83-.82,4.37-1.18,6.62-4.56c.99-.33,1.98-.66,3-1c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c-.33-.99-.66-1.98-1-3c4.39-4,4.39-4,6-5c.99,.33,1.98,.66,3,1c-.33-1.32-.66-2.64-1-4c1.65,0,3.3,0,5,0c.27-.58,.54-1.15,.81-1.75c2.43-4.6,4.24-6.6,9.19-8.25c.66,0,1.32,0,2,0c.21-.62,.41-1.24,.63-1.87c1.92-2.98,4.04-3.26,7.37-4.13c0-1.32,0-2.64,0-4c.99-.33,1.98-.66,3-1c.7-.74,1.4-1.48,2.13-2.25c5.04-4.83,10.8-8.21,17.87-8.75c.33-.99,.66-1.98,1-3c1.32-.37,2.66-.71,4-1c.33-.66,.66-1.32,1-2c.99-.66,1.98-1.32,3-2c.33-.99,.66-1.98,1-3c1.13-.12,2.27-.25,3.44-.37c.59-.11,.59-.11,3.56-.63c.33-.66,.66-1.32,1-2c2.13-1.28,4.24-2.47,6.44-3.62c.6-.33,1.2-.65,1.81-.99C229.74,55,229.74,55,232,55c.33-.66,.66-1.32,1-2c2.56-.62,2.56-.62,5-1c.33-1.32,.66-2.64,1-4c.66,0,1.32,0,2,0c.33,.33,.66,.66,1,1c.33-.99,.66-1.98,1-3c1.65,0,3.3,0,5,0c.33-.66,.66-1.32,1-2c2-.68,4-1.35,6-2c.33-.33,.33-.33,2-2c1.98-.71,3.98-1.39,6-2c0-.66,0-1.32,0-2c.66,0,1.32,0,2,0c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c.33-.66,.66-1.32,1-2c5.29-4,5.29-4,10-4c1.56-1.44,1.56-1.44,3-3c3.09-1.03,4.77-1,8-1c.33-.66,.66-1.32,1-2c1.84-1.84,4.57-2.22,7-3c.33,.33,.66,.66,1,1c.66-.66,1.32-1.32,2-2c2.13,.37,2.13,.37,4,1c-.33-.99-.66-1.98-1-3c3.3,0,6.6,0,10,0c.33-.66,.66-1.32,1-2c.66,.33,1.32,.66,2,1c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c.66-.66,1.32-1.32,2-2c1.32,0,2.64,0,4,0c2.33-.96,4.53-2.08,6.78-3.22c2.59-.91,3.64-.47,6.22,.22c2.25-1.94,2.25-1.94,4-4c.33,.33,.66,.66,1,1c.66-.66,1.32-1.32,2-2c2.06,.38,2.06,.38,4,1c.33,0,.66,0,1,0c0-.66,0-1.32,0-2c2.05-.23,4.1-.46,6.15-.68C358,5,358,5,359,4c-5.72-.77-11.35-1.05-17.12-1c-9.64,.04-19.25-.23-28.88-.5c-1.76-.05-3.52-.1-5.27-.14c-4.25-.12-8.49-.24-12.73-.36c-.33-.66-.66-1.32-1-2ZM1677,2c-.33,.5-.33,.5-2,3c3.01,.93,3.87,1.04,7,0c.33-.99,.66-1.98,1-3c-2.87-.19-2.87-.19-6,0ZM353,7c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0Zm-6,1c1,3,1,3,1,3Zm-6,2c1,2,1,2,1,2Zm-7,2c0,.66,0,1.32,0,2c.66-.33,1.32-.66,2-1c-.66-.33-1.32-.66-2-1ZM211,65c1,2,1,2,1,2ZM189,80c1,2,1,2,1,2Zm-4,2c0,.66,0,1.32,0,2c.66-.33,1.32-.66,2-1c-.66-.33-1.32-.66-2-1Zm112.05,32.05c-1.98,.92-3.98,1.8-5.98,2.66c-19.73,8.7-38.73,20.52-56.07,33.29c-.56,.41-1.13,.83-1.71,1.25C224.9,157.48,216.92,164.18,209,171c-.68,.58-1.36,1.16-2.07,1.76c-2,1.72-3.97,3.47-5.93,5.24c-.26,.23-.26,.23-1.55,1.4c-13.87,12.56-26.76,25.81-38.04,40.75c-1.51,1.99-3.05,3.95-4.59,5.9c-50.6,64.64-75.03,144.19-74.95,225.65c0,2.04-.01,4.08-.01,6.12c0,5.58,0,11.16,0,16.74c0,6.08-.01,12.17-.01,18.25c-.01,10.65-.01,21.3-.01,31.94c0,11.43,0,22.85-.01,34.27c0,.72,0,1.44,0,2.19c0,2.94,0,5.89,0,8.83c-.02,34.8-.03,69.6-.03,104.4c0,17.34-.01,34.68-.01,52.02c-.01,55.64-.02,111.29-.03,166.94c0,2.66,0,5.31,0,7.97c0,5.33,0,10.66,0,15.99c0,6.24,0,12.48,0,18.72c0,1.79,0,3.57,0,5.36c0,57.35-.02,114.69-.04,172.04c-.02,41.23-.03,82.45-.04,123.67c0,.85,0,1.7,0,2.58c0,18.63,0,37.26,0,55.89c0,6.66,0,13.33,0,20c0,1.65,0,3.31,0,4.97c0,26.38-.01,52.76-.03,79.15c-.01,26.58-.02,53.17-.01,79.75c0,3.68,0,7.37,0,11.05c0,.72,0,1.44,0,2.18c.01,11.38,0,22.77-.01,34.15c-.01,11.21-.01,22.43,0,33.65c0,5.99,0,11.98-.01,17.97c-.06,31.24,1.27,61.19,6.92,92c.4,2.21,.79,4.42,1.17,6.63c1.93,10.55,5.05,20.67,8.29,30.88c.15,.47,.15,.47,.9,2.87c6.54,20.86,14.92,40.79,25.1,60.13c.19,.37,.19,.37,1.17,2.27c12.43,23.89,28.23,45.41,45.83,65.73c.54,.62,1.08,1.25,1.64,1.89c10.16,11.68,20.69,22.92,32.36,33.11c.97,.85,1.93,1.71,2.93,2.59c18.96,16.55,39.92,31.33,62.06,43.32c1.46,.79,2.92,1.59,4.38,2.4c22.01,12.11,45.06,21.95,69.2,28.98c2.3,.67,4.58,1.37,6.87,2.07c12.97,3.87,26.24,6.3,39.56,8.64c.71,.13,1.42,.25,2.16,.38c18.57,3.17,37.45,3.92,56.25,3.87c2.06,0,4.12,.01,6.17,.01c5.6,.01,11.21,0,16.81,0c6.11-.01,12.22,0,18.34,0c10.69,.01,21.39,.01,32.09,.01c11.47-.01,22.94-.01,34.4-.01c.37,0,.37,0,2.21,0c2.96,0,5.92,.01,8.88,.01c27.51,.01,55.03,.01,82.54,0c.41,0,.41,0,2.47,0c.41,0,.41,0,2.47,0c24.87,0,49.73,0,74.6,0c1.67,0,3.34,0,5,0c6.7,0,13.4,0,20.1,0c18.73,0,37.46,0,56.18,0c.86,0,1.71,0,2.59,0c27.15,0,54.31,0,81.47,0c.44,0,.44,0,2.67,0c14.3,0,28.6-.01,42.89-.01c56.7-.01,113.41-.01,170.11,0c14.29,0,28.58,.01,42.87,.01c.44,0,.44,0,2.66,0c27.14,0,54.27,0,81.4,0c.42,0,.42,0,2.58,0c18.71,0,37.41,0,56.12,0c6.69,0,13.39,0,20.08,0c1.66,0,3.33,0,4.99,0c24.86,0,49.72,0,74.58,0c.81,0,1.63,0,2.47,0c.81,0,1.62,0,2.46,0c27.44,.01,54.88,.01,82.32,0c2.95-.01,5.9-.01,8.85-.01c.36,0,.36,0,2.19,0c11.43,0,22.87,0,34.3,.01c11.26,0,22.52,0,33.79-.01c6.01,0,12.03-.01,18.04,0c5.49,.01,10.98,0,16.46-.01c1.96,0,3.92,0,5.88,.01c18.87,.05,37.64-1.23,56.25-4.45c1.25-.21,2.51-.43,3.8-.65c68.54-12.17,131.69-43.15,183.1-89.98c1.66-1.5,3.33-2.98,5-4.46c4.53-3.99,8.69-8.02,12.57-12.63c2.13-2.42,4.41-4.65,6.72-6.9c5.13-5.09,9.65-10.52,14.12-16.19c.86-1.07,1.72-2.14,2.59-3.21c36.23-45.2,60.73-98.08,72.41-154.79c.19-.92,.39-1.84,.59-2.78c6.56-31.38,6.85-62.66,6.8-94.57c-.01-6.12,0-12.25,.01-18.38c.01-10.72,.01-21.44,0-32.15c-.01-11.48-.01-22.97-.01-34.45c0-.37,0-.37,.01-2.21c0-2.97,0-5.94,0-8.9c.02-27.57,.02-55.14,.01-82.71c-.01-26.56-.01-53.12-.01-79.68c0-1.67,0-3.34,0-5.02c0-6.71,0-13.43,.01-20.15c0-18.77,0-37.54,0-56.32c0-.43,0-.43,0-2.59c0-27.22,0-54.43-.01-81.65c0-.88,0-1.77,0-2.67c0-14.33-.01-28.65-.01-42.98c-.01-56.8-.01-113.6,0-170.41c0-14.32,.01-28.64,.01-42.95c0-.88,0-1.77,0-2.68c.01-27.19,.01-54.38,.01-81.57c0-.85,0-1.71,0-2.59c0-18.75,0-37.5-.01-56.26c0-6.71,0-13.42,0-20.13c0-1.67,0-3.34,0-5c0-26.55,0-53.1,.01-79.65c.01-27.49,0-54.98-.01-82.48c0-2.95,0-5.91-.01-8.87c0-.73,0-1.45,0-2.2c0-11.45,0-22.9,.01-34.34c.01-11.29,0-22.57-.01-33.85c-.01-6.03-.01-12.05,0-18.08c.05-29.22-.25-57.92-6.2-86.67c-.26-1.28-.52-2.57-.79-3.9c-12.72-62.26-42.04-121.91-85.2-168.75c-1.84-2.02-3.62-4.06-5.4-6.12c-4.05-4.65-8.37-9.01-12.74-13.35c-.76-.77-1.52-1.53-2.3-2.32c-4.76-4.74-9.64-9.27-14.76-13.62c-.87-.74-1.73-1.47-2.62-2.23c-38.87-32.03-85.42-59.98-134.77-71.87c-3.41-.85-6.77-1.81-10.14-2.81c-7.22-2.08-14.47-3.7-21.84-5.15c-1.15-.25-2.3-.49-3.48-.74c-29.97-5.91-60.42-5.64-90.82-5.59c-6.14,.01-12.29,0-18.43-.01c-10.73-.01-21.47-.01-32.2,0c-11.5,.01-23.01,.01-34.51,.01c-.73,0-1.46,0-2.21-.01c-2.97,0-5.95,0-8.92,0c-27.62-.02-55.24-.02-82.85-.01c-26.61,.01-53.21,.01-79.81,.01c-1.68,0-3.35,0-5.03,0c-6.72,0-13.45,0-20.18-.01c-18.81,0-37.62,0-56.42,0c-.43,0-.43,0-2.6,0c-27.26,0-54.52,0-81.78,.01c-.88,0-1.77,0-2.68,0c-14.34,0-28.69,.01-43.03,.01c-56.9,.01-113.81,.01-170.71,0c-14.34,0-28.68-.01-43.03-.01c-.88,0-1.77,0-2.68,0c-27.23-.01-54.47-.01-81.71-.01c-.86,0-1.71,0-2.59,0c-18.79,0-37.57,0-56.35,.01c-6.72,0-13.45,0-20.17,0c-1.67,0-3.34,0-5.01,0c-26.6,0-53.19,0-79.79-.01c-27.53-.01-55.07,0-82.6,.01c-2.97,0-5.93,0-8.89,.01c-.36,0-.36,0-2.2,0c-11.47,0-22.94,0-34.41-.01c-11.3-.01-22.6,0-33.9,.01c-6.03,.01-12.07,.01-18.1,0c-57.76-.1-112.6,7.66-165.49,32.44ZM183,84c1,2,1,2,1,2Zm-2,1c1,3,1,3,1,3Zm-20,16c1,2,1,2,1,2ZM3,363c1,2,1,2,1,2ZM1,377c0,5,0,10,0,15c.66-.33,1.32-.66,2-1c-.33-4.67-.67-9.33-1-14c-.33,0-.66,0-1,0Zm0,16c1,2,1,2,1,2ZM1,1658c0,.66,0,1.32,0,2c.66-.33,1.32-.66,2-1c-.66-.33-1.32-.66-2-1Zm0,4c1,3,1,3,1,3Zm3,10c1,3,1,3,1,3Zm1,5c1,2,1,2,1,2Zm1,6c1,2,1,2,1,2Zm1,4c1,2,1,2,1,2Zm1674,354c.33,.66,.66,1.32,1,2c.33-.66,.66-1.32,1-2c-.66,0-1.32,0-2,0Z",
     "fill": "#131625"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1023.98,658.04c2.86,1.36,5.42,3.03,8.05,4.79c.58,.39,1.17,.78,1.77,1.18c1.25,.83,2.5,1.66,3.75,2.5c3.29,2.2,6.59,4.37,9.9,6.55c.32,.21,.32,.21,1.98,1.31c8.36,5.48,16.91,10.63,25.57,15.63c.89,.52,1.79,1.03,2.71,1.57c27.79,16.03,56.21,30.66,86.04,42.53c2.73,1.09,5.43,2.24,8.13,3.4c23.81,9.94,48.24,17.91,73.13,24.68c2.73,.75,5.45,1.52,8.17,2.31c28.65,8.23,58,13.51,87.44,17.97c2.82,.45,5.59,.97,8.38,1.54c.1,18.39,.17,36.79,.21,55.18c.02,8.55,.04,17.1,.09,25.65c.2,36.1-.02,72.11-1.94,108.17c-.13,2.32-.25,4.64-.37,6.96c-2.07,39.33-6.76,78.51-14.99,117.04c-.15,.73-.31,1.45-.47,2.2c-.8,3.82-1.65,7.62-2.53,11.43c-.25,1.08-.5,2.16-.76,3.27c-1.66,7.05-3.62,13.84-6.05,20.66c-1.04,2.99-1.89,5.99-2.71,9.04c-13.2,48.86-41.96,95.38-73.48,134.4c-.75,.93-1.5,1.86-2.27,2.82c-16.15,19.93-16.15,19.93-24.05,27.5c-1.7,1.7-3.26,3.48-4.82,5.31c-4.07,4.68-8.4,9.06-12.8,13.43c-.38,.38-.38,.38-2.3,2.32c-4.19,4.18-8.48,8.21-12.97,12.07c-2.42,2.09-4.76,4.26-7.1,6.43c-5.4,4.92-10.99,9.55-16.69,14.12c-1.12,.91-2.24,1.83-3.36,2.74c-17.46,14.19-35.79,26.99-54.64,39.26c-.84,.54-1.67,1.09-2.53,1.65c-23.39,15.16-47.76,28.5-72.47,41.35c-.73,.4-1.46,.81-2.21,1.22c-3.13,1.36-5.53,.55-8.79-.22c-3.01-1.27-5.83-2.8-8.69-4.37c-.83-.45-1.66-.9-2.51-1.36c-1.74-.95-3.48-1.9-5.22-2.85c-2.43-1.34-4.87-2.66-7.32-3.97c-27.88-15.03-54.8-31.59-80.26-50.45c-.57-.42-1.14-.85-1.73-1.28c-3.44-2.55-6.86-5.13-10.27-7.72c-.52-.39-.52-.39-3.16-2.39c-7.85-5.94-15.39-12.18-22.84-18.61c-.37-.32-.37-.32-2.24-1.93c-5.32-4.62-10.53-9.35-15.76-14.07c-.71-.62-1.41-1.25-2.14-1.89c-6.22-5.53-12.18-11.28-18.06-17.18c-1.49-1.5-2.99-2.99-4.5-4.49c-5.31-5.31-10.43-10.72-15.3-16.44c-1.06-1.2-2.12-2.41-3.18-3.61c-6.42-7.32-12.62-14.73-18.44-22.54c-.98-1.32-1.97-2.63-2.96-3.94c-13.47-17.83-25.59-36.37-36.42-55.91c-.45-.81-.9-1.62-1.37-2.45c-11.48-20.79-20.34-42.59-27.81-65.11c-.72-2.13-1.45-4.25-2.21-6.36c-7.21-20.53-11.13-41.95-14.94-63.32c-.61-3.43-1.24-6.85-1.87-10.28c-2.08-11.46-3.73-22.88-4.8-34.48c-.04-.39-.04-.39-.23-2.38c-.52-5.64-1.01-11.29-1.47-16.94c-.22-2.68-.44-5.36-.66-8.03c-.34-4.08-.68-8.16-1-12.24c-.13-1.59-.26-3.19-.4-4.79c-2.27-27.26-2.4-54.59-2.37-81.93c0-4.26,0-8.52-.01-12.78c0-7.11,0-14.23,.01-21.34c.01-8.22,0-16.45,0-24.67c-.01-7.11-.01-14.22,0-21.33c0-4.22,0-8.45-.01-12.68c0-3.94,0-7.89,.01-11.83c0-1.45,0-2.9,0-4.35c-.01-1.97,0-3.94,0-5.91c0-.55,0-.55,0-3.34C699,784,699,784,700,783c2.98-.48,5.95-.91,8.94-1.31c1.91-.27,3.83-.54,5.74-.8c1.03-.15,2.05-.29,3.1-.44c28.59-4.03,28.59-4.03,38.85-6.61c2.8-.7,5.61-1.34,8.43-1.96c10.73-2.36,21.26-5.01,31.76-8.23c3.11-.93,6.24-1.8,9.37-2.68c9.06-2.55,18.08-5.23,27.08-8c1.87-.58,3.74-1.15,5.61-1.72c5.94-1.85,11.77-3.8,17.53-6.18c3.02-1.25,6.06-2.44,9.11-3.63c35.79-14.09,70.7-29.93,103.69-49.78c2.71-1.61,5.44-3.19,8.18-4.76c8.22-4.72,16.26-9.59,24.07-14.97c.32-.22,.32-.22,1.93-1.33c3.16-2.18,6.3-4.37,9.42-6.59c1.15-.8,2.3-1.61,3.45-2.41c1.01-.72,2.02-1.44,3.06-2.18c2.68-1.42,2.68-1.42,4.66-1.38Z",
     "fill": "#FDFDFD"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1684,734c.66,0,1.32,0,2,0c20.73,44.36,35.31,90.98,45.53,138.79c.16,.74,.32,1.49,.48,2.25c.3,1.4,.59,2.8,.89,4.2c.99,4.65,.99,4.65,2.1,5.76c.27,1.45,.49,2.91,.68,4.38c.13,.9,.25,1.8,.38,2.73c.12,.96,.25,1.91,.38,2.89c1.38,10.43,1.38,10.43,2.59,15.57c1.11,4.74,1.59,9.47,2.03,14.31c.16,1.66,.31,3.32,.48,4.99c.06,.72,.13,1.44,.19,2.19C1742,934,1742,934,1743,937c.15,1.57,.25,3.14,.32,4.71c.04,.92,.08,1.83,.12,2.77c.04,.96,.08,1.91,.12,2.9c.02,.47,.02,.47,.13,2.86c.19,4.26,.33,8.5,.31,12.76c.66,0,1.32,0,2,0c0,.4,0,.4-.02,2.44c-.02,3.69-.03,7.37-.04,11.06c-.01,1.27-.02,2.54-.03,3.84c0,.62,0,.62-.01,3.75c0,.57,0,.57-.01,3.43c.1,3.16,.46,6.2,.88,9.32c.43,4.06,.37,8.12,.36,12.2c0,.94,.01,1.89,.01,2.87c0,3.05-.01,6.1-.01,9.15c-.01,1.04-.01,2.07-.01,3.13c-.05,39.69-.05,39.69-1.64,45.8c-.98,4.1-.51,8.52-.44,12.72c.04,3.95-.21,7.42-1.04,11.29c-.25,3.46-.44,6.92-.61,10.38c-.29,5.42-.29,5.42-1.39,7.62c-.41,2.75-.78,5.5-1.12,8.26c-.22,1.7-.43,3.39-.65,5.08c-.33,2.67-.67,5.34-1,8.01c-.32,2.57-.65,5.15-.98,7.72c-.09,.79-.19,1.58-.29,2.39c-.6,4.68-1.63,9-2.96,13.54c-.35,2.15-.65,4.31-.91,6.48c-1.05,7.74-2.7,15.29-4.46,22.9c-.32,1.37-.63,2.74-.95,4.11c-2.65,11.56-5.38,23.1-8.68,34.51c-.66,0-1.32,0-2,0c-.09,.69-.17,1.38-.26,2.1c-1.08,7.53-3.07,14.32-5.62,21.45c-1.03,3.17-1.67,6.16-2.12,9.45c-.66,0-1.32,0-2,0c-.25,1.27-.5,2.55-.76,3.86c-1.19,5.34-3.05,10.31-5.05,15.39c-.73,1.86-1.45,3.72-2.17,5.59c-.18,.44-.18,.44-1.06,2.69c-1.21,3.11-2.36,6.23-3.52,9.35c-2.54,6.57-5.53,12.91-8.56,19.27c-1.4,2.94-2.76,5.9-4.13,8.85c-.46,.99-.92,1.98-1.39,3c-.92,2.02-1.8,4.06-2.66,6.11c-13.41,31.46-31.26,62.89-51.16,90.72c-1.83,2.58-3.63,5.19-5.42,7.79c-7.12,10.34-14.35,20.51-22.12,30.38c-1.2,1.58-2.39,3.17-3.58,4.75c-4.66,6.15-9.59,12.01-14.68,17.8c-3.14,3.59-6.2,7.22-9.18,10.95c-5.26,6.49-11.01,12.51-16.75,18.58c-1.73,1.84-3.45,3.69-5.15,5.55c-6.7,7.27-13.55,14.37-20.53,21.37c-.79,.79-1.57,1.58-2.38,2.39c-4.18,4.17-8.44,8.17-12.91,12.02c-2.67,2.31-5.25,4.7-7.84,7.09c-14.63,13.51-30.09,26-45.99,37.98c-1.84,1.39-3.66,2.8-5.47,4.23c-31.8,24.7-67.08,45.37-102.54,64.29c-.47,.25-.47,.25-2.85,1.52c-17.53,9.28-35.85,16.86-54.15,24.48c-1.2,.5-2.39,1-3.63,1.51c-13.23,5.5-26.58,10.4-40.22,14.8c-3.08,.99-6.12,2.04-9.14,3.21c-4.95,1.89-10.03,3.26-15.13,4.67c-1.1,.3-2.19,.6-3.31,.91c-2.34,.64-4.68,1.28-7.01,1.92c-3.46,.95-6.91,1.94-10.36,2.93c-20.97,5.95-42.23,9.96-63.7,13.62c-2.31,.4-4.61,.8-6.92,1.2c-63.44,10.96-129.7,11.68-193.58,4.23c-.83-.09-1.66-.19-2.51-.29c-49.66-5.65-98.09-16.97-145.49-32.71c-.55-.18-.55-.18-3.3-1.08c-15.87-5.24-31.31-11.43-46.7-17.92c-.81-.34-1.61-.68-2.44-1.03c-23.06-9.79-45.61-20.97-67.22-33.61c-2.06-1.19-4.12-2.37-6.2-3.52c-21.93-12.27-43.7-26.07-63.4-41.68c-3.6-2.84-7.31-5.52-11.03-8.21c-1.91-1.37-3.81-2.76-5.7-4.15c-.97-.72-1.94-1.44-2.95-2.17c-.44-.33-.44-.33-2.65-1.97c-2.09-1.44-4.11-2.6-6.41-3.66c-5.62,5.53-11.14,11.04-16.26,17.04c-1.99,2.25-4.1,4.35-6.24,6.46c-2.7,2.67-5.29,5.35-7.75,8.25c-3.77,4.41-7.9,8.45-12.04,12.51c-2.66,2.61-5.15,5.23-7.48,8.14c-.37,.43-.37,.43-2.23,2.6c-.66,0-1.32,0-2,0c-4.03-14.44-7.38-29.04-10.81-43.62c-1.2-5.06-2.39-10.11-3.58-15.17c-.3-1.25-.6-2.51-.9-3.8c-2.1-8.89-4.25-17.77-6.4-26.66c-2.43-10-4.77-20.01-6.97-30.07c-.49-2.23-.98-4.46-1.48-6.7c-.65-2.97-1.31-5.95-1.96-8.92c-1.23-5.54-2.46-11.08-3.71-16.62c-.19-.82-.37-1.64-.56-2.48c-.91-4.03-1.91-8-3.03-11.98c-1.9-6.88-3.39-13.85-4.9-20.83c-2.78-12.78-5.68-25.52-8.97-38.18c-.23-.89-.46-1.78-.7-2.69c-.2-.76-.4-1.52-.61-2.31C468,1414,468,1414,468,1411c14.73,2.62,29.46,5.26,44.19,7.94c.68,.12,1.37,.25,2.07,.38c5.62,1.02,11.24,2.04,16.85,3.07c4.9,.89,9.8,1.78,14.7,2.67c.68,.13,1.37,.25,2.07,.38c10.88,1.98,21.77,3.94,32.67,5.87c7.62,1.35,15.22,2.76,22.83,4.19c9.19,1.72,18.39,3.31,27.62,4.81c12.95,2.12,25.85,4.47,38.75,6.88c.94,.17,1.87,.35,2.83,.53c2.7,.5,5.4,1,8.09,1.51c.8,.15,1.59,.3,2.41,.45c5.65,1.07,11.28,2.18,16.92,3.32c-3.29,5.38-7.33,9.72-11.69,14.25c-1.45,1.52-2.9,3.05-4.35,4.57c-.69,.73-1.38,1.46-2.09,2.2c-2.19,2.32-4.32,4.67-6.43,7.04c-3.93,4.41-7.96,8.71-12,13c-8.64,9.2-8.64,9.2-12.38,13.32c-.6,.66-1.21,1.33-1.84,2.02C648,1511,648,1511,648,1513c2.48,1.96,4.98,3.81,7.56,5.63c.8,.56,1.6,1.13,2.42,1.72c2.67,1.89,5.35,3.77,8.02,5.65c1.89,1.34,3.79,2.69,5.68,4.03c10.77,7.6,21.63,14.89,32.98,21.59c2.53,1.49,5.05,3.01,7.57,4.52c28.01,16.78,56.6,31.15,87.08,42.86c.82,.32,1.64,.63,2.49,.96c29.72,11.37,60.17,20.61,91.27,27.4c1.91,.42,3.83,.84,5.75,1.27c19.87,4.41,39.96,7.1,60.18,9.37c.76,.09,1.52,.17,2.31,.26c21.08,2.33,42.05,3,63.25,2.99c1.12,0,2.23,0,3.38,0c18.78-.04,37.57-.36,56.25-2.56c.56-.07,.56-.07,3.42-.4c34.89-4.14,69.63-10.52,103.39-20.29c.79-.23,1.59-.46,2.4-.7c32.61-9.49,32.61-9.49,47.9-16.14c2.77-1.19,5.56-2.24,8.39-3.28c43.13-16.53,84.3-38.71,122.31-64.88c.66-.46,1.33-.91,2.01-1.38c22.65-15.65,44.13-32.82,64.49-51.35c1.57-1.43,3.15-2.85,4.74-4.25c6.19-5.5,12.12-11.22,17.96-17.09c1.49-1.5,2.99-2.99,4.5-4.49c4.77-4.77,9.44-9.6,13.84-14.73c2.05-2.4,4.19-4.7,6.34-7.02c4.1-4.51,8.01-9.13,11.84-13.88c2.39-2.95,4.83-5.85,7.28-8.75c4.43-5.31,8.64-10.73,12.72-16.31c.91-1.24,1.82-2.48,2.73-3.71c34.04-46.09,60.42-96.52,80.55-150.04c.18-.47,.18-.47,1.08-2.86c14.32-38.34,22.86-77.93,29.92-118.14c.23-1.3,.46-2.6,.7-3.93c14.28-82.19,7.8-171.59-14.91-251.68c-1.45-5.11-2.76-10.23-3.92-15.42c-.77-2.61-1.68-5.01-2.71-7.53c-2.83-6.94-4.96-14.09-7.16-21.25c-1.75-5.58-3.62-10.94-6.13-16.23c-.92-2.08-1.63-4.16-2.31-6.33c-1.42-4.46-3.3-8.63-5.28-12.86c-.88-1.91-1.73-3.83-2.55-5.77c-1.47-3.48-3.07-6.89-4.68-10.3c-.54-1.14-1.08-2.28-1.63-3.46c-1.12-2.39-2.25-4.78-3.39-7.16c-.53-1.14-1.06-2.27-1.61-3.44c-.49-1.04-.98-2.07-1.48-3.14c-.31-.82-.62-1.65-.94-2.5c.33-.66,.66-1.32,1-2c.84,1.29,1.67,2.58,2.5,3.88c.46,.71,.93,1.43,1.41,2.17C1580,754,1580,754,1580,756c.66,0,1.32,0,2,0c3.23,6.26,6.27,12.49,8.79,19.07c2,4.83,4.29,9.52,6.57,14.22c2.64,5.5,2.64,5.5,2.64,7.71c.66,0,1.32,0,2,0c.33,1.98,.66,3.96,1,6c.66,0,1.32,0,2,0c1,4,2,8,3,12c.66,0,1.32,0,2,0c11.92,28.88,21.67,58.63,29,89c.17,.69,.34,1.39,.51,2.1c16.34,67.74,20.02,136.53,15.49,205.9c-.08,1.29-.17,2.59-.25,3.92c-.09,1.18-.17,2.35-.25,3.56c-.04,.52-.04,.52-.22,3.1c-.28,2.42-.28,2.42-1.28,4.42c-.2,1.56-.34,3.12-.46,4.69c-.08,.95-.16,1.89-.24,2.87c-.16,1.97-.31,3.95-.46,5.93c-.42,5.09-1.05,9.94-2.25,14.9c-.76,3.38-1.38,6.78-1.99,10.18c-.06,.35-.06,.35-.38,2.09c-.39,2.15-.77,4.31-1.16,6.47c-5.26,29.4-5.26,29.4-8.44,40.51c-.62,2.36-.62,2.36-1.12,6.05c-.51,3.4-1.48,6.16-2.74,9.34c-1.13,2.93-1.93,5.94-2.76,8.97c-.67,2.33-1.33,4.67-2,7c-.31,1.08-.61,2.15-.93,3.26c-3.47,12.08-7.47,23.77-12.15,35.43c-.89,2.24-1.76,4.48-2.62,6.74c-12.98,33.62-28.94,66.27-48.18,96.75c-1.06,1.72-2.06,3.49-3.06,5.26c-2.45,4.34-5.27,8.43-8.06,12.56c-.61,.92-1.22,1.84-1.85,2.79c-8.32,12.42-17.22,24.36-26.48,36.09c-1.59,2.02-3.18,4.05-4.76,6.08c-.95,1.22-1.9,2.45-2.85,3.67c-.41,.53-.82,1.06-1.25,1.61c-12.59,16.09-27.4,30.44-41.81,44.89c-.63,.63-1.26,1.26-1.91,1.92c-6.52,6.53-13.01,13.02-20.09,18.95c-1.01,.88-2.02,1.75-3.03,2.63c-8.05,6.9-16.37,13.39-24.85,19.76c-2.01,1.53-4.02,3.07-6.02,4.61c-13.55,10.38-27.77,19.88-42.33,28.77C1375,1579,1375,1579,1374,1581c16.17-7.3,32.06-14.82,47.5-23.58c2.4-1.37,4.82-2.71,7.24-4.05c10.52-5.91,20.55-12.43,30.52-19.24c.98-.67,1.95-1.33,2.96-2.02c.88-.6,1.75-1.2,2.65-1.82C1467,1529,1467,1529,1469,1529c0-.66,0-1.32,0-2c.95-.51,1.9-1.01,2.88-1.54c5.01-2.86,9.5-6.38,14.06-9.9c.46-.35,.46-.35,2.79-2.14c7.64-5.88,15.15-11.91,22.59-18.05c1.49-1.22,3-2.42,4.51-3.61c6.73-5.35,12.95-11.16,19.16-17.09c3.89-3.72,7.84-7.26,12.01-10.67c4.16-3.94,7.92-8.22,11.72-12.5c2.35-2.58,4.81-5.03,7.28-7.5c6.52-6.8,12.76-13.78,18.66-21.12c2.21-2.72,4.48-5.38,6.78-8.02c5.38-6.19,10.49-12.49,15.31-19.13c1.42-1.96,2.84-3.9,4.27-5.85c15.44-21.09,29.22-43.03,41.87-65.9c1.13-2.01,2.28-4,3.43-5.99c7.17-12.44,13.18-25.4,19.09-38.48c1.02-2.24,2.04-4.49,3.06-6.73c35.48-77.43,55.27-165.39,56.66-252c.05-6.51,.06-11.55,.06-16.59c0-1.07,0-2.14,0-3.24c-.05-31.91-1.6-64.32-7.19-95.81c-.75-4.22-1.24-8.42-1.64-12.68c-1.06-11.28-3.1-22.21-5.48-33.27c-.1-.47-.1-.47-.61-2.83c-8.25-38.73-18.21-79.75-34.32-116.08c-.87-2.09-1.47-4.08-1.95-6.28Z",
     "fill": "#E5F9FC"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1004,302.8c.61-.01,.61-.01,3.7-.02c3.96-.02,7.91-.03,11.86-.03c.68,0,1.35,0,2.05,0c24.57-.02,48.93,.85,73.39,3.25c.74,.07,1.47,.14,2.23,.21c22.85,2.19,45.29,6.2,67.77,10.79c.33,.07,.33,.07,2.02,.41c8.68,1.76,17.34,3.62,25.98,5.59c1.01,.23,2.02,.46,3.07,.7c15.43,3.56,30.44,8.16,45.46,13.16c3.28,1.08,6.58,2.12,9.88,3.16c76.35,24.19,147.24,64.65,210.48,113.36c.69,.54,1.39,1.07,2.11,1.62c.67,.59,1.34,1.17,2.02,1.77c1.98,1.23,1.98,1.23,3.96,1.17c2.65-1.23,4.27-2.84,6.32-4.91c.81-.82,1.63-1.64,2.46-2.48c.42-.43,.42-.43,2.55-2.61c.83-.84,1.66-1.67,2.52-2.53c4.36-4.42,8.56-8.93,12.61-13.63c2.24-2.55,4.63-4.91,7.06-7.28c5.1-5.03,9.8-10.29,14.41-15.77c.63-.74,1.26-1.47,1.9-2.23c.57-.67,1.13-1.34,1.71-2.03C1523,403,1523,403,1525,403c2,6.42,3.74,12.84,5.2,19.41c.2,.87,.39,1.74,.59,2.64c.42,1.85,.84,3.71,1.25,5.57c1.1,4.91,2.21,9.81,3.32,14.71c.22,.99,.44,1.97,.67,2.99c2.42,10.69,4.93,21.36,7.46,32.03c.15,.64,.15,.64,.92,3.88c.26,1.1,.52,2.19,.79,3.33c.58,2.52,1.16,5.04,1.72,7.56c1.3,5.91,2.67,11.8,4.03,17.69c.44,1.93,.89,3.85,1.33,5.78c.48,2.05,.95,4.11,1.43,6.16c.99,4.3,1.98,8.59,2.97,12.89c3.17,13.76,6.35,27.51,9.55,41.26c1.22,5.23,2.43,10.47,3.64,15.7c1,4.27,1.99,8.54,2.99,12.82c.47,2.02,.94,4.04,1.41,6.06c.57,2.45,1.14,4.91,1.71,7.36c1.32,5.72,2.43,11.32,3.02,17.16c-13.9-.28-27.41-3.35-41-6c-3.58-.69-7.17-1.38-10.75-2.06c-.83-.16-1.66-.32-2.51-.49c-7.62-1.45-15.27-2.78-22.93-4.06c-4-.68-7.95-1.38-11.88-2.42c-4.43-1.15-8.9-1.78-13.43-2.41c-10.11-1.46-20.12-3.24-30.12-5.31c-6.76-1.4-13.49-2.59-20.32-3.56c-11.91-1.71-23.7-4.01-35.52-6.26c-7.24-1.38-14.48-2.67-21.75-3.89C1366,601,1366,601,1364,600c-1.56-.18-3.12-.32-4.69-.44c-4.34-.39-8.17-1.21-12.31-2.56c1.48-3.49,3.46-5.64,6.19-8.25c3.57-3.48,6.89-7.07,10.13-10.85c1.66-1.88,3.39-3.64,5.18-5.4c2.99-2.95,5.75-6.03,8.49-9.21c2.42-2.76,4.9-5.46,7.39-8.16c4.91-5.35,9.78-10.72,14.62-16.13c-1.51-4.12-4.38-6-7.87-8.37c-.61-.43-1.22-.85-1.85-1.29c-1.35-.94-2.71-1.87-4.07-2.81c-2.34-1.62-4.66-3.26-6.99-4.91c-18.19-12.88-36.84-24.59-56.22-35.62c-.91-.52-1.83-1.04-2.77-1.58c-18.23-10.36-37.15-19.32-56.55-27.27c-2.27-.98-4.44-2.02-6.63-3.18c-5.39-2.78-11.18-4.55-16.92-6.47c-12.69-4.28-12.69-4.28-18.3-6.59c-4.99-2.04-10.07-3.5-15.27-4.91c-10.89-3.02-10.89-3.02-16-5.06c-3.67-1.34-7.3-2.42-11.11-3.3c-1-.23-2.01-.46-3.05-.7c-4.46-1-8.93-1.98-13.4-2.94c0-.66,0-1.32,0-2c-.96-.04-1.92-.07-2.91-.11c-10.17-.48-19.92-1.91-29.9-3.89c-1.45-.28-2.89-.55-4.33-.83c-10.28-1.98-10.28-1.98-13.86-3.17c-2.73-.35-5.46-.66-8.2-.94c-.41-.04-.41-.04-2.5-.26c-1.77-.18-3.53-.35-5.3-.53c-2.61-.26-5.21-.53-7.82-.81c-22.11-2.26-44.28-2.72-66.49-2.77c-1.19-.01-2.37-.01-3.59-.01c-22.89-.01-45.39,1.55-68.1,4.32c-1.41,.17-2.81,.33-4.22,.5C911,417.59,877.44,424.68,845,435c-.65,.21-1.31,.42-1.98,.63c-4.46,1.43-8.9,2.92-13.33,4.45c-1.91,.65-3.82,1.3-5.73,1.95c-51.5,17.57-101.79,41.95-146.11,73.66c-1.98,1.4-3.96,2.78-5.96,4.15c-26.57,18.43-52.27,39.12-74.94,62.24c-1.84,1.82-3.75,3.49-5.72,5.17c-4.12,3.58-7.85,7.42-11.54,11.44c-.65,.69-1.3,1.39-1.96,2.11c-1.3,1.41-2.61,2.81-3.91,4.22c-1.63,1.77-3.27,3.54-4.92,5.3c-5,5.38-9.8,10.87-14.4,16.59c-1.89,2.33-3.79,4.63-5.71,6.93c-7.81,9.31-15.13,18.86-22.12,28.8c-1.73,2.44-3.47,4.88-5.21,7.31c-7.18,10.08-13.91,20.33-20.22,30.97c-1.18,1.98-2.37,3.94-3.57,5.9c-5.4,8.87-10.5,17.88-15.47,26.99c-1.1,2.01-2.22,4.02-3.34,6.02c-40.87,74.09-63.41,161.19-68.76,247.25c-.41,11.78-.43,21.63-.42,31.49c.01,2.94,0,5.88-.02,8.81c-.18,29.17,1.99,57.83,6.34,86.68c.25,1.73,.5,3.45,.75,5.18c1.17,8.03,2.43,16.05,3.83,24.05c.11,.67,.23,1.34,.35,2.03c1.03,5.74,2.35,11.37,3.84,17c.97,3.66,1.9,7.32,2.83,10.98c4.47,17.57,9.35,34.94,15.18,52.1c.85,2.52,1.69,5.04,2.5,7.58c1.88,5.83,3.75,11.46,6.68,16.86c1.99,4.14,3.33,8.54,4.79,12.89c1.16,3.04,2.54,5.52,4.25,8.27c.66,1.53,1.29,3.07,1.88,4.63c1.86,4.82,4.01,9.47,6.26,14.12c.29,.74,.57,1.49,.86,2.25c-.33,.66-.66,1.32-1,2c-11-15.65-11-15.65-11-21c-.66,0-1.32,0-2,0c-.33-1.98-.66-3.96-1-6c-.66,0-1.32,0-2,0c-.82-1.89-1.63-3.79-2.44-5.69c-.45-1.05-.9-2.11-1.37-3.2c-1.04-2.73-1.73-5.23-2.19-8.11c-.66,0-1.32,0-2,0c0-1.32,0-2.64,0-4c-.66,0-1.32,0-2,0c-23.31-55.9-39.8-112.69-47.25-172.87c-.15-1.21-.3-2.42-.46-3.67c-2.74-23.5-3.67-47-3.6-70.65c0-1.36,0-2.71,0-4.07c.05-23.01,.84-45.85,3.31-68.74c.08-.79,.17-1.58,.26-2.4c7.5-69.09,26.07-135.32,54.74-198.6c.33-.72,.65-1.44,.99-2.18c2.84-6.29,5.79-12.51,8.92-18.66c.95-1.89,1.87-3.8,2.78-5.72C464,696,464,696,466,695c.13-.41,.13-.41,.8-2.48c1.58-4.65,3.93-8.66,6.39-12.89c.52-.91,1.05-1.82,1.59-2.76c8.66-14.9,17.49-29.8,27.98-43.49c1.9-2.48,3.25-4.4,4.24-7.38c.66,0,1.32,0,2,0c0-.99,0-1.98,0-3c1.64-1.69,3.31-3.35,5-5c1.94-2.42,3.74-4.93,5.56-7.44c5.37-7.27,11.1-14.12,17.03-20.93c9.72-11.26,9.72-11.26,11.41-14.63c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c1.65-1.35,3.32-2.69,5-4c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c.25-.57,.49-1.14,.75-1.73c1.46-2.65,3.18-4.46,5.31-6.6c.4-.4,.4-.4,2.42-2.42c.83-.83,1.66-1.65,2.52-2.5c.83-.84,1.67-1.68,2.52-2.55c.4-.39,.4-.39,2.42-2.4c.73-.73,1.46-1.46,2.21-2.21C578,545,578,545,580,545c0-.66,0-1.32,0-2c1.36-1.37,1.36-1.37,3.31-3c3.41-2.89,6.72-5.85,10-8.87c4.43-4.04,8.97-7.9,13.64-11.67c2.23-1.8,4.45-3.62,6.67-5.46c18.14-15,37.4-28.42,57.66-40.42c.73-.44,1.46-.88,2.21-1.33c.33-.19,.33-.19,1.98-1.17C677,470,677,470,678,468c-7.24,3.45-14.48,6.92-21.7,10.41c-2.02,.97-4.04,1.95-6.06,2.91C636.05,488.15,622.49,495.89,609,504c-.75,.45-1.49,.9-2.26,1.36c-26.14,15.77-51.16,33.81-74.31,53.71c-2.11,1.81-4.24,3.6-6.39,5.37c-10.35,8.56-19.77,18.02-29.23,27.54c-2.76,2.78-5.53,5.56-8.3,8.33c-1.79,1.79-3.57,3.57-5.35,5.36c-.82,.82-1.63,1.64-2.47,2.48c-4.76,4.8-9.3,9.72-13.69,14.85c-.98,1.13-1.97,2.26-2.96,3.39c-6.11,7.04-11.98,14.22-17.59,21.68c-1.67,2.23-3.36,4.45-5.06,6.66c-7.07,9.32-13.94,18.71-20.28,28.54c-1.09,1.7-2.19,3.38-3.3,5.06c-11.02,16.84-20.93,34.26-30.39,52.01c-1.22,2.28-2.45,4.55-3.7,6.81C373.54,765.67,365.79,785.39,358,805c-.39,.98-.78,1.96-1.19,2.97c-6.91,17.36-12.32,35.15-17.63,53.05c-.95,3.23-1.93,6.44-2.93,9.65C323.84,911.32,318.6,953.8,315,996c-.05,.6-.05,.6-.33,3.64c-1,13.1-.82,26.25-.8,39.38c.01,3.51,0,7.02,0,10.53c-.03,20.74,.66,41.29,2.43,61.96c.2,2.35,.4,4.7,.59,7.05c.13,1.53,.26,3.06,.39,4.58c.03,.35,.03,.35,.17,2.09c.38,4.28,.93,8.52,1.55,12.77c.11,2.68,.05,5.32,0,8c.66,0,1.32,0,2,0c.63,3.85,1.25,7.71,1.88,11.56c.18,1.16,.37,2.31,.56,3.5c.93,5.79,1.78,11.55,2.44,17.38c6.14,46.75,23.34,93.13,40.15,136.94c.26,.67,.51,1.34,.78,2.03c1.22,3.17,2.51,6.29,3.94,9.38C372,1330,372,1330,371,1333c-4.92-9.46-9.45-19.06-13.75-28.81c-.46-1.04-.92-2.08-1.39-3.14c-2.89-6.6-5.47-13.26-7.86-20.05c-.8-2.24-1.6-4.47-2.4-6.71c-.85-2.37-1.69-4.73-2.54-7.1c-.41-1.17-.83-2.34-1.26-3.54c-.84-2.36-1.68-4.71-2.52-7.06c-.89-2.49-1.78-4.97-2.68-7.45c-.22-.64-.45-1.27-.68-1.92c-.64-1.76-1.27-3.51-1.91-5.27c-.79-2.32-1.46-4.57-2.01-6.95c-.6-2.08-1.2-4.17-1.81-6.25c-1.54-5.33-2.94-10.67-4.25-16.06c-1.22-4.98-2.59-9.85-4.29-14.69c-1.17-3.6-1.88-7.3-2.65-11c-.31-1.4-.62-2.79-.94-4.19c-3.29-14.8-3.29-14.8-4.58-21.52c-.48-2.29-.48-2.29-1.54-5.6c-.89-3.49-1.04-6.15-.95-9.69c.01-3.07-.44-6-.99-9c-.33-.33-.66-.66-1-1c-.82-4.03-1.38-8.12-2-12.19c-.09-.59-.09-.59-.55-3.58c-1.1-7.33-1.96-14.57-2.27-21.98C304,1096,304,1096,303,1095c-.54-4.49-.76-9.02-1.04-13.54c-.05-.7-.09-1.41-.14-2.13c-1.05-17.16-1.16-34.3-1.14-51.48c.01-3.48,0-6.96-.02-10.44c-.15-29.81,1.48-59.08,5.9-88.6c.21-1.45,.42-2.9,.63-4.35c.31-2.14,.62-4.27,.93-6.4c.69-4.61,1.27-9.23,1.84-13.86c.73-5.53,1.84-10.8,3.27-16.18c.82-3.23,1.48-6.46,2.1-9.72c7.64-39.34,19.53-78.2,34.67-115.3c.35-.87,.71-1.74,1.07-2.64c28.63-70.18,66.9-136.8,116.43-194.42c2.34-2.76,4.61-5.55,6.88-8.38c4.07-5.01,8.41-9.74,12.84-14.44c2.66-2.82,5.26-5.68,7.78-8.64c5.19-5.97,10.87-11.5,16.48-17.09c1.95-1.95,3.9-3.9,5.85-5.86c5.52-5.52,11.02-11.02,16.98-16.08c2.93-2.51,5.7-5.18,8.5-7.82c4.99-4.68,10.09-9.13,15.43-13.4c2.49-2.01,4.92-4.07,7.34-6.16c7.17-6.17,14.64-11.86,22.25-17.47c2.23-1.65,4.45-3.31,6.67-4.98c11.56-8.64,23.4-16.76,35.5-24.62c.89-.58,1.77-1.15,2.68-1.75c26.29-17.09,53.55-33.35,82.15-46.31c3.56-1.62,7.03-3.4,10.51-5.19c7.68-3.89,15.6-7.15,23.59-10.36c2.37-.95,4.74-1.91,7.11-2.87c10.22-4.14,20.53-7.94,30.96-11.52c1.33-.46,2.67-.92,4-1.38c18.16-6.26,36.36-11.96,55-16.62c1.16-.29,2.32-.59,3.51-.89c17.06-4.3,34.16-8.05,51.49-11.11c.93-.17,1.86-.34,2.82-.52c23.87-4.34,48.18-6.08,72.32-8.22c1.93-.18,3.86-.36,5.79-.54c7.37-.67,14.68-.89,22.07-.92Z",
     "fill": "#E5FAFD"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1043.56,593.4c5.59,3.4,10.75,7.33,15.94,11.29c8.81,6.7,18.05,12.55,27.5,18.31c.46,.29,.46,.29,2.82,1.73c54.92,33.69,116.12,65.54,179.74,78.72c2.97,.67,5.88,1.49,8.82,2.3c20.18,5.41,40.5,9.19,61.12,12.5c1.07,.17,2.14,.35,3.24,.52c11.38,1.83,22.73,3.55,34.22,4.57c10.11,.94,17.38,3.81,24.74,10.89c7.1,8.55,10.42,18.15,10.43,29.24c0,1.28,0,2.57,.01,3.89c-.01,1.41-.01,2.82-.01,4.23c0,1.5,0,3,0,4.5c.01,4.07,.01,8.14,0,12.21c0,4.3,0,8.61,.01,12.92c0,7.26,0,14.53-.01,21.8c0,7.38,0,14.76,0,22.13c.05,80.54-.76,160.45-13.82,241.28c-4,23.99-9.19,46.51-16.31,68.57c-.28,.9-.57,1.81-.86,2.74c-11.25,35.7-26.73,69.29-46.14,101.26c-.98,1.64-1.96,3.28-2.94,4.93c-12.23,20.43-26,40.23-41.61,58.23c-2.23,2.58-4.35,5.22-6.45,7.9c-3.84,4.85-7.98,9.36-12.19,13.89c-2.06,2.21-4.05,4.48-6.02,6.77c-3.58,4.1-7.34,7.98-11.19,11.82c-.68,.68-1.37,1.36-2.07,2.06c-1.43,1.43-2.86,2.86-4.29,4.29c-2.17,2.17-4.34,4.34-6.5,6.51c-1.4,1.4-2.8,2.8-4.2,4.2c-.64,.64-1.28,1.28-1.93,1.93c-4.38,4.36-8.93,8.45-13.61,12.47c-1.19,1.05-2.38,2.09-3.57,3.14c-7.66,6.71-15.46,13.16-23.52,19.38c-2.07,1.61-4.13,3.23-6.19,4.86c-10.01,7.88-20.19,15.43-30.72,22.62c-.88,.6-1.76,1.2-2.66,1.82c-32.19,21.9-65.63,41.57-100.34,59.18c-1.66,.85-3.32,1.7-4.97,2.55c-12.69,6.45-23.36,11.41-37.8,7.41c-13.09-4.78-25.3-12.21-37.49-18.91c-3.09-1.7-6.19-3.38-9.3-5.06c-21.71-11.73-42.52-24.64-63.06-38.3c-.62-.41-1.24-.82-1.88-1.25c-11.98-7.97-23.78-16.21-35.19-25c-.71-.55-1.43-1.1-2.17-1.67c-8.63-6.66-17-13.61-25.29-20.68c-3.51-2.98-7.07-5.89-10.66-8.78c-3.93-3.19-7.56-6.52-11.05-10.19c-1.84-1.82-3.72-3.49-5.69-5.18c-4.9-4.26-9.49-8.83-14.07-13.43c-1.44-1.45-2.89-2.89-4.34-4.33c-4.67-4.67-9.21-9.39-13.51-14.41c-1.89-2.19-3.87-4.28-5.85-6.38c-5.75-6.09-11-12.44-16.1-19.07c-2.27-2.94-4.63-5.79-7.02-8.63c-5.95-7.26-11.26-14.95-16.56-22.69c-.34-.49-.34-.49-2.05-2.99C704.85,1249.9,684.1,1209.69,669,1166c-.39-1.1-.77-2.21-1.17-3.35c-3.37-9.83-6.13-19.76-8.64-29.84c-.22-.85-.43-1.7-.65-2.57c-7.56-30.42-12.86-61.31-16.14-92.47c-.4-3.72-.81-7.44-1.23-11.16c-1.38-12.37-2.47-24.75-3.29-37.17c-.08-1.13-.16-2.27-.23-3.43c-1.67-27.02-1.83-54.03-1.85-81.09c0-3.12-.01-6.24-.01-9.35c-.02-9.8-.02-19.6-.03-29.39c0-11.25-.02-22.49-.05-33.74c-.02-8.75-.03-17.5-.03-26.25c0-5.21-.01-10.41-.03-15.62c-.01-4.87-.02-9.75-.01-14.63c0-1.78,0-3.56-.01-5.35c-.08-14.46,1.23-25.81,11.41-36.79c7.77-7.43,16.44-10.16,26.97-11.36c.92-.12,1.85-.24,2.8-.36c1.95-.24,3.91-.48,5.86-.72c5.09-.61,10.17-1.27,15.25-1.92c.98-.13,1.97-.25,2.98-.38c10.44-1.34,20.78-3.03,31.1-5.06c1.09-.21,2.18-.42,3.3-.64c25.35-4.94,50.21-11.14,74.7-19.36c1.1-.36,2.2-.73,3.33-1.1c17.86-5.94,35.37-12.49,52.67-19.9c1.15-.49,2.31-.99,3.5-1.5c27.12-11.68,53.34-25.02,78.5-40.5c.48-.3,.48-.3,2.94-1.79c16.38-10,32.44-20.42,47.56-32.27c14.27-10.72,29.33-12.15,45.06-3.54Zm-28.3,68.96c-1.38,.93-2.76,1.87-4.14,2.8c-.72,.5-1.45,.99-2.19,1.5c-12.82,8.74-25.74,17.17-39.25,24.82c-2.85,1.62-5.69,3.25-8.52,4.89c-42.47,24.3-87.31,43.43-133.85,58.51c-.66,.21-1.32,.42-2,.64c-12.7,4.11-25.52,7.59-38.49,10.78c-2.46,.61-4.93,1.24-7.39,1.88c-8.06,2.08-16.16,3.87-24.31,5.51c-5.92,1.21-5.92,1.21-8.12,2.31c-1.71,.32-3.43,.61-5.14,.87c-1.06,.16-2.13,.32-3.22,.49c-.57,.08-.57,.08-3.45,.52c-.58,.08-.58,.08-3.51,.53c-5.68,.86-11.36,1.69-17.04,2.48c-.97,.14-1.93,.27-2.93,.41c-1.82,.26-3.65,.5-5.47,.75c-6.13,.84-6.13,.84-7.24,1.95c-.1,1.93-.13,3.87-.13,5.8c0,1.26,0,2.53-.01,3.83c.01,1.41,.01,2.82,.01,4.24c0,1.47,0,2.95,0,4.43c-.01,4.04-.01,8.08,0,12.11c0,4.25,0,8.5-.01,12.74c0,7.17,0,14.34,.01,21.5c.01,8.21,0,16.41,0,24.62c-.01,7.08-.01,14.16,0,21.25c0,4.21,0,8.42-.01,12.63c-.02,27.16,.27,54.27,2.52,81.35c.13,1.65,.26,3.29,.39,4.94c2.08,25.8,4.77,51.46,9.04,77c.13,.78,.26,1.56,.4,2.37c3.11,18.55,6.38,37.02,12.09,54.97c.77,2.43,1.51,4.87,2.25,7.31c15.48,50.31,39.56,95.18,71.45,136.91c.46,.6,.92,1.21,1.4,1.83c14.5,18.93,30.66,36.3,47.48,53.17c.87,.88,1.75,1.77,2.66,2.68c4.44,4.43,8.94,8.72,13.7,12.81c2.41,2.07,4.74,4.23,7.07,6.39c39.01,35.49,84.33,63.78,130.47,88.9c2.45,1.34,4.87,2.72,7.3,4.09c1.7,.94,3.4,1.88,5.11,2.82c.78,.44,1.55,.89,2.36,1.35c.37,.2,.37,.2,2.24,1.22c.33,.18,.33,.18,1.96,1.09c5.55,1.6,10.54-.69,15.43-3.24c.59-.3,.59-.3,3.53-1.82c1.24-.66,2.48-1.32,3.73-1.98c1.29-.68,2.59-1.36,3.88-2.03c12.12-6.39,23.94-13.23,35.68-20.28c1.51-.9,3.03-1.79,4.54-2.69c25.38-15.14,49.98-31.99,72.72-50.87c2.44-2.02,4.9-4.01,7.37-6c19.91-16.36,40.01-33.7,56.65-53.44c1.8-2.09,3.67-4.1,5.55-6.11c5.47-5.86,10.5-11.96,15.38-18.3c1.79-2.33,3.63-4.61,5.52-6.86c13.71-16.43,25.86-35.04,36.27-53.73c.55-.98,1.09-1.96,1.66-2.97c8.25-14.88,15.89-29.87,22.35-45.63c.86-2.09,1.75-4.17,2.65-6.24c5.09-12.05,8.66-24.63,12.34-37.16c.28-.96,.57-1.92,.86-2.91c4.06-13.8,6.98-27.71,9.53-41.86c.63-3.35,1.34-6.67,2.04-10c6.49-32.43,9.04-65.72,10.78-98.7c.04-.79,.08-1.58,.13-2.39c1.98-36.93,2.15-73.82,1.95-110.79c-.05-8.59-.07-17.18-.09-25.76c-.04-17.53-.11-35.06-.2-52.59c-4.48-.81-8.96-1.61-13.44-2.42c-1.26-.23-2.52-.45-3.82-.69c-6.55-1.17-13.09-2.28-19.68-3.2c-35.18-5.31-69.58-15.16-103.17-26.7c-2.6-.89-5.21-1.76-7.83-2.61c-14.71-4.78-29.36-9.95-43.33-16.64c-4.1-1.94-8.26-3.72-12.42-5.52c-38.55-16.73-75.03-37.5-109.68-61.21c-.69-.47-1.38-.93-2.08-1.41c-1.3-.88-2.58-1.76-3.87-2.65c-6.23-4.23-8.67-2.57-14.42,1.41Z",
     "fill": "#151727"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1094,886c1.48,.43,2.96,.86,4.44,1.29c43.36,12.79,82.29,37.62,115.04,68.41c2.52,2.3,2.52,2.3,5.15,4.38c2.14,1.74,3.81,3.43,5.56,5.55c2.75,3.23,5.65,6.22,8.69,9.18c4.61,4.58,8.76,9.38,12.78,14.48c.97,1.24,1.95,2.48,2.94,3.71c6.31,7.92,12.51,15.89,18.15,24.31c.41,.61,.81,1.21,1.23,1.83c5.18,7.89,6.11,14.48,5.02,23.86c-1.35,4.15-3.52,7.43-6,11c-.46,.67-.91,1.33-1.38,2.02c-9.38,13.59-19.77,26.03-30.99,38.13c-2.49,2.7-4.94,5.42-7.38,8.16c-5.32,5.91-10.83,11.45-16.86,16.64c-1.79,1.54-3.57,3.1-5.34,4.67c-39.53,34.82-89.5,61.73-142.05,69.38c-.9,.17-1.79,.33-2.72,.5c-10.67,1.81-21.26,1.84-32.06,1.82c-3.19-.01-6.37,.02-9.55,.04c-17.95,.06-35.53-1.65-52.98-5.98c-1.03-.26-2.05-.51-3.11-.77C928.4,1179.88,895.33,1164,867,1143c-.57-.42-1.13-.83-1.71-1.26c-22.12-16.41-44.33-35.45-61.3-57.19c-2.19-2.8-4.49-5.48-6.8-8.17c-24.8-29.79-24.8-29.79-23.81-42.72c4.68-19.97,23.12-38.65,36.52-53.34c1.81-2,3.55-4.02,5.29-6.07c7.88-9.05,16.62-17.54,25.81-25.25c.45-.39,.45-.39,2.7-2.37c21.12-18.4,44.81-33.98,70.3-45.63c.74-.35,1.48-.69,2.24-1.05c22.08-10.29,46.54-18.5,70.76-21.57c.89-.13,1.79-.25,2.71-.37c35.25-4.65,70.2-2.23,104.29,7.99Z",
     "fill": "#FBFBFB"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1094,886c1.48,.43,2.96,.86,4.44,1.29c43.36,12.79,82.29,37.62,115.04,68.41c2.52,2.3,2.52,2.3,5.15,4.38c2.14,1.74,3.81,3.43,5.56,5.55c2.75,3.23,5.65,6.22,8.69,9.18c4.61,4.58,8.76,9.38,12.78,14.48c.97,1.24,1.95,2.48,2.94,3.71c6.31,7.92,12.51,15.89,18.15,24.31c.41,.61,.81,1.21,1.23,1.83c5.18,7.89,6.11,14.48,5.02,23.86c-1.35,4.15-3.52,7.43-6,11c-.46,.67-.91,1.33-1.38,2.02c-9.38,13.59-19.77,26.03-30.99,38.13c-2.49,2.7-4.94,5.42-7.38,8.16c-5.32,5.91-10.83,11.45-16.86,16.64c-1.79,1.54-3.57,3.1-5.34,4.67c-39.53,34.82-89.5,61.73-142.05,69.38c-.9,.17-1.79,.33-2.72,.5c-10.67,1.81-21.26,1.84-32.06,1.82c-3.19-.01-6.37,.02-9.55,.04c-17.95,.06-35.53-1.65-52.98-5.98c-1.03-.26-2.05-.51-3.11-.77C928.4,1179.88,895.33,1164,867,1143c-.57-.42-1.13-.83-1.71-1.26c-22.12-16.41-44.33-35.45-61.3-57.19c-2.19-2.8-4.49-5.48-6.8-8.17c-24.8-29.79-24.8-29.79-23.81-42.72c4.68-19.97,23.12-38.65,36.52-53.34c1.81-2,3.55-4.02,5.29-6.07c7.88-9.05,16.62-17.54,25.81-25.25c.45-.39,.45-.39,2.7-2.37c21.12-18.4,44.81-33.98,70.3-45.63c.74-.35,1.48-.69,2.24-1.05c22.08-10.29,46.54-18.5,70.76-21.57c.89-.13,1.79-.25,2.71-.37c35.25-4.65,70.2-2.23,104.29,7.99ZM869,986c-.61,.54-1.21,1.09-1.84,1.65c-14.08,12.7-26.67,26.28-38.16,41.35c-1.33,1.67-2.66,3.34-4,5c1.49,4.48,3.96,7.86,6.88,11.5c.48,.61,.96,1.22,1.46,1.84c4.82,6,10.02,11.61,15.3,17.2c1.94,2.09,3.8,4.25,5.67,6.4c9.24,10.29,19.79,19.57,30.69,28.06c.93,.72,1.86,1.45,2.82,2.2c29.52,22.56,63.27,40.01,100.24,45.93c1.01,.16,2.03,.33,3.07,.51c55.32,9.04,112.48-6.16,157.87-38.64c2.66-1.92,5.3-3.86,7.94-5.81c.61-.45,1.21-.9,1.84-1.36c11.17-8.41,21.4-17.68,31.24-27.59c1.74-1.75,3.48-3.48,5.23-5.21c8.7-8.69,16.49-17.83,23.81-27.72c.38-.5,.38-.5,2.29-3.07c.54-.74,1.09-1.48,1.65-2.24c-1.7-3.91-4.25-7.12-6.87-10.44c-.48-.61-.96-1.22-1.46-1.84c-4.01-5.03-8.27-9.79-12.7-14.46c-2.03-2.14-3.95-4.24-5.69-6.63c-.42-.54-.84-1.07-1.28-1.63c-.66,0-1.32,0-2,0c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0c0-.66,0-1.32,0-2c-.66,0-1.32,0-2,0c0-.66,0-1.32,0-2c-1.36-1.37-1.36-1.37-3.31-3c-3.3-2.79-6.48-5.67-9.63-8.62c-39.91-36.33-94.03-62.25-148.63-61.72c-2.56,.03-5.12,.02-7.68,.02C962.48,921.77,910.9,948.46,869,986Z",
     "fill": "#161828"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1574,746c2.62,2.37,4.33,4.9,6,8c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c3.23,6.26,6.27,12.49,8.79,19.07c2,4.83,4.29,9.52,6.57,14.22c2.64,5.5,2.64,5.5,2.64,7.71c.66,0,1.32,0,2,0c.33,1.98,.66,3.96,1,6c.66,0,1.32,0,2,0c1,4,2,8,3,12c.66,0,1.32,0,2,0c11.92,28.88,21.67,58.63,29,89c.17,.69,.34,1.39,.51,2.1c16.34,67.74,20.02,136.53,15.49,205.9c-.08,1.29-.17,2.59-.25,3.92c-.09,1.18-.17,2.35-.25,3.56c-.04,.52-.04,.52-.22,3.1c-.28,2.42-.28,2.42-1.28,4.42c-.2,1.56-.34,3.12-.46,4.69c-.04,.47-.04,.47-.24,2.87c-.16,1.97-.31,3.95-.46,5.93c-.42,5.09-1.05,9.94-2.25,14.9c-.76,3.38-1.38,6.78-1.99,10.18c-.06,.35-.06,.35-.38,2.09c-.39,2.15-.77,4.31-1.16,6.47c-5.26,29.4-5.26,29.4-8.44,40.51c-.62,2.36-.62,2.36-1.12,6.05c-.51,3.4-1.48,6.16-2.74,9.34c-1.13,2.93-1.93,5.94-2.76,8.97c-.67,2.33-1.33,4.67-2,7c-.31,1.08-.61,2.15-.93,3.26c-3.47,12.08-7.47,23.77-12.15,35.43c-.89,2.24-1.76,4.48-2.62,6.74c-12.98,33.62-28.94,66.27-48.18,96.75c-1.06,1.72-2.06,3.49-3.06,5.26c-2.45,4.34-5.27,8.43-8.06,12.56c-.61,.92-1.22,1.84-1.85,2.79c-8.32,12.42-17.22,24.36-26.48,36.09c-1.59,2.02-3.18,4.05-4.76,6.08c-.95,1.22-1.9,2.45-2.85,3.67c-.41,.53-.82,1.06-1.25,1.61c-12.59,16.09-27.4,30.44-41.81,44.89c-.63,.63-1.26,1.26-1.91,1.92c-6.52,6.53-13.01,13.02-20.09,18.95c-1.01,.88-2.02,1.75-3.03,2.63c-8.05,6.9-16.37,13.39-24.85,19.76c-2.01,1.53-4.02,3.07-6.02,4.61c-9.98,7.64-20.32,14.65-30.84,21.52c-1.85,1.21-3.7,2.44-5.55,3.68c-5.34,3.51-10.85,6.46-16.6,9.25c-3.45,1.68-6.74,3.49-9.98,5.55c-4.74,2.93-9.73,5.09-14.84,7.26c-4.7,2.01-9.25,4.2-13.79,6.55c-6.7,3.43-13.55,6.42-20.5,9.32c-.95,.39-1.9,.79-2.87,1.19c-13.53,5.57-27.23,10.5-41.16,14.98c-2.34,.76-4.68,1.52-7.02,2.29c-41.72,13.55-84.68,21.92-128.26,26.6c-.39,.04-.39,.04-2.35,.25c-19.95,2.17-39.91,2.79-59.96,2.81c-1.03,0-2.05,0-3.1,0c-29.81,0-59.8-1.7-89.28-6.25c-1.14-.17-2.27-.35-3.44-.52c-52.94-8.16-103.28-22.67-152.56-43.48c-1.05-.44-2.11-.88-3.19-1.34c-10.09-4.24-20.09-8.64-29.97-13.35C781,1594,781,1594,778,1593c.33-.66,.66-1.32,1-2c1.1,.43,2.21,.86,3.34,1.3c4.17,1.61,8.33,3.22,12.5,4.83c1.79,.7,3.58,1.39,5.37,2.08c10.85,4.22,21.7,8.26,32.79,11.79c1.11,.35,2.21,.7,3.35,1.07c18.75,5.9,37.51,11.09,56.72,15.29c1.91,.42,3.83,.84,5.75,1.27c19.87,4.41,39.96,7.1,60.18,9.37c.38,.04,.38,.04,2.31,.26c21.08,2.33,42.05,3,63.25,2.99c1.12,0,2.23,0,3.38,0c18.78-.04,37.57-.36,56.25-2.56c1.13-.13,2.26-.26,3.42-.4c34.89-4.14,69.63-10.52,103.39-20.29c.79-.23,1.59-.46,2.4-.7c32.61-9.49,32.61-9.49,47.9-16.14c2.77-1.19,5.56-2.24,8.39-3.28c43.13-16.53,84.3-38.71,122.31-64.88c.66-.46,1.33-.91,2.01-1.38c22.65-15.65,44.13-32.82,64.49-51.35c1.57-1.43,3.15-2.85,4.74-4.25c6.19-5.5,12.12-11.22,17.96-17.09c1.49-1.5,2.99-2.99,4.5-4.49c4.77-4.77,9.44-9.6,13.84-14.73c2.05-2.4,4.19-4.7,6.34-7.02c4.1-4.51,8.01-9.13,11.84-13.88c2.39-2.95,4.83-5.85,7.28-8.75c4.43-5.31,8.64-10.73,12.72-16.31c.91-1.24,1.82-2.48,2.73-3.71c34.04-46.09,60.42-96.52,80.55-150.04c.18-.47,.18-.47,1.08-2.86c14.32-38.34,22.86-77.93,29.92-118.14c.23-1.3,.46-2.6,.7-3.93c14.28-82.19,7.8-171.59-14.91-251.68c-1.45-5.11-2.76-10.23-3.92-15.42c-.77-2.61-1.68-5.01-2.71-7.53c-2.83-6.94-4.96-14.09-7.16-21.25c-1.75-5.58-3.62-10.94-6.13-16.23c-.92-2.08-1.63-4.16-2.31-6.33c-1.42-4.46-3.3-8.63-5.28-12.86c-.88-1.91-1.73-3.83-2.55-5.77c-3-7.06-6.35-13.98-9.61-20.92c-.53-1.14-1.06-2.27-1.6-3.44c-.48-1.04-.97-2.07-1.47-3.14C1574,748,1574,748,1574,746Z",
     "fill": "#95E3F9"
    },
    []
   ],
   [
    "path",
    {
     "d": "M987.19,389.75c.54,0,.54,0,3.31,0c20.33,.04,40.46,.94,60.69,3.06c.83,.09,1.67,.18,2.53,.26c25.47,2.65,50.3,7.4,75.28,12.93c.39,.09,.39,.09,2.38,.52c41.56,9.24,81.93,24.22,120.43,42.29c.84,.39,1.67,.78,2.53,1.18c3.51,1.71,5.46,2.71,7.66,6.01c-3.91-1-7.48-2.16-11.13-3.86c-4.84-2.18-9.78-3.94-14.81-5.64c-5.07-1.73-10.09-3.49-15.04-5.53c-5.06-2.05-10.19-3.54-15.46-4.97c-10.89-3.02-10.89-3.02-16-5.06c-3.67-1.34-7.3-2.42-11.11-3.3c-1-.23-2.01-.46-3.05-.7c-4.46-1-8.93-1.98-13.4-2.94c0-.66,0-1.32,0-2c-.96-.04-1.92-.07-2.91-.11c-10.17-.48-19.92-1.91-29.9-3.89c-1.45-.28-2.89-.55-4.33-.83c-10.28-1.98-10.28-1.98-13.86-3.17c-2.73-.35-5.46-.66-8.2-.94c-.83-.08-1.65-.17-2.5-.26c-1.77-.18-3.53-.35-5.3-.53c-2.61-.26-5.21-.53-7.82-.81c-22.11-2.26-44.28-2.72-66.49-2.77c-.59,0-.59,0-3.59-.01c-22.89-.01-45.39,1.55-68.1,4.32c-1.41,.17-2.81,.33-4.22,.5C911,417.59,877.44,424.68,845,435c-.65,.21-1.31,.42-1.98,.63c-4.46,1.43-8.9,2.92-13.33,4.45c-1.91,.65-3.82,1.3-5.73,1.95c-51.5,17.57-101.79,41.95-146.11,73.66c-1.98,1.4-3.96,2.78-5.96,4.15c-26.57,18.43-52.27,39.12-74.94,62.24c-1.84,1.82-3.75,3.49-5.72,5.17c-4.12,3.58-7.85,7.42-11.54,11.44c-.65,.69-1.3,1.39-1.96,2.11c-1.3,1.41-2.61,2.81-3.91,4.22c-1.63,1.77-3.27,3.54-4.92,5.3c-5,5.38-9.8,10.87-14.4,16.59c-1.89,2.33-3.79,4.63-5.71,6.93c-7.81,9.31-15.13,18.86-22.12,28.8c-1.73,2.44-3.47,4.88-5.21,7.31c-7.18,10.08-13.91,20.33-20.22,30.97c-1.18,1.98-2.37,3.94-3.57,5.9c-5.4,8.87-10.5,17.88-15.47,26.99c-1.1,2.01-2.22,4.02-3.34,6.02c-40.87,74.09-63.41,161.19-68.76,247.25c-.41,11.78-.43,21.63-.42,31.49c.01,2.94,0,5.88-.02,8.81c-.18,29.17,1.99,57.83,6.34,86.68c.25,1.73,.5,3.45,.75,5.18c1.17,8.03,2.43,16.05,3.83,24.05c.11,.67,.23,1.34,.35,2.03c1.03,5.74,2.35,11.37,3.84,17c.97,3.66,1.9,7.32,2.83,10.98c4.47,17.57,9.35,34.94,15.18,52.1c.85,2.52,1.69,5.04,2.5,7.58c1.88,5.83,3.75,11.46,6.68,16.86c1.99,4.14,3.33,8.54,4.79,12.89c1.16,3.04,2.54,5.52,4.25,8.27c.66,1.53,1.29,3.07,1.88,4.63c1.86,4.82,4.01,9.47,6.26,14.12c.29,.74,.57,1.49,.86,2.25c-.33,.66-.66,1.32-1,2c-11-15.65-11-15.65-11-21c-.66,0-1.32,0-2,0c-.16-.99-.16-.99-1-6c-.66,0-1.32,0-2,0c-.82-1.89-1.63-3.79-2.44-5.69c-.45-1.05-.9-2.11-1.37-3.2c-1.04-2.73-1.73-5.23-2.19-8.11c-.66,0-1.32,0-2,0c0-1.32,0-2.64,0-4c-.66,0-1.32,0-2,0c-23.31-55.9-39.8-112.69-47.25-172.87c-.15-1.21-.3-2.42-.46-3.67c-2.74-23.5-3.67-47-3.6-70.65c0-1.36,0-2.71,0-4.07c.05-23.01,.84-45.85,3.31-68.74c.08-.79,.17-1.58,.26-2.4c7.5-69.09,26.07-135.32,54.74-198.6c.33-.72,.65-1.44,.99-2.18c2.84-6.29,5.79-12.51,8.92-18.66c.95-1.89,1.87-3.8,2.78-5.72C464,696,464,696,466,695c.26-.82,.53-1.63,.8-2.48c1.58-4.65,3.93-8.66,6.39-12.89c.52-.91,1.05-1.82,1.59-2.76c8.66-14.9,17.49-29.8,27.98-43.49c1.9-2.48,3.25-4.4,4.24-7.38c.66,0,1.32,0,2,0c0-.99,0-1.98,0-3c1.64-1.69,3.31-3.35,5-5c1.94-2.42,3.74-4.93,5.56-7.44c5.37-7.27,11.1-14.12,17.03-20.93c9.72-11.26,9.72-11.26,11.41-14.63c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c1.65-1.35,3.32-2.69,5-4c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c.25-.57,.49-1.14,.75-1.73c1.46-2.65,3.18-4.46,5.31-6.6c.8-.8,1.6-1.6,2.42-2.42c.83-.83,1.66-1.65,2.52-2.5c.83-.84,1.67-1.68,2.52-2.55c.8-.79,1.6-1.58,2.42-2.4c.73-.73,1.46-1.46,2.21-2.21C578,545,578,545,580,545c0-.66,0-1.32,0-2c1.36-1.37,1.36-1.37,3.31-3c3.41-2.89,6.72-5.85,10-8.87c4.43-4.04,8.97-7.9,13.64-11.67c2.23-1.8,4.45-3.62,6.67-5.46c29.74-24.59,62.65-45.19,97.36-62.02c2.07-1,4.12-2.03,6.18-3.05c20.54-10.1,42.03-18.31,63.82-25.27c2.6-.85,5.15-1.81,7.71-2.78c6.84-2.54,13.89-4.36,20.94-6.24c2.28-.62,4.56-1.24,6.84-1.86C850.77,403.5,885.65,396.73,921,393c.35-.04,.35-.04,2.14-.23c21.34-2.25,42.58-3.04,64.05-3.02Z",
     "fill": "#92E7FB"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1076.87,960.32c3.91,3.01,7.53,6.31,11.13,9.68c.74,.64,1.47,1.29,2.23,1.95c13.28,12.2,20.33,28.97,24.77,46.05c.18,.61,.35,1.22,.53,1.85c4.92,22.75-2.11,47.37-14.4,66.53c-3.96,5.61-8.32,10.72-13.13,15.62c-.67,.69-1.35,1.37-2.04,2.08c-16.54,15.73-39,23.55-61.58,23.42c-.61,0-.61,0-3.7-.02c-25.64-.51-47.27-11.56-65.3-29.54c-5.89-6.2-10.27-13.48-14.38-20.94c-.35-.64-.71-1.28-1.07-1.94c-6.71-12.7-8.39-26.94-8.43-41.12c-.01-1.11-.01-2.21-.02-3.35c.16-10.6,2.62-20.34,6.71-30.09c.3-.72,.6-1.44,.91-2.19c9.44-21.74,27.79-38.54,49.42-47.82c29.21-10.94,62.38-8.46,88.35,9.83Z",
     "fill": "#151727"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1005.89,983.84c7.02,3.19,11.99,8.1,15.55,14.91c1.45,8.41,1.41,15.51-2.89,23.06c-3.95,5.58-8.97,9.25-15.55,11.19c-9,.9-15.87-.06-23.25-5.31c-5.97-5.84-8.76-11.65-9.19-19.94c.15-6.91,2.47-12.48,7.12-17.6c8.17-7.37,17.53-9.43,28.21-6.31Z",
     "fill": "#6345F9"
    },
    []
   ],
   [
    "path",
    {
     "d": "M294,0c9.54-.02,19.07-.04,28.61-.05c4.43-.01,8.86-.01,13.29-.03c4.29-.01,8.57-.01,12.86-.01c1.62-.01,3.25-.01,4.87-.02C363.48-.14,373.18,.13,383,1c-1,2-1,2-2.7,2.61c-2.37,.54-4.74,1.07-7.11,1.58c-.82,.19-1.64,.38-2.49,.57c-.4,.09-.4,.09-2.41,.53c-.72,.16-1.45,.32-2.2,.49c-2.33,.25-3.9,.04-6.09-.78c-.16-.33-.16-.33-1-2c-5.52-1.33-11.49-1.03-17.12-.99c-9.63,.03-19.25-.24-28.88-.51c-1.76-.05-3.52-.1-5.27-.14c-4.25-.12-8.49-.24-12.73-.36c-.33-.66-.66-1.32-1-2Z",
     "fill": "#525557"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1218.16,434.41c1.2,.49,2.4,.98,3.63,1.49c1.28,.53,2.56,1.07,3.84,1.6c.64,.27,1.28,.54,1.95,.81c8.26,3.45,16.49,6.97,24.61,10.75c.77,.36,1.55,.72,2.35,1.08c3.46,1.66,5.29,2.6,7.46,5.86c-3.91-1-7.48-2.16-11.13-3.86c-4.84-2.18-9.78-3.94-14.81-5.64c-10.44-3.59-10.44-3.59-15.25-5.62c-7.04-2.93-14.49-4.81-21.81-6.88c0-.33,0-.66,0-1c7.66-2.21,11.71-1.67,19.16,1.41Z",
     "fill": "#83D3F8"
    },
    []
   ],
   [
    "path",
    {
     "d": "M678,1448c5.72,.42,11.4,.98,17.06,1.88c.9,.14,1.8,.28,2.73,.42c2.21,.7,2.21,.7,4.21,3.7c-2.93,4.98-6.6,8.7-10.72,12.73c-2.56,2.55-4.91,5.23-7.26,7.97c-2.64,3.01-5.36,5.93-8.08,8.86c-3.19,3.43-6.36,6.86-9.38,10.44c-3.02,3.54-6.27,6.75-9.61,9.98c-.37,.35-.37,.35-2.2,2.15c-.69,.66-1.37,1.32-2.08,2C651,1510,651,1510,650,1513c.99,.33,1.98,.66,3,1c.33,.99,.66,1.98,1,3c-2.49-1.2-4.68-2.45-7-4c1.44-3.25,3.23-5.57,5.63-8.19c.4-.43,.4-.43,2.42-2.65c4.26-4.58,8.56-9.14,12.86-13.7c5.6-5.93,11.14-11.9,16.66-17.9c1.51-1.65,3.03-3.29,4.54-4.92c1.01-1.09,2.01-2.18,3.02-3.26c.88-.97,1.77-1.93,2.69-2.92C697,1457,697,1457,699,1454c-7-1.33-14-2.67-21-4c0-.66,0-1.32,0-2Z",
     "fill": "#272939"
    },
    []
   ],
   [
    "path",
    {
     "d": "M778,1591c7.37,2.76,14.75,5.52,22.11,8.31c2.69,1.02,5.37,2.04,8.05,3.05c1.36,.51,2.71,1.03,4.07,1.54c7.96,3.03,15.9,5.86,24.09,8.24c2.39,.77,4.48,1.67,6.68,2.86c-.33,1.32-.66,2.64-1,4c-4.85-.59-8.99-2.07-13.43-4.03c-.71-.3-1.42-.61-2.15-.92c-2.29-.99-4.57-1.99-6.86-2.99c-1.57-.68-3.14-1.36-4.72-2.04c-3.89-1.69-7.78-3.38-11.68-5.08c-3.19-1.39-6.39-2.77-9.58-4.16c-5.2-2.25-10.39-4.51-15.58-6.78c0-.66,0-1.32,0-2Z",
     "fill": "#81C7EE"
    },
    []
   ],
   [
    "path",
    {
     "d": "M550,1425c10.28-.18,10.28-.18,15,1c2,.34,4,.67,6,1c0,.66,0,1.32,0,2c.76-.19,1.53-.37,2.31-.56C576,1428,576,1428,579,1429c1.46,.17,2.91,.32,4.38,.44c3.56,.35,6.3,1.21,9.62,2.56c3.31,.13,3.31,.13,6,0c0,.66,0,1.32,0,2c.72-.19,1.44-.37,2.19-.56c5.62-.88,11.34,1.44,16.77,2.84c4.78,1.13,9.54,1.82,14.42,2.28c.87,.09,1.74,.17,2.64,.26c.66,.06,1.31,.12,1.98,.18c0,.66,0,1.32,0,2c.71-.03,1.43-.07,2.16-.11c6.15-.17,10.39,.21,15.84,3.11c-3.46,1.15-4.96,.81-8.5,.11c-1.1-.21-2.21-.43-3.35-.65c-.59-.11-.59-.11-3.59-.71c-8.33-1.61-16.65-3.13-25.06-4.31c-7.1-1.01-14.06-2.34-21.06-3.89c-6.59-1.43-13.22-2.54-19.88-3.61c-7.97-1.29-15.79-2.69-23.56-4.94c0-.33,0-.66,0-1Z",
     "fill": "#2B2D3B"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1767,0c-.66,.99-1.32,1.98-2,3c-2.6,.29-4.95,.39-7.55,.36c-.78,0-1.56,0-2.36,0c-2.59,.01-5.18-.01-7.77-.03c-1.8,0-3.6-.01-5.41-.01c-3.79,0-7.59-.02-11.38-.04c-4.83-.03-9.66-.04-14.49-.04c-4.64-.01-9.27-.02-13.9-.04c-.87,0-1.74,0-2.64,0c-9.88-.03-19.65-.24-29.5-1.2c0-.33,0-.66,0-1c32.34-.75,64.65-1.15,97-1Z",
     "fill": "#737572"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1221,330c5.68,.56,10.7,1.66,16.09,3.51c.75,.25,1.5,.5,2.28,.76c1.58,.53,3.16,1.07,4.74,1.6c2.35,.81,4.72,1.6,7.08,2.39c8.24,2.76,16.42,5.65,24.53,8.75c2.71,1.03,5.41,2.03,8.17,2.92c4.13,1.42,8.11,3.14,12.12,4.88c.85,.37,1.7,.73,2.58,1.11c1.79,.78,3.57,1.55,5.36,2.33c2.74,1.19,5.48,2.36,8.22,3.54c1.74,.76,3.48,1.51,5.22,2.27c.82,.35,1.63,.7,2.48,1.06c.76,.33,1.52,.67,2.3,1.01c.67,.29,1.34,.58,2.03,.88c1.97,1.08,3.29,2.34,4.8,3.99c-3.75-.62-6.86-1.7-10.3-3.3c-1.05-.48-2.09-.95-3.16-1.44c-1.13-.52-2.25-1.04-3.41-1.57c-24.63-11.1-49.87-20.18-75.55-28.52c-5.2-1.7-10.39-3.43-15.58-5.17c0-.33,0-.66,0-1Z",
     "fill": "#35405D"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1017.83,299.9c.75,0,1.5,.01,2.27,.01c2.38,0,4.77,.01,7.15,.03c1.62,0,3.24,.01,4.86,.01c3.96,.01,7.93,.03,11.89,.05c0,.66,0,1.32,0,2c6,0,12,0,18,0c.17,.33,.17,.33,1,2c-25.67,0-51.33,0-77,0c.33-.66,.66-1.32,1-2c.55-.03,1.11-.05,1.68-.08c2.52-.11,5.05-.23,7.57-.36c.87-.04,1.75-.08,2.64-.12c.85-.04,1.69-.08,2.56-.12c.78-.04,1.55-.08,2.35-.11c2.2-.21,2.2-.21,3.99-.72c3.33-.74,6.65-.61,10.04-.59Z",
     "fill": "#1E5991"
    },
    []
   ],
   [
    "path",
    {
     "d": "M497,1541c2.62,2.62,2.82,4.65,3.66,8.25c.16,.64,.31,1.28,.47,1.94c.5,2.13,1,4.25,1.5,6.37c.35,1.48,.7,2.96,1.05,4.45c.74,3.09,1.47,6.19,2.2,9.28c1.09,4.59,2.2,9.17,3.32,13.75c.18,.73,.36,1.46,.54,2.21c.69,2.82,1.38,5.65,2.07,8.47c1.7,6.94,3.36,13.89,4.92,20.86c.25,1.09,.49,2.19,.74,3.31c.53,3.1,.63,5.97,.53,9.11c-1.51-2.81-2.49-5.46-3.26-8.55c-.23-.91-.46-1.82-.69-2.76c-.25-.99-.49-1.98-.74-3c-.25-1.04-.51-2.07-.77-3.14c-3.61-14.72-6.88-29.52-10.15-44.32c-.97-4.39-2-8.75-3.14-13.1c-.27-1.04-.54-2.07-.81-3.13c-.27-1.03-.54-2.06-.82-3.12C497,1545,497,1545,497,1541Z",
     "fill": "#242733"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1746,981c.33,0,.66,0,1,0c.93,7.08,1.15,14.01,1.13,21.14c0,1.16,.01,2.32,.01,3.51c0,3.72-.01,7.44-.01,11.16c-.01,.63-.01,.63-.01,3.82c-.04,28.48-.04,28.48-.49,42.56c-.04,1.07-.07,2.15-.1,3.26c-.04,.96-.08,1.92-.12,2.91c-.03,.79-.06,1.58-.09,2.39c-.37,2.64-1.25,4.82-2.32,7.25c-.33,0-.66,0-1,0c-.07-3.89,.03-7.25,1-11c1.28-15.43,1.11-30.97,1.13-46.44c0-.99,0-1.98,0-3c.03-10.93-.12-21.76-1.01-32.66c-.12-2.9-.12-2.9,.88-4.9Z",
     "fill": "#7DB3F2"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1002,1747c14.67,0,29.33,0,44,0c-2,3-2,3-3.8,3.36c-.72-.01-1.44-.01-2.19-.02c-.41,0-.41,0-2.49,0c-.88-.02-1.77-.03-2.68-.05c-.91,0-1.82-.01-2.75-.01c-2.91-.02-5.81-.05-8.71-.09c-1.97-.02-3.94-.03-5.9-.04c-4.83-.04-9.65-.09-14.48-.15c-.33-.99-.66-1.98-1-3Z",
     "fill": "#3C528D"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1641,0c26.67,0,53.33,0,80,0c0,.33,0,.66,0,1c-14.67,.33-29.33,.67-44,1c1.32,.66,2.64,1.32,4,2c-5.21,.96-9.75,.9-15,.13c-.34-.05-.34-.05-2.04-.28c-3.21-.44-6.41-.92-9.62-1.39c-2.92-.4-5.84-.74-8.78-1.02c-.86-.09-1.73-.17-2.62-.26c-.64-.06-1.28-.12-1.94-.18c0-.33,0-.66,0-1Z",
     "fill": "#262634"
    },
    []
   ],
   [
    "path",
    {
     "d": "M469,1409c1.32,0,2.64,0,4,0c0,.66,0,1.32,0,2c2.97,0,5.94,0,9,0c0,.66,0,1.32,0,2c.64-.01,1.28-.02,1.94-.04c5.15-.05,9.99,.16,15.06,1.04c0,.66,0,1.32,0,2c.68-.21,1.36-.41,2.06-.62c3.77-.49,6.31,.53,9.94,1.62c1.45,.2,2.91,.36,4.38,.5c6.01,.58,11.77,2.03,17.62,3.5c0,.66,0,1.32,0,2c-10.64-1.29-21.17-3.02-31.71-4.98c-2.48-.46-4.97-.91-7.46-1.37c-8.69-1.59-17.29-3.34-25.83-5.65c.33-.66,.66-1.32,1-2Z",
     "fill": "#2B2D3A"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1415,610c6.59-.32,12.73,.9,19.19,2.13c2.48,.45,4.97,.91,7.45,1.37c.33,.06,.33,.06,1.99,.36c5.34,.97,10.69,1.87,16.04,2.74c.81,.13,1.63,.26,2.46,.4c3.24,.53,6.47,1.05,9.7,1.57c2.27,.36,4.53,.73,6.79,1.1c.67,.1,1.35,.21,2.04,.32c3.68,.6,6.94,1.48,10.34,3.01c-7.83,2.34-16.32-.41-24.02-2.28c-5.41-1.31-10.88-2.25-16.35-3.22c-.73-.13-1.46-.26-2.22-.39c-3.26-.58-6.51-1.12-9.8-1.57c-4.72-.7-9.37-1.65-14.05-2.6c-.92-.19-1.84-.38-2.79-.57c-2.26-.45-4.51-.91-6.77-1.37c0-.33,0-.66,0-1Z",
     "fill": "#262937"
    },
    []
   ],
   [
    "path",
    {
     "d": "M467,1411c2.47,3.71,3.22,7.43,4.21,11.71c.2,.87,.41,1.74,.62,2.63c.67,2.82,1.33,5.65,1.98,8.47c.45,1.93,.91,3.85,1.36,5.78c1.09,4.65,2.18,9.3,3.26,13.96c.77,3.32,1.56,6.63,2.34,9.95c.45,1.94,.9,3.87,1.36,5.81c.19,.85,.39,1.69,.6,2.56c.86,3.77,1.5,7.25,1.27,11.13c-3.02-3.15-3.45-5.82-3.79-10c-.22-2.08-.69-3.97-1.21-6c-.32-1.39-.63-2.79-.94-4.19c-.08-.39-.08-.39-.52-2.36c-.36-1.63-.72-3.27-1.08-4.9c-.09-.39-.09-.39-.52-2.36c-.16-.71-.31-1.42-.48-2.15c-.46-2.02-.95-4.03-1.46-6.04c-1.95-7.72-3.89-15.44-5.75-23.19c-.24-1-.48-2.01-.73-3.04c-.5-2.66-.62-5.07-.52-7.77Z",
     "fill": "#292D38"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1,1687c.33,0,.66,0,1,0c1.46,16.22,1.45,32.56,.63,48.81c-.04,.7-.07,1.39-.1,2.1c-.21,3.52-.52,5.08-2.53,8.09c-.17-19.69,.31-39.32,1-59Z",
     "fill": "#585B5B"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1664,689c2.69,3.32,4.53,6.82,6.43,10.64c.16,.32,.16,.32,.97,1.93c.67,1.35,1.35,2.7,2.02,4.05c1.01,2.05,2.02,4.08,3.04,6.12C1686,730.86,1686,730.86,1686,734c-.66,0-1.32,0-2,0c-.33,.66-.66,1.32-1,2c-.24-.6-.48-1.2-.72-1.82c-2.46-6.21-5.02-12.36-7.65-18.49c-.39-.91-.78-1.82-1.18-2.76c-2.69-6.24-5.49-12.41-8.45-18.53c-1-2.4-1-2.4-1-5.4Z",
     "fill": "#6D97F9"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1049,1785c4.67,0,9.33,0,14,0c0,.66,0,1.32,0,2c-3.99,.75-7.76,1.12-11.82,1.11c-1.12,0-2.24,0-3.4,0c-1.19,0-2.39-.01-3.62-.01c-1.23,0-2.46-.01-3.74-.01c-3.93,0-7.86-.01-11.79-.03c-2.68,0-5.35-.01-8.02-.01c-6.53-.01-13.07-.03-19.61-.05c0-.33,0-.66,0-1c4.75-.76,9.3-1.13,14.11-1.13c.66,0,1.31,0,1.99-.01c1.37,0,2.75,.01,4.12,.01c2.08,0,4.15,0,6.22-.01c7.24,0,14.38,.2,21.56,1.14c0-.66,0-1.32,0-2Z",
     "fill": "#3A3690"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1231.89,440.29c6.22,2.02,12.15,4.89,18.05,7.71c.94,.44,1.89,.88,2.86,1.33c.9,.43,1.8,.85,2.73,1.3c.4,.19,.4,.19,2.46,1.16C1260,453,1260,453,1262,456c-3.89-.99-7.45-2.15-11.09-3.84c-5.06-2.28-10.23-4.12-15.47-5.91c-.92-.32-1.83-.63-2.77-.96c-2.22-.76-4.45-1.53-6.67-2.29c1.8-2.11,3.05-3.15,5.89-2.71Z",
     "fill": "#7AC9EE"
    },
    []
   ],
   [
    "path",
    {
     "d": "M0,1665c.66,0,1.32,0,2,0c.76,11.02,1.13,21.95,1,33c-.33,0-.66,0-1,0c-.33,7.33-.67,14.67-1,22c-.33,0-.66,0-1,0c0-18.33,0-36.67,0-55Z",
     "fill": "#2C2E37"
    },
    []
   ],
   [
    "path",
    {
     "d": "M372,1330c1.94,2.9,3.25,5.66,4.64,8.85c.52,1.16,1.03,2.32,1.56,3.52c.54,1.23,1.07,2.46,1.61,3.69c3.27,7.47,6.54,14.87,10.41,22.05c.13,.31,.13,.31,.78,1.89c-.33,.66-.66,1.32-1,2c-4.91-9.25-9.8-18.51-14.5-27.87c-.33-.65-.65-1.3-.99-1.96c-1.66-3.34-3.18-6.68-4.51-10.17c.66-.66,1.32-1.32,2-2Z",
     "fill": "#579FF5"
    },
    []
   ],
   [
    "path",
    {
     "d": "M633,600c.99,.33,1.98,.66,3,1c-6.33,6.33-6.33,6.33-38,38c0-3,0-3,2.01-5.3c.88-.85,1.77-1.7,2.68-2.57c.87-.85,1.74-1.69,2.63-2.56c.89-.85,1.77-1.7,2.68-2.57c1.67-1.66,3.34-3.33,5-5c.37-.36,.37-.36,2.25-2.21c3.98-3.94,7.81-7.91,11.4-12.22c1.99-2.32,4.15-4.44,6.35-6.57Z",
     "fill": "#2085E5"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1726,0c-.66,.99-1.32,1.98-2,3c-2.97,.28-5.73,.37-8.71,.33c-.44,0-.44,0-2.65-.01c-1.87,0-3.73-.02-5.59-.04c-2.81-.03-5.62-.04-8.43-.05c-9.58-.04-19.08-.28-28.62-1.23c0-.33,0-.66,0-1c7.17-.14,14.34-.29,21.51-.43c2.44-.05,4.88-.09,7.32-.14c3.51-.07,7.02-.14,10.53-.21c1.09-.02,2.17-.04,3.3-.07c1.02-.02,2.04-.04,3.09-.06c.9-.02,1.79-.03,2.71-.05c2.52-.04,5.03-.05,7.54-.04Z",
     "fill": "#535556"
    },
    []
   ],
   [
    "path",
    {
     "d": "M678,1448c5.72,.42,11.4,.98,17.06,1.88c.9,.14,1.8,.28,2.73,.42c2.21,.7,2.21,.7,4.21,3.7c-3.46,5.86-8.11,10.3-13,15c-.33-.66-.66-1.32-1-2c.23-.26,.23-.26,1.39-1.57c.61-.7,1.23-1.4,1.86-2.12c.6-.68,1.21-1.37,1.83-2.07c2.03-2.37,3.97-4.81,5.92-7.24c-7-1.33-14-2.67-21-4c0-.66,0-1.32,0-2Z",
     "fill": "#2C2E3D"
    },
    []
   ],
   [
    "path",
    {
     "d": "M378,2043c20.32,1.32,20.32,1.32,22,3c1.56,.16,3.13,.25,4.69,.32c.47,.02,.47,.02,2.86,.12c.5,.02,.5,.02,3.01,.12c.5,.02,.5,.02,3.02,.13c2.48,.11,4.95,.21,7.42,.31c0,.33,0,.66,0,1c-3.95,.02-7.9,.04-11.85,.05c-2.01,.01-4.02,.03-6.02,.04c-.63,0-.63,0-3.81,.01c-.58,0-.58,0-3.52,.01c-2.8-.11-2.8-.11-4.8-1.11c0-.66,0-1.32,0-2c-1.11,.17-2.23,.33-3.37,.5c-3.63,.5-3.63,.5-5.63,.5c0-.66,0-1.32,0-2c-1.32-.33-2.64-.66-4-1Z",
     "fill": "#09070A"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1524,401c.99,.33,1.98,.66,3,1c.91,2.29,.91,2.29,1.63,5.19c.24,.99,.49,1.99,.74,3.02c1.05,4.67,1.77,8.99,1.63,13.79c-1.84-2.75-2.41-4.12-3.07-7.23c-.09-.4-.09-.4-.53-2.43c-.17-.84-.35-1.67-.52-2.53c-.19-.84-.37-1.69-.56-2.56c-.44-2.08-.88-4.17-1.32-6.25c-.66,0-1.32,0-2,0c-.11,.28-.11,.28-.68,1.67c-1.72,3.04-3.95,5.14-6.44,7.58c-.92,.89-1.83,1.78-2.76,2.7c-.7,.68-1.4,1.35-2.12,2.05c-.66-.33-1.32-.66-2-1c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c1.61-1.59,1.61-1.59,3.75-3.37c2.87-2.45,5.64-4.91,8.25-7.63Z",
     "fill": "#313241"
    },
    []
   ],
   [
    "path",
    {
     "d": "M835,955c.66,.33,1.32,.66,2,1c-7.67,7.67-15.33,15.33-23,23c-.66-.33-1.32-.66-2-1c4.48-5.43,9.35-10.46,14.31-15.44c.31-.31,.31-.31,1.89-1.9c.59-.59,1.18-1.17,1.79-1.78c.53-.53,1.06-1.06,1.61-1.61C833,956,833,956,835,955Z",
     "fill": "#252835"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1120,1781c-3.27,1.9-6.11,2.43-9.85,2.85c-.57,.07-.57,.07-3.5,.39c-1.22,.13-2.45,.26-3.71,.39c-.63,.06-.63,.06-3.78,.39c-10.09,1.01-20.04,1.32-30.16,.98c0-.33,0-.66,0-1c.92-.06,1.84-.12,2.78-.18c1.23-.09,2.46-.17,3.72-.26c.6-.04,.6-.04,3.66-.24c3.21-.27,6.39-.63,9.59-1.05c4.62-.55,9.25-.93,13.88-1.33c1.01-.09,2.02-.18,3.06-.28c4.78-.42,9.5-.78,14.31-.66Z",
     "fill": "#4F3DBC"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1569,1441c0,3,0,3-1.94,5.2c-.87,.82-1.73,1.64-2.62,2.49c-3.16,3.05-6.21,6.09-9.06,9.44c-9.74,11.32-9.74,11.32-14.38,12.87c1.51-3.7,3.67-5.68,6.69-8.25c5.41-4.75,10.04-9.81,14.44-15.5c2.06-2.47,4.3-4.32,6.87-6.25Z",
     "fill": "#BCF4FD"
    },
    []
   ],
   [
    "path",
    {
     "d": "M2047,1624c.33,0,.66,0,1,0c.22,9.57,0,18.58-2,28c.66,.33,1.32,.66,2,1c-.66,0-1.32,0-2,0c.02,.48,.02,.48,.13,2.94c.01,4.51-1.02,8.71-2.13,13.06c-.33,0-.66,0-1,0c-.08-6,.17-11.79,.88-17.75c.04-.4,.04-.4,.26-2.39c.28-2.47,.57-4.95,.86-7.42c.19-1.7,.39-3.39,.58-5.08c.47-4.12,.94-8.24,1.42-12.36Z",
     "fill": "#141011"
    },
    []
   ],
   [
    "path",
    {
     "d": "M919,1740c7.41-.2,14.54,.39,21.88,1.38c1.01,.12,2.03,.25,3.08,.38c.49,.06,.49,.06,2.97,.39c.88,.11,1.76,.23,2.66,.35c2.43,.5,4.26,1.29,6.41,2.5c-6.1,3.05-16.53-.37-23.02-1.52c-4.64-.75-9.3-1.13-13.98-1.48c0-.66,0-1.32,0-2Z",
     "fill": "#2B3F6D"
    },
    []
   ],
   [
    "path",
    {
     "d": "M615,1437c5.96-.22,11.31,.05,17.09,1.56C634,1439,634,1439,637,1439c0,.66,0,1.32,0,2c.71-.03,1.43-.07,2.16-.11c6.15-.17,10.39,.21,15.84,3.11c-3.53,1.18-5.22,.77-8.85,.07c-1.16-.22-2.32-.44-3.52-.66c-1.22-.24-2.44-.48-3.69-.72c-1.19-.23-2.38-.45-3.61-.69c-6.78-1.29-13.56-2.63-20.33-4c0-.33,0-.66,0-1Z",
     "fill": "#202230"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1747,1030c.33,0,.66,0,1,0c.14,10.24-.06,20.46-.37,30.69c-.04,1.23-.07,2.46-.1,3.72c-.04,1.17-.08,2.34-.12,3.54c-.03,1.04-.06,2.09-.09,3.17c-.33,2.95-1.09,5.19-2.32,7.88c-.33,0-.66,0-1,0c-.07-3.89,.04-7.25,1-11c.22-2.9,.4-5.8,.54-8.7c.04-.84,.08-1.68,.13-2.54c.13-2.67,.26-5.34,.39-8.01c.09-1.81,.19-3.63,.28-5.44c.22-4.43,.44-8.87,.66-13.31Z",
     "fill": "#84BFF3"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1574,746c2.62,2.37,4.33,4.9,6,8c0,.66,0,1.32,0,2c.66,0,1.32,0,2,0c1.03,1.95,2.05,3.91,3.06,5.88c.57,1.09,1.14,2.18,1.73,3.3c.4,.93,.8,1.86,1.21,2.82c-.33,.66-.66,1.32-1,2c-3-1-3-1-4.26-3.01c-.4-.86-.81-1.72-1.22-2.61c-.44-.94-.88-1.87-1.34-2.84c-.45-.98-.9-1.96-1.37-2.98c-.46-.98-.92-1.96-1.4-2.97C1574,748.3,1574,748.3,1574,746Z",
     "fill": "#71A7F8"
    },
    []
   ],
   [
    "path",
    {
     "d": "M510,1593c2.9,5.23,3.8,11.09,5.13,16.88c.27,1.17,.55,2.34,.83,3.55c.27,1.13,.53,2.27,.8,3.44c.24,1.03,.48,2.06,.72,3.13c.53,3.06,.61,5.9,.52,9c-2.69-4.95-3.76-10.32-5.12-15.75c-.28-1.06-.56-2.12-.84-3.21c-1.48-5.85-2.37-11.01-2.04-17.04Z",
     "fill": "#2E303E"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1380,603c11.77,1.5,23.37,3.71,35,6c-4.04,2.31-6.43,1.88-11,1c-.41-.07-.41-.07-2.5-.44c-2.02-.45-4.02-1.02-6-1.62c-3.06-.82-5.37-1.13-8.5-.94c0-.66,0-1.32,0-2c-1.98,.33-3.96,.66-6,1c-.33-.99-.66-1.98-1-3Z",
     "fill": "#252635"
    },
    []
   ],
   [
    "path",
    {
     "d": "M470,1292c3.18,3.74,4.99,8.01,7,12.44c2.13,4.67,4.24,9.22,7,13.56c-3.78-1.26-4.17-2.47-6.17-5.84c-.58-.98-1.16-1.96-1.76-2.97c-.6-1.03-1.2-2.06-1.82-3.13c-.61-1.03-1.23-2.05-1.86-3.11c-3.35-5.71-3.35-5.71-4.39-7.95c1-2,1-2,2-3Z",
     "fill": "#59A2F3"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1320,1683c.66,.33,1.32,.66,2,1c-3.93,2.81-7.4,4.56-12,6c-.95,.47-1.9,.95-2.87,1.44c-3.7,1.84-7.18,3.33-11.13,4.56c-.99-.66-1.98-1.32-3-2c.57-.23,1.14-.45,1.72-.69c2.62-1.04,5.23-2.08,7.84-3.12c.45-.18,.45-.18,2.72-1.08c.88-.35,1.75-.71,2.66-1.07c.86-.34,1.73-.68,2.62-1.04c2.18-.89,4.32-1.85,6.47-2.82c.98-.39,1.96-.78,2.97-1.18Z",
     "fill": "#5770BF"
    },
    []
   ],
   [
    "path",
    {
     "d": "M586,1432c4.33,0,8.67,0,13,0c0,.66,0,1.32,0,2c.36-.09,.36-.09,2.19-.56c4.98-.78,9.13,.93,13.81,2.56c0,.66,0,1.32,0,2c-9.87-.65-19.37-2.87-29-5c0-.33,0-.66,0-1Z",
     "fill": "#343542"
    },
    []
   ],
   [
    "path",
    {
     "d": "M318,2029c7.71,1.27,15.17,3.01,22.69,5.13c1,.27,2,.55,3.03,.83c2.43,.68,4.85,1.36,7.28,2.04c-3,2-3,2-5.6,1.64c-1-.27-2-.54-3.02-.83c-1.08-.29-2.15-.58-3.25-.88c-3.35-1-6.65-2.09-9.95-3.23c-3.66-1.17-7.41-1.94-11.18-2.7c0-.66,0-1.32,0-2Z",
     "fill": "#0B0C16"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1215,433c-.33,.99-.66,1.98-1,3c-5.71,1.61-9.69,.09-15-2c0-.33,0-.66,0-1c6.29-1.81,9.75-2.08,16,0Z",
     "fill": "#7CCEF6"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1591,1415c.99,.33,1.98,.66,3,1c-.71,.77-1.43,1.55-2.16,2.34c-.97,1.06-1.94,2.11-2.9,3.16c-.5,.55-1.01,1.09-1.52,1.65c-2.82,3.08-5.59,6.18-8.29,9.35c-2.48,2.86-5.06,5.26-8.13,7.5c1.66-4.17,4.7-7.07,7.75-10.25c4.44-4.71,8.51-9.45,12.25-14.75Z",
     "fill": "#B9F3FC"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1499,625c12.18,.47,24.04,2.79,36,5c0,.66,0,1.32,0,2c-2.4-.24-4.8-.47-7.2-.72c-1.74-.17-3.48-.34-5.22-.5c-4.75-.46-9-1.41-13.58-2.78c-3.32-.72-6.66-1.37-10-2c0-.33,0-.66,0-1Z",
     "fill": "#242634"
    },
    []
   ],
   [
    "path",
    {
     "d": "M693,1544c.83,.17,.83,.17,5,1c0,.66,0,1.32,0,2c.42,.12,.42,.12,2.56,.75c3.82,1.39,6.96,3.16,10.44,5.25c0,.66,0,1.32,0,2c.58,.08,1.16,.17,1.75,.25c2.87,.96,4.25,2.53,6.25,4.75c-6.22-1.56-11.1-5.07-16.37-8.56c-.93-.61-1.86-1.21-2.81-1.83c-5-3.28-5-3.28-6.82-4.61c0-.33,0-.66,0-1Z",
     "fill": "#272938"
    },
    []
   ],
   [
    "path",
    {
     "d": "M687,1468c.33,.99,.66,1.98,1,3c-.58,.57-1.16,1.14-1.76,1.72c-4.65,4.6-9.07,9.25-13.24,14.28c-.33-.99-.66-1.98-1-3c2.5-2.67,2.5-2.67,15-16Z",
     "fill": "#1E2031"
    },
    []
   ],
   [
    "path",
    {
     "d": "M567,556c.33,.99,.66,1.98,1,3c-2.62,2.67-5.24,5.34-7.87,8c-.75,.76-1.5,1.53-2.27,2.31c-.71,.72-1.43,1.45-2.16,2.19c-.66,.67-1.32,1.34-2,2.03C552,575,552,575,550,575c0-.66,0-1.32,0-2c1.65-1.35,3.32-2.69,5-4c.33-.66,.66-1.32,1-2c.66,0,1.32,0,2,0c.26-.58,.51-1.17,.77-1.77c1.35-2.44,2.85-4.05,4.86-5.98c.63-.61,1.26-1.23,1.91-1.86c.48-.46,.96-.92,1.46-1.39Z",
     "fill": "#B0F0FC"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1237,446c6.6-.46,10.66,.76,16.44,3.88c.72,.36,1.43,.72,2.18,1.1c5.23,2.72,5.23,2.72,6.38,5.02c-4.82-1.23-9.13-2.91-13.64-4.98c-3.7-1.6-7.52-2.82-11.36-4.02c0-.33,0-.66,0-1Z",
     "fill": "#6BB6E4"
    },
    []
   ],
   [
    "path",
    {
     "d": "M5,359c.66,.33,1.32,.66,2,1c-.28,2.44-.58,4.88-.87,7.31c-.08,.69-.16,1.38-.24,2.09c-.45,3.56-.87,5.57-2.89,8.6c-.87-2.99-1.11-5.64-1.06-8.75c.01-.8,.02-1.6,.02-2.42c.02-.61,.03-1.21,.04-1.83c.66,0,1.32,0,2,0c-.01-.4-.01-.4-.06-2.44C4,360,4,360,5,359Z",
     "fill": "#1F1B1F"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1486,441c0,4.32-2.21,5.66-5.14,8.64c-.69,.7-1.39,1.39-2.11,2.11c-.68,.71-1.36,1.42-2.07,2.15c-.66,.67-1.32,1.34-2.01,2.02c-.3,.31-.3,.31-1.84,1.86c-1.83,1.22-1.83,1.22-4.06,.91c-.58-.23-1.17-.45-1.77-.69c.99-.66,1.98-1.32,3-2c1.12-1.12,2.23-2.23,3.33-3.36c3.09-3.03,6.34-5.87,9.56-8.75C1485,442,1485,442,1486,441Z",
     "fill": "#292B39"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1268,345c15.78,4.09,15.78,4.09,23,8c0,.66,0,1.32,0,2c-5.38-1.73-10.7-3.59-16-5.56c-1.11-.42-2.23-.83-3.37-1.26C1269,347,1269,347,1268,345Z",
     "fill": "#333F5A"
    },
    []
   ],
   [
    "path",
    {
     "d": "M992,264c-3.48,2.15-6.15,2.18-10.19,2.06c-5.39-.09-10.47,.22-15.81,.94c-.33-.66-.66-1.32-1-2c9.26-1.68,17.65-2.15,27-1Z",
     "fill": "#1F64AE"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1668,2043c-.99,.33-1.98,.66-3,1c0,.66,0,1.32,0,2c-.54-.02-.54-.02-3.25-.12c-3.58,.11-4.75,.52-7.75,2.12c-2.75,.13-2.75,.13-5,0c.33-.99,.66-1.98,1-3c1.87-.34,3.75-.67,5.63-1c1.04-.19,2.08-.37,3.16-.56c3.12-.43,6.07-.52,9.21-.44Z",
     "fill": "#110D10"
    },
    []
   ],
   [
    "path",
    {
     "d": "M580,1644c1.32,.33,2.64,.66,4,1c-4.33,4.33-8.67,8.67-13,13c-.66-.33-1.32-.66-2-1c1.45-1.84,2.91-3.67,4.38-5.5c.81-1.02,1.62-2.04,2.46-3.09c.71-.8,1.42-1.59,2.16-2.41c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2Z",
     "fill": "#34409B"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1080.1,302.75c2.65,.23,5.24,.29,7.9,.25c.33,.66,.66,1.32,1,2c-3.06,.03-6.12,.05-9.19,.06c-.43,.01-.43,.01-2.62,.03c-4.19,.01-8.1-.01-12.19-1.09c0-.33,0-.66,0-1c5.16-1.29,9.88-.78,15.1-.25Z",
     "fill": "#1F5286"
    },
    []
   ],
   [
    "path",
    {
     "d": "M491,1515c2.91,2.91,3.25,6.42,4.13,10.31c.18,.76,.36,1.52,.55,2.31c.89,3.86,1.56,7.39,1.32,11.38c-2.7-2.7-2.77-4.95-3.5-8.69c-.98-4.85-2.04-9.58-3.5-14.31c.33-.33,.66-.66,1-1Z",
     "fill": "#262936"
    },
    []
   ],
   [
    "path",
    {
     "d": "M813,1716c5.53,.64,10.62,1.94,15.94,3.56c.78,.24,1.56,.47,2.36,.71c1.9,.57,3.8,1.15,5.7,1.73c-.66,.33-.66,.33-4,2c0-.66,0-1.32,0-2c-.99,.33-1.98,.66-3,1c-3.62-.81-3.62-.81-7-2c-.33-.66-.66-1.32-1-2c-2.33-.34-4.67-.67-7-1c-.66-.66-1.32-1.32-2-2Z",
     "fill": "#262F4B"
    },
    []
   ],
   [
    "path",
    {
     "d": "M552,1675c.33,.99,.66,1.98,1,3c-3.67,3.67-7.33,7.33-11,11c-.66-.33-1.32-.66-2-1c1.12-1.51,2.24-3,3.38-4.5c.62-.84,1.25-1.67,1.89-2.53c.57-.65,1.14-1.3,1.73-1.97c.66,0,1.32,0,2,0c0-.66,0-1.32,0-2c.99-.66,1.98-1.32,3-2Z",
     "fill": "#333F9D"
    },
    []
   ],
   [
    "path",
    {
     "d": "M36,269c1.36,4.09-.23,6.47-1.94,10.19c-.29,.65-.58,1.31-.88,1.98c-.72,1.61-1.45,3.22-2.18,4.83c-.66-.33-1.32-.66-2-1c.15-.32,.15-.32,.94-1.94c1.38-3.98,1.71-7.88,2.06-12.06c.99,.33,1.98,.66,3,1c.33-.99,.66-1.98,1-3Z",
     "fill": "#100F18"
    },
    []
   ],
   [
    "path",
    {
     "d": "M2,1663c2.05,3.48,2.57,6.77,3.13,10.75c.16,1.17,.33,2.34,.5,3.55c.12,.89,.25,1.78,.37,2.7c-.99,.33-1.98,.66-3,1c-1-1-1-1-1.1-4.82c.01-1.58,.02-3.16,.04-4.74c0-.81,.01-1.62,.01-2.45C1.96,1667,1.98,1665,2,1663Z",
     "fill": "#2C2B27"
    },
    []
   ],
   [
    "path",
    {
     "d": "M0,1634c.33,0,.66,0,1,0c.67,8.33,1.33,16.67,2,25c-.33-.99-.66-1.98-1-3c-.66,0-1.32,0-2,0c0-7.33,0-14.67,0-22Z",
     "fill": "#140D13"
    },
    []
   ],
   [
    "path",
    {
     "d": "M550,1425c10.28-.18,10.28-.18,15,1c2,.34,4,.67,6,1c0,.66,0,1.32,0,2c-7.47,.37-13.82-.96-21-3c0-.33,0-.66,0-1Z",
     "fill": "#202332"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1183,429c7.61,1.28,14.73,3.43,22,6c0,.33,0,.66,0,1c-6.68-.35-11.98-1.05-18-4c-1.32-.37-2.65-.73-4-1c0-.66,0-1.32,0-2Z",
     "fill": "#243F64"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1049,1785c4.67,0,9.33,0,14,0c0,.66,0,1.32,0,2c-5.17,1.06-10.12,1.12-15.37,1.06c-.84,0-1.67-.01-2.52-.01c-2.04-.01-4.07-.03-6.11-.05c0-.33,0-.66,0-1c3.3,0,6.6,0,10,0c0-.66,0-1.32,0-2Z",
     "fill": "#483CB0"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1541,632c3.25,.45,6.5,.91,9.75,1.38c.46,.06,.46,.06,2.79,.38c.44,.06,.44,.06,2.69,.39c.41,.06,.41,.06,2.48,.35c2.36,.51,4.19,1.33,6.29,2.5c-4.11,1.13-6.8,.78-10.87-.37c-4.4-1.19-8.61-2.12-13.13-2.63c0-.66,0-1.32,0-2Z",
     "fill": "#222433"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1660,1c1.58-.03,3.17-.05,4.75-.06c.44-.01,.44-.01,2.67-.04c2.38,.09,4.3,.46,6.58,1.1c2.33,.35,4.66,.69,7,1c0,.33,0,.66,0,1c-6.49,1.48-12.58,.67-19-1c-.66-.66-1.32-1.32-2-2Z",
     "fill": "#373532"
    },
    []
   ],
   [
    "path",
    {
     "d": "M83,183c1.32,0,2.64,0,4,0c-1.66,3.6-3.58,6.86-6,10c-1.32,0-2.64,0-4,0c1.29-3.99,2.6-5.62,6-8c0-.66,0-1.32,0-2Z",
     "fill": "#1F1F26"
    },
    []
   ],
   [
    "path",
    {
     "d": "M369,0c7.67,0,15.33,0,23,0c-4.22,3.16-5.06,3.34-10,3c0-.33,0-.66,0-1c-4.33-.33-8.67-.67-13-1c0-.33,0-.66,0-1Z",
     "fill": "#25252D"
    },
    []
   ],
   [
    "path",
    {
     "d": "M965,449c2.31,0,4.62,0,7,0c0,.66,0,1.32,0,2c-5.9,1.79-9.93,2.08-16,1c0-.66,0-1.32,0-2c6.75-.12,6.75-.12,9,1c0-.66,0-1.32,0-2Z",
     "fill": "#22589C"
    },
    []
   ],
   [
    "path",
    {
     "d": "M903,421c-3.4,1.91-6.77,2.8-10.56,3.69c-1.14,.27-2.27,.54-3.44,.82c-3,.49-3,.49-6-.51c6.94-2.91,12.46-4.49,20-4Z",
     "fill": "#2B6EA7"
    },
    []
   ],
   [
    "path",
    {
     "d": "M367.38,.94c.73,0,1.47,.01,2.23,.01C371.4,.96,373.2,.98,375,1c0,.33,0,.66,0,1c-.64,.06-1.28,.12-1.94,.18c-3.99,.39-7.92,.8-11.87,1.45c-3.07,.36-5.23,.18-8.19-.63c0-.33,0-.66,0-1c4.86-.97,9.45-1.12,14.38-1.06Z",
     "fill": "#424A4A"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1091,1783c0,.66,0,1.32,0,2c-2.82,.94-4.53,1.12-7.45,1.1c-.85-.01-1.69-.01-2.57-.01c-.88-.01-1.76-.02-2.67-.03c-.89,0-1.78-.01-2.7-.01c-2.21-.01-4.41-.03-6.61-.05c0-.33,0-.66,0-1c.98-.06,1.95-.12,2.96-.18c1.27-.09,2.54-.17,3.85-.26c1.27-.08,2.53-.16,3.83-.24c3.99-.38,7.31-1.43,11.36-1.32Z",
     "fill": "#4438A4"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1526,402c.33,0,.66,0,1,0c4.21,14.88,4.21,14.88,4,22c-2.14-3.21-2.77-5.57-3.62-9.31c-.27-1.11-.53-2.22-.79-3.37c-.57-3.19-.7-6.09-.59-9.32Z",
     "fill": "#19182C"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1229,439c0,.99,0,1.98,0,3c-6.52-.62-6.52-.62-8.94-2.56c-.35-.48-.7-.95-1.06-1.44c3.81-1.47,6.29-.43,10,1Z",
     "fill": "#8ADAFB"
    },
    []
   ],
   [
    "path",
    {
     "d": "M363,93c-5.67,2.45-10.82,4.46-17,5c2.38-3.56,3.36-3.69,7.38-4.75c.95-.26,1.91-.53,2.89-.8c2.69-.44,4.2-.34,6.73,.55Z",
     "fill": "#0297E3"
    },
    []
   ],
   [
    "path",
    {
     "d": "M953,1597c6.1-.22,11.22-.01,17,2c0,.33,0,.66,0,1c-2.97,0-5.94,0-9,0c0-.66,0-1.32,0-2c-2.31,.33-4.62,.66-7,1c-.33-.66-.66-1.32-1-2Z",
     "fill": "#2E3378"
    },
    []
   ],
   [
    "path",
    {
     "d": "M2007,261c2.81,2.46,4.19,5.06,5.75,8.44c.45,.94,.9,1.89,1.36,2.87c.96,2.91,.75,3.86-.11,6.69c-1.17-2.62-2.34-5.25-3.5-7.87c-.33-.75-.67-1.5-1.01-2.27c-.32-.71-.63-1.43-.96-2.16c-.29-.66-.59-1.32-.89-2c-.64-1.7-.64-1.7-.64-3.7Z",
     "fill": "#0E0D19"
    },
    []
   ],
   [
    "path",
    {
     "d": "M55,225c.99,.33,1.98,.66,3,1c-.48,4.31-1.75,6.17-5,9c-.66-.33-1.32-.66-2-1c.24-.37,.24-.37,1.44-2.25c1.34-2.36,2.07-4.12,2.56-6.75Z",
     "fill": "#201F25"
    },
    []
   ],
   [
    "path",
    {
     "d": "M919,1740c6.11-.11,11.95,.1,18,1c0,.33,0,.66,0,1c-1.58,.2-3.17,.38-4.75,.56c-.88,.11-1.76,.21-2.67,.32c-2.5,.12-4.19-.23-6.58-.88c-1.32,0-2.64,0-4,0c0-.66,0-1.32,0-2Z",
     "fill": "#3F5077"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1139,1738c-2.66,2.66-5.35,3.48-9,4c-3.37-.12-6.67-.5-10-1c0-.33,0-.66,0-1c2.04-.34,4.08-.67,6.13-1c1.13-.19,2.27-.37,3.44-.56c3.19-.41,6.22-.52,9.43-.44Z",
     "fill": "#5B75B2"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1680,724c3.48,3.02,4.79,5.57,6,10c-.66,0-1.32,0-2,0c-.33,.66-.66,1.32-1,2c-.51-1.44-1-2.87-1.5-4.31c-.28-.8-.56-1.6-.84-2.43C1680,727,1680,727,1680,724Z",
     "fill": "#75A8F9"
    },
    []
   ],
   [
    "path",
    {
     "d": "M691,463c-2,1.17-2,1.17-12,7c0-.99,0-1.98,0-3c1.43-.87,2.87-1.72,4.31-2.56c.8-.48,1.6-.95,2.43-1.44c2.26-1,2.26-1,5.26,0Z",
     "fill": "#F6FDFC"
    },
    []
   ],
   [
    "path",
    {
     "d": "M979.81,302.44c.98,.1,1.95,.2,2.96,.31c.74,.08,1.47,.16,2.23,.25c0,.33,0,.66,0,1c-5.67,1.23-11.24,1.09-17,1c.33-.66,.66-1.32,1-2c3.73-1.11,6.97-.98,10.81-.56Z",
     "fill": "#28679C"
    },
    []
   ],
   [
    "path",
    {
     "d": "M2035,1705c1.23,3.68,.63,5.4-.31,9.13c-.27,1.07-.53,2.15-.8,3.25c-.89,2.62-.89,2.62-2.89,3.62c.52-5.87,1.76-10.55,4-16Z",
     "fill": "#110D16"
    },
    []
   ],
   [
    "path",
    {
     "d": "M372,1330c1.81,2.72,3.02,4.91,4,8c-.45,2.16-.45,2.16-1,4c-.89-1.24-1.76-2.49-2.62-3.75c-.49-.7-.98-1.39-1.48-2.11c-.9-2.14-.9-2.14-.05-4.41c.38-.57,.76-1.14,1.15-1.73Z",
     "fill": "#63AEF6"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1577,628c2,1,2,1,3.19,4.31c.72,3.27,1.01,4.68-.19,7.69c-1.65,0-3.3,0-5,0c0-.66,0-1.32,0-2c1.32,0,2.64,0,4,0c-.67-3.33-1.33-6.67-2-10Z",
     "fill": "#2A2B3A"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1397,607c6.28-.23,11.88,.6,18,2c-4.59,2.6-7.97,1.78-13.01,.48c-1.67-.47-3.33-.97-4.99-1.48c0-.33,0-.66,0-1Z",
     "fill": "#171928"
    },
    []
   ],
   [
    "path",
    {
     "d": "M373,2c0,.33,0,.66,0,1c-1.98,0-3.96,0-6,0c0,.99,0,1.98,0,3c-1.98,.33-3.96,.66-6,1c-.33-.66-.66-1.32-1-2c4.48-3.36,7.61-3.27,13-3Z",
     "fill": "#344041"
    },
    []
   ],
   [
    "path",
    {
     "d": "M367,2041c1.96,.09,3.92,.2,5.88,.31c.54,.03,.54,.03,3.3,.18c.93,.17,1.86,.34,2.82,.51c.66,.99,1.32,1.98,2,3c-1.98,0-3.96,0-6,0c0-.66,0-1.32,0-2c-1.98,.33-3.96,.66-6,1c-.66-.99-1.32-1.98-2-3Z",
     "fill": "#0E1217"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1372,1579c.66,.33,1.32,.66,2,1c-2.48,2.65-4.59,4.68-8,6c-.99,0-1.98,0-3,0c0-.66,0-1.32,0-2c1.45-.86,2.91-1.72,4.38-2.56c.4-.24,.4-.24,2.46-1.44c.71-.33,1.42-.66,2.16-1Z",
     "fill": "#F2FCFB"
    },
    []
   ],
   [
    "path",
    {
     "d": "M299,22c.33,.66,.66,1.32,1,2c.66,.33,1.32,.66,2,1c-3.51,1.6-6.14,2.22-10,2c-.33-.66-.66-1.32-1-2c1.98-.66,3.96-1.32,6-2c.33,.33,.66,.66,1,1c.33-.66,.66-1.32,1-2Z",
     "fill": "#1B1D22"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1370,569c0,3,0,3-1.68,5.04c-.36,.36-.36,.36-2.19,2.15c-.36,.36-.36,.36-2.18,2.17C1362,580,1362,580,1360,580c1.15-3.44,2.27-4.33,5-6.62c.72-.62,1.44-1.23,2.19-1.86c.6-.5,1.19-1,1.81-1.52c.33-.33,.66-.66,1-1Z",
     "fill": "#262937"
    },
    []
   ],
   [
    "path",
    {
     "d": "M969,1745c4.33,.33,8.67,.67,13,1c-3.68,2.45-5.65,2.23-10,2c-.99-.33-1.98-.66-3-1c0-.66,0-1.32,0-2Z",
     "fill": "#31487C"
    },
    []
   ],
   [
    "path",
    {
     "d": "M900,1588c5.26-.32,8.45,.33,13,3c-3.81,1.27-5.28,.29-9-1c-1.32,0-2.64,0-4,0c0-.66,0-1.32,0-2Z",
     "fill": "#2F3578"
    },
    []
   ],
   [
    "path",
    {
     "d": "M651,1507c0,3,0,3-1,6c.99,.33,1.98,.66,3,1c.33,.99,.66,1.98,1,3c-2.49-1.2-4.68-2.45-7-4c1.15-2.47,2.05-4.05,4-6Z",
     "fill": "#242735"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1363,600c2.11,.28,4.21,.58,6.31,.88c1.17,.16,2.35,.32,3.55,.49C1376,602,1376,602,1379,604c-2.29-.14-4.58-.29-6.87-.44c-1.28-.08-2.56-.16-3.87-.24C1365,603,1365,603,1363,602c0-.66,0-1.32,0-2Z",
     "fill": "#1F202F"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1549,507c.99,.33,1.98,.66,3,1c.67,3.33,1.33,6.67,2,10c-.33,.17-.33,.17-2,1c-.5-1.62-1-3.25-1.5-4.87c-.28-.91-.56-1.81-.84-2.75C1549,509,1549,509,1549,507Z",
     "fill": "#232736"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1251,449c1.65,.78,3.29,1.58,4.94,2.38c.91,.44,1.83,.88,2.77,1.33C1261,454,1261,454,1262,456c-5.02-1.18-8.09-2.45-12-6c.33-.33,.66-.66,1-1Z",
     "fill": "#7DC6EE"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1208,432c0,1.32,0,2.64,0,4c-1.48-.33-1.48-.33-9-2c0-.33,0-.66,0-1c3.15-.7,5.73-1,9-1Z",
     "fill": "#74C2EA"
    },
    []
   ],
   [
    "path",
    {
     "d": "M912,309c1.68,.29,3.34,.62,5,1c-2.96,1.67-5.37,2.33-8.75,2.63c-.8,.07-1.6,.14-2.42,.22c-.61,.05-1.21,.1-1.83,.15c0-.66,0-1.32,0-2c1.13-.14,2.27-.29,3.44-.44C911,310,911,310,912,309Z",
     "fill": "#2A71A9"
    },
    []
   ],
   [
    "path",
    {
     "d": "M957,1744c1.46-.05,2.92-.09,4.38-.12c.81-.03,1.62-.05,2.46-.08c2.16,.2,2.16,.2,4.16,2.2c-1.48,.17-1.48,.17-9,1c-.66-.99-1.32-1.98-2-3Z",
     "fill": "#435885"
    },
    []
   ],
   [
    "path",
    {
     "d": "M479,1469c.99,.33,1.98,.66,3,1c1.41,4.44,2.29,8.32,2,13c-3.55-3.71-3.52-7.08-4-12c-.33-.66-.66-1.32-1-2Z",
     "fill": "#131724"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1558,543c1.87,2.8,2.45,4.31,3.13,7.5c.16,.77,.33,1.55,.5,2.34C1562,555,1562,555,1562,558c-2-1-2-1-2.63-2.89c-.86-4.09-1.64-7.91-1.37-12.11Z",
     "fill": "#1E212F"
    },
    []
   ],
   [
    "path",
    {
     "d": "M605,521c.66,.33,1.32,.66,2,1c-1.07,1.15-2.16,2.3-3.25,3.44c-.3,.32-.3,.32-1.83,1.93c-2.02,1.72-3.33,2.22-5.92,2.63c3-3,6-6,9-9Z",
     "fill": "#B5EFFC"
    },
    []
   ],
   [
    "path",
    {
     "d": "M68,205c.66,.66,1.32,1.32,2,2c-.66,.99-.66,.99-4,6c-.99-.33-1.98-.66-3-1c1.52-2.63,2.84-4.84,5-7Z",
     "fill": "#282A2D"
    },
    []
   ],
   [
    "path",
    {
     "d": "M828,1611c.99,.17,.99,.17,6,1c-.33,1.32-.66,2.64-1,4c-1.98-.66-3.96-1.32-6-2c.33-.99,.66-1.98,1-3Z",
     "fill": "#83CFF9"
    },
    []
   ],
   [
    "path",
    {
     "d": "M797,1599c3.56,.61,6.68,1.58,10,3c0,.33,0,.66,0,1c-3.95,.18-6.6,.09-10-2c0-.66,0-1.32,0-2Z",
     "fill": "#6DBAE7"
    },
    []
   ],
   [
    "path",
    {
     "d": "M469,1409c1.32,0,2.64,0,4,0c0,.66,0,1.32,0,2c.99,.17,.99,.17,6,1c-4,1.6-7.05,.29-11-1c.33-.66,.66-1.32,1-2Z",
     "fill": "#1D1F2E"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1509,666c3.33,.33,6.67,.67,10,1c0,.66,0,1.32,0,2c-3.33-.33-6.67-.67-10-1c0-.66,0-1.32,0-2Z",
     "fill": "#1C2144"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1381,557c0,3,0,3-1.53,4.82c-.65,.62-1.3,1.23-1.97,1.87c-.32,.31-.32,.31-1.97,1.88c-.5,.47-1.01,.95-1.53,1.43c0-3,0-3,2.38-5.56c.86-.81,1.73-1.61,2.62-2.44c.66-.66,1.32-1.32,2-2Z",
     "fill": "#292A38"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1171,426c4.99,.48,6.85,.89,11,4c-3.67-.67-7.33-1.33-11-2c0-.66,0-1.32,0-2Z",
     "fill": "#2A4A72"
    },
    []
   ],
   [
    "path",
    {
     "d": "M853,321c.66,.66,1.32,1.32,2,2c-9.41,3.44-9.41,3.44-14,3c2.69-1.79,4.66-2.66,7.69-3.62c.81-.27,1.61-.53,2.45-.79c.61-.2,1.23-.39,1.86-.59Z",
     "fill": "#2774AF"
    },
    []
   ],
   [
    "path",
    {
     "d": "M360,6c-3,2-3,2-5.19,1.63c-.6-.21-1.19-.42-1.81-.63c0,.66,0,1.32,0,2c-.99-.33-1.98-.66-3-1c0-.66,0-1.32,0-2c3.69-1.23,6.21-.64,10,0Z",
     "fill": "#2C3338"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1887,1951c1.65,0,3.3,0,5,0c.33,1.32,.66,2.64,1,4c-3,0-3,0-6-1c0-.99,0-1.98,0-3Z",
     "fill": "#686967"
    },
    []
   ],
   [
    "path",
    {
     "d": "M522,1420c1.46-.03,2.92-.05,4.38-.06c.81-.01,1.62-.03,2.46-.04c2.16,.1,2.16,.1,4.16,1.1c0,.66,0,1.32,0,2c-1.46-.11-2.92-.24-4.37-.37c-.41-.04-.41-.04-2.47-.22C524,1422,524,1422,522,1420Z",
     "fill": "#212330"
    },
    []
   ],
   [
    "path",
    {
     "d": "M497,1541c2.5,2.5,2.36,3.67,2.63,7.13c.07,.91,.14,1.82,.22,2.75c.03,.35,.03,.35,.15,2.12c-1.88-3.56-2.95-7.11-4-11c.33-.33,.66-.66,1-1Z",
     "fill": "#181B2B"
    },
    []
   ],
   [
    "path",
    {
     "d": "M607,1434c1.85,.34,1.85,.34,4.06,.94c.37,.09,.37,.09,2.23,.59c.28,.08,.28,.08,1.71,.47c0,.66,0,1.32,0,2c-3.73-.5-5.81-.87-9-3c.33-.33,.66-.66,1-1Z",
     "fill": "#282939"
    },
    []
   ],
   [
    "path",
    {
     "d": "M586,1391c5.42-.37,5.42-.37,8.38,1.5c.53,.5,1.07,.99,1.62,1.5c-1.48-.11-2.96-.24-4.44-.37c-.82-.07-1.64-.14-2.49-.22c-.69-.13-1.37-.27-2.07-.41c-.33-.66-.66-1.32-1-2Z",
     "fill": "#1B2241"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1310,1167c.99,.33,1.98,.66,3,1c-.49,1.16-.49,1.16-3,7c-.66-.33-1.32-.66-2-1c.66-2.31,1.32-4.62,2-7Z",
     "fill": "#262837"
    },
    []
   ],
   [
    "path",
    {
     "d": "M789,765c-.33,.66-.66,1.32-1,2c-2.93,.95-4.43,1.23-7.31,.06c-.56-.35-1.12-.7-1.69-1.06c6.63-2.12,6.63-2.12,10-1Z",
     "fill": "#1E1E31"
    },
    []
   ],
   [
    "path",
    {
     "d": "M981,685c.33,.66,.66,1.32,1,2c-5.5,4-5.5,4-10,4c2.88-2.4,5.56-4.47,9-6Z",
     "fill": "#DAD9DC"
    },
    []
   ],
   [
    "path",
    {
     "d": "M926,456c-.66,0-1.32,0-2,0c-.33,.99-.66,1.98-1,3c-.99-.16-.99-.16-6-1c.33-.66,.66-1.32,1-2c3.28-.95,4.7-1.1,8,0Z",
     "fill": "#2061AE"
    },
    []
   ],
   [
    "path",
    {
     "d": "M635,370c.66,.33,1.32,.66,2,1c-3.29,2.91-5.6,4.5-10,5c2.37-2.62,4.86-4.39,8-6Z",
     "fill": "#1779C7"
    },
    []
   ],
   [
    "path",
    {
     "d": "M213,64c.33,.99,.66,1.98,1,3c-3.75,3-3.75,3-6,3c.38-2.44,.38-2.44,1-5c2-1,2-1,4-1Zm-2,1c1,2,1,2,1,2Z",
     "fill": "#1D1F26"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1232,1294c.66,0,1.32,0,2,0c-1.29,2.88-2.66,4.87-5,7c-.66-.33-1.32-.66-2-1c1.62-2.04,3.29-4.04,5-6Z",
     "fill": "#1F2331"
    },
    []
   ],
   [
    "path",
    {
     "d": "M910,272c-2,2-2,2-3.95,2.2c-2.01-.07-4.03-.13-6.05-.2c3.35-3.35,5.65-3.06,10-2Z",
     "fill": "#1D71C2"
    },
    []
   ],
   [
    "path",
    {
     "d": "M113,145c1.32,.33,2.64,.66,4,1c-.66,1.32-1.32,2.64-2,4c-1.32-.33-2.64-.66-4-1c.66-1.32,1.32-2.64,2-4Z",
     "fill": "#1C1E24"
    },
    []
   ],
   [
    "path",
    {
     "d": "M0,281c.66,0,1.32,0,2,0c.33,1.65,.66,3.3,1,5c-.49,.33-.49,.33-3,2c0-2.31,0-4.62,0-7Z",
     "fill": "#83807E"
    },
    []
   ],
   [
    "path",
    {
     "d": "M281,0c2.31,0,4.62,0,7,0c-.33,.5-.33,.5-2,3c-1.94-.37-1.94-.37-4-1c-.33-.66-.66-1.32-1-2Z",
     "fill": "#7F807C"
    },
    []
   ],
   [
    "path",
    {
     "d": "M0,1760c.66,0,1.32,0,2,0c0,1.65,0,3.3,0,5c-.33,.17-.33,.17-2,1c0-1.98,0-3.96,0-6Z",
     "fill": "#7C7B78"
    },
    []
   ],
   [
    "path",
    {
     "d": "M100,161c.66,.66,1.32,1.32,2,2c-.99-.33-1.98-.66-3-1c.33-.33,.66-.66,1-1Z",
     "fill": "#323235"
    },
    []
   ],
   [
    "path",
    {
     "d": "M78,1856c.66,.66,1.32,1.32,2,2c-.66,0-1.32,0-2,0c0-.66,0-1.32,0-2Z",
     "fill": "#444343"
    },
    []
   ],
   [
    "path",
    {
     "d": "M154,2047c2,1,2,1,2,1Z",
     "fill": "#83827F"
    },
    []
   ],
   [
    "path",
    {
     "d": "M1701,2039c2,1,2,1,2,1Z",
     "fill": "#3E3C40"
    },
    []
   ],
   [
    "path",
    {
     "d": "M54,1819c2,1,2,1,2,1Z",
     "fill": "#454545"
    },
    []
   ],
   [
    "path",
    {
     "d": "M22,296c2,1,2,1,2,1Z",
     "fill": "#313032"
    },
    []
   ],
   [
    "path",
    {
     "d": "M149,110c2,1,2,1,2,1Z",
     "fill": "#3F3F42"
    },
    []
   ],
   [
    "path",
    {
     "d": "M165,96c2,1,2,1,2,1Z",
     "fill": "#3C3F40"
    },
    []
   ],
   [
    "path",
    {
     "d": "M227,54c2,1,2,1,2,1Z",
     "fill": "#404143"
    },
    []
   ],
   [
    "path",
    {
     "d": "M235,50c2,1,2,1,2,1Z",
     "fill": "#35373B"
    },
    []
   ],
   [
    "path",
    {
     "d": "M267,34c2,1,2,1,2,1Z",
     "fill": "#303437"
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
    footer { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-top: 1px solid var(--line); }
    footer .reset { margin-right: auto; }
    button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--line); border-radius: 8px;
      padding: 6px 12px; cursor: pointer; }
    button.primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    button.close, button.reset { border: 0; color: var(--muted); }
    button:focus-visible, select:focus-visible, input:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
  `;

  // One-column layout: the compact corner panel, and the window on narrow screens.
  const narrow = scope => `
    ${scope} .main { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
    ${scope} header { gap: 8px; padding: 10px; }
    ${scope} nav { display: flex; gap: 2px; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); padding: 4px; }
    ${scope} nav button { flex: 1 1 0; min-width: 64px; flex-direction: column; gap: 3px; margin: 0; padding: 6px 4px;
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

  const style = root => {
    // A constructed stylesheet is not blocked by a page's style-src CSP; a <style> element is the fallback.
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(STYLES);
      root.adoptedStyleSheets = [sheet];
    } catch {
      root.append(h('style', { textContent: STYLES }));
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

  // Opens the panel, or brings it back when the page removed it (single-page apps re-render their DOM).
  const open = () => {
    if (host && host.isConnected) return;
    host = null;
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
      id: 'fallback', title: 'Fallback', icon: 'fallback', count: () => '',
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
        icon(page.icon), h('span', { className: 'label', textContent: page.title }), count);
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
            refresh();
          } }),
        h('button', { textContent: 'Cancel', onclick: close }),
        h('button', { className: 'primary', textContent: 'Save & reload', onclick: () => save(picked, tweaks, options) })));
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

  if (typeof GM_registerMenuCommand === 'function' && typeof GM_setValue === 'function') {
    GM_registerMenuCommand('\u2699 Reroute Web settings', safeOpen);
  }
  const enabled = new Set(tweaksOn);
  return {
    rules: RULES.filter(rule => groups.has(rule.group)),
    tweaks: TWEAKS.filter(tweak => enabled.has(tweak.id)).flatMap(tweak => tweak.rules),
  };
})();
  const { rules: RULE_DATA, tweaks: TWEAK_DATA = [] } = Array.isArray(SETUP) ? { rules: SETUP } : SETUP;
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
  const health = load(STORE) || {};
  const remember = (origin, up, brief = false) => {
    health[origin] = { up, at: Date.now(), ...(brief && { brief }) };
    for (const [key, entry] of Object.entries(health)) {
      if (!entry || Date.now() - entry.at > UP_TTL) delete health[key];
    }
    save(STORE, health);
  };
  const known = (origin, up) => {
    const entry = health[origin];
    if (!entry || entry.up !== up) return false;
    const downTtl = entry.brief ? BRIEF_TTL : DOWN_TTL;
    return Date.now() - entry.at < (up ? UP_TTL : downTtl);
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
          if (up === 'slow') return up;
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
  // untweaked one calls `stay()`.
  const resolveTarget = (href, navigate, stay, local = stay) => {
    const tweaked = tweak(href);
    const fallBack = tweaked === href ? stay : () => local(tweaked);
    const urls = alternativesOf(tweaked);
    if (!urls.length) return fallBack();
    if (urls.length === 1 || settings.mode === 'direct' || !canProbe) {
      return isDown(originOf(urls[0])) && settings.mode !== 'direct' ? fallBack() : navigate(urls[0], urls.slice(1), tweaked);
    }
    firstUp(urls).then(([first, ...rest]) => (first ? navigate(first, rest, tweaked) : fallBack()));
  };
  // Whether a page is tweaked or redirected.
  const wants = url => {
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
  const markKeep = url => save(KEEP, { url, at: Date.now() });
  const kept = url => {
    const keep = load(KEEP);
    if (!keep || keep.url !== url || Date.now() - keep.at > CHAIN_TTL) return false;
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
        return;
      }
      if (looksBroken()) {
        done = true;
        moveOn(key, entry);
      } else if (final) {
        done = true;
        remember(originOf(location.href), true);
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
  // ------------------------------------------------------------ navigation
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
    if (!kept(location.href) && !cameBack(location.href) && !fromProvider(tweak(location.href))) {
      resolveTarget(location.href, leave, () => {}, rewrite);
      return;
    }
  } else {
    checkLanding();
  }
  // In-app navigation (X, Instagram, TikTok, Reddit and YouTube are single-page apps). AdGuard
  // only sees page loads, so this goes further than the filter lists on purpose.
  const check = () => resolveTarget(location.href, leave, () => {}, rewrite);
  const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const navigation = window.navigation || page.navigation;
  const pageHistory = page.history || history;
  if (navigation && typeof navigation.addEventListener === 'function') {
    // Navigation API: works from an isolated content-script world too.
    let keep = null; // a destination whose providers are all down, let through once
    navigation.addEventListener('navigate', event => {
      if (!event.cancelable || event.hashChange || event.downloadRequest !== null) return;
      const destination = event.destination.url;
      if (destination === keep) {
        keep = null;
        return;
      }
      if (!wants(destination)) return;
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
