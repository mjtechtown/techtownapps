# TechTown Apps

The official app store of **MJ Tech Town** — https://techtownapps.pages.dev
Created and run by Juwel. Every app here is free.

## How the site works

| Part | What it is |
|---|---|
| `public/` | The website (Cloudflare Pages serves this folder) |
| `public/apps.json` | **The app list.** Name, text, features, install steps for every app |
| `public/releases.json` | Latest version and file names of each app (written by the apps' build robots) |
| `public/assets/apps/` | App icons |
| `functions/download/` | Serves `/download/<app>/<file>` — streams the file from this repo's Releases so visitors never see a GitHub link |
| `tools/set-release.py` | Used by build robots to update `releases.json` |

Pages: `/` home, `/apps/<id>` an app's page (one template, `public/app.html`, filled from `apps.json`).

Bangla guide for adding or changing an app: [docs/notun-app-jog-kora.md](docs/notun-app-jog-kora.md)

## Cloudflare Pages settings

- Framework preset: None
- Build command: *(empty)*
- Build output directory: `public`
- Root directory: *(empty)*
