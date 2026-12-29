// ==UserScript==
// @name         Reroute Web (experimental) - youtube-invidious
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects YouTube to Invidious (official instances). Backups: Invidious (invidious.nerdvpn.de), Invidious (yt.chocolatemoo53.com), Invidious (invidious.tiekoetter.com), Invidious via Fastside.
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/youtube-invidious.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/youtube-invidious.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.youtube.com/*
// @match        *://*.youtu.be/*
// @match        *://*.inv.nadeko.net/*
// @match        *://*.invidious.nerdvpn.de/*
// @match        *://*.yt.chocolatemoo53.com/*
// @match        *://*.invidious.tiekoetter.com/*
// @match        *://*.fastsi.de/*
// @connect      inv.nadeko.net
// @connect      invidious.nerdvpn.de
// @connect      yt.chocolatemoo53.com
// @connect      invidious.tiekoetter.com
// @connect      fastsi.de
// ==/UserScript==
