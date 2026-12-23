"""Run the generated userscripts in Node against the same cases as the filter lists.

Each case loads the real `userscripts/<name>.user.js` in a `node:vm` sandbox with a
fake `location`, so header, rule data and engine are all tested together.
"""

import json
import re
import shutil
import subprocess

import pytest

from scripts.generate_filters import USERSCRIPTS, load_config, provider_hosts
from tests.test_rules import CASES, FILTERS, LEGACY

NODE = shutil.which("node")
pytestmark = pytest.mark.skipif(NODE is None, reason="Node.js is needed to run the userscripts")

# Reads [[name, url], ...] on stdin and prints the URL each page load is sent to.
RUNNER = r"""
const vm = require('node:vm');
const fs = require('node:fs');
const cases = JSON.parse(fs.readFileSync(0, 'utf8'));
const sources = {};
const results = cases.map(([name, url]) => {
  sources[name] ??= fs.readFileSync(`${process.argv[1]}/${name}.user.js`, 'utf8');
  let target = url;
  const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
  vm.runInNewContext(sources[name], { location, history: {}, window: { addEventListener() {} } });
  return target;
});
process.stdout.write(JSON.stringify(results));
"""


def run_userscripts(cases: list[tuple[str, str]]) -> list[str]:
    completed = subprocess.run(
        [NODE, "-e", RUNNER, str(USERSCRIPTS)],
        input=json.dumps(cases),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(completed.stdout)


def test_userscripts_match_filter_lists():
    cases = LEGACY + CASES
    sources = [(name, source) for name, source, _ in cases]
    targets = [(name, target) for name, _, target in cases]
    assert run_userscripts(sources) == [target for _, _, target in cases]
    # A redirected page must not be redirected again.
    assert run_userscripts(targets) == [target for _, _, target in cases]


@pytest.mark.parametrize("name", FILTERS)
def test_userscript_header(name):
    text = (USERSCRIPTS / f"{name}.user.js").read_text()
    header = text[: text.index("// ==/UserScript==")]
    expected = "ReRoute Web" if name == "all-in-one" else f"Reroute Web - {name}"
    assert f"// @name         {expected}\n" in header
    assert re.search(r"// @downloadURL .*/userscripts/" + re.escape(name) + r"\.user\.js\n", header)
    assert "// @run-at       document-start\n" in header
    assert "// @noframes\n" in header
    grants = re.findall(r"// @grant        (\S+)\n", header)
    connects = re.findall(r"// @connect      (\S+)\n", header)
    if "Backups:" in header:
        # Failover reads providers' status codes through the manager's cross-origin request API.
        # Shared storage carries the alternatives still to try to the provider's page.
        assert grants[:4] == ["GM.xmlHttpRequest", "GM_xmlhttpRequest", "GM_getValue", "GM_setValue"]
        # Only the all-in-one script has a settings panel in the manager's menu.
        assert grants[4:] == (["GM_registerMenuCommand"] if name == "all-in-one" else [])
        # It also runs on provider pages, to move on from one that shows an error.
        for host in provider_hosts(next(f for f in load_config()["filters"] if f["name"] == name)):
            assert any(host == m or host.endswith(f".{m}") for m in re.findall(r"// @match        \*://\*\.([^/]+)/\*\n", header)), host
        assert connects and all("/" not in host for host in connects)
        # Tweak replacements ("https://$1youtube.com/...") stay on the site, so they need no @connect.
        assert set(connects) >= set(re.findall(r'"https://([^/"$]+)/', text))
    else:
        assert grants == ["none"] and not connects
    assert re.search(r"// @match        \*://\*\.[^/]+/\*\n", header)


def test_userscript_in_app_navigation():
    """Single-page app navigation is redirected through the Navigation API."""
    script = (USERSCRIPTS / "twitter.user.js").read_text()
    runner = r"""
const vm = require('node:vm');
const listeners = {};
let target = null;
const location = { href: 'https://x.com/home', replace() {}, assign: next => { target = next; } };
const navigation = { addEventListener: (type, fn) => { listeners[type] = fn; } };
vm.runInNewContext(process.argv[1], { location, history: {}, window: { navigation } });
let prevented = false;
listeners.navigate({ cancelable: true, hashChange: false, downloadRequest: null,
  destination: { url: 'https://x.com/nasa/status/123' }, preventDefault: () => { prevented = true; } });
process.stdout.write(JSON.stringify({ target, prevented }));
"""
    completed = subprocess.run([NODE, "-e", runner, script], capture_output=True, text=True, check=True)
    assert json.loads(completed.stdout) == {"target": "https://xitter.cf/nasa/status/123", "prevented": True}


# Runs a userscript once with a fake GM.xmlHttpRequest. `down` maps origins to the status they
# answer with (0 = network error, -1 = no answer at all); every other origin answers 200. Prints the
# final location.
FAILOVER_RUNNER = r"""
const vm = require('node:vm');
const [script, url, downJson, storedJson] = process.argv.slice(1);
const down = JSON.parse(downJson);
const store = new Map(storedJson ? [['reroute-web:health', storedJson]] : []);
const probed = [];
let target = url;
const GM = {
  xmlHttpRequest: ({ url: probeUrl, onload, onerror }) => {
    const origin = new URL(probeUrl).origin;
    probed.push(probeUrl);
    if (down[origin] === -1) return;
    setTimeout(() => (down[origin] === 0 ? onerror() : onload({ status: down[origin] ?? 200 })), 1);
  },
};
const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
const localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
vm.runInNewContext(script, { location, history: {}, window: { addEventListener() {} }, GM, localStorage,
  setTimeout, clearTimeout, JSON, Date });
const wait = Object.values(down).includes(-1) ? 2700 : 50;
setTimeout(() => process.stdout.write(JSON.stringify({ target, probed, store: store.get('reroute-web:health') ?? null })), wait);
"""


def run_failover(name: str, url: str, down: dict[str, int], stored: dict | None = None) -> dict:
    script = (USERSCRIPTS / f"{name}.user.js").read_text()
    completed = subprocess.run(
        [NODE, "-e", FAILOVER_RUNNER, script, url, json.dumps(down), json.dumps(stored) if stored else ""],
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(completed.stdout)


def test_failover_uses_first_provider_that_answers():
    result = run_failover("twitter", "https://x.com/nasa/status/1", {"https://xitter.cf": 0, "https://xcancel.com": 503})
    assert result["target"] == "https://nitter.net/nasa/status/1"
    # Every alternative is checked at once, and only provider home pages, never the visited URL.
    assert result["probed"] == ["https://xitter.cf/", "https://xcancel.com/", "https://nitter.net/", "https://fastsi.de/"]


def test_failover_keeps_original_page_when_every_provider_is_down():
    down = {"https://xitter.cf": 0, "https://xcancel.com": 0, "https://nitter.net": 429, "https://fastsi.de": 502}
    assert run_failover("twitter", "https://x.com/nasa", down)["target"] == "https://x.com/nasa"


def test_failover_cache_skips_known_states():
    import time

    now = int(time.time() * 1000)
    stored = {"https://xitter.cf": {"up": False, "at": now}, "https://xcancel.com": {"up": True, "at": now}}
    result = run_failover("twitter", "https://x.com/nasa", {}, stored)
    assert result == {**result, "target": "https://xcancel.com/nasa", "probed": []}
    # Stale entries are probed again.
    stale = {origin: {**entry, "at": now - 24 * 3600 * 1000} for origin, entry in stored.items()}
    assert run_failover("twitter", "https://x.com/nasa", {}, stale)["target"] == "https://xitter.cf/nasa"


def test_momentary_failure_is_checked_again_after_a_minute():
    import time

    url, down = "https://x.com/nasa", {"https://xitter.cf": 503, "https://xcancel.com": 451}
    health = json.loads(run_failover("twitter", url, down)["store"])
    assert health["https://xitter.cf"]["brief"] is True and "brief" not in health["https://xcancel.com"]
    two_minutes_ago = int(time.time() * 1000) - 2 * 60 * 1000
    stored = {origin: {**health[origin], "at": two_minutes_ago} for origin in down}
    result = run_failover("twitter", url, {}, stored)
    assert result["target"] == "https://xitter.cf/nasa"
    assert "https://xitter.cf/" in result["probed"] and "https://xcancel.com/" not in result["probed"]


def test_fallback_skips_providers_that_cannot_serve_the_route():
    # ProxiTok needs a username, so @/video/ID links have no backup and go to ExportTok unprobed.
    result = run_failover("tiktok", "https://www.tiktok.com/@/video/123", {"https://exporttok.com": 0})
    assert result == {**result, "target": "https://exporttok.com/tiktok/viewer/@/123", "probed": []}
    result = run_failover("tiktok", "https://www.tiktok.com/@a/video/123", {"https://exporttok.com": 0})
    assert result["target"] == "https://fastsi.de/proxitok/@a/video/123"


# ------------------------------------------------------------- landing checks

# Follows one tab through page loads, with the manager's shared storage. `pages` maps an origin to how
# its pages answer: {"status", "title", "body", "forward"} ("forward" is where the provider sends the
# browser on, as Fastside does). Home page probes answer with `down[origin]`: a status
# or [status, headers] (0 = network error, -1 = no answer in time, default 200). A page with "check" is a Cloudflare
# browser check, which loads `check` in its place once passed.
LANDING_RUNNER = r"""
const vm = require('node:vm');
const [script, start, pagesJson, downJson, savedJson] = process.argv.slice(1);
const pages = JSON.parse(pagesJson);
const down = JSON.parse(downJson);
const gm = new Map(Object.entries(JSON.parse(savedJson)));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const GM = {
  xmlHttpRequest: ({ url, onload, onerror }) => {
    const origin = new URL(url).origin;
    const [status, responseHeaders = ''] = [down[origin] ?? 200].flat();
    if (status === -1) return;
    setTimeout(() => (status === 0 ? onerror() : onload({ status, responseHeaders })), 1);
  },
};
(async () => {
  const visited = [start];
  let url = start;
  let referrer = '';
  for (let step = 0; step < 8; step++) {
    let page = pages[new URL(url).origin] ?? {};
    if (page.forward) {
      url = page.forward;
      visited.push(url);
      page = pages[new URL(url).origin] ?? {};
    }
    let target = null;
    const listeners = {};
    const scripts = page.check ? [{ textContent: 'window._cf_chl_opt = {}' }] : [];
    const document = { referrer, scripts, readyState: 'loading', title: page.title ?? 'A page',
      body: { innerText: page.body ?? 'Content. '.repeat(500) }, addEventListener: (type, fn) => { listeners[type] = fn; },
      // Pages are viewers with navigation unless they say otherwise.
      querySelector: () => ((page.viewer ?? true) ? {} : null) };
    const window = { addEventListener: (type, fn) => { listeners[`window:${type}`] = fn; } };
    const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
    const performance = { getEntriesByType: () => [{ responseStatus: page.status ?? 200 }] };
    vm.runInNewContext(script, { location, history: {}, window, document, performance, GM,
      GM_getValue: (key, fallback) => (gm.has(key) ? structuredClone(gm.get(key)) : fallback),
      GM_setValue: (key, value) => gm.set(key, structuredClone(value)), setTimeout, clearTimeout });
    await sleep(20);
    if (target === null && listeners.DOMContentLoaded) listeners.DOMContentLoaded();
    if (target === null && listeners['window:load']) listeners['window:load']();
    await sleep(target === null ? 550 : 0);
    if (target === null && Object.values(down).includes(-1)) await sleep(1200);
    if (target === null && page.check) {
      pages[new URL(url).origin] = page.check;
      target = url;
    }
    if (target === null) break;
    referrer = `${new URL(url).origin}/`;
    visited.push(target);
    url = target;
  }
  process.stdout.write(JSON.stringify({ visited, health: gm.get('reroute-web:health') ?? {} }));
})();
"""

IG = "https://www.instagram.com/nasa/"
IMGINN = "https://imginn.com/nasa/"
KITTYGRAM = "https://fastsi.de/kittygram/nasa"
SERVER_ERROR = {"status": 200, "title": "Imginn", "body": "Server error, please try again later"}


def run_landing(name: str, url: str, pages: dict, down: dict | None = None, saved: dict | None = None) -> dict:
    script = (USERSCRIPTS / f"{name}.user.js").read_text()
    args = [NODE, "-e", LANDING_RUNNER, script, url, json.dumps(pages), json.dumps(down or {}), json.dumps(saved or {})]
    return json.loads(subprocess.run(args, capture_output=True, text=True, check=True).stdout)


def test_error_page_moves_on_to_the_next_alternative():
    result = run_landing("instagram", IG, {"https://imginn.com": SERVER_ERROR})
    assert result["visited"] == [IG, IMGINN, KITTYGRAM]


@pytest.mark.parametrize("page", [
    {"status": 500}, {"status": 429}, {"status": 404}, {"status": 451}, {"title": "502 Bad Gateway", "body": "nginx"},
    # XCancel's page since Dec 2026, also when served with a 200.
    {"title": "XCancel service is suspended.", "body": "Unfortunately, we are required to suspend this service."},
])
def test_error_status_or_title_moves_on(page):
    assert run_landing("instagram", IG, {"https://imginn.com": page})["visited"] == [IG, IMGINN, KITTYGRAM]


def test_every_alternative_broken_goes_back_to_the_original_and_stays():
    pages = {"https://imginn.com": SERVER_ERROR, "https://fastsi.de": {"status": 503}}
    result = run_landing("instagram", IG, pages)
    assert result["visited"] == [IG, IMGINN, KITTYGRAM, IG]
    # A server error marks the provider down, so the next visit skips it without loading it.
    assert result["health"]["https://fastsi.de"]["up"] is False


def test_forwarded_alternative_is_followed_by_referrer():
    """Fastside forwards to a live instance, whose origin the script has never seen."""
    instance = "https://kg.example.org/nasa"
    pages = {"https://imginn.com": {"status": 500}, "https://fastsi.de": {"forward": instance}, "https://kg.example.org": SERVER_ERROR}
    assert run_landing("instagram", IG, pages)["visited"] == [IG, IMGINN, KITTYGRAM, instance, IG]


def test_long_page_mentioning_an_error_is_content():
    body = "A post about a server error, please try again later. " + "More text. " * 300
    assert run_landing("instagram", IG, {"https://imginn.com": {"body": body}})["visited"] == [IG, IMGINN]


# nitter.net's notice, served in place of every page at times since Oct 2026.
NITTER_NOTICE = {
    "title": "nitter.net",
    "body": "UPDATE Oct 10th. On 24 August 2026 X Corp. sent cease and desist letters demanding a permanent "
    "takedown of Nitter instances and the project's repository. " + "Donate: bc1qexample. " * 80,
    "viewer": False,
}
TWEET = "https://x.com/nasa/status/1"


def test_shutdown_notice_moves_on_and_marks_the_provider_down():
    down = {"https://xitter.cf": 0, "https://xcancel.com": 451}
    result = run_landing("twitter", TWEET, {"https://nitter.net": NITTER_NOTICE}, down=down)
    assert result["visited"] == [TWEET, "https://nitter.net/nasa/status/1", "https://fastsi.de/shitter/nasa/status/1"]
    assert result["health"]["https://nitter.net"]["up"] is False


def test_shutdown_notice_everywhere_goes_back_to_the_original():
    pages = {"https://nitter.net": NITTER_NOTICE, "https://fastsi.de": NITTER_NOTICE}
    down = {"https://xitter.cf": 0, "https://xcancel.com": 451}
    assert run_landing("twitter", TWEET, pages, down=down)["visited"][-1] == TWEET


def test_post_about_the_shutdown_is_content():
    page = {**NITTER_NOTICE, "viewer": True}
    assert run_landing("twitter", TWEET, {"https://xitter.cf": page})["visited"] == [TWEET, "https://xitter.cf/nasa/status/1"]


def test_pages_not_reached_through_a_redirect_are_left_alone():
    assert run_landing("instagram", IMGINN, {"https://imginn.com": SERVER_ERROR})["visited"] == [IMGINN]


def test_first_alternative_that_answers_is_used_without_waiting_for_the_rest():
    result = run_landing("twitter", "https://x.com/nasa", {}, down={"https://xitter.cf": 0})
    assert result["visited"] == ["https://x.com/nasa", "https://xcancel.com/nasa"]


@pytest.mark.parametrize(
    ("mode", "visited"),
    [
        ("primary", [IG, IMGINN, IG]),
        ("direct", [IG, IMGINN]),
    ],
)
def test_fallback_modes(mode, visited):
    saved = {"fallback": {"mode": mode, "timeout": 1500}}
    assert run_landing("instagram", IG, {"https://imginn.com": SERVER_ERROR}, saved=saved)["visited"] == visited


def test_direct_mode_skips_checks_even_for_a_provider_known_down():
    saved = {"fallback": {"mode": "direct"}}
    assert run_landing("instagram", IG, {}, down={"https://imginn.com": 0}, saved=saved)["visited"] == [IG, IMGINN]
    # The default mode skips the provider that is down.
    assert run_landing("instagram", IG, {}, down={"https://imginn.com": 0})["visited"] == [IG, KITTYGRAM]


def test_slow_provider_is_skipped_for_a_faster_one_but_not_cached_as_down():
    """Xitter often answers after the check's time limit; a suspended XCancel answers 451 at once."""
    result = run_failover("twitter", "https://x.com/nasa", {"https://xitter.cf": -1, "https://xcancel.com": 451})
    assert result["target"] == "https://nitter.net/nasa"
    health = json.loads(result["store"])
    assert "https://xitter.cf" not in health and health["https://xcancel.com"]["up"] is False


XITTER = "https://xitter.cf/nasa/status/1"
NITTER = "https://nitter.net/nasa/status/1"
OTHERS_DOWN = {"https://xcancel.com": 451}


@pytest.mark.parametrize("status", [403, 429, 503])
def test_cloudflare_check_on_the_home_page_is_not_an_outage(status):
    down = {"https://xitter.cf": [status, "server: cloudflare\r\ncf-mitigated: challenge\r\n"], **OTHERS_DOWN}
    result = run_landing("twitter", TWEET, {}, down=down)
    assert result["visited"] == [TWEET, XITTER]
    assert result["health"]["https://xitter.cf"]["up"] is True


@pytest.mark.parametrize("status", [403, 429, 503])
def test_cloudflare_check_page_is_left_for_the_user(status):
    check = {"status": status, "title": "Just a moment...", "body": "Verifying you are human.", "check": {}}
    result = run_landing("twitter", TWEET, {"https://xitter.cf": check}, down=OTHERS_DOWN)
    assert result["visited"] == [TWEET, XITTER, XITTER]
    assert result["health"]["https://xitter.cf"]["up"] is True


def test_page_that_is_broken_after_the_check_still_moves_on():
    check = {"status": 403, "title": "Just a moment...", "body": "", "check": {"status": 502}}
    result = run_landing("twitter", TWEET, {"https://xitter.cf": check}, down=OTHERS_DOWN)
    assert result["visited"] == [TWEET, XITTER, XITTER, NITTER]


def test_real_rate_limit_still_moves_on():
    result = run_landing("twitter", TWEET, {"https://xitter.cf": {"status": 429}}, down=OTHERS_DOWN)
    assert result["visited"] == [TWEET, XITTER, NITTER]


def test_slow_provider_is_tried_after_a_faster_one_that_is_broken():
    saved = {"fallback": {"mode": "all", "timeout": 1000}}
    down = {"https://xitter.cf": -1, **OTHERS_DOWN}
    result = run_landing("twitter", TWEET, {"https://nitter.net": NITTER_NOTICE}, down=down, saved=saved)
    assert result["visited"] == [TWEET, NITTER, XITTER]


def test_slow_provider_is_used_when_nothing_else_answers():
    down = {"https://xitter.cf": -1, "https://xcancel.com": 451, "https://nitter.net": 503, "https://fastsi.de": 0}
    assert run_failover("twitter", "https://x.com/nasa", down)["target"] == "https://xitter.cf/nasa"


# ------------------------------------------------------------ shared rewrites

CLAIM_RUNNER = r"""
const vm = require('node:vm');
const [file, url, claimJson] = process.argv.slice(1);
const script = require('node:fs').readFileSync(file, 'utf8');
const session = new Map(claimJson ? [['userscripts:redirect', claimJson.replace('"NOW"', Date.now())]] : []);
const sessionStorage = { getItem: k => session.get(k) ?? null, setItem: (k, v) => session.set(k, v) };
const gm = { tweaks: ['youtube-shorts', 'youtube-subscriptions'] };
const visited = [];
const go = next => visited.push(next);
vm.runInNewContext(script, { location: { href: url, replace: go, assign: go }, history: {}, sessionStorage,
  window: { addEventListener() {} }, performance: { timeOrigin: 1, getEntriesByType: () => [] },
  GM_getValue: (key, fallback) => gm[key] ?? fallback, GM_setValue() {}, setTimeout, clearTimeout });
setTimeout(() => process.stdout.write(JSON.stringify({
  visited, claim: JSON.parse(session.get('userscripts:redirect') ?? 'null') })), 30);
"""
SHORT = "https://www.youtube.com/shorts/abcdefghijk"
WATCH = "https://www.youtube.com/watch?v=abcdefghijk"


def run_claim(claim: dict | None) -> dict:
    # By path: the all-in-one script is longer than a command-line argument may be.
    script = str(USERSCRIPTS / "all-in-one.user.js")
    args = [NODE, "-e", CLAIM_RUNNER, script, SHORT, json.dumps(claim) if claim else ""]
    return json.loads(subprocess.run(args, capture_output=True, text=True, check=True).stdout)


def test_rewrite_leaves_a_claim_for_other_scripts():
    result = run_claim(None)
    assert result["visited"] == [WATCH]
    assert result["claim"]["target"] == WATCH and result["claim"]["page"] == 1


def test_rewrite_another_script_already_started_is_not_repeated():
    assert run_claim({"target": WATCH, "page": 1, "at": "NOW"})["visited"] == []


@pytest.mark.parametrize("claim", [
    {"target": WATCH, "page": 0, "at": "NOW"},  # left by an earlier page of this tab
    {"target": WATCH, "page": 1, "at": 0},
    {"target": "https://www.youtube.com/feed/subscriptions", "page": 1, "at": "NOW"},
])
def test_unrelated_claims_do_not_block_a_rewrite(claim):
    assert run_claim(claim)["visited"] == [WATCH]
