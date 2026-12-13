# Rewind Historical References

Preserved 2013–2015 ROBLOX Wayback captures, CSS/JS bundles, screenshots, video frames, and research manifests used as historical evidence for [rewinddotnet/rewind](https://github.com/rewinddotnet/rewind).

All archived evidence files in this repository are preserved byte-exact (never reformatted or modified). Each top-level directory contains a single `manifest.json` indexing every file with its clean path, original capture filename (`originalFile`), SHA-256 digest, byte size, and archived provenance.

## Layout

| Directory | Manifest | Contents |
| --- | --- | --- |
| `2013/` | `2013/manifest.json` | Spring 2013 captures (`2013/spring/` full site/blog/corp/miikart/video archive + 2013 catalog, holiday frame, game-detail, groups, and settings captures) |
| `2014/` | `2014/manifest.json` | April–June 2014 theme target captures, June browser-cache frame, blog/corp captures, 2014 renders, June runtime/bootstrapper evidence, and 2014 feature captures |
| `2015/` | `2015/manifest.json` | December 2014–February 2015 theme target captures, authenticated captures, blog/corp/site-pages, Studio captures, and 2015 feature captures |
| `mobile/` | `mobile/manifest.json` | Unified `m.roblox.com` captures (`captures/`), signed-in screenshots (`screenshots/`), and 2013–2015 mobile video frames (`video/`) |
| `shared/` | `shared/manifest.json` | Cross-era captures (`catalog-item/`, `game-detail/`, `groups/`, `profiles/`), out-of-window donors (`donors/`), and engine thumbnail scripts (`rendering/`) |
