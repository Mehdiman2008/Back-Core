# BackCore — Daily Core & Lower-Back Routine

A guided **6–8 minute daily routine** for core stability and supporting mild
anterior pelvic tilt / lower-back posture. It walks you through the circuit
hands-free with a clear timer, beeps, and optional voice cues, then tracks your
progress across a 30-day program — all stored locally in your browser.

> **Disclaimer:** This app is for general fitness guidance only. Stop if you
> feel pain, numbness, or symptoms. Consult a qualified clinician if you have
> back pain or medical concerns.

---

## The routine

One circuit, repeated **twice**, with a 5-second lead-in and 10-second rests
between moves (~7 minutes total):

| # | Move | Duration |
|---|------|----------|
| 1 | Bird Dog | 60s |
| 2 | Side Plank — Right | 30s |
| 3 | Side Plank — Left | 30s |
| 4 | Modified Curl-Up | 60s |

Each move shows an illustration, key form cues, and common mistakes to avoid.

## Features

- **Start routine** with an accurate per-move countdown timer (drift-free,
  timestamp-based).
- **Auto-advance** through moves with 10-second rests in between.
- **Beeps** on start / rest / transitions, plus a 3-2-1 countdown tick and a
  completion chime (Web Audio API).
- **Voice cues** — "Start Bird Dog", "Rest. Next: Side Plank Right",
  "Session complete" (browser SpeechSynthesis). Toggle beeps and voice on/off.
- **Manual controls:** Pause / Resume, Next move, Previous move, Restart session.
- **Mark today complete** at the end; progress saved to `localStorage`.
- **Dashboard:** current streak, completed days, total sessions, and % through
  the 30-day program.
- **30-day tracker** with completed days highlighted.
- **Reset progress** any time.
- **Light / dark mode**, mobile-first, large touch targets.

---

## Run it locally

Requirements: **Node.js 18.17+** (or 20+).

```bash
npm install
npm run dev
```

Open <http://localhost:3000> on your phone or desktop.

Production build:

```bash
npm run build
npm start
```

---

## Deploy to Vercel

This is a stock Next.js (App Router) app, so it deploys with zero config.

**Option A — Git (recommended)**
1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework is auto-detected as **Next.js** — click **Deploy**. Done.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

No environment variables or backend are required — all data lives in the
browser's `localStorage`.

---

## Project structure

```
backcore/
├── app/
│   ├── layout.js        Root layout + no-flash theme script
│   ├── page.js          Single-page app: screen state, theme, prefs, progress
│   └── globals.css      All styling (dark/light tokens, premium UI)
├── components/
│   ├── Dashboard.js     Home screen (status, stats, tracker, preview)
│   ├── RoutinePlayer.js Timer engine, audio/voice cues, controls
│   ├── Completion.js    End-of-session screen
│   ├── Illustrations.js SVG figures for each exercise
│   └── Icons.js         Inline SVG icons
├── lib/
│   ├── routine.js       Exercise data + session builder  ← edit the routine here
│   ├── audio.js         Beeps (Web Audio) + voice (SpeechSynthesis)
│   ├── storage.js       localStorage read/write (SSR-safe)
│   └── progress.js      Dates, streak, stats, tracker maths
├── package.json
└── next.config.mjs
```

## Customizing

- **Change durations, rests, or moves:** edit `lib/routine.js`
  (`EXERCISES`, `CIRCUIT`, `REST_SECONDS`, `GET_READY_SECONDS`, `CIRCUIT_ROUNDS`).
- **Change program length:** edit `PROGRAM_DAYS` in `lib/routine.js`.
- **Colors / theme:** edit the CSS custom properties at the top of
  `app/globals.css` (`[data-theme="dark"]` / `[data-theme="light"]`).

## localStorage keys

| Key | Contents |
|-----|----------|
| `backcore.progress.v1` | `{ startDate, completedDates[], totalSessions }` |
| `backcore.prefs.v1` | `{ sound, voice }` |
| `backcore.theme.v1` | `"dark"` or `"light"` |

## Notes

- Audio is unlocked by the first tap on **Start routine** (required by mobile
  autoplay rules). Beeps/voice won't play before that interaction.
- Voice cue availability and the specific voice depend on the browser/OS
  SpeechSynthesis support.
- Keep the screen awake during a session (the timer pauses if the OS suspends
  the tab). A future enhancement could add the Screen Wake Lock API.
