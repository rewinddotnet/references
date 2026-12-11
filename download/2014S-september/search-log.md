# Download page: sources, donor choice and gaps

Searched November 5, 2026. CDX template, unless stated:
`http://web.archive.org/cdx/search/cdx?url=<url>&matchType=prefix&from=<y>&to=<y>`
(CDX folds `www.` and letter case).

## What survives

| URL | Captures with a body | Label |
| --- | --- | --- |
| `www.roblox.com/Download`, `/download`, `/download/` | September 4, 7 and 9, 2014; April 23, 2015; July 27, 2015 | named donor (September 9, 2014) |
| `https://www.roblox.com/Download` | Weekly, January 23, 2014 – June 17, 2015: all one 160-byte page sending the visitor to `http://www.roblox.com/Download` | observed (in window, both windows): the URL was live, no body |
| `http://www.roblox.com/Download` | February 17, 2014 and September 9, 2013: 302 to `/install/unsupported.aspx` (the crawler's browser) | no body |
| `www.roblox.com/install/download.aspx` | 301 to `http://www.roblox.com/Download` on June 13, 2014, December 20, 2014 and January 24, 2015 | observed (in window, both windows) |
| `www.roblox.com/download/thankyou` | March 7, 10 and 15, 2015; September 10, 2015 | later generation (see manifest) |
| `www.roblox.com/install/` | January 16, 2013 only (the 2012 "Download ROBLOX" box with an Install ROBLOX button); `/Install` 301s from April 7, 2013 | older, different document |

No capture of `/Download` with a body falls inside December 1, 2014 – February
28, 2015 or April 1 – June 30, 2014.

## Donor choice

- **2015 theme: September 9, 2014 (named donor, 83 days before the window).**
  The other candidate, April 23, 2015 (54 days after), is a different
  generation: no header, no genre footer and the protocol-handler install
  modal (RobloxPlayerLauncher.exe, four steps). Pages served inside the window
  (February 8 and February 28, 2015) still carry the September page's plugin
  install modal, so the September page matches the window's install system;
  AGENTS.md asks for the older donor of the same generation and not to mix
  incompatible versions of a shared system.
- **2014 theme: September 9, 2014 as well (named later donor, 71 days after
  the window).** The only earlier body is the January 16, 2013 `/install/`
  page, a different document at a different URL that had stopped being served
  by April 7, 2013 (301). In the window, `/install/download.aspx` sent visitors
  to `/Download` (June 13, 2014), the URL of the September donor. Whether the
  April–June 2014 `/Download` body already looked like September's is
  unverified.
- The September 4, 7 and 9 captures differ only in script hashes, the machine
  ID and URL case; the latest is used.

## Viewer state

All captures are signed out (analytics `'Visitor', 'Anonymous'`). Rewind draws
the page for a signed-in member. The signed-out header block
(`#header-login-container`: Sign Up, or, Login and its iframe) is left out;
`.site-header` keeps only its logo link, which the September main bundle does
not style (the visible logo is the page's own `.big-logo`). What a signed-in
member's header looked like here: unverified, disclosed gap.

## Studio

- The Develop page's ROBLOX Studio box (Download, Forum, Wiki) is observed in
  window in the April 18, 2014 recording
  (`references/configure-place/2014A-thumbnails-video/`), but no served HTML of
  a signed-in Develop page survives, so where its Download link pointed is
  unverified. Searched: `roblox.com/develop` 2013-10 to 2015-06 (every 200 is
  the signed-out landing from February 28, 2015 on, or a ~490-byte https
  redirect page), `roblox.com/build/` 2013–2015 (the archive returned 504 and
  then only place pages), `roblox.com/install/` prefix 2013–2015 (setup.ashx,
  Service.asmx, VisitButtonHandler.ashx, `/install/studio` 404; no Studio page).
- The signed-out Develop landing (February 28, 2015,
  `references/develop/2015F/pages/captures/develop.source.html`) has an "Open
  ROBLOX Studio" button (`#studio-launch`); its script
  (`Develop/LandingPage.js`) is empty in the only bundle copy fetched
  (December 13, 2015). What period ROBLOX offered for installing Studio by
  itself: unverified.
- Wiki (`wiki.roblox.com/index.php/Studio`, `?title=Studio`, `ROBLOX_Studio`,
  `Installing_ROBLOX_Studio`, December 2014 – February 2015 wildcard) and
  Help (`en.help.roblox.com/hc/en-us/articles/` prefix, October 2014 – June
  2015): no captures returned.

## Other searches that came up empty

- archive.ph (`https://archive.ph/http://www.roblox.com/Download`): curl answers
  429; the browser gets a CAPTCHA, which was not attempted.
- YouTube (yt-dlp `ytsearch`): "how to download roblox 2015" (30 results, all
  later or unrelated), "how to download and install roblox tutorial" and "how
  to download roblox on pc 2014" filtered to uploads March 1, 2014 – March 31,
  2015 (two results, neither showing the page).

## How Rewind draws it

- `/Download` serves the page in both themes
  (`src/lib/eras/2015/pages/download.svelte`, `static/archive/2015/download.css`);
  `/download`, `/install/download.aspx` and Rewind's old `/clients` open it.
- Download Now! downloads Rewind's Player installer (`RewindPlayer.msi`) and
  swaps the page for "Thanks for downloading ROBLOX", as the page's script
  did. Until an installer is published it stays visible and disabled.
- Copy and images are the September page's. The step 1 and 2 pictures name
  `RobloxPlayerLauncher.exe`, and the badges show Mac and the App Store, which
  Rewind does not offer: kept as period imagery, not edited.
- Left out: the signed-out header block (above), the hidden plugin
  InstallationInstructions modal and the script that polled the browser
  plugin and sent the visitor to `/games` once ROBLOX was installed (Rewind's
  launcher has no plugin to ask), analytics and the Facebook SDK.
- The footer is the maintained June 2014 footer
  (`src/lib/archives/archive-frame-2014-june.json`), the same markup
  generation as September's, with Rewind's period links and the language menu
  disabled.
- Studio: no period home for a separate Studio installer or a signed-in "Open
  ROBLOX Studio" control is known (Studio section above), so one line marked
  "Rewind:" under the badges offers Download Studio and Open ROBLOX Studio,
  and the Develop page's Studio box Download link opens `/Download`.
