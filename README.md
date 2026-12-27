# New Tab // system24

A terminal-style new tab page for Chrome with settings for almost everything, plus a matching theme for Chrome's tabs and toolbar.

![The new tab page in cyan: clock, search, shortcut cards, bookmarks, tasks and notes in square framed panels](docs/preview/cyan.webp)

| Red accent | Classic system24 |
| :---: | :---: |
| ![The same page with a red accent](docs/preview/red.webp) | ![The flat classic look without the moving background](docs/preview/classic.webp) |

The previews show the real page with sample bookmarks and tasks.

## What's in it

- `theme/` colors Chrome's tabs, toolbar and address bar. It comes with red accents; see **Use** to change them.
- `newtab/` replaces the new tab page and holds all the settings. Its look follows [shadowgrey000.vercel.app](https://shadowgrey000.vercel.app/).

## Install

### One-command installation

This downloads v1.5.0, checks its SHA-256 hash and extracts it into `NewTab-system24-v1.5.0` in your home folder. It stops if that folder already exists.

**Windows PowerShell**

```powershell
& { $ErrorActionPreference="Stop"; $d="$HOME/NewTab-system24-v1.5.0"; $z=[IO.Path]::GetTempFileName(); try { curl.exe -fLsS "https://github.com/ShadowGrey000/NewTab-system24-Theme-For-Browser/releases/download/v1.5.0/NewTab-system24-1.5.0.zip" -o $z; if ($LASTEXITCODE -or (Get-FileHash -LiteralPath $z).Hash -ne "bf096e385e403bd4301a10cd15b7d68041d00ccec50e38fa513b19bcb3a34572") { throw "Download or checksum failed" }; New-Item -ItemType Directory -Path $d | Out-Null; tar.exe -xf $z -C $d; if ($LASTEXITCODE) { throw "Extraction failed" }; Invoke-Item -LiteralPath "$d/NewTab-system24/newtab" } finally { Remove-Item -LiteralPath $z } }
```

**macOS or Linux**

```sh
(set -e; d="$HOME/NewTab-system24-v1.5.0"; z=$(mktemp); trap 'rm -f "$z"' EXIT; curl -fsSL "https://github.com/ShadowGrey000/NewTab-system24-Theme-For-Browser/releases/download/v1.5.0/NewTab-system24-1.5.0.zip" -o "$z"; (if command -v sha256sum >/dev/null; then sha256sum "$z"; else shasum -a 256 "$z"; fi) | grep -qi "^bf096e385e403bd4301a10cd15b7d68041d00ccec50e38fa513b19bcb3a34572 " || { echo "Checksum failed" >&2; exit 1; }; mkdir "$d"; if command -v unzip >/dev/null; then unzip -q "$z" -d "$d"; else python3 -m zipfile -e "$z" "$d"; fi; echo "$d/NewTab-system24/newtab")
```

Continue with step 2 below. Keep the extension folder in place after loading it.

### Manual download and browser setup

1. Download `NewTab-system24-1.5.0.zip` from the [latest release](https://github.com/ShadowGrey000/NewTab-system24-Theme-For-Browser/releases/latest) and extract it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the `newtab` folder.
4. For the browser colors, click **Load unpacked** again and pick the `theme` folder.
5. Open a new tab. If Chrome asks whether to keep the changed new tab page, choose **Keep it**.

Keep the folder where it is: Chrome loads the extensions from there. To update, replace the files in it and click reload (↻) on the **system24 new tab** card. Your settings are kept.

## Use

- `Ctrl+,` opens settings. `/` jumps to search once the page has focus.
- `1` to `9` switch between shortcut tabs. Shortcuts are grouped by the tab name you give them.
- The colored buttons in the top bar change the accent. Settings, **colors**, **Whole look** switches between the Shadow site look and classic system24.
- Drag a panel by its label to move it. Drag the edge below a panel to change its height, or the edge beside a side column to change its width; double-click an edge to reset it.
- `f` makes the panels fill the window's width. Exact sizes are under settings, **layout**.
- To recolor the browser itself: settings, **browser theme**, **Save to theme folder**, then load the `theme` folder again. Themes don't get a card on `chrome://extensions`; the active one is named under Chrome settings, **Appearance**.
- Background movement runs at 60 fps and pauses while you use another app. Both are under settings, **panel style**, **Motion**.
- If custom CSS breaks the page, open **Extension options** for system24 new tab on `chrome://extensions`. Custom CSS is skipped there.

## Permissions

`bookmarks`, `topSites`, `sessions` and `tabs` fill the panels, `favicon` shows site icons, `search` uses your default search engine, and `storage` saves your settings. The page has no analytics, and settings, tasks and notes stay in this Chrome profile.

The page makes no network requests of its own unless you turn on settings, **profile**, **Show live Discord status**. It then sends the Discord user ID you entered to `api.lanyard.rest` (at most twice a minute, only while visible) and loads the avatar from `cdn.discordapp.com`.

## What has been tested

Version 1.5.0 was checked in Chrome 159 on Windows with a sample profile: every panel and settings section, backgrounds, backups, and performance on a 180 Hz screen. Other Chromium browsers have not been checked.

Run the repository checks with `node verify.mjs`.

## Related themes

- [Discord system24 + Top Server Bar](https://github.com/ShadowGrey000/Discord-system24-And-Vertical-Servers-Theme-For-Browser)
- [YouTube Music // system24](https://github.com/ShadowGrey000/YTMusic-system24-Theme-For-Browser)
- [Spotify // system24](https://github.com/ShadowGrey000/Spotify-system24-Theme-For-Browser)
- [Keep // system24](https://github.com/ShadowGrey000/Keep-system24-Theme-For-Browser)

## License and credits

Copyright © 2026 ShadowGrey000. All Rights Reserved. Free for personal, non-commercial use. See [LICENSE](LICENSE) for details.

Not affiliated with Google or the original system24 author.

Palettes and panel design: [system24](https://github.com/refact0r/system24) by refact0r ([MIT](newtab/system24-LICENSE.txt)). Font: DM Mono (SIL Open Font License, see `newtab/fonts/OFL.txt`).
