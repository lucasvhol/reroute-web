// ==UserScript==
// @name         Reroute Web (experimental) - imgur
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.8.6
// @description  Redirects Imgur to Rimgo via Fastside. Backups: Rimgo (artemislena.eu).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/imgur.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/imgur.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.imgur.com/*
// @match        *://*.fastsi.de/*
// @match        *://*.imgur.artemislena.eu/*
// @connect      fastsi.de
// @connect      imgur.artemislena.eu
// ==/UserScript==
