# P3C Support — Microsoft Teams Tab App

Custom Microsoft Teams personal-tab app (`P3C Support`) for **P3C Technologies LLC**, designed for MSP client support access and hosted over HTTPS via [GitHub Pages](https://pages.github.com/).

## Overview

- **App Name:** P3C Support (`P3C Technologies Support Portal`)
- **App ID:** `8cbfbc2d-8427-46b4-bb14-1d120751ecce`
- **Manifest Version:** `1.19`
- **Accent Color:** `#2E2A75`
- **Hosted URL:** `https://paul-p3ctech.github.io/p3c-teams-app/index.html`
- **Allowed Domain (`validDomains`):** `paul-p3ctech.github.io`

## Repository Files

- `index.html` — Web page served over HTTPS via GitHub Pages and loaded inside the Teams personal tab (`home`).
- `manifest.json` — Microsoft Teams app manifest (`1.19`) defining the app ID, metadata, icons, `home` static tab, permissions, and `validDomains`.
- `color.png` — Color app icon (`192x192` recommended).
- `outline.png` — Outline app icon (`32x32` recommended, white or transparent).
- `p3c-support.zip` — Packaged Teams app archive.

## Packaging & Hosting Notes

1. **GitHub Pages:** Hosted from the `main` branch (`/ (root)`) of [`paul-p3ctech/p3c-teams-app`](https://github.com/paul-p3ctech/p3c-teams-app) so Teams can load the tab content over HTTPS without local admin installs or self-signed certificates.
2. **Teams Zip Package:** When building or updating the `.zip` package for Teams or the [Microsoft Teams Developer Portal](https://dev.teams.microsoft.com/), include `manifest.json`, `color.png`, and `outline.png` directly at the root of the archive (not inside a parent folder).
3. **Production Migration:** Keep placeholder or test content in the public GitHub Pages repository, and move production client portal assets and any authenticated/backend services to infrastructure controlled by P3C Technologies LLC when ready.
