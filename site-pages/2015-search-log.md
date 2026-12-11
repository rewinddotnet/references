# 2015 register gaps: search log (window December 1, 2014 – February 28, 2015)

Searched November 14, 2026, for the surfaces `2015-visual-baseline.json` lists as
partial, archive-gap or donor-backed. CDX template, unless stated:
`https://web.archive.org/cdx/search/cdx?url=<url>&matchType=prefix&from=<from>&to=<to>&fl=timestamp,original,statuscode,length`
(CDX folds `www.` and case). Raw captures were read as `id_`. The Wayback Machine
answered "Temporarily Offline" to several requests that day; every query below was
retried until it answered. Common Crawl's index (`CC-MAIN-2015-11`) answered 504 to a
wildcard item query and was not used.

## Found

| Surface | Source | Label |
| --- | --- | --- |
| Populated Clan pane (`groupClan`) | `../groups/2015F/group-20150228005640.source.html`, already preserved: Sky Warriors Clan, 19 clan members, twelve cards with `OnlineStatus online/offline` spans and the Clans.js FooterPager (Page 1 of 2). Signed out. | observed (in window), February 28, 2015 |
| Sold-out Limited Unique buy box (`catalogLimitedUniqueSoldOut`) | `../catalog-item/limited-unique-stock/hooded-frostlord-20150104191324.source.html`, already preserved. Signed out. | observed (in window), January 4, 2015 |
| `/images/online.png` and `/images/offline.png` as served in the window | `../develop/manifest.json` (captures 20150227183307 and 20150228053520) and `../contests/manifest.json` (20150205024328): 9×9 icons, byte-identical to `static/2015/media/online.png` and `offline.png`. The 2015 stylesheets and the group member list drew the 7×7 2010 copies (`*.2010-07-01.png`). | observed (in window) |

## No source: a Limited Unique on primary sale (the Remaining counter)

`../catalog-item/manifest.json#limited-unique-stock` keeps the December 1, 2013 donor for the
counter. Limited Uniques released near the window, from the February 26, 2015 Collectibles
listing (`../catalog/2015F/collectibles-full.source.html`), CDX 20141101–20150331,
`filter=statuscode:200`, earliest capture read for `LimitedEditionRemaining`:

- `Blizzard-Beast-Mode-item?id=209995252`: 8 captures from 20150203005712; read 20150203005712: sold out (5000 Sold, 424 private sellers).
- `President-Doge-item?id=215724072`: 6 from 20150218034956; read: sold out.
- `Phoenix-Winged-Knight-Helmet-item?id=204490997`: 4 from 20150120044716; read: sold out.
- `Winter-Conjurer-item?id=193811031`: 5 from 20141229215605; read: sold out.
- `Blue-Swag-Shades-item?id=192557792`: 4 from 20141229005024; read: sold out.
- `Merelys-Green-Sparkle-Time-Hoverboard-item?id=215392741`: 9 from 20150222110525; read: sold out.
- `Shocked-Retro-Robot-Head-item?id=218674480`: 7 from 20150222063540; read: sold out.

Every earliest capture already shows `Sold_Limited` and private sales; none has the counter.

## No source: the game page's Running Games list response (`runningGamesList`)

- The February 28, 2015 game page (`../game-detail/2015F/game-pizza-20150228101148.source.html`)
  loads the list through an ASP.NET UpdatePanel postback (`RunningGamesList$LoadGamesButton`,
  `RunningGamesList_RunningGamesUpdatePanel`); a crawler never posts it.
- CDX `www.roblox.com/games/getgameinstances` 20141101–20150430: no captures.

## No source: forum board pages after the first (`forumNavigationControls`)

- The February 28, 2015 board (`../forums/2015F/forum-board-20150228005508.source.html`) pages with
  `javascript:__doPostBack('…$Pager$Page1','')` links, and the reader's Previous Thread / Next
  Thread are postbacks too, so no later page has its own address to capture.
- CDX `www.roblox.com/Forum/ShowForum.aspx` with `filter=original:.*PageIndex.*`, 20141201–20150228:
  no captures.

## No source: the Library page (`libraryUpperControls`)

- CDX `www.roblox.com/develop/library` 20141101–20150331: 31 rows, all 302 except
  20150213035421 (`?CatalogContext=2&Category=6&Keyword=gun`, 200, 554 bytes), which is a
  commented-out `window.location.replace` stub with an empty body.
- CDX `www.roblox.com/library` 20141101–20150331: place and item pages whose names start with Library only.

## No source: the Buy ROBUX page (`buyRobux` bounded donor)

- CDX `www.roblox.com/upgrades/robux` 20141001–20150630: 200s on 20141013, 20141017, 20150418 and
  20150629 only; in the window, 20150207101457 is a 302. `/upgrades/robux.aspx` is a 301 on 20150207.
- CDX `m.roblox.com/upgrades` 20141101–20150331: no captures. `www.roblox.com/robux`: place and item pages only.

## Earlier help article capture (`helpArticle` bounded donor)

- CDX `en.help.roblox.com/hc/en-us/articles/204473560` (to 20151231): the earliest 200 is
  20150427161610 (April 27, 2015), two months before the served June 29, 2015 donor; the slugged
  `…-How-to-Install-and-Play-ROBLOX-Using-Google-Chrome` form is a 301 on 20150407 and a 200 on
  20150427195625. Not adopted here: the help pages are in another round's scope.

## Community archive

- `https://archive.hamblo.xyz/Unsorted/`: `2014 cache/november/web.roblox.com/` holds only
  `friends.aspx`, `User.aspx` and home assets (already used); `2015L cache/` is December 2015;
  `random pages/GroupAdmin.aspx/` and `random pages/configure/` are labelled modern recreations
  (2024–2025 file dates), not captures.

## Second pass, November 15, 2026

Same CDX template; `filter=` and `collapse=urlkey` noted where used.

### Found

| Surface | Source | Label |
| --- | --- | --- |
| Error page for statuses other than 404 (`notFoundAndErrorStates`) | `../error-pages/2015F/sources/error-20150212022510.html`: a real HTTP 400, generic image, "Unexpected error with your request" / "Please try again after a few moments." Signed out. | observed (in window), February 12, 2015 |
| 403 error page (`errorAccessDenied` bounded donor) | `../error-pages/2015F/sources/error-20130613223133.html`: a real HTTP 403 with the same generic body. Signed out. | observed (named donor, June 13, 2013) |
| Populated forum search panel (`forumPopulatedSearchPanel`) | Already compiled from `../forums/2015F/search-2026-10-07/sources/search-20150118.html` (January 18, 2015); the register still listed the July 24, 2015 donor and is corrected. A second in-window-adjacent copy of the same address, 20141126115136 (November 26, 2014, 75,328 bytes, 25 `forum-table-row` rows), was read and not preserved. | observed (in window), January 18, 2015 |
| Main bundle for My Account (`settings`) | `main___7634deb09c3bdd97711664ae7c70ca3a_m.css`, February 27, 2015, already preserved as `../forums/2015F/forum-thread-style-0.source.css`; replaces the July 1, 2015 main bundle in `static/2015/settings.css`. | observed (in window) |

### No source: a 403 error page in the window

- CDX `www.roblox.com/RobloxDefaultErrorPage.aspx`, 20141101–20150331, no filter: every `code=` value
  in the window is 404 (432 rows), 400 (2), 500 (2) or empty (3); no 403.
- Same URL, 2010 to 20151012, `filter=statuscode:403` and `filter=original:.*code=403.*`: one row,
  20130613223133. The next 403 is 20151013045241 (`robloxdefaulterrorpage.aspx?code=403`), which reads
  "Access Denied" / "Sorry, you don't have permission to view this page!" with a new image.

### No source: signed-in pages in the window (settings, inventory, money, messages, group admin, trade)

CDX 201412–201502, `filter=statuscode:200&collapse=urlkey`, prefix:

- `www.roblox.com/My/Account.aspx`, `www.roblox.com/my/account`, `www.roblox.com/My/Stuff.aspx`,
  `www.roblox.com/My/Money.aspx`, `www.roblox.com/My/Messages`, `www.roblox.com/messages`,
  `www.roblox.com/My/GroupAdmin.aspx`, `www.roblox.com/My/Trade`: no status-200 captures.
- `www.roblox.com/My/` (folds to `my`): 125 rows, all item and place pages whose names begin with "My".
- `www.roblox.com/Trade/`: item and place pages, and `Trade/InventoryHandler.ashx?` (20150112070835,
  200, 313 bytes, an empty handler response).
- `m.roblox.com/My`, `m.roblox.com/Messages`, `m.roblox.com/Trade`: none. `m.roblox.com/Account`: only
  `Account/FullfillConstraint` (20150219064223), the mobile site-offline password page.

### No closer donor: /Download (`download` reconstruction donor)

- CDX exact `www.roblox.com/Download`, 20140601–20150630, no filter: every https capture is a 491–496-byte
  redirect; the only bodies are http 20140904155447, 20140907201734 (`/download`), 20140909102707 (the
  September 9, 2014 donor) and 20150423141228, the later protocol-handler generation. Between September 9,
  2014 and April 23, 2015 every row is a redirect or has no status.
- `www.roblox.com/install/download.aspx`, same range: 301s and statusless rows only.
- `www.roblox.com/download/thankyou`: first captured 20150307161346 (March 7, 2015), the later generation's
  thank-you page.

### Help article (`helpArticle` bounded donor)

- The earliest capture, 20150427161610 (April 27, 2015), opens "With the recent changes to Chrome's browser
  for versions 42 and beyond": the article was written for the April 2015 Chrome change, so no in-window copy
  can exist. Its Zendesk theme stylesheet (`style-50c3aa…`) differs from the June 29 donor's (`style-df82ac…`)
  and from the March 14, 2015 help home's (`style-caf7bf…`); the frame was left on the June donor.

### No source: My Forums and the composer (`forumMy`, `forumEditor`)

- CDX 201410–201504, `filter=!statuscode:30.&collapse=urlkey`, prefix: `www.roblox.com/Forum/User/MyForums.aspx`,
  `www.roblox.com/Forum/AddPost.aspx`, `www.roblox.com/Forum/User`: no rows other than redirects.

### No source: the password reset target page (`passwordResetTokenAndErrors`)

- CDX 2014–2016, `collapse=urlkey`, prefix: `www.roblox.com/Login/ResetPassword` (only
  `ResetPasswordRequest.aspx`, already preserved), `www.roblox.com/Login/PasswordReset`,
  `www.roblox.com/Account/ResetPassword`, `www.roblox.com/login/reset-password`,
  `www.roblox.com/Login/ForgotUsername`: no other rows. Exact `Login/ResetPassword.aspx` and
  `Login/ResetPasswordConfirm.aspx`, 20140601–20150630: none.

## Footage pass, November 15, 2026

YouTube search through yt-dlp 2026.10.26 (`ytsearch25:<query> after:2014-11-25 before:2015-03-10`), each
hit's upload date read from its watch page; 28 queries, 588 videos dated, 513 inside December 1, 2014 –
February 28, 2015. Queries: how to trade on roblox; roblox trade request; how to change your roblox
password; roblox account settings; how to change roblox username; roblox my inventory; roblox
transactions; how to check robux; roblox send message; how to rank people roblox group; roblox group
admin; roblox my forums; roblox forum post; roblox forgot password; roblox developer exchange; roblox
devex; how to make a group on roblox; roblox group shout; how to promote someone roblox group; roblox
group payout; how to send a private message on roblox; roblox inbox; how to reset roblox password;
roblox forum reply; roblox cash out robux; roblox how to sell limited; roblox my stuff; roblox change
email. Videos already cited in `references/` were skipped. A video was opened only when its title
named a site page; contact sheets were read at 4–20 s intervals.

### Found

| Surface | Source | Label |
| --- | --- | --- |
| Trade Currency, empty R$ Positions pager and spread (`authenticatedMoney`) | `../money/manifest.json#2014D-trade-currency-video` (B8UVeVwHmqI, December 23, 2014, signed-in free account). | observed (in window) |

### Opened, nothing new for these surfaces

- JqsZF0aXmtE (December 10, 2014, trade currency tutorial, 360p): Trade Currency dialog with the Tickets
  select beside the input; B8UVeVwHmqI (December 23) wraps it below the input, as Rewind does, so the
  wrap depends on the viewport and nothing was changed.
- 8WaTqDvjo3E (January 31, 2015, "Inventory Tour") and UxoPaaVTIGs (December 8, 2014, "My Roblox
  Inventory"): both tour the Character page, not My Inventory.
- 7mmAp-mSLyI (December 21, 2014, "Endorsed Assets"): the blog post and Studio's toolbox, not the Library.
- NpJIgcXM1MU (February 19, 2015, "So ROBLOX Fixed The Forum Search Engine"): two zoomed crops of the
  search form, then a meme; no results panel.
- 2ZNCFB3qdKA (December 19, 2014, "Password reset link doesn't expire"): another site's reset flow.
- qWBuKWNlun8 (February 16, 2015, "ROBLOX Group! {Voters Tutorial}"): in game only.
- QAb8CU2qZA0 (January 4, 2015, "roblox my stuff on roblox"): the Character page's wardrobe, not My Inventory.

### No footage found

Group Admin, Messages compose, My Forums and the composer, Password reset, DevEx and the
Trade window composer: no in-window video with one of these in its title outside those already cited
(the January 30, 2015 Trade window recording 2Y2VpdDCGto, the January 10, 2015 messages tutorial
XDT4fERH870, the February 21, 2015 forum post video 4qKNwJJ-LT0 and the January 8 and 31, 2015 group
videos jZCD5fU4Elk and N-GlZmlKYHI were already preserved). A video not showing a page is not evidence
that the page lacked anything.

## Settings task searches, November 16, 2026

Twenty-three task-phrased queries (how to change username, password, email, privacy, chat, PIN,
blurb, gender, birthday, inventory privacy; misspellings, "tutorial", "2014", "new", Spanish),
each in the 2014, 2015 and 2013 windows, are logged with their hit counts in
`../settings/footage-search-log.md`. In the 2015 window they found only recordings already cited
(December 4 and 9, 2014, January 25 and February 2015); `ZAG9yEZIPjk` would not open without
signing in. No in-window video opens the Change Username form; the October 2013 and March 2014
recordings of that form are the same generation (`../settings/manifest.json#2013-2014-username-videos`).

## Task-phrased footage pass, November 15, 2026

YouTube's own results page (`https://www.youtube.com/results?search_query=<q>`, `ytInitialData`
parsed, about 20 hits a query) with its `after:`/`before:` operators in the query, each candidate's
upload date read from its watch page (`uploadDate`). Queries were phrased as the task a player
wanted to do. Screening: storyboard sheets first, then frames from yt-dlp 2026.10.26 streams
(web_embedded client). Videos already cited in `references/` were skipped.

**Window `after:2014-11-15 before:2015-03-31`** (27 queries with hits, 529 hits, 471 videos): how to
rank people in a roblox group; how to give group funds roblox; how to ally a group roblox; how to make
a game pass roblox; how to make a developer product roblox; how to see your sales roblox; how to check
transactions roblox; how to trade roblox; how to send a trade roblox; how to get your password back
roblox; forgot password roblox; how to report someone roblox; how to make a place roblox; how to use
free models roblox; how to post on roblox forums; how to send a message on roblox; how to see who
visited your place roblox; roblox developer stats; how to make your game popular roblox 2015; roblox
scammer trade; i got hacked roblox; how to make roles in roblox group; how to pay group members robux;
how to make a group roblox 2015; how to enemy a group roblox; how to change group rank names roblox;
how to sell limiteds roblox. No hits: how to make a badge roblox; how to cash out robux devex; how to
give robux to friends roblox.

**Same-generation window `after:2014-07-01 before:2015-09-30`** (58 queries with hits, 1,133 hits,
895 videos): how to ally a group roblox; how to make allies roblox group; roblox group relationships;
roblox group payout; how to pay people in roblox group; how to give robux from group; roblox group
funds; how to make ranks in roblox group; how to promote someone in a roblox group; roblox group admin
tutorial; how to change group owner roblox; how to make a group shout roblox; how to accept join
requests roblox group; roblox group settings; how to make a badge roblox; how to make a badge for your
game roblox; how to create a developer product; how to configure a game pass roblox; how to sell game
pass roblox; how to update a game pass roblox; how to see your robux transactions; roblox my money
page; how to see what you bought on roblox; roblox summary robux earned; how to check sales roblox
shirts; how to send a message roblox; how to message someone on roblox; roblox private message
tutorial; forgot password roblox; how to reset password roblox; how to recover roblox account; how to
get your roblox account back; how to cash out robux; roblox devex tutorial; developer exchange roblox;
roblox developer stats; how to see your game stats roblox; roblox place visits stats; how to see how
many people played your game roblox; how to report someone on roblox; roblox report abuse; how to
report a game roblox; how to use free models roblox; how to find free models roblox website; roblox
library; how to find decals roblox; how to make a forum post roblox; roblox my forums; how to track a
thread roblox forums; roblox inventory tour; how to see your inventory roblox; how to delete items from
inventory roblox; how to configure place roblox; how to make your game public roblox; how to change
game thumbnail roblox; how to trade on roblox; how to counter a trade roblox; how to send trade request
roblox. No hits: how to enemy a group roblox, how to reply to messages roblox, how to devex, how to make
a new place roblox.

### Found

| Surface | Source | Label |
| --- | --- | --- |
| Emailed reset link's page and the Reset Password reply (`passwordResetTokenAndErrors`) | `../password-reset/manifest.json#2015G-reset-video`: JLIxf3MliaA (August 25, 2015) and dKZxIdc9DzQ (July 4, 2015), two account holders, signed out. Built in both themes. | observed (same generation, July 4 and August 25, 2015) |

### Screened, nothing new for these surfaces

- a1tmim9Et8U (December 22, 2014, "A Trade from Shedletsky?"): My Money's Trades tab and the Trade
  Request review behind a Notepad overlay; the January 30, 2015 recording already covers both.
- lVapPlVRv1M (November 27, 2014, "How To Start A Successful Group"): visitor and member group pages,
  an own profile and My Inventory; no Group Admin.
- DqAYLTlKsxQ (July 21, 2015) and DcwBGQ-RzgE (August 12, 2015): Group Admin's Payouts and the
  One-Time Payout dialog. Payouts arrived in a May 2015 beta (DevForum 14804,
  `../groups/manifest.json`), after the window's generation of Group Admin; not built.
- Hn0Q4QzfBwA (August 8, 2015): Group Admin Members with the rank select, which the November 2014
  recording already covers. NbkQi2GmXPE (May 26, 2015): a browser extension advert.
- 0V_hkNSiFmc (January 7, 2015): Create a Badge, as the February 9, 2015 recording already shows.
  xqMfII6rgUs (July 4, 2015): an image editor only.
- eGZ2WzTPXjo (October 8, 2014, "how to find the model, decal, audio & plugin catalog after update oct
  2014"): Develop > Library with the Models/Decals/Audio/Plugins rail, search and category select and
  Sort by: Relevance, the same shell as February 2, 2015's recording, and positive evidence that the
  Library replaced the Catalog's model categories in October 2014. DxpSL8AFfX4 (November 11, 2014):
  low-resolution storyboard only, not read.
- 63eV7qkSLmw (July 26, 2015, "How To Report Abuse On Roblox"): the in-game Report Abuse dialog
  (native CoreScripts), not the website page.
- Acu5YbvImBA (June 11, 2015): My Account (another round's scope). Z4iYBhMFTFQ (September 28, 2015):
  Studio only. zWXkQwUZ79Y, BxDK4xNXV-Y, 6nRU9YADeeo: no website page.

No new source for: inventory, money and transactions, the trade composer, messages compose, Group
Admin relationships, My Forums and the editor, DevEx, the error states, the running games list,
creator configuration, the Library's upper controls or Developer Stats.

## Roblonium script and stylesheet archive and Hamblox pages, November 16, 2026

`https://archive.roblonium.com/Web/JS.rar` (261 files) and `Web/2013CSS.rar` (215 files) hold
ROBLOX's own page scripts and stylesheets. Their timestamps are 2020 collection dates, so each file
was dated by matching it against the dated CSS, scripts and pages in `references/`: every archive
stylesheet's rules against every preserved stylesheet and `<style>` block (whitespace, comments,
zero units, colour shorthands and quotes normalized), every script's string literals against every
preserved script and page, and every file's SHA-256 against `references/`, `static/` and `runtime/`.
The archive mixes years from 2011 to after 2017. Used: `../trade/manifest.json#roblonium-trade-scripts`,
`../trade/manifest.json#hamblox-trade-window`, `../settings/manifest.json#roblonium-signup-validator`.

Byte-identical to served copies Rewind already holds (confirmed, nothing to change):
`js/My/AccountMVC.js` and `js/AddEmail.js` (`../settings/2014M`, June 20, 2014);
`js/Modules/Pages/Messages.js` (`../messages/2015L/messages-pages.source.js`); eight `CSS/RBX2/images`
files (the 2011 media in `static/*/media/*.2011-06-30.png`).

Checked against the gaps, no change:

| Archive file | Matches | Finding | Label |
| --- | --- | --- | --- |
| `CSS/Pages/Groups/Groups.css` | 175 of 179 rules in the February 28, 2015 group bundle (`../groups/2015F/group-style-1.source.css`) | An earlier revision: February adds positions to the carousel arrows and a float and font to `.GroupPlace`. Rewind already serves February's. Confirms the group page. | observed (same generation, before February 2015) |
| `CSS/Base/CSS/GroupRoleSetMembersPane.css` | 24 of 24 in the undated older `contests-style-0.css`; 18 in February 2015's group bundle | An older revision of the members pane February already has. Group Admin's own stylesheet stays unrecovered (`groupAdministration`). | observed (older revision) |
| `js/groups-exileuser.js` | `Roblox.ExileModal` with `#ExileModal` and simplemodal | February 28, 2015's group controller (`../groups/2015F/group-controller.source.js`) has the later `ExileModal` through GenericConfirmation that Rewind draws, with the clan sentence and delete-posts footer. Confirms the `Groups.aspx/ExileUserAndDeletePosts` call. | observed (older revision) |
| `CSS/Pages/Inventory/Inventory.css` | 17 of 17 in June 20, 2014's user page bundle; 16 in February 2015's | June 2014's revision, which the 2014 theme already serves; February widens `.universe-creations-text`. | observed (same generation, June 2014) |
| `CSS/Base/CSS/MyMoney.css` | 58 of 67 in a February 27, 2013 game page's first stylesheet (`../game-detail/2013E/style-0.source.css`), 17 in October 13, 2013's | Not the money donor's revision and in no 2014 or 2015 bundle: it lacks February 2013's `.roblox-group-image` rules and October 2013's widths, and uses a spinner and Buy ROBUX image no dated money page names. `authenticatedMoney` keeps the October 2013 donor. | unverified (undated, 2013 or earlier generation) |
| `CSS/Base/CSS/AccountBalance.css`, `Message.css`, `Inbox.css`, `ManageAccount.css`, `MyAccount.css` | 2012-2013 main bundles (`../game-detail/2013E`, `../money/2015-closest-source`, the undated `contests-style-0.css`); none in June 2014's or February 2015's main bundles | The 2013 Inbox and account pages. The January 10, 2015 compose recording (`../messages/2015J-compose`) and the June 20, 2014 tabbed account page are later generations; not adopted. | observed (older generation, 2013) |
| `CSS/ChangePassword.css`, `CSS/PasswordRecovery.css` | none | Empty ASP.NET control-adapter stubs (`.AspNet-ChangePassword {}`); nothing for `passwordChangeBodyAndPolicy` or `passwordResetFrameCss`. | not evidence |
| `js/SignupFormValidatorGeneric.js` | none | A later sign-up generation (underscore rules, mixed-case Roblox, translated resources); not used. | observed (later generation) |
| `js/DeveloperStatsPage.js` | No preserved Developer Stats page names its universe IDs or CSV/XLSX revenue report downloads | Not adopted; whether the window's page had the downloads stays open (`developerStats`). | unverified |

Hamblox pages (`https://archive.hamblo.xyz/Unsorted/random%20pages/`):

- `tradewindow.html`: used (`../trade/manifest.json#hamblox-trade-window`). Its head is November 2013
  and its body no earlier than June 2017; the 2014 borrowed-page row that called it November 2013
  markup is corrected.
- `2014 account.htm` links the June 20, 2014 account page's bundles (`main___82a9fabb…`, Wayback
  first June 17, 2014; `page___162be3cb…`) and is that page for the same account (uid 59896360) with
  the birthday, email, IP address and an ad category removed: a scrubbed copy of
  `../settings/2014M/account.source.html`, nothing new.
- `create(1).html` loads SHA-256-named `js.rbxcdn.com` bundles, a later site; `moderation.html` is a
  2,818-byte fragment with no bundle or date; `PleaseUpgradeMe1.htm` reads ©2011. None used.

The owner's copy of the Hamblox June 2014 IE cache (`Unsorted/2014 cache/june`, 359 entries dated
June 2014) holds home, games, game, badges, leaderboard, inventory-pane, profile, item and Virtual
BLOXcon pages and the June account page (`account.htm`, the same page as
`../settings/2014M/account.source.html` with unobfuscated email links). It has no Money, Trade,
Messages, Group Admin, Sets, Report, Library, Create or Developer Stats page, so none of the 2014
theme's borrowed pages (`../frame/2014-june/borrowed-pages.md`) gains a source from it.

Still open after this pass: the TradeWindow page stylesheet and server reply text, My Money's 2015
page and its stylesheet, Messages compose's stylesheet, Group Admin's page and stylesheet, Settings'
2015 stylesheet beyond the shared bundle, the password pages' stylesheets and Developer Stats'
revenue downloads.
