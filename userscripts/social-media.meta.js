// ==UserScript==
// @name         Reroute Web - social-media
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.6.5
// @description  Redirects X / Twitter to Xitter; Instagram to Imginn; TikTok to ExportTok. Backups: Nitter (catsarch.com), Nitter (privacyredirect.com), Nitter via Fastside, KittyGram via Fastside, Urlebird.
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/social-media.user.js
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
// @match        *://*.imginn.com/*
// @match        *://*.fastsi.de/*
// @match        *://*.exporttok.com/*
// @match        *://*.urlebird.com/*
// @match        *://*.xitter.cf/*
// @match        *://*.nitter.catsarch.com/*
// @match        *://*.nitter.privacyredirect.com/*
// @connect      imginn.com
// @connect      fastsi.de
// @connect      exporttok.com
// @connect      urlebird.com
// @connect      xitter.cf
// @connect      nitter.catsarch.com
// @connect      nitter.privacyredirect.com
// ==/UserScript==
