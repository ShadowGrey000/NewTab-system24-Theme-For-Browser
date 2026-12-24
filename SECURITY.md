# Security

Only the latest release is maintained.

## What the extensions can do

- **Pages:** `newtab/` replaces the new tab page and runs nowhere else. `theme/` only sets colors and has no code.
- **Permissions:** `bookmarks`, `topSites`, `sessions` and `tabs` fill the panels, `favicon` shows site icons, `search` uses your default search engine, and `storage` saves your settings on this device.
- **Network:** no requests of its own unless you turn on live Discord status. It then asks `api.lanyard.rest` about the Discord user ID you entered and loads the avatar from `cdn.discordapp.com`. No remote scripts, styles or fonts are loaded.
- **Backups:** the file from **Download backup** holds your settings, shortcuts, tasks, notes and background image. Look through it before sharing it.

## Reporting a problem

Please don't open a public issue for a security problem. Use **Security → Advisories → Report a vulnerability** on this repository, and include the steps to reproduce it and your browser and extension versions.
