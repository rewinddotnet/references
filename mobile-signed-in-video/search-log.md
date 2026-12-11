# Signed-in mobile web pages (app web view): search log (2014 window April 1 – June 30, 2014; 2015 window December 1, 2014 – February 28, 2015)

Searched December 3, 2026. Goal: video or screenshot evidence of the SIGNED-IN pages behind the
ROBLOX iOS/Android app tiles (home list, profile, friends, friend requests, messages, inventory,
trade, groups, catalog buy flow, header balances), 2013-06 through 2015-06. Signed-out m.roblox.com
captures are harvested separately into `../mobile/` and were not touched.

Method: yt-dlp `ytsearch30:<query>` with `--flat-playlist` (no date filter is possible on a flat
search), then every new result's upload date fetched individually and filtered to the ranges named
under each batch. Each candidate in range whose title or channel suggested app use was checked from a
48-frame contact sheet of a 144–360p stream before the full stream was fetched; kept frames were
decoded at native resolution and checked again at full size. yt-dlp 2026.07.04 (WinGet) failed every
stream (HTTP 403 on android_vr; "only images available" on web_embedded, n-challenge error), so a
current yt-dlp 2026.11.23 binary was used from `D:\rewind-work-tmp\bin\`. Streams and contact sheets
were kept on D: and deleted after extraction. Frame descriptions are in `manifest.json`.

## Found

| Page | Folder | Date | Label |
| --- | --- | --- | --- |
| Header with ROBUX / Tickets (blue, iOS) | `2013A-…`, `2013C-…`, `2014A-…` | July 1 & Sept 15, 2013; May 7, 2014 | donor; donor; in window 2014 |
| Header with ROBUX / Tickets (light grey) | `2014B-…`, `2014C-…`, `2014D-…`, `2014E-…`, `2014G-…`, `2014H-…` | May 7 – Oct 18, 2014 | in window 2014 (B–E); newer donors (G, H) |
| Home list (My status, Update Status, Friend Requests / Catalog / Groups / Friends / People / Inventory) | `2014A-ipod4-app-review-video/` (40), `2014B-ipod5-app-review-video/` (42) | May 7, 2014 | in window 2014 |
| Home list with avatar, name, balances | `2013B-ios-friend-requests-buy-video/` (256), `2013C-ios7-app-tour-video/` (147) | July 14 / Sept 15, 2013 | older donors |
| Friend Requests list | `2013B-ios-friend-requests-buy-video/` (260) | July 14, 2013 | older donor |
| People search results | `2013A-ios-home-people-profile-video/` (192) | July 1, 2013 | older donor |
| Visitor profile of a friend (Send Message, Best Friend switch, Unfriend) | `2013A-ios-home-people-profile-video/` (194–198) | July 1, 2013 | older donor |
| Inbox (messages list) | `2014A-…` (53, 55 trade notices), `2014B-…` (53, blurred) | May 7, 2014 | in window 2014 |
| Inbox | `2013C-…` (155), `2014F-android-app-tour-video/` (64) | Sept 15, 2013; July 2014 | donors |
| Catalog list | `2014A-…` (12, 18), `2014B-…` (23) | May 7, 2014 | in window 2014 |
| Catalog list | `2013B-…` (316), `2013C-…` (93), `2014F-…` (46) | 2013; July 2014 | donors |
| Catalog item page with green Buy button | `2014B-…` (29, Limited, blurred) | May 7, 2014 | in window 2014 |
| Catalog item page with Buy button | `2013C-…` (99), `2013B-…` (324, Limited + Private sellers), `2014F-…` (42) | 2013; July 2014 | donors |
| Purchase failure dialog | `2013B-…` (328) | July 14, 2013 | older donor |
| Inventory (category select, owned items) | `2013C-…` (108) | Sept 15, 2013 | older donor |
| Builders Club / ROBUX page, Compare Memberships | `2014A-…` (33); `2013C-…` (135) | May 7, 2014; 2013 | in window 2014; donor |
| My groups list, group page (My Rank, Leave Group, Shout, Wall, Post) | `2014F-android-app-tour-video/` (82, 88, 92) | July 2014 (inbox to Jul 7; upload July 17) | newer donor for 2014 |
| Games page | `2014B-…` (10), `2014C-…` (7, 9), `2014E-…` (39), `2013C-…` (159), `2014G-…` (2) | 2013–Aug 2014 | mixed, see manifest |
| Desktop-layout pages inside the Android beta (Messages tabs, "In-App Purchasing is not Available", Character Customizer, catalog grid, own profile) | `2014D-android-beta-desktop-pages-video/` | June 2014 | in window 2014, but not the m.roblox.com layout |
| Place page in the app (desktop-style) | `2014C-…` (15), `2014H-ipad-place-page-video/` (10) | May 30 & Oct 18, 2014 | in window 2014; donor |
| Buy Item dialog (Buy Now / grey Cancel, balance after), Success! dialog (Continue Shopping), in a desktop browser | `2013D-browser-buy-video/` (0054–0057) | July 2, 2013 | older donor |
| Home, "Updating Status..." toast, menu with username, Inventory, My Groups, in a desktop browser | `2013E-browser-home-inventory-groups-video/` (0019, 0057, 0100, 0107) | Aug 19, 2013 | template, before window |
| Home (tab "ROBLOX - My Profile"), slide-out menu, own profile (Return Home, Redraw Avatar), in a desktop browser | `2013F-browser-menu-profile-video/` (0010, 0046, 0048_5) | Dec 31, 2013 | template, before window |
| Inbox rows ("Sent by … on d/M/yy", unread subject red) | `2013G-iphone-bc-inbox-video/` (0152) | Aug 7, 2013 | template, before window |
| Inventory category select order, Load More row | `2014I-iphone-inventory-groups-video/` (0210, 0212_5, 0300, 0308, 0335) | Aug 12, 2014 | newer donor for 2014 |
| Friends list (best-friend star, Load More → spinner), inbox Load More, Buy Item dialog, owned item, Builders Club | `2014J-iphone-friends-inbox-buy-video/` | May 18, 2014 | in window 2014 |
| Group wall ("Post on wall...", dates, Report Abuse), BC and ROBUX prices, current-year inbox dates | `2014K-iphone-group-wall-bc-video/` | Nov 15, 2014 | between windows |
| Owned item page ("You own this item") | `2015A-iphone-owned-item-video/` | Jan 1, 2015 | in window 2015 |
| Test site: Friends link /friends, menu, Buy Item → Success!, "ROBLOX Error" page | `2015B-test-site-friends-buy-error-video/` | Mar 22, 2015 | newer donor (test environment) |
| Signed-in Home in a desktop browser (no Friend Requests row; header badges) | `../mobile-signed-in-screenshots/devforum-11803-home-20150113.png` | Jan 13, 2015 | in window 2015 |
| Send Message page (recipient strip, Subject:, Message:, Send / grey Cancel), Android Chrome | `../mobile-signed-in-screenshots/devforum-14441-send-message-20150416.png` | Apr 16, 2015 | newer donor (after the Feb 2015 redesign) |

## No source

- **Anything inside the 2015 window (December 1, 2014 – February 28, 2015).** Batches 4 and 6 below
  were aimed at it; every in-range upload was gameplay, a desktop `robloxapp` in-game recording, or a
  desktop browser. Nearest: the October 18, 2014 iPad build 2.169.52010 (`2014H-…`, place page only).
  n2_YQS6Itsk (January 8, 2015, "ROBLOX for Android Review! (Full release, follow-up video)") shows
  only a glimpse of the native app home at about 1:31 and gameplay.
- **Own profile in the phone layout.** Only the desktop own-profile inside the Android beta
  (`2014D-…` 264) and a visitor profile from 2013 (`2013A-…`).
- **Friends list** (Friends row), **trade pages** (trade list, trade window): not opened in any
  recording. Trade evidence is limited to inbox notices "You have a Trade request" / "Trade with …
  completed" (`2014A-…` 55).
- **Accept/decline on a friend request**: the list in `2013B-…` 260 has no buttons; the request
  detail was not opened.
- **Successful purchase confirmation** for a new item: no recording tapped Buy except the Limited
  failure in `2013B-…` 328.
- **Slide-out menu / hamburger / header friend-request and inbox icons**: none seen. In every app
  recording the left header button is the 3x3 grid that returns to the native home; there is no menu
  and no title. The CSS assets currency-robux-white.png, friendreqs-white.png, inbox-white.png and
  menu-white.png were not observed in use, so their signed-in header (if any) is unverified — it may
  belong to the browser-visited m.roblox.com rather than the app.
- **Signed-in m.roblox.com in a phone browser** (Safari/Chrome with a visible URL bar): no recording
  found. sDjDBVwAeW4 (April 12, 2015, iPad Safari) shows the desktop www site.
- **Wayback app-store captures** (`itunes.apple.com/us/app/roblox/id431946152*`,
  `play.google.com/store/apps/details?id=com.roblox.client`): not checked — every CDX request on
  December 3, 2026 returned the Internet Archive "Temporarily Offline" page (http and https). Retry.
- **Fandom wiki** `Roblox_(mobile_app)` (wikitext via api.php): gallery holds icons, a 2011 iPhone
  screenshot, a 2012 iPad games preview and one 2014 Android gameplay image; nothing of the web pages.

## Queries

All `ytsearch30`, flat. Date filter = upload date range applied after the date fetch.

**Batch 1** (range 2012-12-01 – 2015-10-31): roblox ipad app 2013; roblox iphone app 2013; roblox
mobile app review 2013; roblox ios app review; roblox ipad app tour; how to buy robux on ipad; how to
buy robux on iphone; how to trade on roblox mobile; roblox mobile catalog; roblox ipad catalog; how
to buy items on roblox ipad; roblox mobile website; m.roblox.com; roblox mobile site; roblox android
app 2014; roblox android app review; roblox android app tutorial; how to use roblox app; roblox app
tutorial ipad; roblox ipad how to add friends; roblox ipad messages; roblox app profile; roblox mobile
2014; roblox mobile 2015; roblox ipad 2014; roblox iphone 2014; roblox kindle fire app; roblox app
first look; how to play roblox on ipad 2013; roblox ipad builders club; how to get builders club on
ipad; roblox mobile inventory; how to change your character on roblox ipad; roblox ipad avatar;
roblox on ipad review 2014; roblox app android first look 2014; roblox ios app update 2014; roblox
mobile trading; roblox ipad join group; roblox ipad how to make an account. (773 unique results.)

**Batch 2** (range 2013-06-01 – 2015-09-30): roblox app ipad 2014 review; roblox iphone app review
2014; roblox ios app 2015 review; roblox app review 2015; how to buy robux on ipad 2014; how to buy
robux on ipad 2015; how to buy builders club on ipad 2014; how to get robux on iphone 2014; how to
trade on roblox ipad; how to trade on roblox iphone; roblox trading on ipad; how to buy hats on roblox
ipad; how to buy stuff on roblox mobile; roblox catalog on ipad; roblox how to change outfit on ipad;
how to add friends on roblox ipad 2014; how to message on roblox ipad; roblox ipad profile; roblox
mobile website tour; roblox mobile app tour 2014; roblox app walkthrough; roblox android app how to
buy robux; roblox android how to add friends; roblox android catalog; how to make a group on roblox
ipad; roblox ipod touch app; roblox kindle fire 2014; roblox android tablet 2014; roblox app new
update 2015; roblox mobile app update 2014; roblox ios update; roblox ipad tutorial 2014; roblox ipad
tutorial 2015; how to use roblox on ipad; roblox ipad how to play; roblox iphone how to play 2014;
roblox app glitch 2014; roblox mobile chat ipad 2014; roblox ipad forum; roblox ipad messages inbox.
(623 new.)

**Batch 3** (range 2013-06-01 – 2015-07-31): how to buy robux on android; … 2014; how to get builders
club on android; roblox android tutorial / messages / friends / profile / trade / catalog buy; roblox
kindle fire tutorial; roblox on my phone; roblox on samsung galaxy; roblox galaxy s4; roblox galaxy
s5; roblox nexus 7; roblox on my tablet; roblox app 2015; roblox mobile tutorial 2015; roblox ipad
december 2014; roblox iphone 6; roblox iphone 6 plus; roblox ipad air; roblox ipad mini; roblox app
store; roblox mobile how to; how to trade on roblox mobile 2015; how to change clothes on roblox
mobile; how to wear hats on roblox mobile; roblox mobile inventory 2015; roblox mobile groups; roblox
app tutorial 2015; roblox mobile app 2015 review; roblox android app 2015; roblox mobile robux;
roblox iphone how to buy robux; roblox ios how to buy builders club; roblox ipad how to send message;
roblox mobile friend request; roblox phone app review; roblox mobile app gameplay 2014. (591 new.)

**Batch 4** (range 2013-06-01 – 2015-07-31; screen-recorder and month terms): roblox mobizen; roblox
recorded by mobizen; roblox display recorder ipad; roblox shou.tv; roblox screen recording android
2014 / 2015; roblox ilos screen recorder; roblox az screen recorder; roblox ipad screen recording;
roblox recordmyscreen; roblox android january 2015; roblox ipad january 2015; roblox android
december 2014; roblox iphone december 2014; roblox ipad february 2015; roblox android february 2015;
roblox mobile friends list; roblox mobile profile page; roblox mobile messages; roblox mobile trade
request; roblox mobile limiteds; roblox mobile buying limited; how to buy limiteds on roblox mobile;
roblox mobile builders club page; roblox ipad catalog 2014; roblox mobile catalog 2014; roblox ipad
how to buy gear; roblox mobile glitch 2014; roblox ios glitch 2014; roblox ipad hack robux 2014;
roblox app how to logout; roblox app how to login 2014; roblox mobile home page; roblox mobile account
settings; roblox iphone app 2015; roblox kindle fire hd 2015; roblox android tablet 2015; roblox
android phone gameplay 2015; roblox android gameplay december 2014; roblox ipad gameplay january
2015. (660 new.)

**Batch 5** (range 2013-06-01 – 2015-07-31; devices and features): roblox ipod touch 2014; roblox
ipod 2014; roblox ipod touch 5 roblox; roblox iphone 5s 2014; roblox iphone 5c; roblox ipad 2 2014;
roblox ipad 3 2014; roblox ipad 4; roblox ipad mini 2014; roblox ios 7 app; roblox display recorder;
roblox ios app robux; roblox mobile trading 2014; how to trade on roblox ipad 2014; how to accept
trade on roblox ipad; how to send friend request roblox ipad; roblox mobile how to check messages;
roblox app catalog how to buy; how to buy clothes on roblox ipad; roblox ipad how to wear items;
roblox mobile character; roblox ios inventory; roblox iphone catalog; roblox iphone builders club;
roblox android catalog 2014; roblox android robux purchase; roblox android how to buy items; how to
play roblox on android 2014; roblox android tutorial 2014; roblox android tutorial 2015. (312 new.)

**Batch 6** (range 2014-11-01 – 2015-04-30, the 2015 window): roblox ipad 2015; roblox iphone 2015;
roblox android 2015; roblox tablet 2015; how to get robux on ipad 2015; roblox ipad builders club
2015; roblox mobile app catalog 2015; roblox app messages 2015; roblox ipad friends 2015; roblox ipad
trade 2015; roblox app profile 2015; roblox mobile account 2015; roblox ipod 2015; roblox kindle 2015;
roblox app december 2014; roblox app january 2015; roblox app february 2015; roblox new app update
2015; roblox mobile update december 2014; roblox ios app new update. (229 new; about 60 in range are
titled "robloxapp YYYYMMDD …", ROBLOX's desktop in-game recorder output, all gameplay.)

**Web**: WebSearch "ROBLOX mobile app 2014 web view m.roblox.com screenshot catalog profile messages
iOS app old" and "roblox wiki "ROBLOX Mobile" app history … "m.roblox.com"" — wiki and SEO pages
only; fandom page fetched as wikitext (see No source).

## Candidates checked (contact sheet)

Kept (see manifest): Eww5wbxJuUc (2013-07-01), MfKjOMXsSXM (2013-07-14), PtVSj5uE_Vs (2013-09-15),
qCFbG36GLYA (2014-05-07), slIZ0rb_Nko (2014-05-07), D1aUcNW_4WE (2014-05-30), 6oUbKgs_Y2Q
(2014-06-07), ajFMvoa2aMo (2014-06-19), 6ygpvpaHy6g (2014-07-17), ctZJobL7DUs (2014-08-14),
GUxSm982n6I (2014-10-18).

Checked and not kept:
- FsJvkkZI8sg (2014-05-31, "Get ROBLOX on Android!"): camera footage of the Android games page with
  R$ header and a place page; same pages as D1aUcNW_4WE (screen recording, sharper), so redundant.
- C1jHjoJ5H7w (2014-07-16, Alcatel Android): camera, very blurry; native home and games page only.
- LvvSOP0wvW4 (2014-07-09, Android tablet, camera): native home with Groups/Leaderboards tiles and the
  desktop catalog grid; blurry and covered by 2014D/2014E.
- 6-6TDm5-amY (2014-04-02, "ROBLOX MOBILE LOGIN ERROR FIX", iPad camera): native home and iOS
  Settings only.
- n2_YQS6Itsk (2015-01-08, Android review): native home glimpse and gameplay only.
- N9RAgsNq80Y (2013-01-08), QHVcmPGKLp4 (2013-01-22), QbuqapTV51k (2013-02-19), DRZi37w6lrM
  (2014-06-01), NmG7oydK6uA (2014-07-18), _wz9x5s6oYU (2014-07-31), 0uRcYu7a2zA (2014-07-27),
  _yyVN5Rk_3w (2014-07-18), MqQXlsTK_U0 (2014-07-24), qB_55ffUaqs (2014-08-08), m8Lz5eDtZDg
  (2014-04-07), ILs7DBScsn4 (2014-12-29), Q7BT6hOwLp0 (2015-02-12), OuVzG_pS8eU (2015-02-21),
  3CfoEU0NWx0 (2015-05-31; ends on the mid-2015 orange app, out of range): mobile gameplay; at most
  the native games grid.
- rRQly_1rsH4 (2014-08-08, "App Review: ROBLOX Mobile"): slideshow of App Store art; one tiny iPad
  catalog screenshot, unreadable.
- Du1me5oaIcM (2014-07-16): Android launch advert (hands on tablets), no readable page.
- kh8ERfkBF00 (2014-10-11), dAO8sA9hX_E (2014-11-22), kecoNtX6Fqo (2015-03-28): APK download or
  AppBounty reward-app promotions, no ROBLOX pages.
- JXbZxSosJes (2015-01-15): black picture throughout.
- YivHvcHKfJ0 (2015-02-17, "The Android Builders' Club"): text-only intro card.
- sDjDBVwAeW4 (2015-04-12): iPad Safari on the desktop www site (upside down), not the app.
- p8SynZdwtTI (2015-07-31): mid-2015 iPad app with coloured side navigation; out of range.
- WIU6MI5hyGM (2014-10-06), pu0y4Gui2Rc (2014-07-18), uEEabUDCkzY (2014-09-24), 50eMAq83NXA
  (2014-02-17), yliUlTVn7qg (2015-02-01), R0-FUKEC52Y (2014-03-06), OSW7WHTlmdM (2014-09-26),
  WvZcE4HNJO0 (2014-06-03), ixSRj8H3I2A (2015-02-26), Tb1DvBkiMqE (2015-02-11), k3UCFD1gm68
  (2015-02-02), WKVKzKoY_ZY (2015-01-02), MTLZTAeWWTU (2015-01-26), Yv0_ffPTVPg (2015-06-12),
  f_h6O2idHZQ (2015-06-27): desktop browser or desktop client footage.

Not opened (title or channel indicates gameplay, ads or unrelated topics): the remaining in-range
results of all batches, including 2QVT2SiCukQ (2013-09-22, "ROBLOX iOS LIVE", 19 min), T5-fXRjRlV4,
p_H28CEZFRI, 7ApOLzhmGeM, 4MeZZz8me_s, N5kSyWsyZlA, wefB3Ao4KHo, -O67wYSsuC0 (63 min),
S9UuaQGgX-8 (BLOXcast April 2014, 64 min) and -s0x-yQx5xg (Virtual BLOXcon 2014 showcase). The two
long ROBLOX broadcasts and 2QVT2SiCukQ are worth a later look for app screens.

## Second search (December 4, 2026)

Four lanes (official ROBLOX sources, code that parsed the pages, more video, community posts);
notes kept outside the repo. Video: foreign-language and "on PC" queries (for example "roblox en el
ipad", "roblox aplicativo", "going on roblox website on phone", "how to buy bc on roblox ipad", all
`before:2015-08-01 after:2013-06-01`) found the three desktop-browser recordings 2013D–2013F, which
are the only sources with an address bar on signed-in m.roblox.com pages, and the app recordings
2013G and 2014I. Community: DevForum topics 11803 and 14441 (screenshots in
`../mobile-signed-in-screenshots/`). Code: RoMessenger (Sept 2014) and matthewdean/roblox-web-apis
(Feb 2014) list the compose form fields and route names; see that folder's README.

Still no source: reading one message, the friends list, a friend request's Accept/Decline, the
inbox empty state, the Buy dialog's markup, and anything for a buyer who is short of funds.

## Third search (December 4, 2026)

Four deeper lanes (store listings, forum/Reddit/DevForum/help dumps, video, code and app builds);
notes kept outside the repo. Video: 696 YouTube searches and 31 uploader catalogs (12,129 uploads);
1,383 of 7,444 in-range results checked from their timelines. New sources 2014J, 2014K, 2015A and
2015B above. Code and dumps: `../mobile-signed-in-screenshots/README.md` (July 2014 inbox reader,
July 2014 VerifyTransfer form, December 2014 compose URL, June 2014 desktop purchase strings).
Store listings: all 70 official screenshots from 2013–2015 checked; none shows the phone template's
signed-in pages beyond what is listed here.

Still no source: reading one message on the phone template (only its parts, from the inbox reader),
accepting or declining a friend request, another member's profile in late 2014, the phone
template's insufficient-funds dialog, and where the menu's username link went.
