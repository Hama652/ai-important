# Deezer Trends — Mini Player

This is a single-page static web app that showcases trending tracks and allows quick 30s previews using the Deezer public API (JSONP). It's intentionally client-only so it can be deployed to GitHub Pages.

Features
- Trending tracks (Deezer charts)
- Search songs/artists/albums
- 30s preview playback with a simple player (play/pause, prev/next, progress)
- Responsive, modern interface

Files
- `index.html` — app entry
- `style.css` — styling and responsive layout
- `script.js` — JSONP integration with Deezer, rendering, and player logic

Local testing
1. Open `index.html` in your browser.

Deploy to GitHub Pages
1. Create a GitHub repository and push this folder as the `main` branch.
2. In the repo Settings > Pages, select the `main` branch and the root folder.
3. Wait a few minutes; the site will be available at `https://USERNAME.github.io/REPO/`.

Notes
- This app uses Deezer's JSONP endpoints (`output=jsonp`) so no server or API key is required for search and charts. Previews are provided by Deezer and are ~30s.
- For production apps requiring advanced Deezer features, implement server-side OAuth and API proxying.
