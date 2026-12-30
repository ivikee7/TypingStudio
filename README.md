# TypingStudio — Professional Typing Practice & Live Speed Test

A fast, zero-dependency, professional typing practice studio and live WPM speed test built with pure HTML, CSS, and JavaScript. Designed for instant hosting on **GitHub Pages** with zero build steps.

## Features

- **Home Dashboard**:
  - Daily goal ring (adjustable `5–30 min`), unified XP & levels, 9 typing achievements, daily featured quote, and 1-click mode launcher.
- **Live Speed Tests**:
  - Time (`15s`, `30s`, `60s`, `120s`, custom), Words (`10`, `25`, `50`, `100`, custom), Quotes, Prose, and Code snippets (`JavaScript`, `TypeScript`, `Python`, `HTML/CSS`, `CLI/SQL`).
  - Toggleable punctuation, numbers, symbols, and 4 difficulty levels (`easy`, `medium`, `hard`, `expert` — 2,100+ words).
  - Challenge modifiers: **Sudden Death**, **No Backspace (Confidence)**, **Blind Mode**, and **Pace / PB Ghost Caret**.
  - Seeded **Shareable Challenge Links** so anyone can take the exact same test word-for-word.
- **Live Feeds & Infinite Procedural Generators**:
  - **Live Wikipedia Articles** & **Live Quotes** (with automatic offline fallback).
  - Infinite **Numbers, Dates, Times & Currency**, **Hard Bigram**, and **Procedural Code** drills.
- **Live Bot Race**:
  - Race in real time against 3 adaptive simulated typists (`35`–`120 WPM`) with live progress lanes and podium ranking.
- **Guided Practice Studio**:
  - 17 structured touch-typing lessons across 6 tiers (Home Row, Top Row, Bottom Row, Numbers & Symbols, Bigrams & Flow, Code & CLI) with 3-star mastery.
  - **Adaptive Weak-Key Trainer** generated automatically from your slowest and most frequently missed keys.
- **Custom Text & File Import**:
  - Paste any text or upload local `.txt` / `.md` / code files right in your browser (saved locally).
- **Interactive On-Screen Keyboard**:
  - Live next-key + opposite-Shift highlights, finger color-coding, hit/miss flashes, and accuracy/latency heatmap mode.
- **Deep Post-Test Results, Coaching & Replay**:
  - Net/Raw WPM, Accuracy %, Consistency %, personalized Coach Tip, PB celebration confetti.
  - Interactive SVG WPM & Error Timeline chart with hover tooltips, missed keys, and slowest bigrams.
  - Full **Keystroke Replay** (play/pause, speed toggle, timeline scrubber), shareable summary, and downloadable **PNG Result Card**.
- **Analytics & History**:
  - Daily streak tracker, 14-week activity heatmap, WPM trend chart, sortable per-key stats table, searchable history, and CSV/JSON export & import.
- **Audio, Themes & Shortcuts**:
  - Zero-file Web Audio API synthesized sounds (`Thock`, `Click`, `Typewriter`, `Tick`, `Off`).
  - 6 curated themes (`Midnight Slate`, `Nord Frost`, `Paper Light`, `Forest Terminal`, `Sunset Synth`, `High Contrast`), Focus Mode, Zen Mode, Quick Guide (`?`), and `Ctrl+K` Command Palette.

## Host on GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch** (`main`, `/ (root)`) **or** **GitHub Actions** (uses `.github/workflows/deploy.yml`).
4. Live at `https://<your-username>.github.io/<repo-name>/`.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Tab` | Restart current test |
| `Tab` + `Enter` | Generate new text & restart |
| `Esc` | Pause / resume test (or close modal) |
| `Ctrl+K` (or `⌘K`) | Open Command Palette |
| `Ctrl+Enter` | Jump to next practice lesson |
| `?` | Open Quick Guide & Touch Typing Basics |
