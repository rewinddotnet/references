# Place access, banned creators and group game pages: 2015 search log (window December 1, 2014 – February 28, 2015)

Searched November 6, 2026. Sources found are in `manifest.json` next to this file.
CDX template: `http://web.archive.org/cdx/search/cdx?url=<url>&from=<from>&to=<to>&filter=statuscode:200&collapse=digest`.

## A banned or deleted creator's game page, listing or join: no source

- `references/` grep for `banned`, `terminat`, `Account Deleted`: only the moderation page
  (`references/moderation/2014D-not-approved`), forum `[ Content Deleted ]` rows and the personal-server
  `PlaceAccessIndicator_UserBanned` span (a viewer banned from a personal server, not a banned creator).
- ROBLOX wiki, CDX 20141001–20150531: `index.php/Ban` (20150116112004, read: getting banned, appeals, IP bans;
  nothing about places), `Banned`, `Report_Abuse`, `Moderation`, `Terms_of_Service`: no captures.
  Whole-wiki prefix list for 20141201–20150228 (1,419 URLs) filtered for ban, delete, terminate, moderate,
  abuse, report, private: only `Ban`.
- roblox.wikia.com, CDX 20141001–20150531: `Ban` (read 20150220031810: deleted profiles answer
  Requested page not found; nothing about places), `Place` (read 20141208202333: nothing about banned
  creators); `Banning`, `Banned`, `Termination`, `Account_deletion`, `Deleted_account`, `Moderation`,
  `Report_Abuse`: no captures.
- en.help.roblox.com articles, CDX 20150101–20160630 filtered for ban, delete, terminate, moderate, place:
  read `203313050-How-Do-I-Delete-My-Account-` (20151006081926: no account deletion feature; nothing about
  places). No article on banned users' places.
- Web search: `roblox 2015 banned user's games still playable`, `"deleted account" places still playable
  forum.roblox.com`: only 2019–2025 DevForum posts and news (TheOfficialTeddy, 2025), outside any window.

## A signed-in non-owner's view of an inactive place, and friends following into one: no source

- `references/` grep for `closed to visitors`: the February 27, 2015 signed-out page and the April 18, 2014
  owner recording only.
- Web search `"Sorry, this place is currently closed to visitors" roblox`: no period page or recording.

## A group-owned game's PlaceItem page (May 2015 or later donor): no capture found

- `references/game-detail/*` grep for `group.aspx?gid`: only leaderboard and profile captures.
- Wiki `Group_Owned_Games`, `Group_owned_games`, `Group_Games` (both URL forms), CDX 20150501–20151231:
  no captures; `index.php?title=Group_games` (the blog post's link) has 20150601000447, preserved.
- Phantom Forces (place 292439477): CDX `www.roblox.com/games/292439477` prefix 20150601–20160301 timed
  out, 20150801–20160630 has March 21, 2016 and later only (a later page generation); prefix
  `www.roblox.com/Phantom` 20150601–20160301 returns item pages, no place page.
