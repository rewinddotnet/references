# Develop, create and configure: 2014 theme search log (window April 1 – June 30, 2014)

Searched November 5, 2026. CDX template, unless stated:
`http://web.archive.org/cdx/search/cdx?url=<url>&matchType=prefix&from=20140101&to=20140630&collapse=urlkey`
(CDX folds `www.` and case). YouTube searches used yt-dlp `ytsearchN:` with
`--dateafter/--datebefore` on upload date; each candidate was checked from its
storyboard or a contact sheet of the downloaded stream before any frame was kept.

## Found this round

| Page | Folder | Date | Label |
| --- | --- | --- | --- |
| Develop (Places list, Studio box) | `../configure-place/2014A-thumbnails-video/` | April 18, 2014 | observed (in window) |
| Develop (Places list) + Create Developer Product | `2014E-developer-products-video/` | May 25, 2014 | observed (in window) |
| Develop > Decals + inline Create a Decal | `2014F-create-decal-video/` | June 9, 2014 | observed (in window), 360p |
| Configure Place > Thumbnails, owner place page | `../configure-place/2014A-thumbnails-video/` | April 18, 2014 | observed (in window) |
| Configure Game (universes/configure), Develop > Games, Developer Products list | `../configure-place/2014C-configure-game-video/` | March 2 and 4, 2014 | observed (named older donor) |
| Configure Decal (/My/Item.aspx) | `2014G-configure-decal-video/` | July 28, 2014 | observed (named newer donor) |

## Wayback: every signed-in creator URL redirects

- `roblox.com/my/*` (wildcard, 20140101–20140630, collapse=urlkey): 3,920 rows; under `/My/`
  every page is 302 except `/My/Sets.aspx` and `/My/Share/PleaseUpgradeMe.aspx`. Counted:
  ContentBuilder.aspx 900×302, Item.aspx 899×302, NewBadge.aspx 898×302, NewUserAd.aspx 897×302,
  Groups.aspx 60×302, NewMessage.aspx 37×302, Messages(.aspx) 302, Character.aspx 302,
  Stuff.aspx 302, Money.aspx 302, Account(.aspx) 302, CreateGroup.aspx 302, GroupAdmin.aspx 302.
- Same wildcard for 2013 (20130101–20131231, `filter=statuscode:200`): only Sets.aspx,
  Share pages, AccountUpgrades/Confirmation.aspx and three stub responses under 600 bytes.
- `roblox.com/develop`: 11 captures, every one 302 (`?View=2/3/9/11/12/13/24`, `?Page=ads`,
  `?Page=Universes`, `/developer-exchange` on 20140304).
- `roblox.com/build/`: `/Build/Default.aspx` and `/build/new` 301; `/build/upload` 302 (May 6, June 18, June 23).
- `roblox.com/places/`: `/places/<id>/update` 352×302; `/places/create` 302;
  `/places/<id>/stats` 719×302 and 32×200, all 200s dated 20140129–20140201
  (the period already preserved in `../developer-stats/2014J/`); API endpoints only otherwise.
- `roblox.com/universes/`: `/universes/configure` 726×302 and 18×200, the 200s all 275–279-byte
  responses from 20140121 (not pages).
- `roblox.com/gamepass`, `roblox.com/game-pass`: place and item pages only.
- `roblox.com/userads/`: redirect endpoints and three 200 ad-frame URLs, no create page.
- `roblox.com/develop/library`, `roblox.com/library`: no capture in the range. Outside it, the
  earliest `/develop/library` capture is 20140827172634 (302), so the Library page is not
  attested inside the window; free models and decals were catalog categories then.
- `roblox.com/studio`: place and item pages only. `roblox.com/install/`: download.aspx 301,
  setup.ashx, unsupported.aspx 500. `roblox.com/download`: `/Download` 200 of 493 bytes
  (20140123, a stub), item pages.
- `m.roblox.com/` and `web.roblox.com/` (whole hosts, collapse=urlkey): mobile pages and redirects only.

## No source

- **Create a Badge** (`/My/NewBadge.aspx`): Wayback above (898×302). YouTube: "roblox how to make a
  badge", "roblox how to make a badge 2014", "roblox how to make a badge for your place",
  "roblox badge tutorial 2014", "roblox create badge 2014", "roblox how to make a badge 2014 tutorial"
  (uploads 20140201–20140731): only badge-earning gameplay videos (sz3IQV-jIXg, SE80tlAJ1ZI,
  I1a3Ndkd9W0, qNcmfSuK2Uc, July 2014) and -Se9YOA5TDo (June 13, an email exploit). The
  Configure Place owner menu in `../configure-place/2014A-thumbnails-video/sR2800_6hWk-stream-206.png`
  shows the "Create a Badge for this Place" link that opens it.
- **Item configuration before July 2014** (`/My/Item.aspx`): Wayback above (899×302). YouTube:
  "roblox how to configure an item", "roblox how to sell models 2014", "roblox how to sell a shirt
  2014", "roblox how to make a model free 2014", "roblox how to sell a place". Checked and rejected:
  7JGpqhxWKMs (March 11; a phone filming Studio), D5YyLt7TB8M (May 14; Studio only),
  PGynblRUe_I (May 4; T-shirt upload, no configure page; already in `2014M-tshirt-video/`).
  Kept: y4pt9rand0Q (July 28) as `2014G-configure-decal-video/`.
- **Developer Exchange** (`/develop/developer-exchange`): 302 on 20140304; no April–June recording
  found ("roblox developer exchange 2014" returned only a Maker Faire interview). The November 10,
  2014 donor in `2014N-developer-exchange-video/` stays the nearest.
- **Developer Stats**: no in-window 200; the February 1, 2014 donor in `../developer-stats/2014J/`
  stays. The Hamblox file `https://archive.hamblo.xyz/Unsorted/random%20pages/2014%20stats.html`
  (place 136686615, chart dates January 27 – February 1, 2014) is the same period and was not added.
- **Create Place** (`/places/create`): one 302. Videos: "roblox how to make a place 2014" returned
  event trailers only. The December 21, 2014 donor in `2014D-place-create/` is newer; no older one found.
- **Studio / download pages** (`clients`, `create-studio`): no in-window HTML; `/install/download.aspx`
  301 and `/Download` a 493-byte stub. The April 14, 2014 "A Robloxian's guide to installing Roblox
  Studio 2014" (9QoF7nZUJqc) is already preserved in `../runtime/bootstrapper-2014/`.
- **Hamblox archive** (`https://archive.hamblo.xyz/Unsorted/2014%20cache/june/` file list, and
  `/Unsorted/random%20pages/`): no develop, configure or create page. `random pages/configure/`
  is a labelled modern recreation ("ConfigurePlace Thumbnail Recreation.html").
- **archive.org items** (advancedsearch: "roblox AND 2014", "roblox website", "roblox html",
  "roblox site backup", "roblox web archive 2014", "roblox 2014 website"): client builds,
  APKs and gameplay videos only; no site captures.

## Second round (November 14, 2026)

Second round, searched November 14, 2026, for the pages the 2014 theme still
borrowed. Sources and queries:

- Wayback CDX, status 200 only, 2012 through November 30, 2014
  (`url=<url>&matchType=prefix&from=2012&to=20141130&filter=statuscode:200&collapse=urlkey`),
  for `roblox.com/forum/addpost.aspx`, `forum.roblox.com/forum/addpost.aspx`,
  `roblox.com/forum/user/myforums.aspx`, `forum.roblox.com/forum/user/`,
  `roblox.com/my/newbadge.aspx`, `roblox.com/my/item.aspx`,
  `roblox.com/my/contentbuilder.aspx`, `roblox.com/develop`, `roblox.com/build`,
  `roblox.com/places/create`, `roblox.com/groups/audit.aspx`,
  `roblox.com/develop/developer-exchange`, `roblox.com/upgrades/devex`,
  `roblox.com/my/places.aspx`, `m.roblox.com/forum`: no 200 for any of these
  pages. The only hits were place and item pages whose names start with
  "Build"/"Develop" and `/develop` 20140122072937, a 491-byte stub.
- archive.ph listings (`archive.ph/www.roblox.com/My/*`, `/Forum/*`,
  `/develop*`): every request answered with a CAPTCHA page; not solved, so
  archive.ph stays unsearched for these addresses.
- Hamblox (`https://archive.hamblo.xyz/Unsorted/2014%20cache/`): `june/` is a
  browser cache (1,497 files); its 15 `page___*_m.css` bundles and other
  stylesheets were fetched and searched for develop, build, AddPost,
  MyForums, stats, badge, ContentBuilder, configure, audit and exchange
  selectors: only the badges page, place page (`BuildPage`) and profile
  bundles matched. `november/` holds CDN host folders and two profile pages.
- YouTube (yt-dlp `ytsearch25:`, upload dates read per video, 2012-2015 kept):
  "how to make a badge for ur roblox game easy 2014", "roblox how to make a
  badge 2013", "roblox badge tutorial 2013", "roblox how to create a badge for
  your game 2014", "roblox newbadge", "roblox how to make a forum post 2014",
  "roblox how to post on the forums", "roblox forum post tutorial 2013",
  "roblox my forums", "roblox forum tracked threads", "roblox developer stats
  2014", "roblox place stats 2014", "roblox developer exchange 2014
  tutorial", "roblox devex 2014", "roblox how to cash out robux 2014",
  "roblox group audit log", "roblox how to configure a model 2014", "roblox
  how to sell a model 2014", "roblox how to make a model for sale 2014",
  "roblox how to make a place 2014 tutorial", "roblox how to create a new
  place 2014", "roblox build new place 2014", "roblox develop page 2014",
  "roblox develop tab tutorial", "roblox how to upload a shirt 2014", "roblox
  how to make a gamepass 2014", "roblox how to make clothes 2014", "roblox
  how to sell a shirt 2014", "roblox how to make a decal 2014", "roblox how
  to upload audio 2014", "roblox how to reply on forums", "roblox forum reply
  2014". Contact sheets checked: B9OWouiRFu0 (June 6, 2014, kept as
  `../develop/2014F-getting-started-video/`), 20PD6FwDZnc (July 6, 2014,
  kept as `../forums/2014L-editor-video/`), IRHbbNXRRkA (April 24, 2013;
  Develop and Studio only, no NewBadge page), ZZa2gJ22I7o (May 12, 2014;
  shirt upload and Character only), sEZChKHCYCs (April 29, 2014; image
  editor, a Develop decal list at the end), JC1NIpZYKXs (May 29, 2014;
  Create a Shirt only), GMZysSXQmK8 (June 17, 2014; an in-game skit),
  8OybHIuEGrw (April 21, 2014; Character, Create Pants, an item page and
  Inventory), IHLxc0hCzjs (June 15, 2014; Develop Places, whose low-resolution
  frames also show the Created by: filter, and Create a Decal) and
  LlBhTT_HgKw (April 2, 2014; Home, a game and an image editor).
  25f0zM7aqjs (April 20, 2014, "how to post the perfect forum response") and
  NiK6c4RvW-I (February 15, 2014, selling T-shirts) would not download
  (no stream offered); they remain unchecked.

Results for this log's pages:

- **Create a Badge**: still no source before December 31, 2014
  (MqH_ChM25Cg, "how to make a badge for ur roblox game easy 2014 PART 1", is
  a December 31, 2014 upload, inside the 2015 window, not a 2014 donor).
- **Item configuration**: no April-June 2014 source; July 28, 2014's
  recording (`2014G-configure-decal-video/`) stays the nearest. Its saved
  notice reads "Your changes to the item have been saved. (9:30:48 AM)"
  (329 s); the 2014 theme now draws that line.
- **Developer Exchange**: no 2014 recording before November 10, 2014
  (`2014N-developer-exchange-video/`); "devex" searches return the unrelated
  Devex career site.
- **Developer Stats**: no 2014 page after February 1, 2014
  (`../developer-stats/2014J/`); the 2014 theme now draws that page, the
  nearest earlier donor of the same generation.
- **Create Place**: no source before December 21, 2014.
- **Develop Places**: June 6, 2014 (`2014F-getting-started-video/`, 400 s)
  shows the Created by: filter and Show Active Only, which the 2014 theme
  now draws.

## Third round (November 15, 2026)

For every page the 2014 theme still borrows (create-badge, create-place,
develop-library, group-audit, report, the reset-password pieces and the
two-step challenge). CDX folds `www.`, the scheme and case into one urlkey,
so each query below covers the http/https, www/no-www and `.aspx` case
variants.

- Wayback CDX, prefix, 2012 through November 30, 2014, `collapse=urlkey`
  (rows read for a status of 200): `roblox.com/abusereport` and
  `roblox.com/AbuseReport/` (200-row cap: every row a 302, the in-window ones
  `AbuseReport/Asset.aspx` April 28 and May 2, 2014); `roblox.com/login/twostep`,
  `roblox.com/login/twostepverification`, `roblox.com/my/twostep`,
  `roblox.com/my/groupaudit`: no captures; `roblox.com/develop/library`
  (30 rows, no 200); `roblox.com/library/` (only 2012 and October 2014 item
  pages named Library-...); `roblox.com/places/create` (a June 7, 2013 302
  and an October 2014 developer-product 302); `roblox.com/my/newbadge.aspx`
  (200-row cap, every row a 302, April-May 2014 ones included);
  `roblox.com/groups/audit` (9 rows, all 302, 2012-2014).
  `m.roblox.com/my`: one row, a January 19, 2013 `/my-groups` 302;
  `m.roblox.com/abusereport`: no captures.
- YouTube (yt-dlp `ytsearch25:` with
  `--dateafter 20140401 --datebefore 20140630`, upload dates as YouTube
  reports them): "roblox trading 2014", "roblox my profile 2014", "roblox
  home page 2014", "roblox inventory 2014", "roblox private message 2014",
  "roblox report abuse 2014", "roblox how to make a badge", "roblox group
  audit", "roblox forgot password 2014", "roblox library free models 2014",
  "roblox create new place 2014", "roblox how to report someone". In-window
  hits: gameplay, trailers and password scams, none showing a borrowed page.
  Checked by their hq1-hq3 thumbnails: wBP27S_dmSM (June 9, 2014, "hacker
  report", also its storyboard), Nt-3VLjQlTc (June 21), HQAT6Q4y45M (May 10)
  and J6Je0X4PKdo (May 26): in-game footage only. OdSZ2SNVZfw (May 6, 2014,
  "How to use Trade currency") is the Money page the May 3, 2014 recording
  already covers (`../money/2014E-trade-currency-video/`).
- archive.ph was not retried: the November 14 round met a CAPTCHA on every
  listing, which this project does not solve.

Result: no new source for any borrowed page; borrowed-pages.md is unchanged
for them.

## Task-phrased footage pass (November 15, 2026)

YouTube's results page with `after:2013-01-01 before:2014-10-31` in the query (the 2014 pages'
generation and the donors before it), upload dates from each watch page. 23 queries: how to make a
badge roblox; how to make a badge for your place roblox; roblox new badge tutorial; how to create a new
place roblox; how to make a second place roblox; how to report someone roblox; roblox report abuse; how
to reset your password roblox; forgot password roblox; roblox two step verification (2 hits); roblox
group audit log; how to claim a group roblox; how to claim ownership of a group roblox; roblox profile
tour; my roblox profile; roblox sent messages; how to see sent messages roblox; how to find free models
roblox; roblox models catalog; como hacer una insignia roblox; como recuperar mi cuenta de roblox; como
criar um lugar no roblox; roblox how to get your account back.

- **Own profile, lower half**: xdnUvUKC1Sc (April 27, 2014, in window) shows the owner's place gear
  button, Play/Build/Edit, Manage My Places, My Friends' Edit and the owner's seven statistics
  (`../profiles/manifest.json#2014A-own-profile-video`). Manage My Places is now drawn; the gear
  menu's items stay on the November 2014 donor.
- **Password reset**: the emailed link's page now follows July and August 2015 recordings of the same
  generation (`../password-reset/manifest.json#2015G-reset-video`). z5ml_YBJTwU (March 8, 2014):
  an email to ROBLOX support only.
- **Create Place**: 9ds0fzQSMhQ (February 1, 2014): Studio's start page only.
- **Report Abuse**: zoeFX3-OrWk (December 21, 2013) and ZN2Rla8thOs (October 27, 2013): the in-game
  dialog only.
- **Create Badge**: Vq8kTvjnzWI (September 9, 2013): a script tutorial.
- **Library**: eGZ2WzTPXjo (October 8, 2014) dates Develop's Library to October 2014; before it,
  models, decals and audio were Catalog categories.
- Two-step, the group audit log, Claim Ownership and a sender's view of a sent message: nothing found
  (FGRNWy2fmgo, February 23, 2013, and xlO9bBYFrwY, April 1, 2013, "send a message to yourself", are
  unopened candidates for the last).
