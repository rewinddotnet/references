# Play with no client installed: sources, searches and gaps

Searched November 16, 2026.

## What ROBLOX did (both windows)

Play called `Roblox.Client.WaitForRoblox(continuation)` from the page's
client installer bundle (`manifest.json#2015F`, `manifest.json#2014-june`).
The bundle asked the ROBLOX browser plugin whether it was installed before
anything else happened, so there was no wait: with no plugin, Play showed
`#InstallationInstructions` instead of the "Starting Roblox..." panel and
started the installer download in the hidden `#downloadInstallerIFrame`
(`/install/setup.ashx`). It asked the plugin again every second and, once it
answered, closed the dialog and carried on with the launch. The close circle
and Escape closed the dialog and stopped asking.

The dialog's only content is the server's image for the visitor's browser
(`manifest.json#images`), with the close circle; it has no text, button or
link. Viewer state: the markup is the master page's, the same for signed-in
(June 2014) and signed-out (January and February 2015) Windows Chrome
captures; only the analytics callback names the viewer.

## How Rewind draws it, and what differs

- Rewind launches with `rewind://`, which a page can't ask about beforehand.
  Play opens the period "Starting Roblox..." panel, hands the link to the
  browser, and closes the panel when the page loses focus (the browser's
  open-app prompt or the launcher's window) or is hidden. If neither
  happens within 5 seconds (`CLIENT_INSTALL_WAIT_2015`,
  `src/lib/themes/2015/ui/place-launcher-2015.ts`), the panel closes and the
  install dialog opens. The 5 seconds are Rewind's own, unverified as a
  period value: ROBLOX needed none. ROBLOX's later protocol generation
  (from March 2015, switched off through July 2015) is not used.
- The download starts in `#downloadInstallerIFrame` as ROBLOX's did, from
  Rewind's installer address (`/api/player/download`, the file the Download
  page's Download Now! serves, behind sign-in) rather than
  `/install/setup.ashx`. A console note names it and `/Download`.
- Rewind doesn't ask again every second, because nothing can tell it the
  launcher is now installed; the visitor closes the dialog and presses Play
  again. The images' plugin steps ("Always run on this site") are ROBLOX's.
- Positions: February 2015 at 50px from the top, June 2014 at 20px; both
  left at (window width - (data-modalwidth - 10)) / 2, with a 50% overlay.
- Only the game page's Play and the Games tab's Join (the PlaceLauncher
  panel) show it. ROBLOX's profile Play, chat Join and party follow went
  through `WaitForRoblox` too; Rewind's start the launcher without the
  panel and don't show the dialog yet.

## Searches

| Where | Query | Result |
| --- | --- | --- |
| `references/` | `InstallationInstructions`, `InstallInstructionsImage`, `ProtocolHandler`, `is-protocol-handler-launch-enabled` | 89 pages carry the plugin dialog; the image ids and dates are in `manifest.json#images`. Protocol-handler markup first on March 3, 2015, switched off. |
| Wayback raw (`id_`) | the bundles the in-window pages link (`e3a913253f6c…`, `a54217b65351….js.gzip`, `f1364fca59e2…`, `3d3019f5822c…`, `689f9fe06f00…`, `6bd8b643d808…`) | The two client installer bundles kept here. `f1364fca…` and `3d3019f5…` are VideoPreRoll only; `689f9fe0…` (March 2015 master) has PlaceLauncher.js with empty protocol names and no install dialog code; `6bd8b643…` (December 2015) has no protocol install code either. |
| Roblonium (`work/roblonium/js/js/`, undated) | `InstallationInstructions.js`, `ClientInstaller.js`, `PlaceLauncher*.js`, `GameLauncher.js`, `ProtocolCheck/protocolcheck.js` | Matches neither window: its `InstallationInstructions.js` places the modal at a quarter of the window height (June 2014: 20, February 2015: 50), its `ClientInstaller.js` has later event-stream logging, and `GameLauncher.js` is the 2016-era promise launcher. `protocolcheck.js` is a third-party library (1000 ms blur timeout) that no other Roblonium file references. Not used. |
| YouTube, `before:2015-03-01 after:2014-11-15` | how to install roblox | `fMMdJrzlii4` (December 20, 2014: the dialog, `manifest.json#footage`); `h-KzoBmN9QM` (November 23, 2014), `M9dAXkIBELg` (November 19, 2014), not examined. |
| YouTube, `before:2015-03-15 after:2014-11-15` | roblox not loading when i click play | `i-xDBFR_TBg` (December 7, 2014), `y1cqyP36aeQ` (March 14, 2015): not the install dialog by title and description; not examined. |
| YouTube, `before:2014-07-15 after:2014-03-15` | roblox play button not working | Nothing about launching. |
| YouTube, `before:2014-07-01 after:2014-04-01` | how to download roblox; how to install roblox; how to play roblox games | `w-4yKLP4VHU` (April 9, 2014) and `15cgLKIBN0g` (May 30, 2014) storyboards show the Download page and the video preroll for a viewer with ROBLOX installed, not the install dialog. |

Video files themselves could not be fetched (YouTube answered 403 to
yt-dlp); storyboards were examined instead.

## Gaps

- No footage of the dialog inside April-June 2014; the 2014 theme rests on
  the June 20-21, 2014 served HTML and the June client bundle.
- No in-window Firefox capture in either window (November 2014 and July 30,
  2014 instead, same markup).
- How long the image took to appear is the network's; nothing to match.
