# The Roblox Set Archive (sets.pizzaboxer.xyz)

Rewind asks `https://sets.pizzaboxer.xyz/Game/Tools/InsertAsset.ashx?<query>`
for InsertService collections it can't build from its own data
(`src/lib/server/asset-recovery/preserved-insert-sets.ts`, queries built only
from validated IDs in `src/lib/server/engine/engine-sets.ts`). The owner kept
it on November 4, 2026 for sets.

## What the host is

- **Operator and code.** The GitHub repository `pizzaboxer/roblox-set-archive`
  (GPL-3.0, ASP.NET Core 6 API on PostgreSQL) names `sets.pizzaboxer.xyz` as
  its site in its About field (read November 4, 2026). Its README calls the
  project "really old, somewhat broken". It is a community archive, not a
  ROBLOX service.
- **How the data was collected.** A Roblox Developer Forum post by
  `xtremeguy2256`, "Roblox Set Archive: an archive of user-created sets from
  2010 to 2018" (March 5, 2023,
  `devforum.roblox.com/t/roblox-set-archive-an-archive-of-user-created-sets-from-2010-to-2018/2209165`),
  says that around May 2022, after sets had left the website, "the game
  client endpoints for fetching sets were still functional", that the author
  scraped them, and that the archive holds "about 1.1 million sets". The
  post doesn't name the endpoints. That the forum account and the GitHub
  account are the same person is unverified.
- **Byte check.** `stamper-official-sets/manifest.json` records that the
  host's `sid=2` answer is byte-identical to the October 7, 2021 Wayback
  capture of roblox.com's own InsertAsset answer, and that the same dump is
  in GitHub `Builder-Pals/native-legacy` at commit
  `2cbbafe5899556aa6142df0591b1ad388d5472f2`.

## What that makes it

Observed (named donor, May 2022 scrape; one answer matched an October 2021
ROBLOX capture byte for byte). It is not a December 2014 to February 2015
capture: a set's membership is as ROBLOX served it in 2021-2022, so items
added or removed after February 2015 may differ. Rewind serves the answers
as metadata only; every item still goes through the ordinary asset recovery
worker under its own ID.

Unverified: how the archive builds its `InsertAsset.ashx` answers today (the
repository doesn't say), whether every set was captured completely, and the
host's availability (no published uptime or retention).

## How Rewind uses it

The cache keeps each valid answer (oldest first out past 20,000 answers or
128 MiB), remembers a 404 for six hours and an unusable answer for 15
minutes, and asks the host at most 60 times a minute across every caller
(plus 120 a minute per caller). It never forwards a client's cookies,
headers or query string, and refuses redirects.
