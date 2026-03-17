# FocusFlow

A Windows desktop app for tracking focus time and application usage — with dashboards, timelines, and detailed reports.

## What it does

- **Auto-tracks** which apps you use and for how long
- **Focus sessions** with timers and distraction blocking
- **Dashboard** with daily/weekly productivity scores
- **Timeline** view of your entire day
- **Reports** with charts and breakdowns by category
- **App usage** stats ranked by time spent

## Structure

```
focusflow/
├── app/          # Electron desktop app (Windows)
└── landing/      # Next.js marketing site
```

## Running locally

### Desktop App

```bash
cd app
npm install
npm run dev
```

### Landing Page

```bash
cd landing
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- **Desktop:** Electron + React + Vite + Tailwind CSS
- **Landing:** Next.js 14 + Tailwind CSS + Framer Motion
