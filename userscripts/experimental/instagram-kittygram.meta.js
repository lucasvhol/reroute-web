// ==UserScript==
// @name         Reroute Web (experimental) - instagram-kittygram
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects Instagram to KittyGram (kg.meowing.de). Backups: KittyGram via Fastside, Imginn.
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/instagram-kittygram.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/instagram-kittygram.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.instagram.com/*
// @match        *://*.kg.meowing.de/*
// @match        *://*.fastsi.de/*
// @match        *://*.imginn.com/*
// @connect      kg.meowing.de
// @connect      fastsi.de
// @connect      imginn.com
// ==/UserScript==
