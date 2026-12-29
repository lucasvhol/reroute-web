// ==UserScript==
// @name         Reroute Web (experimental) - youtube
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.8.6
// @description  Redirects YouTube to Invidious via Fastside. Backups: Invidious (official instances), Invidious (invidious.nerdvpn.de).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/youtube.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/youtube.user.js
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
// @match        *://*.fastsi.de/*
// @match        *://*.inv.nadeko.net/*
// @match        *://*.invidious.nerdvpn.de/*
// @connect      fastsi.de
// @connect      inv.nadeko.net
// @connect      invidious.nerdvpn.de
// ==/UserScript==
