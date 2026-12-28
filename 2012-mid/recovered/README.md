# Additional 2012 sources

The target is June 13–14, 2012. [The manifest](manifest.json) records the capture timestamp, final source URL and file hashes. It lists the matching markup where a dated page names an image. The HTML and scripts are unmodified historical material for offline inspection.

- [April 28 maintenance](pages/fulfill-constraint-20120428170649.html) uses the [April 26 RBX2 stylesheet](css/AllCSS-20120426-RBX2.css) and the [800 × 200 team image](media/robloxteamsitedownimage1.jpg). The November 2 snapshot reports a January 5, 2010 modification date. Use June pages to establish the June footer links.
- [June 11 login](../pages/login.html) and [NewAge](../pages/login-newage.html) request the [June 7 stylesheet](css/AllCSS-20120607bqrwefu-RBX2.css). The two 150 × 200 avatar files replayed September 1 match the image identifiers in the June markup.
- [The Badges accordion script](js/accordion-sources.json) records the sections? sizing, collapse and slide behavior.
- [June 13 Games script bundles](js/frame-sources.json) include the fixed header rules in MasterPageUI.js and the June 4 guest character selector.
- [June 12 Item.js](js/Item.js) documents the item page controls. The June 15 Crossroads image matches the identifier on the June 13 landing page. The installer prompt images are from April 18.
- [Item trading](item-trading.md) distinguishes the May preview from the July release. [The September user ad screenshot](../../2013/spring/blog/media/blog-2012-09-userads2.jpg) supplies a later view of the classic advertising page. June-specific details of that page remain uncertain.

The `content/` files came from the image CDN. Their MD5 values match the names in captured page URLs. Those files do not establish the date of a visual change. A replay with the same ordinary filename and a later date is weaker evidence. See the individual timestamps before using it as a donor.

## Finding evidence for a page

Use [the June collection](../) for a page’s HTML and the linked source lists below for details that a public snapshot may miss. A video date normally records publication. Each crop documents the visible part of that screen. Check the account state, capture date and active tab before reusing a detail.

| Page or question | Sources |
| --- | --- |
| Signing up and changing account details | [Account and signup](account/manifest.json), [June validation and completion](account/signup-validation/sources.json), [optional email](account/optional-email/sources.json), [password form and gift cards](change-password/sources.json) |
| Friends, messages and parties | [Login and messages](messages/sources.json), [June Inbox and replies](messages/inbox/sources.json), [June chat scripts and footage](chat/sources.json), [January 2013 party panel](chat/party/sources.json) |
| Community | [Forum controls](forum/sources.json), [classic forum preview](forum/preview/sources.json), [group setup and search](groups/manifest.json), [group purchase](group-purchase/sources.json), [account moderation](moderation/sources.json) |
| Creating and managing places | [My Places and configuration](creator/README.md), [sets](sets/sources.json), [badge instructions](badge-guide/sources.json), [badge and ad controls](badges-and-ads/sources.json) |
| My Stuff, Character and uploads | [Creator workflows before and after the Build page release](asset-lists/sources.json), [Character categories and colors](character/sources.json), [uploads and empty Gear](character/attire/sources.json) |
| Membership and balances | [Subscriber sidebar](membership/manifest.json), [membership overlays](membership/overlays.json), [My Money](money/sources.json), [June card artwork](period-evidence/gamecard/manifest.json), [gift design responses](gift-art/manifest.json) |
| When a feature appeared | [Item trading](item-trading.md), [Game Pass announcement](period-evidence/game-passes/manifest.json) |
| Outrageous 2.0 | [June fixed header, Games and profiles](june-shell/sources.json), [earlier styles and images](outrageous/sources.json), [June stylesheet comparisons](outrageous/june-cdx-pairs.json), [later recordings](outrageous-later/sources.json), [Group Admin](period-evidence/groups/group-admin-20120913.json) |
| Parents, help and Studio | [Help pages](help/README.md), [Wiki](wiki/README.md) |
| Windows inside the Player and Studio | [Media dialogs, Save, Help and Toolbox](client/sources.json) |
| Games and interactive controls | [Games, Groups, Sets, inventory and sales scripts](js/classic-page-sources.json), [April 2013 Games bundle](../../2013/spring/js/games-20130406.json) |
| Social controls | [Clothing return links](character/attire-routes/sources.json), [pending party invitation](chat/party-2012/sources.json), [message report forms](messages/inbox/report-path.json) |
| Blog artwork | [Gallery images](hosts/blog-galleries/sources.json), [release note illustration](hosts/blog-galleries/release-notes/sources.json) |
| Company and Blog | [Site resources](hosts/README.md), [Blog index](blog-index/README.md), [conference registration](hosts/conference-frames/manifest.json) |

Two distinctions matter when interpreting the archive. A Builders Club badge shows membership, while the stylesheet request identifies the selected skin. Some archived requests for Outrageous 2.0 returned the standard blue stylesheet. A signed-in page can also request fragments after it loads. Check the captured scripts and the matching signed-in recording when an offline page appears empty.

The [June 7 Games recording](june-shell/20120607-games.png) shows the fixed dark header in use. Compare the same member’s [own profile](june-shell/20120607-owner.png) with their [public preview](june-shell/20120607-public-preview.png) and its [lower controls](june-shell/20120607-preview-actions.png). A [June 19 visitor](june-shell/20120619-visitor.png) sees the secondary navigation. The [July 20 membership notice](june-shell/20120720-visitor.png) is a later example. The June profile extracts for the same member lack that notice.
