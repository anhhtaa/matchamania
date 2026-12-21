# Matcha Game (website)

Plain HTML, CSS and JavaScript. No build step. English and Tiếng Việt.

- `index.html` : welcome page (Play / Continue, language, how it works, small ad strip)
- `barista.html` (page 1), `scoop.html`, `whisk.html`, `build.html`, `serve.html` : the five game pages
- `css/game.css`, `js/game.js` : one stylesheet and one script for every game page
- `js/vietnamese-translations.js` : Vietnamese text
- `js/ads-config.js` : the only file to edit to turn ads on (see ../PUBLISH-AND-EARN.md)
- `js/ads.js` : shows the small ad strip only when an ad exists, otherwise the game is full screen
- `manifest.webmanifest`, `sw.js`, `assets/` : installable app + offline play
- `privacy.html` : privacy template (fill it in before using ads or publishing)

Open `index.html` to play locally. Upload the whole folder to a static host (https) to publish.
Saving: automatic in the browser/app, plus Menu > Save to file and Menu > Save code to move to another device.
