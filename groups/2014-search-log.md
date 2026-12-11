# Groups: 2014 theme search log (window April 1 – June 30, 2014)

Searched November 5, 2026 for the pages the 2014 theme borrows from 2015.
Wayback CDX queries use
`http://web.archive.org/cdx/search/cdx?url=<url>&matchType=prefix&from=20140101&to=20140630&collapse=urlkey`
unless stated (CDX folds `www.` and case, so `roblox.com/...` covers
`www.roblox.com` and case variants). `m.roblox.com` and `web.roblox.com`
were queried as whole hosts for the same range.

## Found

| Page | Source | Date | Viewer |
| --- | --- | --- | --- |
| Group search | `2014A-group-search/` (raw HTML + same-day CSS) | April 21, 2014 | signed out |
| My Groups | `2014C-my-groups-video/` (already preserved) | March 8, 2014 (older donor) | owner |
| Group page | `../frame/2014-june/group-20140620.source.html` (already preserved) | June 20, 2014 | signed in |
| Group Admin | `2014C-2014G-admin/` (already preserved) | March 22 and July 12, 2014 donors | administrator |
| Create a Group | `2014G-create-group-video/` | July 19, 2014 (newer donor, user-themed) | member |

## No source: Group audit log (`/Groups/Audit.aspx`)

- CDX `roblox.com/groups/audit`: one capture, 20140216114520, status 302 (to login).
- CDX `roblox.com/my/*` from 20130101 to 20131231 with `filter=statuscode:200`: no audit page.
- `m.roblox.com/` (whole host, 20140101–20140630): mobile group pages only (`/groups/<id>`), no audit log.
- YouTube (yt-dlp `ytsearch`, upload date filter 20140201–20140731): "roblox audit log",
  "roblox group audit log 2014", "roblox group admin 2014", "roblox group ranks tutorial 2014".
  Only hit: t4_OLK0Fq6E (February 26, 2014, "ROBLOX Audit Log Simulator V1"), an in-game
  imitation, not the site page.
- Hamblox archive (`https://archive.hamblo.xyz/Unsorted/2014%20cache/june/`, `/Unsorted/random%20pages/`):
  no audit page. `random pages/GroupAdmin.aspx/` holds a labelled modern recreation
  ("Modified GroupAdmin.aspx.html", PSD), not period evidence.
- The March 8, 2014 My Groups frame (`2014C-my-groups-video/`) shows the Audit Log control that opens it.

## No in-window source: Create a Group (`/My/CreateGroup.aspx`)

- CDX `roblox.com/my/*` 20140101–20140630: `/my/creategroup.aspx` one capture, 302.
- CDX `roblox.com/groups/creategroup`: none.
- YouTube searches (upload 20140201–20140731): "how to make a roblox group 2014",
  "how to create a group on roblox", "roblox group tutorial 2014", "roblox how to make a group",
  "roblox how to make a group 2014 tutorial". Hits checked: hLrUL270h0E (March 9; My Groups only,
  already preserved), _IvvqwHgqdg (April 5; emblem artwork in Photoshop), xWI0cypGl5Q
  (July 19; the page itself, preserved as `2014G-create-group-video/` with its user theme disclosed).

## Group Admin inside the window

- CDX `roblox.com/my/*`: `/my/groupadmin.aspx` one capture, 302. `roblox.com/groups/groupadmin`: none.
- Earlier rounds' searches are recorded in `2014C-2014G-admin/manifest.json`; no April–June recording was added.

## Group search note

The June 25, 2014 capture of `/Groups/Search.aspx` (20140625211011) is a 302 to login,
while April 21 and earlier captures are 200; see `2014A-group-search/manifest.json`.

## Second round (November 14, 2026)

`roblox.com/groups/audit.aspx` in Wayback CDX with status 200 only, 2012
through November 30, 2014: no capture. YouTube "roblox group audit log"
(uploads read per video): only the February 26, 2014 Audit Log Simulator
game again. archive.ph listings answered with a CAPTCHA and were not
searched. The full query list is in `../develop/2014-search-log.md`.

## Join Pending and Claim Ownership (November 15, 2026)

Both are viewer states no signed-out crawl records.

- June 20, 2014's group page stylesheet
  (`../frame/2014-june/page-group.source.css`) styles both:
  `.AlreadyRequestedInvite{margin-top:10px;}`, the same margin as
  `.JoinGroupDiv`, and
  `.ClaimOwnershipPanel{border:2px solid black;padding:2px;margin-bottom:10px;}`.
  An older stylesheet preserved as `../site-pages/login-style-0.css` draws
  `.AlreadyRequestedInvite` as the `groups_btn_joinpending.png` image button
  of the 2012 generation, so the class belongs to the pending control. The
  2014 theme now gives its Join Pending button that class. It had Rewind's
  `group-join-pending`, which no 2014 rule styles, so it sat 10px higher
  than Join Group. Its look stays the September 26, 2013 recording's
  (`manifest.json#2013S-join-pending`): a disabled button where Join Group was.
- The June 20, 2014 page (signed out) holds neither element, and a grep of
  `references/` for `ClaimOwnership` in HTML or scripts finds none.
- YouTube: "roblox join group pending", "roblox claim ownership group",
  "roblox how to join a group 2014" (uploads March-July 2014), and "roblox
  claim ownership", "roblox how to claim a group", "roblox group no owner
  claim" (uploads 2012-2015): no recording of either state.

Claim Ownership's markup and copy stay unverified: the 2014 theme draws a
Claim Ownership button inside June's styled `.ClaimOwnershipPanel` box.
