// ==UserScript==
// @name         Reroute Web (experimental) - goodreads
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.8.6
// @description  Redirects Goodreads to BiblioReads via Fastside. Backups: BiblioReads (eu.org).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/goodreads.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/goodreads.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.goodreads.com/*
// @match        *://*.fastsi.de/*
// @match        *://*.biblioreads.eu.org/*
// @connect      fastsi.de
// @connect      biblioreads.eu.org
// ==/UserScript==
