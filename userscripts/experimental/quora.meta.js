// ==UserScript==
// @name         Reroute Web (experimental) - quora
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects Quora to Quetre via Fastside. Backups: Quetre (vern.cc).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/quora.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/quora.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.quora.com/*
// @match        *://*.fastsi.de/*
// @match        *://*.qr.vern.cc/*
// @connect      fastsi.de
// @connect      qr.vern.cc
// ==/UserScript==
