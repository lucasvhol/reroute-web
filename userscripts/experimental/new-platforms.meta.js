// ==UserScript==
// @name         Reroute Web (experimental) - new-platforms
// @namespace    https://github.com/lucasvhol/adguard-access-redirector
// @author       lucasvhol
// @version      1.9.0
// @description  Redirects Facebook to PeekVoya; Pinterest to Pinless; Tumblr to PriviBlur via Fastside; Twitch to SafeTwitch via Fastside; Bluesky to WitchSky; Telegram to Telegram web preview. Backups: Pinless (fsky.io), Pinless (nadeko.net), Pinless (pussthecat.org), PriviBlur (bloat.cat), Twineo (drgns.space), Skyview.
// @homepageURL  https://github.com/lucasvhol/reroute-web
// @supportURL   https://github.com/lucasvhol/reroute-web/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/new-platforms.meta.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/reroute-web/main/userscripts/experimental/new-platforms.user.js
// @icon         https://raw.githubusercontent.com/lucasvhol/reroute-web/main/assets/icon.svg
// @license      MIT
// @run-at       document-start
// @noframes
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @inject-into  auto
// @match        *://*.facebook.com/*
// @match        *://*.pinterest.com/*
// @match        *://*.pinterest.co.uk/*
// @match        *://*.pinterest.ca/*
// @match        *://*.pinterest.com.au/*
// @match        *://*.pinterest.de/*
// @match        *://*.pinterest.fr/*
// @match        *://*.pinterest.es/*
// @match        *://*.pinterest.it/*
// @match        *://*.pinterest.pt/*
// @match        *://*.pinterest.com.mx/*
// @match        *://*.pinterest.jp/*
// @match        *://*.tumblr.com/*
// @match        *://*.twitch.tv/*
// @match        *://*.bsky.app/*
// @match        *://*.t.me/*
// @match        *://*.telegram.me/*
// @match        *://*.peekvoya.com/*
// @match        *://*.fastsi.de/*
// @match        *://*.pb.bloat.cat/*
// @match        *://*.pinterest.bunk.im/*
// @match        *://*.pinterest.fsky.io/*
// @match        *://*.pinless.nadeko.net/*
// @match        *://*.pinless.pussthecat.org/*
// @match        *://*.witchsky.app/*
// @match        *://*.skyview.social/*
// @match        *://*.twineo.drgns.space/*
// @connect      fastsi.de
// @connect      pb.bloat.cat
// @connect      pinterest.bunk.im
// @connect      pinterest.fsky.io
// @connect      pinless.nadeko.net
// @connect      pinless.pussthecat.org
// @connect      witchsky.app
// @connect      skyview.social
// @connect      t.me
// @connect      twineo.drgns.space
// @connect      peekvoya.com
// ==/UserScript==
