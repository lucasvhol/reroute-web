// ==UserScript==
// @name         Reroute Web (experimental) - pixiv
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.8.6
// @description  Redirects Pixiv to PixivFE via Fastside. Backups: PixivFE (exozy.me).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/pixiv.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/pixiv.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.pixiv.net/*
// @match        *://*.fastsi.de/*
// @match        *://*.pixivfe.exozy.me/*
// @connect      fastsi.de
// @connect      pixivfe.exozy.me
// ==/UserScript==
