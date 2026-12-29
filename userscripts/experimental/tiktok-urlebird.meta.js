// ==UserScript==
// @name         Reroute Web (experimental) - tiktok-urlebird
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects TikTok to Urlebird. Backups: ExportTok.
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-urlebird.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/tiktok-urlebird.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.tiktok.com/*
// @match        *://*.urlebird.com/*
// @match        *://*.exporttok.com/*
// @connect      urlebird.com
// @connect      exporttok.com
// ==/UserScript==
