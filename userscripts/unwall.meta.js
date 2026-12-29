// ==UserScript==
// @name         Reroute Web - unwall
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.7.0
// @description  Redirects News articles to UnWall. Backups: SMRY, archive.today (.is), archive.today (.ph).
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/unwall.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/unwall.user.js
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
// @match        *://*.unwall.app/*
// @match        *://*.smry.ai/*
// @match        *://*.archive.is/*
// @match        *://*.archive.ph/*
// @connect      unwall.app
// @connect      smry.ai
// @connect      archive.is
// @connect      archive.ph
// ==/UserScript==
