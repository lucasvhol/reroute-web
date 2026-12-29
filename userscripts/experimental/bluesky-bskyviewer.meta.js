// ==UserScript==
// @name         Reroute Web (experimental) - bluesky-bskyviewer
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects Bluesky to BskyViewer. Backups: WitchSky, Skyview.
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/bluesky-bskyviewer.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/bluesky-bskyviewer.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.bsky.app/*
// @match        *://*.bskyviewer.app/*
// @match        *://*.witchsky.app/*
// @match        *://*.skyview.social/*
// @connect      bskyviewer.app
// @connect      witchsky.app
// @connect      skyview.social
// ==/UserScript==
