# IELTS Study Hub

My personal IELTS practice site: road to band 7, mock exams, writing, speaking, vocabulary.

## Deploy on GitHub Pages
1. Create a new repository on GitHub (for example `ielts-study-hub`).
2. Upload **everything in this folder** (keep the `img`, `fonts` and `icons` folders).
3. Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. After a minute the site is live at `https://<your-username>.github.io/ielts-study-hub/`.

## Install it as an app
- **Android / Chrome / Edge:** open the site → menu → **Install app** (or *Add to Home screen*).
- **iPhone / iPad (Safari):** Share → **Add to Home Screen**.
- **Laptop (Chrome/Edge):** the install icon at the right of the address bar.

The installed app works offline.

## Where my data lives
History, essays, scores, the practice pack and the audio are saved **in the browser on each device** (localStorage + IndexedDB) — never in this repository.
- Load the practice pack and audio **once per device**.
- Move history between devices with **Back up** / **Restore** (bottom of the sidebar).

## Updating
Replace `index.html` (and any new files) with the new version and commit. Your saved data is not touched, because the site address stays the same.

The practice pack (`IELTS_Practice_Pack_*.json`) and mp3 files are blocked by `.gitignore` – they are copyrighted Cambridge material and must not be published.
