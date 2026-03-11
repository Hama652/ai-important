Project Spec — Deezer Trends Mini Player

Objective
- Build a modern, responsive single-page app that shows trending tracks and supports quick 30s previews using Deezer's public API.

Core Requirements
- Display trending tracks (Deezer charts) on load.
- Provide a search box for songs/artists/albums.
- Play 30s preview clips with basic controls (play/pause, prev/next, progress).
- Deployable as a static site (GitHub Pages).

Design Notes
- Use Deezer JSONP endpoints so the app remains serverless.
- Keep UI minimal, with cards for trending tracks and a compact floating player.

Stretch Goals
- Add queue/playlist management and persistence
- Add favorites (localStorage)
- Add OAuth flow for enhanced Deezer API features
