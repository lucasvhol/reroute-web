// ==UserScript==
// @name         Reroute Web (experimental) - twitch
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects Twitch to SafeTwitch via Fastside. Backups: Twineo (drgns.space).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitch.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/twitch.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.twitch.tv/*
// @match        *://*.fastsi.de/*
// @match        *://*.twineo.drgns.space/*
// @connect      fastsi.de
// @connect      twineo.drgns.space
// ==/UserScript==
