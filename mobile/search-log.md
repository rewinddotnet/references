# Mobile site (m.roblox.com): search log for the 2014 and 2015 themes

Windows: 2014 theme April 1 – June 30, 2014; 2015 theme December 1, 2014 – February 28, 2015.
Searched December 3, 2026. Every request went to the Wayback Machine, one at a time, about
1 s apart. Raw bytes were fetched as `https://web.archive.org/web/<ts>id_/<original>` and each
file fetched at its listed timestamp was checked against the CDX SHA-1 digest (all matched).
File list, roles and digests: `manifest.json`.

## CDX templates

- Host inventory, per year (saved in `cdx/`):
  `http://web.archive.org/cdx/search/cdx?url=m.roblox.com&matchType=host&from=<Y>&to=<Y>&fl=timestamp,original,mimetype,statuscode,length&collapse=urlkey&limit=100000`
  (`from=201306` for 2013) → `cdx/m.roblox.com-<Y>.cdx.txt` (137 / 113 / 276 rows).
  Same without `collapse` and with `digest` → `cdx/m.roblox.com-<Y>.all.cdx.txt` (211 / 213 / 653 rows).
- Single assets: `http://web.archive.org/cdx/search/cdx?url=<host/path>&fl=timestamp,original,mimetype,statuscode,digest,length&limit=500`
  for every JS bundle on `js.rbxcdn.com`, `s3.amazonaws.com/js.roblox.com` and `jsak.roblox.com`, the
  FetchCSS paths missing from the host inventory, and the `images.rbxcdn.com`, `imagesak.roblox.com`
  and `s3.amazonaws.com/images.roblox.com` images the pages link.
- jQuery Mobile: `url=ajax.aspnetcdn.com/ajax/jquery.mobile/1.1.1/jquery.mobile-1.1.1.min.js&from=20140301&to=20150301&filter=statuscode:200`.
  jQuery 1.7.2: the same query (and a `collapse=timestamp:6` one) timed out or came back empty three
  times; the 2012 prefix listing gives one digest (`VPGSXIJT...`) for every capture, so the June 10, 2012 copy was kept.
- Thumbnails: `id_` fetch at the referencing page's timestamp, following Wayback's redirect to the nearest capture.

## Found

All 534 `200` rows of 2013–2015 were downloaded (527 saved; 6 `www.m.roblox.com/robots.txt` and
`/User/DoSearch?...keyword=PanjiGamingXD` 20151212104933 return 404 from Wayback). Kept:

| Page | 2014 window (nearest) | 2015 window (nearest) | Other dates kept |
| --- | --- | --- | --- |
| Sign Up `/Account/SignUp` | 20140411205915 (in) | none; use the 2014 one | 20150927082214 |
| Login `/Login` | 20140517092851 (in), 20140218013039 (iOS promo), 20140727213638 | 20141212142603 (in) | 20130817, 20140909, 20150312, 20150320 (two-step), 20150927 |
| Catalog `/catalog` | 20140218003936 | 20150212022824, 20150228144314 | 20130628 |
| People `/people` | 20140217030013 | 20141217061147, 20150210004744 | 20150730 (app bar) |
| Group search | 20140627053418 (in) | 20150212022833, 20150217064918 | – |
| Group `/groups/<id>` | 12842 (shout) 20140310, 10248 20140310, 1061227 20140318 | 1223025 20150107 | 770089 2013, 766074 2014-11, 644369 2015-08 |
| Item `/items/<id>` | 146083183, 63043890 (Limited U), 137714574 (Feb–Mar), 105177917 off sale (Aug 2) | 162067148 (Limited U + share bar), 63690008, 209983860 | countdown, Take One, private-sales link, New overlay (2013); tickets, off sale (2014); both currencies (2015) |
| Profile `/users/<id>` | 41515265 20140604 (in), 44824970 BC, 48487733 BC, users/1 TBC | 43342598 (Nov 25), 39933454, 68843445 BC, 76373053 spinner, 16563295 OBC, 77924094 | 76817528, 70846395 (app bar) |
| `/Home/AccountNotApproved` | 20140217130732 | – | 20131212 |
| `/Catalog/VerifyPurchase`, `/VerifyTransfer` ("Please Log In" fragment) | 20140724094115, 20140122110349 | – | – |
| `/Account/FullfillConstraint` (Site Offline) | – | 20150219064223 | 20150328 |
| `/` | 302 only | 302 only | 20150730174537, 20151106063044 ("Download the ROBLOX app!") |
| `/Catalog/CatalogSearch`, `/User/DoSearch` (result fragments) | – | – | 20151008123122, 20151212104525 |
| `/items/<id>/privatesales` | – | – | 20130602065414 |

Assets: 14 distinct FetchCSS bundles, 9 mobile JS bundles (all named by the MD5 of their bytes),
jQuery 1.7.2, jQuery Mobile 1.1.1 (in-window capture 20140518103953), 54 images (every
`m.roblox.com` image has one digest across Dec 2013, Sept 2014 and June 2015), 44 thumbnails.

## Generations

`page___b4a0b5e0..._m.css` has one digest from its first capture (August 11, 2013) through its
revisits on May 1 and May 17, 2014 and December 12, 2014, and every page links it until
February 8, 2015. Both windows therefore share one stylesheet and look. Within the 2015 window the
pages gain `gigya.js` (from November 25, 2014) and the item share bar (by January 20, 2015), and from
February 10, 2015 link `a5167ea1`, which only adds `.inline-list`. Menu ToS/Privacy (March 11, 2015),
the two-step login (March 12, 2015), the app bar (July 29, 2015) and the `/` interstitial (July 30, 2015)
all come after the 2015 window. Details: `manifest.json` → `generations`.

## Signed-in pages: 302 only

Every capture of these paths, 2013–2015 (no `200` anywhere):
`/home` 11, `/friends` 12, `/friends/friendrequests` 4, `/friends/actfriendrequest/<id>` 11,
`/friends/sendfriendrequestwork` 5, `/followers` 3, `/followings` 2, `/inbox` 6, `/messages` 5,
`/messages/<id>` 12, `/messages/sendmessage` 3, `/messages/sendmessage/<id>` 4,
`/messages/sendmessagework` 2, `/inventory` 6, `/inventory/listinventory` 2, `/inventory/trade` 1,
`/my-groups` 9, `/group/leavegroupwork/<id>` 2, `/catalog/processpurchase` 1,
`/home/downloadtheapp/forward` 2, `/account/validatepasswordforsignup` 1. Partly:
`/items/<id>/privatesales` 9×302 and one 200 (June 2013); `/Catalog/VerifyPurchase` 15×302,
3×500, 7×200 (all the "Please Log In" fragment); `/Catalog/VerifyTransfer` 2×302, 2×200 (same);
`/Login` 149×302. Sample redirect: `/home` 20150216125107 → `/Login?ReturnUrl=%2fhome`.

Signed-in UI is attested only by the bundles: header friend-request and inbox icons with count
badges, inbox unread styling, online dots, flip-switch rows, Wall, upgrades and games pages (CSS),
and friends / friend-requests / inbox / followers / followings / inventory / home-status / best
friend / follow / send friend request / remove friend / wear item / join group / post on wall /
purchase confirmation scripts (JS). Quotes with file and line: `manifest.json` → `signedInEvidence`.

## Not found

- No signed-in page HTML, menu entries for signed-in users, friends/inbox/inventory rows, trade UI
  or home feed. No header ROBUX/Tickets balance in any CSS or JS.
- Catalog, people, groups and items have no capture inside April–June 2014; Sign Up none between
  April 2014 and September 2015; catalog/people search-result fragments only from October 2015.
- `page___166ac8ed193de24a9de4ad7fc0e1b30a_m.css` (linked March 2–3, 2015): no capture in any year.
  `/Images/logo_R_512x512.png` (November 2015 interstitial): none.
- 21 of 65 thumbnails on the kept 2014/2015 pages: no capture (listed in `manifest.json`).
- `cdn.gigya.com/js/gigya.js`: not harvested (third-party loader).
- Two FetchCSS bundles captured but linked by no page (`b5680a22`, October 2, 2014; `437e3962`,
  July 20, 2015) carry an older Builders Club page style; kept and labelled, not used for either window.
