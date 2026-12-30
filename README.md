# FocusTube

**Distraction-minimized YouTube video player**

Paste a YouTube URL, watch the video with custom controls, and keep a local history of recent videos. No accounts, no recommendations, no comments, no autoplay next.

## Features

- Paste standard YouTube, youtu.be, Shorts, or embed URLs
- Official YouTube IFrame Player API (no scraping or rehosting)
- Custom playback controls: play/pause, replay, seek, ±10s, volume, mute, speed, fullscreen
- Recent video history (localStorage, max 20, device-only)
- Dark, minimal, responsive UI
- Keyboard-accessible controls and clear error messages

## Technology stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router
- Lucide React icons
- YouTube IFrame Player API
- Vitest + React Testing Library
- Playwright (e2e ready)

## Quick start

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
npm run preview

# Unit tests
npm test
```

## Project structure

```
focustube/
├── public/favicon.svg
├── src/
│   ├── components/     # Header, UrlInput, VideoPlayer, PlayerControls, …
│   ├── pages/          # Home, Watch
│   ├── hooks/          # useYouTubePlayer
│   ├── utils/          # youtubeParser, storage
│   ├── types/          # video types
│   ├── styles/globals.css
│   ├── App.tsx
│   └── main.tsx
├── tests/              # Unit tests
└── README.md
```

## YouTube integration

FocusTube uses the **official YouTube IFrame Player API**.

- Script is loaded once and shared.
- Player parameters: `rel=0`, `controls=0` (custom UI), `playsinline=1`, `enablejsapi=1`, `modestbranding=1`.
- Custom controls call documented methods: `playVideo`, `pauseVideo`, `seekTo`, `setVolume`, `mute`/`unMute`, `setPlaybackRate`, etc.
- Errors from the API (private, embedding disabled, unavailable) are surfaced with clear messages.

### Known YouTube limitations

- YouTube-controlled ads, branding, and end-screen elements **cannot** be fully removed via the official embed API.
- `rel=0` limits related videos to the same channel where supported; it does not guarantee zero suggestions.
- Playback quality is managed automatically by YouTube; there is no reliable manual quality selector in the modern API.
- Some videos disallow embedding; FocusTube shows an error in those cases.

## Privacy & security

- No backend, no accounts, no analytics.
- Watch history is stored only in the browser’s `localStorage` under the key `focustube_recent_videos`.
- Only recognized YouTube domains and 11-character video IDs are accepted.
- User input is never injected as HTML or script.

## Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo in the Vercel dashboard. Framework preset: Vite.

### Netlify

```bash
npm run build
# Publish the `dist` folder
```

Or use the Netlify Git integration. Build command: `npm run build`, publish directory: `dist`.

## Acceptance criteria (MVP)

- [x] Valid YouTube URLs load and play
- [x] Invalid / non-YouTube URLs are rejected
- [x] Play, pause, replay, seek, ±10s, volume, mute, speed, fullscreen
- [x] Recent history (save, reopen, remove, clear, max 20, dedupe)
- [x] Responsive layout
- [x] Clear error states
- [x] Production build succeeds
- [x] README complete

## License

MIT
