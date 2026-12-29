// ==UserScript==
// @name         Reroute Web (experimental) - twitter-xtwitterviewer
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects X / Twitter to xTwitterViewer. Backups: Nitter (catsarch.com), Nitter (privacyredirect.com).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitter-xtwitterviewer.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitter-xtwitterviewer.user.js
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
// @match        *://*.xtwitterviewer.com/*
// @match        *://*.nitter.catsarch.com/*
// @match        *://*.nitter.privacyredirect.com/*
// @connect      xtwitterviewer.com
// @connect      nitter.catsarch.com
// @connect      nitter.privacyredirect.com
// ==/UserScript==
