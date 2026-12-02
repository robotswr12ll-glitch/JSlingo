# JSLingo

**A Duolingo-style gamified JavaScript learning app with live code execution.**

Learn JavaScript through bite-sized, interactive lessons — earn XP, keep your streak alive, climb leagues, and watch your code change a real live webpage as you type. Built for visual learners: every concept is *proven*, not just explained.

![React](https://img.shields.io/badge/React-18-61dafb) ![Vite](https://img.shields.io/badge/Vite-6-a855f7) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e)

---

## Why I built this

Most coding platforms either drown you in documentation or lock the good stuff behind paywalls and energy meters. I wanted the Duolingo loop — short lessons, instant feedback, streaks that actually make you come back — but for JavaScript, and with **visual proof**: a real editor where you watch the DOM change, the console output appear, and animations run as you code.

## Features

- **20+ lessons across 5 units** — from `console.log` to building full to-do apps, quiz games, and weather dashboards
- **5 exercise types** — multiple choice, predict-the-output, fill-the-blank, find-the-bug, and hands-on write-code with automated grading
- **Live Sandpack editor** — real code execution in the browser with a split editor/preview pane. DOM lessons show a live webpage that visibly changes as you type
- **Gamification engine** — XP with diminishing repeats, timezone-safe streaks (no midnight-reset bugs), hearts with practice-to-refill, weekly leagues against simulated competitors, 14 unlockable achievements
- **Custom visual proof components** — an animated event-loop visualizer (call stack → Web APIs → microtask queue) and a step-through variable tracer for loops and closures
- **Offline-tolerant sync** — localStorage write-behind cache with Supabase as source of truth; progress survives a closed tab or airplane mode
- **PWA-ready** — installable, works offline for completed lessons

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | React 18 + Vite | Fast HMR, component-based lesson engine |
| Styling | Tailwind CSS v3 | Utility-first, consistent Duolingo-inspired design system |
| Code execution | Sandpack (CodeSandbox) | In-browser bundler, live DOM preview, free (Apache 2.0) |
| Backend | Supabase | Postgres + Auth + RLS on a generous free tier |
| State | Zustand | Lightweight client store for gamification state |
| Hosting | Vercel | Zero-config deploys from git |

## Getting started

```bash
git clone https://github.com/YOUR_USERNAME/jslingo.git
cd jslingo
npm install
cp .env.example .env   # fill in your Supabase credentials
npm run dev