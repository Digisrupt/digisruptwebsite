# Digisrupt website

Vite + React + react-router, plain CSS, Plus Jakarta Sans (self-hosted via @fontsource).

- `npm run dev` — dev server (http://localhost:5173)
- `npm run build` — production build to `dist/`
- `npm run video` — re-encode `../Digisrupt 3.mp4` into `public/hero-1080.mp4` (desktop), `hero-720.mp4` (phones), `poster.jpg` (ffmpeg-static). Quality is the `crf` number in `scripts/video.mjs` (lower = sharper, bigger file).

Copy lives in `src/content.js` (lists) and `src/pages.jsx` (page text).
Photos: free Unsplash images in `public/img` (Unsplash licence, no credit required).
Booking: set `CAL_URL` in `src/content.js` to your Google Calendar appointment-schedule link; the Book page embeds it.
Production hosting needs an SPA fallback (all routes serve `index.html`).
