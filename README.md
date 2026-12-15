# Matcha Game

Plain HTML, CSS and JavaScript. No build step. English and Tiếng Việt.

- `index.html` : page 1 (Barista)
- `scoop.html` : page 2 (Scoop and sift)
- `whisk.html` : page 3 (Whisk)
- `build.html` : page 4 (Build)
- `serve.html` : page 5 (Serve, the last page)
- `css/game.css` : the one stylesheet for every page.
- `js/game.js` : the one script for every page.
- `js/vietnamese-translations.js` : Vietnamese text (data only). Loaded before game.js on every page.
- `manifest.webmanifest`, `sw.js`, `assets/icon-*.png` : make the game installable as an app and playable offline.

## Run it
Open `index.html` to play locally. The install button and offline mode need the game on a web address (see below).

## Put it online (free)
Upload this whole folder (keep the folders as they are) to any static host: GitHub Pages, Netlify (drag and drop the folder), Cloudflare Pages or Vercel.
It must be served over https. After that, phones and computers show "Install app" / "Add to Home Screen".
When you upload new files, change `VERSION` at the top of `sw.js` (for example `matcha-v2`) so players get the update.

## How players keep their progress
- Automatic: saved in the browser on that device (localStorage, plus a backup copy in IndexedDB).
- Menu > Save to file / Load from file: a `.json` backup.
- Menu > Save code: a text code to copy on one device and paste on another.
- Progress does not travel between devices by itself. That needs player accounts and a database (for example Supabase or Firebase), which is a separate step.
