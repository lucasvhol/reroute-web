// ==UserScript==
// @name         Reroute Web (experimental) - reddit-redlib
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.8.6
// @description  Redirects Reddit to Redlib (direct instances). Backups: Redlib (redlib.reallyaweso.me), Redlib (redlib.r4fo.com), Redlib (redlib.cow.rip), Redlib (redlib.nadeko.net), Redlib (redlib.privadency.com), Redlib (redlib.tiekoetter.com), Redlib (redlib.hbubli.cc), Redlib (redlib.utilibre.org), Redlib (reddit.jeremyh.xyz).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/reddit-redlib.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/reddit-redlib.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.reddit.com/*
// @match        *://*.redlib.catsarch.com/*
// @match        *://*.redlib.reallyaweso.me/*
// @match        *://*.redlib.r4fo.com/*
// @match        *://*.redlib.cow.rip/*
// @match        *://*.redlib.nadeko.net/*
// @match        *://*.redlib.privadency.com/*
// @match        *://*.redlib.tiekoetter.com/*
// @match        *://*.redlib.hbubli.cc/*
// @match        *://*.redlib.utilibre.org/*
// @match        *://*.reddit.jeremyh.xyz/*
// @connect      redlib.catsarch.com
// @connect      redlib.reallyaweso.me
// @connect      redlib.r4fo.com
// @connect      redlib.cow.rip
// @connect      redlib.nadeko.net
// @connect      redlib.privadency.com
// @connect      redlib.tiekoetter.com
// @connect      redlib.hbubli.cc
// @connect      redlib.utilibre.org
// @connect      reddit.jeremyh.xyz
// ==/UserScript==
