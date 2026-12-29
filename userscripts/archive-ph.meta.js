// ==UserScript==
// @name         Reroute Web - archive-ph
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.6.5
// @description  Redirects News articles to archive.today (.ph). Backups: archive.today (.is), archive.today (.li), archive.today (.md).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/archive-ph.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/archive-ph.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.folha.uol.com.br/*
// @match        *://*.oglobo.globo.com/*
// @match        *://*.valor.globo.com/*
// @match        *://*.nytimes.com/*
// @match        *://*.bloomberg.com/*
// @match        *://*.ft.com/*
// @match        *://*.economist.com/*
// @match        *://*.wired.com/*
// @match        *://*.theatlantic.com/*
// @match        *://*.scientificamerican.com/*
// @match        *://*.hbr.org/*
// @match        *://*.washingtonpost.com/*
// @match        *://*.telegraph.co.uk/*
// @match        *://*.fortune.com/*
// @match        *://*.archive.ph/*
// @match        *://*.archive.is/*
// @match        *://*.archive.li/*
// @match        *://*.archive.md/*
// @connect      archive.ph
// @connect      archive.is
// @connect      archive.li
// @connect      archive.md
// ==/UserScript==
