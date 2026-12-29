"""Experimental lists: config isolation, redirects in all three formats, loop guard and search box handoff.

Experimental lists live under `experimental/` in filters/, userscripts/ and ubo/. Their cases run
through the same AdGuard simulator, userscript runner and uBO scriptlet runner as the stable ones.
"""

import json
import re
import shutil
import subprocess
import tomllib

import pytest

from scripts.generate_filters import (
    EXPERIMENTAL_DIR,
    OUT,
    RAW,
    UBO,
    UBO_EXPERIMENTAL_RESOURCES,
    USERSCRIPTS,
    all_filters,
    experimental_toggles,
    handoff_code,
    handoff_providers,
    is_experimental,
    load_config,
    load_experimental,
    one_line,
    outputs,
    platforms,
    render,
    script_hosts,
    tweaks,
)
from tests.test_rules import ROOT, transform
from tests.test_ubo import run_scriptlet, scriptlet_code
from tests.test_userscripts import run_stay, run_userscripts

NODE = shutil.which("node")
needs_node = pytest.mark.skipif(NODE is None, reason="Node.js is needed to run the scripts")

EXPERIMENTAL = [f for f in all_filters() if is_experimental(f)]
NAMES = [f["name"] for f in EXPERIMENTAL]
ADGUARD = [f["name"] for f in EXPERIMENTAL if render(f) is not None]

EINZZ = "https://einzzcookie.org/#reroute="
VIDEO = "7714392424071630094"
CHANNEL_ID = "UC" + "A" * 22

CASES = [
    # X: TwStalker mirrors profiles and posts; /i/web/status has no username, so it stays.
    ("twitter-twstalker", "https://x.com/nasa/status/123/photo/1?s=20", "https://twstalker.com/nasa/status/123"),
    ("twitter-twstalker", "https://twitter.com/nasa", "https://twstalker.com/nasa"),
    ("twitter-twstalker", "https://x.com/i/web/status/123", "https://x.com/i/web/status/123"),
    ("twitter-twstalker", "https://x.com/settings", "https://x.com/settings"),
    ("twitter-sotwe", "https://x.com/nasa?s=20", "https://www.sotwe.com/nasa"),
    ("twitter-sotwe", "https://x.com/nasa/status/123", "https://x.com/nasa/status/123"),
    ("twitter-xtwitterviewer", "https://x.com/nasa/status/123/photo/1", "https://xtwitterviewer.com/#reroute=https://x.com/nasa/status/123"),
    ("twitter-xtwitterviewer", "https://twitter.com/nasa?s=20", "https://xtwitterviewer.com/twitter-profile-viewer#reroute=nasa"),
    ("twitter-xtwitterviewer", "https://x.com/home", "https://x.com/home"),
    # Instagram
    ("instagram-dumpor", "https://www.instagram.com/nasa/?igsh=1", "https://dumpor.io/v/nasa/"),
    ("instagram-dumpor", "https://www.instagram.com/p/ABC/", "https://www.instagram.com/p/ABC/"),
    ("instagram-dumpor", "https://www.instagram.com/accounts/login/", "https://www.instagram.com/accounts/login/"),
    ("instagram-anonyig", "https://www.instagram.com/nasa/", "https://anonyig.com/#reroute=nasa"),
    ("instagram-anonyig", "https://www.instagram.com/p/ABC/", "https://www.instagram.com/p/ABC/"),
    ("instagram-kittygram", "https://www.instagram.com/lilbieber/?igsh=1", "https://kg.meowing.de/lilbieber"),
    ("instagram-kittygram", "https://www.instagram.com/reel/ABC_d-1/", "https://kg.meowing.de/p/ABC_d-1"),
    ("instagram-kittygram", "https://www.instagram.com/nasa/p/ABC/", "https://kg.meowing.de/p/ABC"),
    ("instagram-kittygram", "https://www.instagram.com/explore/", "https://www.instagram.com/explore/"),
    # TikTok: search box viewers get a canonical URL or the handle, never tracking parameters.
    ("tiktok-einzz", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}?is_from_webapp=1&sender_device=pc", f"{EINZZ}https://www.tiktok.com/@khaby.lame/video/{VIDEO}"),
    ("tiktok-einzz", f"https://m.tiktok.com/@sqovie/photo/{VIDEO}", f"{EINZZ}https://www.tiktok.com/@sqovie/photo/{VIDEO}"),
    ("tiktok-einzz", f"https://www.tiktok.com/@/video/{VIDEO}", f"{EINZZ}https://www.tiktok.com/@/video/{VIDEO}"),
    ("tiktok-einzz", "https://www.tiktok.com/@khaby.lame?lang=en", f"{EINZZ}@khaby.lame"),
    ("tiktok-einzz", "https://vm.tiktok.com/ZS4Ng6129/", "https://vm.tiktok.com/ZS4Ng6129/"),
    ("tiktok-einzz", "https://www.tiktok.com/@khaby.lame/live", "https://www.tiktok.com/@khaby.lame/live"),
    ("tiktok-tikvib", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}", f"https://www.tikvib.com/#reroute=https://www.tiktok.com/@khaby.lame/video/{VIDEO}"),
    ("tiktok-tikvib", "https://www.tiktok.com/@justinbieber?lang=en", "https://www.tikvib.com/profile/justinbieber"),
    ("tiktok-tikvib", f"https://www.tiktok.com/@/video/{VIDEO}", f"https://www.tiktok.com/@/video/{VIDEO}"),
    ("tiktok-urlebird", "https://www.tiktok.com/@khaby.lame?lang=en", "https://urlebird.com/user/khaby.lame/"),
    ("tiktok-urlebird", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}?is_from_webapp=1", f"https://urlebird.com/video/{VIDEO}/"),
    ("tiktok-urlebird", f"https://www.tiktok.com/@/video/{VIDEO}", f"https://urlebird.com/video/{VIDEO}/"),
    ("tiktok-urlebird", "https://vm.tiktok.com/ZS4Ng6129/", "https://vm.tiktok.com/ZS4Ng6129/"),
    ("tiktok-peekprofile", "https://www.tiktok.com/@khaby.lame", "https://peekprofile.com/#reroute=khaby.lame"),
    ("tiktok-peekprofile", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}", f"https://www.tiktok.com/@khaby.lame/video/{VIDEO}"),
    # Reddit: direct Redlib instances
    ("reddit-redlib", "https://www.reddit.com/r/python/comments/abc123/title/?utm_source=share", "https://redlib.catsarch.com/r/python/comments/abc123/title/?utm_source=share"),
    ("reddit-redlib", "https://www.reddit.com/gallery/abc123", "https://redlib.catsarch.com/comments/abc123"),
    ("reddit-redlib", "https://www.reddit.com/settings", "https://www.reddit.com/settings"),
    ("reddit-redlib", "https://www.reddit.com/r/python/?new_reddit=true", "https://www.reddit.com/r/python/?new_reddit=true"),
    # Facebook: public profiles and pages only.
    ("facebook", "https://www.facebook.com/natgeo?mibextid=abc", "https://peekvoya.com/#reroute=https://www.facebook.com/natgeo"),
    ("facebook", "https://m.facebook.com/profile.php?id=4&ref=x", "https://peekvoya.com/#reroute=4"),
    ("facebook", "https://www.facebook.com/", "https://www.facebook.com/"),
    ("facebook", "https://www.facebook.com/watch/", "https://www.facebook.com/watch/"),
    ("facebook", "https://www.facebook.com/login.php", "https://www.facebook.com/login.php"),
    ("facebook", "https://www.facebook.com/photo.php?fbid=1", "https://www.facebook.com/photo.php?fbid=1"),
    ("facebook", "https://www.facebook.com/groups/python/", "https://www.facebook.com/groups/python/"),
    ("facebook", "https://www.facebook.com/natgeo/posts/123", "https://www.facebook.com/natgeo/posts/123"),
    ("facebook", "https://www.facebook.com/marketplace", "https://www.facebook.com/marketplace"),
    # Pinterest
    ("pinterest", "https://www.pinterest.com/pin/123456789/", "https://pinterest.bunk.im/pin/123456789"),
    ("pinterest", "https://br.pinterest.com/pin/123456789/?mt=login", "https://pinterest.bunk.im/pin/123456789"),
    ("pinterest", "https://www.pinterest.co.uk/nasa/", "https://pinterest.bunk.im/nasa/"),
    ("pinterest", "https://www.pinterest.com/nasa/space-photos/", "https://pinterest.bunk.im/nasa/space-photos"),
    ("pinterest", "https://www.pinterest.com/", "https://www.pinterest.com/"),
    ("pinterest", "https://www.pinterest.com/ideas/", "https://www.pinterest.com/ideas/"),
    ("pinterest", "https://www.pinterest.com/search/pins/?q=cats", "https://www.pinterest.com/search/pins/?q=cats"),
    ("pinterest", "https://www.pinterest.com/settings/", "https://www.pinterest.com/settings/"),
    # Tumblr
    ("tumblr", "https://www.tumblr.com/staff", "https://fastsi.de/priviblur/staff"),
    ("tumblr", "https://www.tumblr.com/staff/123456/hello-world?source=share", "https://fastsi.de/priviblur/staff/123456/hello-world"),
    ("tumblr", "https://staff.tumblr.com/", "https://fastsi.de/priviblur/staff/"),
    ("tumblr", "https://staff.tumblr.com/post/123456/hello-world", "https://fastsi.de/priviblur/staff/123456/hello-world"),
    ("tumblr", "https://www.tumblr.com/", "https://www.tumblr.com/"),
    ("tumblr", "https://www.tumblr.com/dashboard", "https://www.tumblr.com/dashboard"),
    ("tumblr", "https://www.tumblr.com/tagged/cats", "https://www.tumblr.com/tagged/cats"),
    ("tumblr", "https://staff.tumblr.com/tagged/cats", "https://staff.tumblr.com/tagged/cats"),
    ("tumblr", "https://assets.tumblr.com/", "https://assets.tumblr.com/"),
    # YouTube
    ("youtube", "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL1&t=10s", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ&t=10s"),
    ("youtube", "https://youtu.be/dQw4w9WgXcQ?si=abc&t=90", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ&t=90"),
    ("youtube", "https://youtu.be/dQw4w9WgXcQ?t=1m30s&si=abc", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ&t=1m30s"),
    ("youtube", "https://m.youtube.com/watch?feature=share&v=dQw4w9WgXcQ", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ"),
    ("youtube", "https://www.youtube.com/shorts/dQw4w9WgXcQ", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ"),
    ("youtube", "https://youtu.be/dQw4w9WgXcQ?si=tracking", "https://fastsi.de/invidious/watch?v=dQw4w9WgXcQ"),
    ("youtube", "https://www.youtube.com/@NASA", "https://fastsi.de/invidious/@NASA"),
    ("youtube", f"https://www.youtube.com/channel/{CHANNEL_ID}", f"https://fastsi.de/invidious/channel/{CHANNEL_ID}"),
    ("youtube", "https://www.youtube.com/playlist?list=PL123", "https://fastsi.de/invidious/playlist?list=PL123"),
    ("youtube", "https://www.youtube.com/", "https://www.youtube.com/"),
    ("youtube", "https://www.youtube.com/results?search_query=cats", "https://www.youtube.com/results?search_query=cats"),
    ("youtube", "https://www.youtube.com/embed/dQw4w9WgXcQ", "https://www.youtube.com/embed/dQw4w9WgXcQ"),
    ("youtube", "https://music.youtube.com/watch?v=dQw4w9WgXcQ", "https://music.youtube.com/watch?v=dQw4w9WgXcQ"),
    # Invidious serves YouTube's own paths, so only the host changes (Shorts open as /watch?v=).
    ("youtube-invidious", "https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10s", "https://inv.nadeko.net/watch?v=dQw4w9WgXcQ&t=10s"),
    ("youtube-invidious", "https://m.youtube.com/shorts/dQw4w9WgXcQ", "https://inv.nadeko.net/watch?v=dQw4w9WgXcQ"),
    ("youtube-invidious", "https://youtu.be/dQw4w9WgXcQ", "https://inv.nadeko.net/watch?v=dQw4w9WgXcQ"),
    ("youtube-invidious", "https://www.youtube.com/@NASA", "https://inv.nadeko.net/@NASA"),
    ("youtube-invidious", f"https://www.youtube.com/channel/{CHANNEL_ID}", f"https://inv.nadeko.net/channel/{CHANNEL_ID}"),
    ("youtube-invidious", "https://www.youtube.com/playlist?list=PL123", "https://inv.nadeko.net/playlist?list=PL123"),
    ("youtube-invidious", "https://www.youtube.com/", "https://www.youtube.com/"),
    ("youtube-invidious", "https://www.youtube.com/feed/subscriptions", "https://www.youtube.com/feed/subscriptions"),
    # Twitch
    ("twitch", "https://www.twitch.tv/shroud", "https://fastsi.de/safetwitch/shroud"),
    ("twitch", "https://www.twitch.tv/videos/123456", "https://fastsi.de/safetwitch/videos/123456"),
    ("twitch", "https://www.twitch.tv/shroud/clip/Funny-Slug_1?filter=clips", "https://fastsi.de/safetwitch/clip/Funny-Slug_1"),
    ("twitch", "https://clips.twitch.tv/Funny-Slug_1", "https://fastsi.de/safetwitch/clip/Funny-Slug_1"),
    ("twitch", "https://www.twitch.tv/", "https://www.twitch.tv/"),
    ("twitch", "https://www.twitch.tv/directory", "https://www.twitch.tv/directory"),
    ("twitch", "https://www.twitch.tv/settings", "https://www.twitch.tv/settings"),
    # Bluesky
    ("bluesky", "https://bsky.app/profile/bsky.app", "https://witchsky.app/profile/bsky.app"),
    ("bluesky", "https://bsky.app/profile/did:plc:abc123/post/3kabc", "https://witchsky.app/profile/did:plc:abc123/post/3kabc"),
    ("bluesky", "https://bsky.app/", "https://bsky.app/"),
    ("bluesky", "https://bsky.app/search?q=cats", "https://bsky.app/search?q=cats"),
    ("bluesky-bskyviewer", "https://bsky.app/profile/bsky.app", "https://bskyviewer.app/#reroute=https://bsky.app/profile/bsky.app"),
    ("bluesky-bskyviewer", "https://bsky.app/profile/did:plc:abc123/post/3kabc", "https://bskyviewer.app/#reroute=https://bsky.app/profile/did:plc:abc123/post/3kabc"),
    ("bluesky-bskyviewer", "https://bsky.app/search?q=cats", "https://bsky.app/search?q=cats"),
    # Imgur
    ("imgur", "https://imgur.com/a/H8M4rcp", "https://fastsi.de/rimgo/a/H8M4rcp"),
    ("imgur", "https://imgur.com/gallery/funny-cat-AbC12xY?utm_source=share", "https://fastsi.de/rimgo/gallery/funny-cat-AbC12xY"),
    ("imgur", "https://m.imgur.com/t/aww", "https://fastsi.de/rimgo/t/aww"),
    ("imgur", "https://imgur.com/user/someone", "https://fastsi.de/rimgo/user/someone"),
    ("imgur", "https://imgur.com/AbC12xY", "https://fastsi.de/rimgo/AbC12xY"),
    ("imgur", "https://i.imgur.com/AbC12xY.jpeg", "https://fastsi.de/rimgo/AbC12xY.jpeg"),
    ("imgur", "https://imgur.com/", "https://imgur.com/"),
    ("imgur", "https://imgur.com/upload", "https://imgur.com/upload"),
    ("imgur", "https://imgur.com/signin", "https://imgur.com/signin"),
    # Quora
    ("quora", "https://www.quora.com/How-does-the-Z-boson-decay", "https://fastsi.de/quetre/How-does-the-Z-boson-decay"),
    ("quora", "https://www.quora.com/How-does-the-Z-boson-decay/answer/Some-Person?ch=10&share=1", "https://fastsi.de/quetre/How-does-the-Z-boson-decay"),
    ("quora", "https://www.quora.com/profile/Some-Person", "https://fastsi.de/quetre/profile/Some-Person"),
    ("quora", "https://www.quora.com/topic/Linux", "https://fastsi.de/quetre/topic/Linux"),
    ("quora", "https://pt.quora.com/Qual-%C3%A9-a-melhor-linguagem", "https://fastsi.de/quetre/Qual-%C3%A9-a-melhor-linguagem?lang=pt"),
    ("quora", "https://es.quora.com/profile/Alguien", "https://fastsi.de/quetre/profile/Alguien?lang=es"),
    ("quora", "https://www.quora.com/", "https://www.quora.com/"),
    ("quora", "https://www.quora.com/notifications", "https://www.quora.com/notifications"),
    ("quora", "https://www.quora.com/search?q=python", "https://www.quora.com/search?q=python"),
    ("quora", "https://www.quora.com/spaces", "https://www.quora.com/spaces"),
    # Medium
    ("medium", "https://medium.com/@ftrain/big-data-small-effort-b62607a43a8c", "https://fastsi.de/scribe/@ftrain/big-data-small-effort-b62607a43a8c"),
    ("medium", "https://medium.com/towards-data-science/some-title-1a2b3c4d5e6f?source=rss", "https://fastsi.de/scribe/towards-data-science/some-title-1a2b3c4d5e6f"),
    ("medium", "https://medium.com/p/b62607a43a8c", "https://fastsi.de/scribe/p/b62607a43a8c"),
    ("medium", "https://ftrain.medium.com/big-data-small-effort-b62607a43a8c", "https://fastsi.de/scribe/@ftrain/big-data-small-effort-b62607a43a8c"),
    ("medium", "https://medium.com/", "https://medium.com/"),
    ("medium", "https://medium.com/@ftrain", "https://medium.com/@ftrain"),
    ("medium", "https://medium.com/tag/python", "https://medium.com/tag/python"),
    ("medium", "https://policy.medium.com/medium-terms-of-service-9db0094a1e0f", "https://policy.medium.com/medium-terms-of-service-9db0094a1e0f"),
    # Fandom
    ("fandom", "https://undertale.fandom.com/wiki/Hot_Dog...%3F", "https://fastsi.de/breezewiki/undertale/wiki/Hot_Dog...%3F"),
    ("fandom", "https://minecraft.fandom.com/wiki/Creeper?so=search#Behavior", "https://fastsi.de/breezewiki/minecraft/wiki/Creeper"),
    ("fandom", "https://minecraft.fandom.com/pt/wiki/Creeper", "https://minecraft.fandom.com/pt/wiki/Creeper"),
    ("fandom", "https://www.fandom.com/", "https://www.fandom.com/"),
    ("fandom", "https://community.fandom.com/wiki/Help:Contents", "https://community.fandom.com/wiki/Help:Contents"),
    # Genius
    ("genius", "https://genius.com/Red-hot-chili-peppers-cant-stop-lyrics", "https://fastsi.de/dumb/Red-hot-chili-peppers-cant-stop-lyrics"),
    ("genius", "https://genius.com/Red-hot-chili-peppers-cant-stop-lyrics?referrer=x", "https://fastsi.de/dumb/Red-hot-chili-peppers-cant-stop-lyrics"),
    ("genius", "https://genius.com/artists/Red-hot-chili-peppers", "https://genius.com/artists/Red-hot-chili-peppers"),
    ("genius", "https://genius.com/", "https://genius.com/"),
    # Goodreads
    ("goodreads", "https://www.goodreads.com/book/show/5907.The_Hobbit?from_search=true", "https://fastsi.de/biblioreads/book/show/5907.The_Hobbit"),
    ("goodreads", "https://www.goodreads.com/author/show/656983.J_R_R_Tolkien", "https://fastsi.de/biblioreads/author/show/656983.J_R_R_Tolkien"),
    ("goodreads", "https://www.goodreads.com/series/66175-the-lord-of-the-rings", "https://fastsi.de/biblioreads/series/66175-the-lord-of-the-rings"),
    ("goodreads", "https://www.goodreads.com/work/quotes/1540236", "https://fastsi.de/biblioreads/work/quotes/1540236"),
    ("goodreads", "https://www.goodreads.com/", "https://www.goodreads.com/"),
    ("goodreads", "https://www.goodreads.com/review/list/1", "https://www.goodreads.com/review/list/1"),
    # Pixiv
    ("pixiv", "https://www.pixiv.net/en/artworks/12345678", "https://fastsi.de/pixivfe/artworks/12345678"),
    ("pixiv", "https://www.pixiv.net/users/11", "https://fastsi.de/pixivfe/users/11"),
    ("pixiv", "https://www.pixiv.net/", "https://www.pixiv.net/"),
    ("pixiv", "https://www.pixiv.net/tags/cat", "https://www.pixiv.net/tags/cat"),
    # Tenor
    ("tenor", "https://tenor.com/view/cat-dance-gif-12345678", "https://fastsi.de/soprano/view/cat-dance-gif-12345678"),
    ("tenor", "https://tenor.com/pt-BR/view/cat-dance-gif-12345678", "https://fastsi.de/soprano/view/cat-dance-gif-12345678"),
    ("tenor", "https://tenor.com/", "https://tenor.com/"),
    ("tenor", "https://tenor.com/search/cat-gifs", "https://tenor.com/search/cat-gifs"),
    # Combined list
    ("new-platforms", "https://www.pinterest.com/pin/1/", "https://pinterest.bunk.im/pin/1"),
    ("new-platforms", "https://www.facebook.com/natgeo", "https://peekvoya.com/#reroute=https://www.facebook.com/natgeo"),
    ("new-platforms", "https://staff.tumblr.com/", "https://fastsi.de/priviblur/staff/"),
    ("new-platforms", "https://www.twitch.tv/shroud", "https://fastsi.de/safetwitch/shroud"),
    ("new-platforms", "https://bsky.app/profile/bsky.app", "https://witchsky.app/profile/bsky.app"),
    ("new-platforms", "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://www.youtube.com/watch?v=dQw4w9WgXcQ"),
]

# Not in the AdGuard lists (`adguard = false`), so only the userscripts and uBO scriptlet run these.
SCRIPT_CASES = [
    ("telegram", "https://t.me/durov", "https://t.me/s/durov"),
    ("telegram", "https://telegram.me/durov/123?single", "https://t.me/s/durov/123"),
    ("telegram", "https://t.me/s/durov", "https://t.me/s/durov"),
    ("telegram", "https://t.me/+AbCdEf123", "https://t.me/+AbCdEf123"),
    ("telegram", "https://t.me/joinchat/AbCdEf", "https://t.me/joinchat/AbCdEf"),
    ("telegram", "https://t.me/addstickers", "https://t.me/addstickers"),
    ("telegram", "https://t.me/c/123/45", "https://t.me/c/123/45"),
    ("new-platforms", "https://t.me/durov", "https://t.me/s/durov"),
]


def path_name(name: str) -> str:
    return f"{EXPERIMENTAL_DIR}/{name}"


# ----------------------------------------------------------------- config


def test_stable_outputs_do_not_depend_on_experimental_config():
    stable = {p for p in outputs() if EXPERIMENTAL_DIR not in p.relative_to(ROOT).parts}
    assert all(p.relative_to(ROOT).parts[0] in {"filters", "userscripts", "ubo"} for p in stable)
    # Stable lists only name stable providers.
    for filter_def in load_config()["filters"]:
        for platform_id, provider_id in filter_def["parts"]:
            assert provider_id in load_config()["platforms"][platform_id]["providers"]


def test_experimental_only_adds_providers_to_stable_platforms():
    for platform_id, platform in load_experimental()["platforms"].items():
        if platform_id in load_config()["platforms"]:
            assert set(platform) == {"providers"}
            assert not set(platform["providers"]) & set(load_config()["platforms"][platform_id]["providers"])


def test_experimental_version_in_readme():
    assert f"{EXPERIMENTAL_DIR}" in (ROOT / "README.md").read_text()
    assert re.fullmatch(r"\d+\.\d+\.\d+", load_experimental()["version"])


def test_providers_cover_only_known_routes():
    for platform in platforms().values():
        route_ids = {r["id"] for r in platform["routes"]} | {"*"}
        for provider in platform["providers"].values():
            assert set(provider["routes"]) <= route_ids
            for fallback in provider.get("fallbacks", ()):
                assert fallback in platform["providers"]


@pytest.mark.parametrize("name", NAMES)
def test_listed_in_readme(name):
    readme = (ROOT / "README.md").read_text()
    assert f"userscripts/experimental/{name}.user.js" in readme
    assert f"ubo/experimental/{name}.txt" in readme
    if name in ADGUARD:
        assert f"filters/experimental/{name}.txt" in readme


def test_every_list_has_cases():
    assert {n for n, *_ in CASES + SCRIPT_CASES} == set(NAMES)


def test_adguard_opt_out():
    assert "telegram" in NAMES and "telegram" not in ADGUARD
    assert not (OUT / EXPERIMENTAL_DIR / "telegram.txt").exists()
    assert "t.me" not in (OUT / EXPERIMENTAL_DIR / "new-platforms.txt").read_text()


@pytest.mark.parametrize("name", ADGUARD)
def test_adguard_header_and_selectors(name):
    text = (OUT / EXPERIMENTAL_DIR / f"{name}.txt").read_text()
    assert text.startswith(f"! Title: Reroute Web (experimental) - {name}\n")
    assert f"! Version: {load_experimental()['version']}\n" in text
    selectors = [line.split("$urltransform=")[0] for line in text.splitlines() if "$urltransform=" in line and not line.startswith("@@")]
    assert len(selectors) == len(set(selectors)), "MV3 applies only one rule per selector"


# -------------------------------------------------------------- redirects


@pytest.mark.parametrize(("name", "source", "target"), CASES)
def test_adguard_transform(name, source, target):
    assert transform(path_name(name), source) == target
    assert transform(path_name(name), target) == target


@needs_node
def test_userscripts_and_scriptlet_match():
    cases = CASES + SCRIPT_CASES
    sources = [(path_name(n), s) for n, s, _ in cases]
    targets = [t for *_, t in cases]
    assert run_userscripts(sources) == targets
    assert run_userscripts([(path_name(n), t) for n, _, t in cases]) == targets
    code = scriptlet_code(UBO_EXPERIMENTAL_RESOURCES, "reroute-web-experimental.js")
    assert run_scriptlet([(n, s) for n, s, _ in cases], code=code) == targets


@pytest.mark.parametrize("name", NAMES)
def test_ubo_list(name):
    filter_def = next(f for f in EXPERIMENTAL if f["name"] == name)
    text = (UBO / EXPERIMENTAL_DIR / f"{name}.txt").read_text()
    assert f"{RAW}/ubo/experimental/{UBO_EXPERIMENTAL_RESOURCES.name}" in text
    rules = [line for line in text.splitlines() if not line.startswith("!")]
    assert rules == [f"{','.join(script_hosts(filter_def))}##+js(reroute-web-experimental, {name})"]


@pytest.mark.parametrize("name", NAMES)
def test_userscript_matches_handoff_viewers(name):
    filter_def = next(f for f in EXPERIMENTAL if f["name"] == name)
    header = (USERSCRIPTS / EXPERIMENTAL_DIR / f"{name}.user.js").read_text().split("// ==/UserScript==")[0]
    assert f"// @name         Reroute Web (experimental) - {name}\n" in header
    for host in handoff_providers(filter_def):
        assert f"// @match        *://*.{host}/*\n" in header


# --------------------------------------------------------------- loop guard

LOOP_RUNNER = r"""
const vm = require('node:vm');
const [script, first, bounced] = process.argv.slice(1);
const store = new Map();
const sessionStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
const run = url => {
  let target = url;
  const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; } };
  vm.runInNewContext(script, { location, history: {}, window: { addEventListener() {} }, sessionStorage, JSON, Date });
  return target;
};
process.stdout.write(JSON.stringify([run(first), run(bounced)]));
"""


@needs_node
def test_loop_guard_keeps_page_a_provider_sent_back():
    """t.me/s/<name> sends users, bots and groups back to t.me/<name>; the second visit must stay."""
    script = (USERSCRIPTS / EXPERIMENTAL_DIR / "telegram.user.js").read_text()
    url = "https://t.me/someuser"
    completed = subprocess.run([NODE, "-e", LOOP_RUNNER, script, url, url], capture_output=True, text=True, check=True)
    assert json.loads(completed.stdout) == ["https://t.me/s/someuser", url]


# ------------------------------------------------------- search box handoff

HANDOFF_RUNNER = r"""
const vm = require('node:vm');
const [code, href, storedArg, boxArg] = process.argv.slice(1);
// undefined: no sessionStorage at all; null: empty sessionStorage; else the stored entry.
const stored = storedArg === 'undefined' ? undefined : JSON.parse(storedArg);
const url = new URL(href);
const log = [];
class Input {
  constructor() { this._value = ''; this.form = form; this.disabled = false; this.readOnly = false; }
  get value() { return this._value; }
  set value(v) { log.push(['set', v]); this._value = v; }
  getClientRects() { return [1]; }
  focus() { log.push(['focus']); }
  dispatchEvent(event) { log.push(['event', event.type]); }
}
const button = { getClientRects: () => [1], click: () => log.push(['click']) };
const form = { querySelectorAll: () => [button] };
const input = new Input();
const document = {
  readyState: 'complete',
  querySelectorAll: selector => (boxArg !== 'nobox' && selector.includes('input') ? [input] : []),
  addEventListener() {},
};
const location = { hostname: url.hostname, hash: url.hash, pathname: url.pathname, search: url.search };
const history = { state: null, replaceState: (s, t, u) => log.push(['replaceState', u]) };
const context = { location, history, document, Event: class { constructor(type) { this.type = type; } },
  setTimeout: (fn) => fn(), MutationObserver: class { observe() {} disconnect() {} } };
if (stored !== undefined) {
  const items = new Map(stored === null ? [] : [['reroute-web:handoff', stored]]);
  context.sessionStorage = {
    getItem: key => (items.has(key) ? items.get(key) : null),
    setItem: (key, v) => items.set(key, String(v)),
    removeItem: key => items.delete(key),
  };
  context.storage = items;
}
vm.runInNewContext(code, context);
const result = { value: input.value, log };
if (context.storage) result.stored = context.storage.get('reroute-web:handoff') ?? null;
process.stdout.write(JSON.stringify(result));
"""


def run_handoff(href: str, storage: object = ..., *, box: bool = True) -> dict:
    """Runs the handoff on `href`.

    storage: ... for no sessionStorage, None for an empty one, else the stored handoff entry (a string).
    box: False when the search box is not on the page yet (a bot check is showing).
    """
    code = handoff_code({"einzzcookie.org": {"input": "input[type=\"text\"]"}, "tikvib.com": {"input": "input"}})
    stored = "undefined" if storage is ... else json.dumps(storage)
    completed = subprocess.run(
        [NODE, "-e", HANDOFF_RUNNER, code, href, stored, "box" if box else "nobox"],
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(completed.stdout)


@needs_node
def test_handoff_fills_and_submits_the_search_box():
    result = run_handoff("https://einzzcookie.org/#reroute=https://www.tiktok.com/@khaby.lame/video/1")
    assert result["value"] == "https://www.tiktok.com/@khaby.lame/video/1"
    assert result["log"] == [
        ["replaceState", "/"],
        ["focus"],
        ["set", "https://www.tiktok.com/@khaby.lame/video/1"],
        ["event", "input"],
        ["event", "change"],
        ["click"],
    ]
    # www. is ignored when looking up the viewer.
    assert run_handoff("https://www.tikvib.com/#reroute=khaby.lame")["value"] == "khaby.lame"


@needs_node
def test_handoff_waits_out_a_bot_check_reload():
    """Behind a Cloudflare check the box is missing at first; the page that loads after the check gets the value."""
    href = "https://www.tikvib.com/#reroute=https://www.tiktok.com/@khaby.lame/video/1"
    challenge = run_handoff(href, None, box=False)
    assert challenge["log"] == [["replaceState", "/"]]
    entry = json.loads(challenge["stored"])
    assert entry["value"] == "https://www.tiktok.com/@khaby.lame/video/1"
    # The reloaded page has no fragment any more; the value comes from sessionStorage and is then dropped.
    after = run_handoff("https://www.tikvib.com/", challenge["stored"])
    assert after["value"] == "https://www.tiktok.com/@khaby.lame/video/1"
    assert ["click"] in after["log"]
    assert after["stored"] is None


@needs_node
def test_handoff_clears_the_value_once_typed():
    result = run_handoff("https://einzzcookie.org/#reroute=khaby.lame", None)
    assert result["value"] == "khaby.lame"
    assert result["stored"] is None


@needs_node
@pytest.mark.parametrize(
    "entry",
    [
        '{"value": "khaby.lame", "at": 0}',  # expired
        '{"value": "", "at": 9e15}',
        "not json",
    ],
)
def test_handoff_ignores_stale_or_bad_stored_values(entry):
    result = run_handoff("https://www.tikvib.com/", entry)
    assert result["value"] == ""
    assert result["log"] == []


@needs_node
@pytest.mark.parametrize(
    "href",
    [
        "https://einzzcookie.org/",  # no handoff requested
        "https://einzzcookie.org/#other=1",
        "https://example.com/#reroute=khaby.lame",  # not a configured viewer
        "https://einzzcookie.org/#reroute=%E0%A4%A",  # malformed escape
        "https://einzzcookie.org/#reroute=",
    ],
)
def test_handoff_ignores_other_pages(href):
    assert run_handoff(href) == {"value": "", "log": []}


@needs_node
def test_adguard_handoff_rule_is_valid_one_line_javascript(tmp_path):
    for name in ADGUARD:
        for line in (OUT / EXPERIMENTAL_DIR / f"{name}.txt").read_text().splitlines():
            if "#%#" in line:
                hosts, code = line.split("#%#", 1)
                assert hosts.split(",") == list(handoff_providers(next(f for f in EXPERIMENTAL if f["name"] == name)))
                script = tmp_path / f"{name}.js"
                script.write_text(code)
                subprocess.run([NODE, "--check", str(script)], check=True)


def test_one_line_drops_whole_line_comments_only():
    assert one_line("// a\nconst x = 1;\n  // b\nfoo('//not a comment');\n") == "const x = 1; foo('//not a comment');"


def test_pyproject_tracks_stable_version_only():
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text())
    assert pyproject["project"]["version"] == load_config()["version"]


# ------------------------------------------------- all-in-one userscript settings

# A tiny DOM: enough for the settings panel, which is built with createElement and properties only.
SETTINGS_RUNNER = r"""
const vm = require('node:vm');
const fs = require('node:fs');
const { script, cases, steps, confirmed, referrer } = JSON.parse(fs.readFileSync(0, 'utf8'));
class Element {
  constructor(tag) {
    const style = { setProperty(name, value) { this[name] = value; } };
    Object.assign(this, { tag, children: [], listeners: {}, attributes: {}, parent: null, value: '', style, isConnected: true });
  }
  replaceChildren(...nodes) { this.children = []; this.append(...nodes); }
  append(...nodes) {
    for (const item of nodes) {
      const node = typeof item === 'string' ? Object.assign(new Element('#text'), { textContent: item }) : item;
      node.parent = this;
      this.children.push(node);
    }
  }
  addEventListener(type, fn) { (this.listeners[type] ??= []).push(fn); }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  attachShadow() { this.shadow = new Element('#shadow-root'); this.shadow.parent = this; return this.shadow; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(node => node !== this); this.parent = null; this.isConnected = false; }
  focus() {}
  fire(type, init = {}) {
    // Bubbles up to the shadow root's children, like the real event path the panel relies on.
    for (let node = this; node && node.tag !== '#shadow-root'; node = node.parent) {
      for (const fn of node.listeners[type] ?? []) fn({ type, target: this, ...init });
    }
  }
  *walk() { yield this; for (const node of [...(this.shadow ? [this.shadow] : []), ...this.children]) yield* node.walk(); }
}
const results = cases.map(([enabled, url, off = [], saved = {}]) => {
  const gm = { ...saved };
  let target = url;
  let stored = enabled;
  let disabled = off;
  let reloaded = false;
  const warnings = [];
  const menu = [];
  const body = new Element('body');
  const html = new Element('html');
  html.append(body);
  const document = { referrer, addEventListener() {}, createElement: tag => new Element(tag), createElementNS: (ns, tag) => new Element(tag), body, documentElement: html };
  const location = { href: url, replace: next => { target = next; }, assign: next => { target = next; },
    reload: () => { reloaded = true; } };
  vm.runInNewContext(script, {
    location, history: {}, window: { addEventListener() {} }, document,
    GM_getValue: (key, fallback) => ({ ...gm, experimental: stored, disabled }[key] ?? fallback),
    GM_setValue: (key, value) => {
      if (key === 'disabled') disabled = value;
      else if (key === 'experimental') stored = value;
      else gm[key] = value;
    },
    GM_registerMenuCommand: (label, fn) => menu.push([label, fn]),
    setTimeout: () => 0, clearTimeout() {},
    confirm: text => { warnings.push(text); return confirmed; },
  });
  const nodes = () => [...html.walk()];
  for (const [action, name, value] of steps) {
    if (action === 'menu') menu[0][1]();
    if (action === 'command') menu.find(([label]) => label === name)[1]();
    if (action === 'write') {
      const field = nodes().find(node => ['input', 'textarea'].includes(node.tag) && node.name === name);
      field.value = value;
      field.fire('input');
    }
    // The page re-renders and drops the panel, as single-page apps can.
    if (action === 'drop') nodes().find(node => node.attributes.id === 'reroute-web-settings' || node.id === 'reroute-web-settings').remove();
    if (action === 'pick') {
      const select = nodes().find(node => node.tag === 'select' && node.name === name);
      select.value = value;
      select.fire('change');
    }
    if (action === 'click') nodes().find(node => node.tag === 'button' && (node.textContent === name || node.name === name)).fire('click');
    if (action === 'check') {
      const box = nodes().find(node => node.tag === 'input' && node.name === name);
      box.checked = value;
      box.fire('change');
    }
    if (action === 'type') {
      const search = nodes().find(node => node.tag === 'input' && node.type === 'search');
      search.value = name;
      search.fire('input');
    }
    if (action === 'key') nodes().find(node => node.tag === 'select').fire('keydown', { key: name });
  }
  const panel = Object.fromEntries(nodes()
    .filter(node => node.tag === 'select' || (node.tag === 'input' && node.type === 'checkbox'))
    .map(node => [node.name, node.tag === 'select' ? node.value : Boolean(node.checked)]));
  // Platform drop-downs left visible by the search box.
  const visible = nodes().filter(node => node.tag === 'select' && !node.parent.hidden && !/^(fallback|backup)-/.test(node.name))
    .map(node => node.name);
  const dialog = nodes().find(node => node.attributes.role === 'dialog');
  const view = dialog ? { className: dialog.className, width: dialog.style.width, logo: nodes().filter(node => node.tag === 'svg').length > 0 } : null;
  return { gm, target, stored, disabled, fallback: gm.fallback ?? null, tweaks: gm.tweaks ?? null, panelPrefs: gm.panel ?? null,
    reloaded, warnings, panel, visible, view, menu: menu.map(([label]) => label) };
});
process.stdout.write(JSON.stringify(results));
"""

ALL_IN_ONE = USERSCRIPTS / "all-in-one.user.js"
TOGGLE_IDS = [t["id"] for t in experimental_toggles()]
STABLE_PARTS = next(f for f in load_config()["filters"] if f["name"] == "all-in-one")["parts"]
STABLE_PLATFORMS = [p for p, _ in STABLE_PARTS]
PAUSE = "Pause redirects for 1 hour"
MENU = ["\u2699 Reroute Web settings", PAUSE]
PROVIDER_MENU = [MENU[0], "Open original once", PAUSE]


def run_all_in_one(cases: list[tuple], steps: list[list] = (), confirmed: bool = True, referrer: str = "") -> list[dict]:
    """Runs the all-in-one userscript per (enabled viewers, url, disabled platforms) case.

    `steps` drive the settings panel: ["menu"] opens it, ["pick", platform, group] changes a drop-down,
    ["click", button text] presses a button and ["key", key] sends a key press.
    """
    payload = {"script": ALL_IN_ONE.read_text(), "cases": cases, "steps": list(steps), "confirmed": confirmed, "referrer": referrer}
    completed = subprocess.run([NODE, "-e", SETTINGS_RUNNER], input=json.dumps(payload), capture_output=True, text=True, check=True)
    return json.loads(completed.stdout)


def test_toggles_cover_every_single_provider_experimental_list():
    singles = [f["name"] for f in EXPERIMENTAL if len(f["parts"]) == 1]
    assert singles == TOGGLE_IDS and "new-platforms" not in TOGGLE_IDS
    header = ALL_IN_ONE.read_text().split("// ==/UserScript==")[0]
    for filter_def in EXPERIMENTAL:
        for host in script_hosts(filter_def):
            assert f"// @match        *://*.{host}/*\n" in header
    for grant in ("GM_getValue", "GM_setValue", "GM_registerMenuCommand"):
        assert f"// @grant        {grant}\n" in header
    assert re.search(r"// @version      \d+\.\d+\.\d+\.\d+\n", header)


def test_settings_script_avoids_html_parsing():
    """X and YouTube enforce Trusted Types, so the panel must never assign HTML strings."""
    lines = (ROOT / "scripts" / "settings.js").read_text().splitlines()
    code = "\n".join(line for line in lines if not line.lstrip().startswith("//"))
    assert not re.search(r"innerHTML|outerHTML|insertAdjacentHTML|document\.write", code)


@needs_node
def test_toggled_all_in_one_matches_experimental_lists():
    cases = [(n, s, t) for n, s, t in CASES + SCRIPT_CASES if n in TOGGLE_IDS]
    results = run_all_in_one([([n], s) for n, s, _ in cases])
    assert [r["target"] for r in results] == [t for *_, t in cases]


@needs_node
def test_experimental_toggles_are_off_by_default():
    urls = ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://bsky.app/profile/nasa.bsky.social", "https://t.me/durov"]
    assert [r["target"] for r in run_all_in_one([([], url) for url in urls])] == urls


@needs_node
def test_experimental_provider_replaces_stable_provider_of_its_platform():
    results = run_all_in_one([
        (["twitter-sotwe"], "https://x.com/nasa"),
        (["twitter-sotwe"], "https://www.instagram.com/nasa/"),
        # Only the first enabled provider of a platform is used.
        (["twitter-twstalker", "twitter-sotwe"], "https://x.com/nasa"),
        (["unknown-toggle"], "https://x.com/nasa"),
    ])
    assert [r["target"] for r in results] == [
        "https://www.sotwe.com/nasa",
        "https://imginn.com/nasa/",
        "https://twstalker.com/nasa",
        "https://xitter.cf/nasa",
    ]


@needs_node
def test_menu_has_a_single_settings_entry_and_panel_shows_current_choices():
    [result] = run_all_in_one([(["twitter-sotwe", "youtube"], "https://x.com/home", ["reddit"])], steps=[["menu"]])
    assert result["menu"] == MENU
    expected = {p: f"{p}:{v}" for p, v in STABLE_PARTS} | {"twitter": "twitter:sotwe", "reddit": "", "youtube": "youtube:fastside"}
    backups = {"backup-site": "twitter", "backup-twstalker": True}
    platforms_in_panel = list(dict.fromkeys([*STABLE_PLATFORMS, *(t["platform"] for t in experimental_toggles())]))
    # The sidebar sections list every platform once, in their own order.
    in_sections = [p for section in load_experimental()["settings_sections"] for p in section["platforms"]]
    assert sorted(in_sections) == sorted(platforms_in_panel)
    assert list(result["panel"]) == [*in_sections, *TWEAK_BOXES, *FALLBACK_DEFAULTS, *backups]
    assert result["panel"] == {p: expected.get(p, "") for p in platforms_in_panel} | dict.fromkeys(TWEAK_BOXES, False) | FALLBACK_DEFAULTS | backups
    # Opening the panel changes nothing until it is saved.
    assert not result["reloaded"] and result["stored"] == ["twitter-sotwe", "youtube"]


@needs_node
def test_panel_enables_experimental_viewer_after_warning_and_keeps_one_per_platform():
    pick_sotwe = [["menu"], ["pick", "twitter", "twitter:sotwe"]]
    [declined] = run_all_in_one([(["twitter-twstalker"], "https://x.com/home")], steps=[*pick_sotwe, ["click", "Save & reload"]], confirmed=False)
    assert len(declined["warnings"]) == 1 and "replaces the stable Xitter redirect" in declined["warnings"][0]
    assert declined["panel"]["twitter"] == "twitter:twstalker"
    assert declined["stored"] == ["twitter-twstalker"] and declined["reloaded"]
    [accepted] = run_all_in_one([(["twitter-twstalker", "youtube"], "https://x.com/home")], steps=[*pick_sotwe, ["click", "Save & reload"]])
    assert sorted(accepted["stored"]) == ["twitter-sotwe", "youtube"] and accepted["reloaded"]
    # An experimental-only platform has no stable provider to replace; switching a viewer off needs no warning.
    [new] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["pick", "bluesky", "bluesky:witchsky"], ["click", "Save & reload"]])
    assert new["stored"] == ["bluesky"] and "replaces" not in new["warnings"][0]
    [off] = run_all_in_one([(["youtube"], "https://x.com/home")], steps=[["menu"], ["pick", "youtube", ""], ["click", "Save & reload"]], confirmed=False)
    assert off["stored"] == [] and off["disabled"] == [] and not off["warnings"]


@needs_node
def test_panel_cancel_escape_and_defaults():
    pick = [["menu"], ["pick", "reddit", ""]]
    for close in (["click", "Cancel"], ["click", "close"], ["key", "Escape"]):
        [closed] = run_all_in_one([([], "https://x.com/home")], steps=[*pick, close])
        assert not closed["reloaded"] and closed["panel"] == {} and closed["disabled"] == [] and closed["fallback"] is None
    saved = {"tweaks": ["youtube-shorts"]}
    [reset] = run_all_in_one([(["twitter-sotwe", "youtube"], "https://x.com/home", ["reddit"], saved)], steps=[["menu"], ["click", "Defaults"], ["click", "Save & reload"]])
    assert reset["stored"] == [] and reset["disabled"] == [] and reset["tweaks"] == [] and reset["reloaded"]
    assert reset["fallback"] == {"mode": "all", "timeout": 2500, "notice": True}


FALLBACK_DEFAULTS = {"fallback-mode": "all", "fallback-timeout": "2500", "fallback-notice": True}
# The Fallback section shows the backups of one site at a time.
BACKUPS = {"backup-site": "twitter", "backup-nitter-catsarch": True, "backup-nitter-privacyredirect": True, "backup-fastside": True}
TWEAK_BOXES = [f"tweak-{t['id']}" for t in tweaks()]


@needs_node
def test_panel_saves_fallback_options():
    steps = [["menu"], ["pick", "fallback-mode", "primary"], ["pick", "fallback-timeout", "1500"], ["click", "Save & reload"]]
    [saved] = run_all_in_one([([], "https://x.com/home")], steps=steps)
    assert saved["fallback"] == {"mode": "primary", "timeout": 1500, "notice": True} and saved["reloaded"] and not saved["warnings"]
    # Saved options show when the panel opens again; unknown values fall back to the defaults.
    [shown] = run_all_in_one([([], "https://x.com/home", [], {"fallback": {"mode": "direct", "timeout": 5000}})], steps=[["menu"]])
    assert {k: shown["panel"][k] for k in FALLBACK_DEFAULTS} == FALLBACK_DEFAULTS | {"fallback-mode": "direct", "fallback-timeout": "5000"}
    [bad] = run_all_in_one([([], "https://x.com/home", [], {"fallback": {"mode": "x", "timeout": 7}})], steps=[["menu"]])
    assert {k: bad["panel"][k] for k in FALLBACK_DEFAULTS} == FALLBACK_DEFAULTS


@needs_node
def test_menu_is_reachable_on_provider_pages_after_a_redirect():
    """After a redirect the user lands on a provider, so the menu must be there and nothing may redirect."""
    from scripts.generate_filters import load_config as stable_config
    from scripts.generate_filters import menu_match_patterns, provider_hosts, with_toggles

    every = with_toggles(next(f for f in stable_config()["filters"] if f["name"] == "all-in-one"))
    header = ALL_IN_ONE.read_text().split("// ==/UserScript==")[0]
    matches = re.findall(r"// @match        (\S+)\n", header)
    assert matches == menu_match_patterns(every) and len(matches) == len(set(matches))
    hosts = provider_hosts(every)
    for host in hosts:
        assert any(re.fullmatch(p.replace(".", r"\.").replace("*://*\\.", r"https://([^/]+\.)?").replace("/*", "/.*"), f"https://{host}/x") for p in matches), host
    urls = [f"https://{host}/nasa/status/1" for host in hosts]
    for enabled in ([], TOGGLE_IDS):
        results = run_all_in_one([(enabled, url) for url in urls])
        assert [r["target"] for r in results] == urls
        assert all(r["menu"] in (MENU, PROVIDER_MENU) for r in results)
        # Only providers in use offer the way back to the original.
        assert results[hosts.index("xitter.cf")]["menu"] == (MENU if enabled else PROVIDER_MENU)


@needs_node
def test_stable_platforms_can_be_switched_off_from_the_panel():
    results = run_all_in_one([
        ([], "https://www.reddit.com/r/python/", ["reddit"]),
        ([], "https://x.com/nasa", ["tiktok"]),
        # An experimental viewer still works for a platform whose stable provider is off.
        (["twitter-sotwe"], "https://x.com/nasa", ["twitter"]),
    ])
    assert [r["target"] for r in results] == ["https://www.reddit.com/r/python/", "https://xitter.cf/nasa", "https://www.sotwe.com/nasa"]
    # Switching off needs no warning; switching back on clears it.
    [off] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["pick", "reddit", ""], ["click", "Save & reload"]], confirmed=False)
    assert off["disabled"] == ["reddit"] and off["reloaded"] and not off["warnings"]
    [on] = run_all_in_one([([], "https://x.com/home", ["reddit", "tiktok"])], steps=[["menu"], ["pick", "reddit", "reddit:old"], ["click", "Save & reload"]])
    assert on["disabled"] == ["tiktok"] and on["reloaded"]


@needs_node
def test_page_opened_from_its_provider_is_kept():
    """Another script on Old Reddit sending the user back to new Reddit must not loop."""
    url = "https://reddit.com/r/python/comments/abc/title/"
    [kept] = run_all_in_one([([], url)], referrer="https://old.reddit.com/r/python/comments/abc/title/")
    assert kept["target"] == url
    # A referrer from an unrelated site, or from another platform's provider, still redirects.
    for referrer in ("https://www.google.com/", "https://xitter.cf/nasa"):
        [moved] = run_all_in_one([([], url)], referrer=referrer)
        assert moved["target"] == "https://old.reddit.com/r/python/comments/abc/title/"


# ----------------------------------------------------------------- tweaks

SHORT = "https://www.youtube.com/shorts/dQw4w9WgXcQ"
WATCH = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
SUBSCRIPTIONS = "https://www.youtube.com/feed/subscriptions"


def test_tweaks_come_from_config_and_stay_on_their_site():
    assert [t["id"] for t in tweaks()] == ["youtube-shorts", "youtube-subscriptions"]
    assert all(t["platform"] == "youtube" and t["title"] == "YouTube" for t in tweaks())


@needs_node
def test_tweaks_are_off_by_default():
    urls = [SHORT, "https://www.youtube.com/"]
    assert [r["target"] for r in run_all_in_one([([], url) for url in urls])] == urls


@needs_node
@pytest.mark.parametrize(("enabled", "url", "expected"), [
    (["youtube-shorts"], SHORT, WATCH),
    (["youtube-shorts"], "https://m.youtube.com/shorts/dQw4w9WgXcQ?feature=share", "https://m.youtube.com/watch?v=dQw4w9WgXcQ"),
    (["youtube-shorts"], "https://youtube.com/shorts/dQw4w9WgXcQ/", "https://youtube.com/watch?v=dQw4w9WgXcQ"),
    (["youtube-shorts"], "https://www.youtube.com/", "https://www.youtube.com/"),
    (["youtube-shorts"], "https://www.youtube.com/@NASA/shorts", "https://www.youtube.com/@NASA/shorts"),
    (["youtube-subscriptions"], "https://www.youtube.com/", SUBSCRIPTIONS),
    (["youtube-subscriptions"], "https://www.youtube.com", SUBSCRIPTIONS),
    (["youtube-subscriptions"], "https://m.youtube.com/?app=m", "https://m.youtube.com/feed/subscriptions"),
    (["youtube-subscriptions"], SUBSCRIPTIONS, SUBSCRIPTIONS),
    (["youtube-subscriptions"], SHORT, SHORT),
    (["youtube-subscriptions"], "https://www.youtube.com/results?search_query=cats", "https://www.youtube.com/results?search_query=cats"),
    (["youtube-subscriptions"], "https://music.youtube.com/", "https://music.youtube.com/"),
    (["youtube-shorts", "youtube-subscriptions", "unknown"], WATCH, WATCH),
])
def test_youtube_tweaks(enabled, url, expected):
    [result] = run_all_in_one([([], url, [], {"tweaks": enabled})])
    assert result["target"] == expected


@needs_node
def test_tweaks_apply_before_redirects():
    """With a YouTube redirect on, a Short lands on the alternative's normal video page."""
    saved = {"tweaks": ["youtube-shorts", "youtube-subscriptions"]}
    results = run_all_in_one([
        (["youtube-invidious"], SHORT, [], saved),
        (["youtube-invidious"], "https://www.youtube.com/", [], saved),
    ])
    assert [r["target"] for r in results] == ["https://inv.nadeko.net/watch?v=dQw4w9WgXcQ", SUBSCRIPTIONS]


@needs_node
def test_panel_saves_tweaks():
    steps = [["menu"], ["check", "tweak-youtube-subscriptions", True], ["click", "Save & reload"]]
    [saved] = run_all_in_one([([], "https://x.com/home")], steps=steps, confirmed=False)
    assert saved["tweaks"] == ["youtube-subscriptions"] and saved["reloaded"] and not saved["warnings"]
    [shown] = run_all_in_one([([], "https://x.com/home", [], {"tweaks": ["youtube-shorts"]})], steps=[["menu"]])
    assert shown["panel"]["tweak-youtube-shorts"] is True and shown["panel"]["tweak-youtube-subscriptions"] is False
    steps = [["menu"], ["check", "tweak-youtube-shorts", False], ["click", "Save & reload"]]
    [cleared] = run_all_in_one([([], "https://x.com/home", [], {"tweaks": ["youtube-shorts"]})], steps=steps)
    assert cleared["tweaks"] == []


@needs_node
def test_panel_search_filters_sites_by_name_and_provider():
    [by_site] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["type", "you"]])
    assert by_site["visible"] == ["youtube"]
    [by_provider] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["type", "Invidious"]])
    assert by_provider["visible"] == ["youtube"]
    # The search covers every section, tweaks included.
    [tweak] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["type", "shorts"]])
    assert tweak["visible"] == []
    [cleared] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["type", "you"], ["type", ""]])
    assert len(cleared["visible"]) == len(cleared["panel"]) - len(TWEAK_BOXES) - len(FALLBACK_DEFAULTS) - len(BACKUPS)


def test_settings_panel_uses_line_icons_not_emoji():
    code = (ROOT / "scripts" / "settings.js").read_text()
    assert not re.search(r"\\u\{1F|[\U0001F300-\U0001FAFF]|\\uFE0F", code)
    names = set(re.findall(r"^    (\w+): \[\[", code, flags=re.M))
    assert {section["icon"] for section in load_experimental()["settings_sections"]} <= names


@needs_node
def test_panel_layout_toggle_and_size_are_kept_without_save():
    [opened] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"]])
    assert opened["view"]["className"] == "panel" and opened["view"]["logo"] and opened["panelPrefs"] is None
    [compact] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["click", "layout"], ["click", "Cancel"]])
    assert compact["panelPrefs"]["layout"] == "compact" and not compact["reloaded"]
    saved = {"panel": {"layout": "compact", "sizes": {"compact": {"width": 500, "height": 640}}}}
    [restored] = run_all_in_one([([], "https://x.com/home", [], saved)], steps=[["menu"]])
    assert restored["view"] == {"className": "panel compact", "width": "500px", "logo": True}
    [back] = run_all_in_one([([], "https://x.com/home", [], saved)], steps=[["menu"], ["click", "layout"]])
    assert back["view"]["className"] == "panel" and back["view"]["width"] == ""
    [bad] = run_all_in_one([([], "https://x.com/home", [], {"panel": {"layout": "huge"}})], steps=[["menu"]])
    assert bad["view"]["className"] == "panel"


@needs_node
def test_menu_reopens_after_the_page_removed_the_panel():
    [result] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["drop"], ["menu"]])
    assert result["view"] is not None and result["panel"]["twitter"] == "twitter:xitter"
    [twice] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["menu"]])
    assert len([k for k in twice["panel"] if k == "twitter"]) == 1 and twice["view"] is not None


# ------------------------------------- own instances, backups, exceptions, pause

SAVE = ["click", "Save & reload"]
HOUR = 60 * 60 * 1000


@needs_node
def test_own_instance_takes_the_place_of_the_alternative():
    def on(url: str) -> dict:
        return {"instances": {p: {"url": url, "on": True} for p in load_experimental()["instances"]}}

    results = run_all_in_one([
        ([], "https://x.com/nasa/status/1", [], on("https://nitter.example.org/")),
        ([], "https://www.reddit.com/r/python/", [], on("home.example.org/redlib")),
        (["youtube"], "https://youtu.be/dQw4w9WgXcQ?t=9", [], on("http://192.168.1.5:3000")),
        ([], "https://nasa.tumblr.com/post/12/x", [], on("https://pb.example.org")),
        # Switched off, or not an address: the site's usual choice applies.
        ([], "https://x.com/nasa", [], {"instances": {"twitter": {"url": "https://nitter.example.org", "on": False}}}),
        ([], "https://x.com/nasa", [], on("javascript:alert(1)")),
        ([], "https://x.com/nasa", [], on("https://a.example/$1")),
    ])
    assert [r["target"] for r in results] == [
        "https://nitter.example.org/nasa/status/1",
        "https://home.example.org/redlib/r/python/",
        "http://192.168.1.5:3000/watch?v=dQw4w9WgXcQ&t=9",
        "https://pb.example.org/nasa/12/x",
        "https://xitter.cf/nasa", "https://xitter.cf/nasa", "https://xitter.cf/nasa",
    ]


@needs_node
def test_panel_saves_an_own_instance_only_with_an_address():
    pick = [["menu"], ["pick", "twitter", "twitter:own"]]
    [missing] = run_all_in_one([([], "https://x.com/home")], steps=[*pick, SAVE])
    assert not missing["reloaded"] and "instances" not in missing["gm"]
    [saved] = run_all_in_one([([], "https://x.com/home")], steps=[*pick, ["write", "instance-twitter", "nitter.example.org"], SAVE])
    assert saved["reloaded"] and saved["gm"]["instances"] == {"twitter": {"url": "nitter.example.org", "on": True}}
    [back] = run_all_in_one([([], "https://x.com/home", [], saved["gm"])], steps=[["menu"], ["pick", "twitter", "twitter:xitter"], SAVE])
    assert back["gm"]["instances"]["twitter"]["on"] is False and back["disabled"] == []


@needs_node
def test_backup_order_is_saved_and_used():
    steps = [["menu"], ["click", "up-fastside"], ["click", "up-fastside"], ["check", "backup-nitter-catsarch", False], SAVE]
    [saved] = run_all_in_one([([], "https://x.com/home")], steps=steps)
    assert saved["gm"]["order"] == {
        "twitter:xitter": {"order": ["fastside", "nitter-catsarch", "nitter-privacyredirect"], "off": ["nitter-catsarch"]}}
    import time

    down = {"reroute-web:health": {"https://xitter.cf": {"up": False, "at": int(time.time() * 1000)}}}
    moved = run_stay("https://x.com/nasa", [], name="all-in-one", saved={"order": saved["gm"]["order"], **down})
    assert moved["went"] == ["https://fastsi.de/shitter/nasa"]
    # Without a saved order, or with a damaged one, the configured order applies.
    for order in ({}, {"twitter:xitter": {"order": "x"}}, {"twitter:xitter": {"order": ["gone"], "off": []}}):
        assert run_stay("https://x.com/nasa", [], name="all-in-one", saved={"order": order, **down})["went"] == ["https://nitter.catsarch.com/nasa"]


@needs_node
@pytest.mark.parametrize(("line", "url", "kept"), [
    ("x.com/nasa", "https://x.com/NASA/status/1", True),
    ("x.com/nasa", "https://twitter.com/nasa", True),
    ("x.com/nasa", "https://x.com/nasahistory", False),
    ("https://www.reddit.com/r/python/?a=1", "https://reddit.com/r/python/comments/abc/x/", True),
    ("reddit.com/r/python", "https://www.reddit.com/r/django/", False),
    ("reddit.com", "https://www.reddit.com/r/django/", True),
    ("instagram.com/*/", "https://www.instagram.com/nasa/", True),
    ("dit.com", "https://www.reddit.com/r/django/", False),
    ("not an address", "https://x.com/nasa", False),
])
def test_exceptions_are_never_redirected(line, url, kept):
    [result] = run_all_in_one([([], url, [], {"exceptions": [line]})])
    assert (result["target"] == url) is kept


@needs_node
def test_panel_saves_exceptions_and_refuses_what_is_not_an_address():
    steps = [["menu"], ["write", "exceptions", "x.com/nasa\n\n reddit.com/r/python "], SAVE]
    [saved] = run_all_in_one([([], "https://x.com/home")], steps=steps)
    assert saved["reloaded"] and saved["gm"]["exceptions"] == ["x.com/nasa", "reddit.com/r/python"]
    [bad] = run_all_in_one([([], "https://x.com/home")], steps=[["menu"], ["write", "exceptions", "nasa"], SAVE])
    assert not bad["reloaded"] and "exceptions" not in bad["gm"]
    [page] = run_all_in_one([([], "https://xitter.cf/nasa?x=1")], steps=[["menu"], ["click", "except-page"], SAVE])
    assert page["gm"]["exceptions"] == ["x.com/nasa"]


@needs_node
def test_pause_stops_redirects_until_it_ends():
    import time

    now = int(time.time() * 1000)
    active, ended = run_all_in_one([
        ([], "https://x.com/nasa", [], {"paused": now + HOUR}), ([], "https://x.com/nasa", [], {"paused": now - 1})])
    assert active["target"] == "https://x.com/nasa" and active["menu"][-1] == "Resume redirects"
    assert ended["target"] == "https://xitter.cf/nasa" and ended["menu"] == MENU
    [paused] = run_all_in_one([([], "https://x.com/home")], steps=[["command", PAUSE]])
    assert now + HOUR <= paused["gm"]["paused"] <= now + HOUR + 60_000
    [resumed] = run_all_in_one([([], "https://x.com/nasa", [], {"paused": now + HOUR})], steps=[["menu"], ["click", "resume"]])
    assert resumed["gm"]["paused"] == 0 and resumed["reloaded"]


@needs_node
@pytest.mark.parametrize(("page", "original"), [
    ("https://xitter.cf/nasa/status/1", "https://x.com/nasa/status/1"),
    ("https://imginn.com/p/AbC/", "https://instagram.com/p/AbC/"),
    ("https://old.reddit.com/r/python/", "https://reddit.com/r/python/"),
    # Not worked out from the address: the tab stays where it is.
    ("https://exporttok.com/tiktok/account/nasa", "https://exporttok.com/tiktok/account/nasa"),
])
def test_open_original_once(page, original):
    [result] = run_all_in_one([([], page)], steps=[["command", "Open original once"]])
    assert result["target"] == original
    if original != page:
        assert result["gm"]["reroute-web:keep"]["url"] == result["target"]


def test_own_instances_come_from_config():
    from scripts.generate_filters import settings_platforms

    rows = settings_platforms(next(f for f in load_config()["filters"] if f["name"] == "all-in-one"))
    assert {r["id"] for r in rows if r["instance"]} == set(load_experimental()["instances"])
