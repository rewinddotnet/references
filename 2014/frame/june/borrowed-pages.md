# The 2014 theme's borrowed pages

Where the 2014 theme has no page body or loader of its own, it imports the 2015
theme's directly (each route names both themes' bodies and loaders). Eras borrow from the
era before them first (AGENTS.md). The 2013 theme was rebuilt after most of this
list was written; a December 26, 2026 review of every shared page found none
where spring 2013's body is closer to June 2014 than 2015's. Each page below
gives its nearest evidence. Page
names are the files in `src/lib/themes/2015/pages/` or
`src/lib/server/themes/2015/`. AGENTS.md's rule holds here: every borrowing is
disclosed with its real date, and adding a borrowed page adds it to this list.

## No April-June 2014 capture yet; December 2014-February 2015 page

No April-June 2014 capture or recording of these signed-in pages was found
(searches of November 5, 14 and 15, 2026: references/develop/2014-search-log.md,
references/groups/2014-search-log.md), and none from earlier in 2014 or
2013; the December 2014-February 2015 pages are the nearest of their
generation. Create a Badge follows February 9, 2015's recording and Create New
Place December 21, 2014's (references/develop/2014D-place-create); a May 26,
2014 recording (`../../create-place/`) and the wiki's May 9, 2014
template pictures (`../../develop/wiki/Templates1-3.png`) show the same Create
Place page. The
Audit Log is a reconstruction in both themes (no body survives).

`create-badge`, `create-place`, `group-audit`, `report`

The zero-membership landing (`group-join`) follows the January 17, 2015
recording in `references/groups/2015J-no-groups/`, with the visible Building
category populated by local group search. A June 17, 2014 capture shows My
Groups without a group (`../../groups/no-groups/`). The standalone Developer Exchange
help document (`developer-exchange-help`) follows the March 11, 2015 capture in
`references/develop/2015M-developer-exchange-help/` and dates its program details
to that capture.

The Library (`develop-library`): Wayback holds only 302s for
`roblox.com/develop/library` before October 2014 (August 27 and September 1,
2014; CDX prefix query, November 14, 2026). Because Develop > Library arrived
after June 2014, `/develop/library` is not borrowed in 2014 and instead returns
404 ("Requested page not found", June 15, 2014 error page).

The password recovery request form follows the July 24, 2014 capture
(`references/auth-2014/manifest.json#2014L-reset-request`), 24 days after the
window and in June's page generation, with its leaderboard placement below the
June header. Its form is element for element the February 28, 2015 one. The
Reset Password reply and the emailed link's page (heading, red instruction,
Username, New Password, Confirm New Password, Set Password, then signed in on
User.aspx) follow July 4 and August 25, 2015 recordings of the same
Login/ResetPassword.aspx generation, whose request page is still this form
(`references/password-reset/manifest.json#2015G-reset-video`), drawn in June's
skin. The Usernames Reminder reply and the expired or used link stay
unverified: no capture of them survives
(`references/auth-2014/2014-search-log.md`).

The two-step sign-in challenge uses Rewind's verification form inside the
June 2014 frame. No June 2014 challenge is documented in the search log.

## Site notices

The [April 17, 2014 Sets capture](../../sets/sets-20140417.html) preserves
a maintenance warning at 07:38:23 UTC. Its `ctl00_ctl00_SystemAlertDiv`
sets a red background (`#FF0000`). Inside `SystemAlertText`, spans specify
`#222222` and Arial, with the message in a `strong` element. The warning
has no icon. The [June base stylesheet](main.css) supplies the box rules.
The [August 21 owner profile](../../profiles/august/20140821-maintenance-alert.png)
shows the same warning above the status form.

For comparison, the [September 2013 Rixty fragment](../../../2013/spring/alerts/rixty-maintenance-20130904.html)
includes an `Exclamation` element before its text. The
[July 25, 2014 item page](../../renders/pages/item-137729943-2014-07-25.html)
has a blue announcement (`#6E99C9`). This is a donor for the June announcement colour.

The [February 18, 2015 catalog](../../../2015/catalog/filters/pxMin-2015-02-18.html)
uses a red box with an inline black text span (`#000000`) and no icon.
The [Home recording that day](../../../2015/home/empty-home-video/empty-home-02-00s-500ms.png)
shows the same purchase warning in an orange strip. These examples establish
the appearance of the individual notices. The site could style each message separately.

## Rewind pages, drawn as 2015 draws them

Contests are a Rewind feature with no ROBLOX page of 2014 or 2015; their pages
are drawn in the 2015 presentation.

`contests`, `contest-history`, `contest-leaders`, `contest-prizes`,
`rewind-document`, `not-approved`, `admin`

These creator pages are Rewind's own, with no ROBLOX page to find: listing an
approved upload in the Catalog, uploading a hat, importing a game's badges,
passes and products from today's ROBLOX, opening Studio from Edit, and a
badge's comments setting. They draw the 2015 bodies inside the creator shell,
which the 2014 theme draws with June 2014's menu and tabs
(src/lib/catalog/develop-editions.ts).

`create-catalog`, `create-hat`, `create-import`, `create-studio`,
`create-game-items`

## May 16, 2014: the 2014 theme's own maintenance page

The [May 16, 2014 page](../../error-pages/maintenance/offline-20140516.html) is in
the window and replaces the August 1, 2014 donor. The 2015 theme draws its own
February 18, 2015 `c0.rbxcdn.com/offline.htm`.

`maintenance`

## June 2014 Develop: the 2015 splash and My Creations with the June menu and tabs

`develop` (`/develop`) borrows the February 2015 Develop Studio splash page
directly (`HistoricalDevelop2015`). `create` (`/create`, My Creations) follows
June 19, 2014's Develop (`references/develop/2014M-develop-video`): the 2015
page inside the creator shell, which draws June's menu with only My Creations
and Developer Exchange, Build New and tabs from
`src/lib/catalog/develop-editions.ts`. My Creations' Create pages are this
theme's own (`pages/create-assets.svelte` and the rest). Places is the 2015 list
in that shell with June 6, 2014's Created by: filter and Show Active Only
(`references/develop/2014F-getting-started-video`, 400 s); June's "N of 5 active
places used" note is left out because Rewind has no active place limit.

`develop`, `create`

## May 1, 2014 picture shows the shared Developer Exchange tab

The wiki's May 1, 2014 picture
([Devex-carousel.png](../../developer-exchange/wiki/Devex-carousel.png)) shows the
same heading, copy, "Get it now." link and rate panel. Both themes draw the
sharper November 10, 2014 recording's tab with January 3, 2015's copy
(references/develop/2014N-developer-exchange-video); the 2014 theme's shell
drops the Library tab, as June 19, 2014 shows.

`developer-exchange`

## April-June 2014 recordings show the 2015 page

April-June 2014 recordings show these 2015 pages as the theme draws them:
Create a User Ad and the Ads tab (May 23 and June 19, 2014,
references/user-ads/2014M-create-video and 2014F-create). Compared frame by
frame on November 5, 2026, the Game Pass Builder (April 25, 2014,
references/develop/2014M-game-pass-video) has the same panel, fields and
buttons with the template line flush left; Configure Place (May 13, 2014,
references/configure-place/2014E-basic; April 18, 2014, 2014A-thumbnails-video)
has the same seven tabs, Basic Settings and Thumbnails fields, set 5-10px
tighter with semibold Thumbnails labels. /2014/configure-june.css draws those
differences; the products link follows src/lib/catalog/develop-editions.ts.

`ads`, `create-game-pass`, `place-configuration`

## Sets: January and April 2014 pages

The [January 12](sets-20140112.html) and [April 17, 2014](../../sets/sets-20140417.html)
pages have February 2015's skeleton. Their Move Item dialog is the older plain box
with a close button and a "Select Set:" list, which the 2014 theme draws;
September 6, 2014 already has the two-button question the 2015 theme draws.

`sets`

## April 8 and July 6, 2014 recordings show the shared Download page

`../../download/april/` and `../../download/july/` show the body of the
September 9, 2014 page both themes draw (references/download/2014S-september).

`download`

## No April-June 2014 source; July 19, 2014 donor matches January 2015

Create A Group: no April-June 2014 source (Wayback holds only a 302 to login;
references/groups/2014-search-log.md). A July 19, 2014 recording under a user
theme (references/groups/2014G-create-group-video) has the January 2015
reconstruction's fields, Settings box, copy and buttons in the same order, and
its ROBLOX.com title.

`group-new`

## No 2014 capture survives; February 2015 forum page

Forum/User/MyForums.aspx has no 2014 capture or recording before a November
17, 2014 scraper (CDX checked November 2 and 14, 2026;
references/forums/2014-search-log.md); February 2015's page, in June's skin.

`forum-mine`

## July 2014 recordings show the 2015 page

Forum/AddPost.aspx has no April-June 2014 capture or recording. July 6,
2014's camera-filmed New Post (references/forums/2014L-editor-video) has
February 2015's heading, Subject and Message fields, replies checkbox,
Cancel, Preview and Post, and breadcrumbs, and nothing that differs; the
editor is February 2015's page in June's skin, laid out as July 6 shows it
(/2014/forum-june.css: plain heading, full-width Subject, buttons at the
right, the browser's monospace message). Preview is not shown in July and
keeps February 2015's text in June's skin. Configure Decal (July 28,
2014, references/develop/2014G-configure-decal-video) has the early-2015
item configuration's fields in the same order; the 2014 theme's page
(pages/item-configuration.svelte) adds that recording's Save confirmation,
"Your changes to the item have been saved. (time)".

`forum-new`, `forum-reply`, `item-configuration`

## February 1, 2014 donor: the 2014 theme's own Developer Stats

No Developer Stats page between February 1, 2014 and the window survives
(every later Wayback capture is a 302 or 403). The 2014 theme draws February
1, 2014's page (references/developer-stats/2014J), an older donor of the same
page, two months before the window: four columns headed "(minutes)", oldest
row first, one chart per tab with Flot's legend inside the plot, and none of
December 2014-January 2015's revenue columns or conversion chart.
(period/DeveloperStatsBody2014.svelte, /2014/developer-stats-june.css.)

`developer-stats`

## 2014 bodies on the 2015 loaders

The 2014 theme's own bodies read 2015's loaders, which take the era. Two of
them draw 2015 reconstructions with June's differences:

- character: the mid-2014 Change Character capture (references/character/2014M)
  in both themes, which the June 14, 2014 recording (2014F-customization)
  shows; 2014's page (characterEdition2014) leaves out the 3D toggle (3D
  thumbnails came that July) and offers Create on T-Shirts alone
  (2014F-tshirt-wardrobe, checked November 5, 2026).
- money: no 2014 signed-in Money page survives (archive.ph's March 19, 2014
  copy is a login redirect); its sources are an October 2013 cache and a
  September 9, 2014 donor (references/money/2015-closest-source). A May 3, 2014
  recording (references/money/2014E-trade-currency-video) shows the same tabs,
  Buy Robux, Transaction Type, Trade Currency panes and dialog copy, and the
  ROBLOX.com title; the trade window it opens follows the July 26, 2014
  recording (references/trade/2014L-window-video). Compared frame by frame on
  November 5, 2026, the 2014 theme draws its bold tabs, tighter dashboard,
  one-line amount rows in the dialog (/2014/money-june.css), the spread in
  thousandths and an empty pane's pager without a page number
  (currencyPane2014).

`catalog-item`, `character`, `forums`, `friends`, `friends-directory`, `group`,
`groups`, `inventory`, `landing`, `money`

## My Account: June 20, 2014 page with donor controls

The settings page is the 2014 theme's own, from the June 20, 2014 cache
(`references/settings/2014M`). That page's account had never been renamed and
had a verified address, so three things it could not show come from donors,
with their real dates (`references/settings/manifest.json#2013-2014-username-videos`):

- Previous usernames under Username: a March 1, 2014 recording of the
  one-page My Account generation that the June tabs replaced between May 14
  and June 20, 2014, with the February 14, 2015 label.
- Verify Email before Change Email for an unverified address: May 14, 2014
  (one-page generation) and December 4, 2014 and January 25, 2015.
- The Change Username dialog is shared with the 2015 theme
  (`src/lib/themes/2015/period/ChangeUsername2015.svelte`): one generation
  from October 22, 2013 to March 2015, so its October 2013 and March 2014
  footage is the same generation as June 2014.
