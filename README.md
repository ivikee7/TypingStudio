# KeyPulse — Typing Practice & Live Test

A fast, zero-dependency, full-featured typing practice studio and live speed test built with pure HTML, CSS, and JavaScript. Designed for instant hosting on **GitHub Pages** with zero build steps.

## Features

- **Live Speed Tests**:
  - Time (`15s`, `30s`, `60s`, `120s`, custom), Words (`10`, `25`, `50`, `100`, custom), Quotes, Paragraphs, and Code snippets (`JavaScript`, `Python`, `HTML/CSS`, `TypeScript`, `Bash/SQL`).
  - Toggleable punctuation, numbers, symbols, and 4 difficulty levels (`Easy`, `Medium`, `Hard`, `Expert`).
  - Challenge modifiers: **Strict / Sudden Death**, **No Backspace (Confidence)**, **Blind Mode**, and **Ghost / Target Pace Caret**.
  - Seeded **Shareable Challenge Links** so anyone can take the exact same test word-for-word.
- **Live Bot Race**:
  - Race in real time against 3 simulated typists with adjustable rival WPM, live progress lanes, rankings, and finish summary.
- **Guided Practice Studio**:
  - Structured multi-tier curriculum (Home Row, Top Row, Bottom Row, Numbers, Punctuation & Symbols, Bigrams/Trigrams, Code & CLI).
  - **Adaptive Weak-Key Drills** generated automatically from your slowest and most frequently missed keys.
- **English Fluency Studio (Spoken + Written + Grammar)**:
  - **Grammar Lab**: 7 core topics (Tenses, Articles, Prepositions, Agreement, Conditionals, Passive & Modals, Confusables) with explanations + Fix-the-Sentence typing drills.
  - **Vocabulary Builder (CEFR B1–C2)**: Spaced-repetition (SRS) flashcards with IPA, spoken vs. formal written examples, audio pronunciation, and quiz mode.
  - **Speaking & Pronunciation Coach**: Real-life dialogues (Job Interview, Standup, Networking, Travel, Support), US/UK Web Speech playback (0.7x–1.15x), live microphone clarity scoring (Chrome/Edge/Safari), minimal pairs, and tongue twisters.
  - **Idioms, Phrasal Verbs & Collocations**: Searchable deck with common traps and audio examples.
  - **Writing Lab & Live Coach**: Prompts, timer, readability score (Flesch), lexical richness, filler-word detection, passive-voice hints, and phrasing upgrades.
  - **Listening Dictation & Sentence Builder**: Audio-to-text dictation with word-by-word diff grading + scrambled sentence builder.
  - One-click **Type in Arena** bridge sends any sentence, dialogue, idiom, or writing draft straight into KeyPulse.
- **Custom Text & File Import**:
  - Paste any text or upload `.txt` / `.md` files right in your browser (saved locally).
- **Interactive On-Screen Keyboard**:
  - Live next-key guidance, finger color-coding, Shift indicators, real-time hit/miss flashes, and per-key error/latency heatmap mode.
- **Deep Post-Test Results & Replay**:
  - Net WPM, Raw WPM, Accuracy %, Consistency %, character breakdown, Personal Best celebration.
  - Interactive SVG WPM & Error Timeline chart with hover tooltips.
  - Full **Keystroke Playback / Replay** with play/pause, speed toggle, and scrubber.
  - Shareable text summary and downloadable **PNG Result Card**.
- **Analytics & History**:
  - Daily streak tracker, 12-week activity heatmap, WPM trend chart, sortable per-key stats table, searchable history, CSV/JSON export & import.
- **Synthesized Keyboard Sounds (Web Audio API)**:
  - Zero external audio files — choose from Mechanical Click, Creamy Thock, Soft Typewriter, or Subtle Tick, with volume control.
- **6 Curated Themes + Full Customization**:
  - Midnight Slate, Nord Frost, Paper Light, Forest Terminal, Sunset Synth, and High Contrast.
  - Font family & size, caret styles (bar, block, underline), smooth caret, Focus Mode, Zen Mode, and Command Palette (`Ctrl+K`).

## Host on GitHub Pages

### Option A: Deploy from Branch (Fastest)
1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your branch (`main`) and folder (`/ (root)`), then click **Save**.
5. Your app will be live at `https://<your-username>.github.io/<repo-name>/` in under a minute.

### Option B: GitHub Actions (Included)
1. Push this repository to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow at `.github/workflows/deploy.yml` will deploy automatically on every push to `main` or `master`.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Tab` | Restart current test |
| `Tab` + `Enter` | Generate new text & restart |
| `Esc` | Pause / resume test (or close modal) |
| `Ctrl+K` (or `⌘K`) | Open Command Palette |
| `Ctrl+Enter` | Jump to next practice lesson |

## Local Usage

Open `index.html` directly in any modern browser, or serve it with any static server:

```bash
python3 -m http.server 8080
```
