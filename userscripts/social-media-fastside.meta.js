// ==UserScript==
// @name         Reroute Web - social-media-fastside
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.6.5
// @description  Redirects X / Twitter to Nitter via Fastside; Instagram to KittyGram via Fastside; TikTok to ProxiTok via Fastside. Backups: Nitter (catsarch.com), Nitter (privacyredirect.com), Xitter, Imginn, ExportTok.
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media-fastside.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media-fastside.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.twitter.com/*
// @match        *://*.x.com/*
// @match        *://*.instagram.com/*
// @match        *://*.tiktok.com/*
// @match        *://*.fastsi.de/*
// @match        *://*.imginn.com/*
// @match        *://*.exporttok.com/*
// @match        *://*.nitter.catsarch.com/*
// @match        *://*.nitter.privacyredirect.com/*
// @match        *://*.xitter.cf/*
// @connect      fastsi.de
// @connect      imginn.com
// @connect      exporttok.com
// @connect      nitter.catsarch.com
// @connect      nitter.privacyredirect.com
// @connect      xitter.cf
// ==/UserScript==
