/* TypingStudio — Home Hub, Daily Goal Ring, XP/Levels, Typing Achievements & Smart Coaching */
window.KP = window.KP || {};

KP.Home = (function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const GOAL_KEY = "kp_daily_goal_min_v1";

  const LEVEL_TITLES = [
    "Beginner",
    "Warming Up",
    "Steady Hands",
    "Focused Typist",
    "Rhythm Builder",
    "Fluent Fingers",
    "Speed Specialist",
    "Keystroke Pro",
    "Grandmaster",
    "TypingStudio Legend"
  ];

  function getDailyGoalMin() {
    return KP.Storage.getDailyGoalMin();
  }

  function setDailyGoalMin(mins) {
    KP.Storage.setDailyGoalMin(mins);
    render();
  }

  function getLevelInfo() {
    const history = KP.Storage.getHistory();
    const lessonProg = KP.Storage.getLessonProgress();
    const starsTotal = Object.values(lessonProg).reduce((a, l) => a + (l.stars || 0), 0);
    const typingXP = history.reduce(
      (acc, h) => acc + Math.max(8, Math.round((h.elapsed || 0) * 0.6 + (h.wpm || 0) * 0.25)),
      0
    );
    const totalXP = typingXP + starsTotal * 20;
    const xpPerLevel = 250;
    const level = Math.floor(totalXP / xpPerLevel) + 1;
    const intoLevel = totalXP % xpPerLevel;
    const title = LEVEL_TITLES[Math.min(LEVEL_TITLES.length - 1, level - 1)];
    return { totalXP, level, title, intoLevel, xpPerLevel };
  }

  function getBadges(summary, lv, lessonsDone, bestAcc) {
    return [
      { id: "first", mark: "1", name: "First Run", sub: "Finish 1 test", ok: summary.totalRuns >= 1 },
      { id: "ten", mark: "10", name: "Consistent", sub: "Finish 10 runs", ok: summary.totalRuns >= 10 },
      { id: "wpm50", mark: "50", name: "50 WPM Club", sub: "Hit 50+ WPM", ok: summary.bestWpm >= 50 },
      { id: "wpm80", mark: "80", name: "80 WPM Pro", sub: "Hit 80+ WPM", ok: summary.bestWpm >= 80 },
      { id: "wpm100", mark: "100", name: "100 WPM Elite", sub: "Hit 100+ WPM", ok: summary.bestWpm >= 100 },
      { id: "acc98", mark: "98%", name: "Precision Sniper", sub: "98%+ accuracy", ok: bestAcc >= 98 },
      { id: "streak3", mark: "3d", name: "3-Day Streak", sub: "Practice 3 days", ok: summary.streak >= 3 },
      { id: "lessons", mark: "★", name: "Lesson Scholar", sub: "3+ lessons done", ok: lessonsDone >= 3 },
      { id: "xp500", mark: "XP", name: "Rising Star", sub: "Reach 500 XP", ok: lv.totalXP >= 500 }
    ];
  }

  function getDailyChallenge() {
    const quotes = KP.DATA.QUOTES;
    const dayIndex = Math.floor(Date.now() / 86400000);
    return quotes[dayIndex % quotes.length];
  }

  function getCoachingTip(record, runKeyStats) {
    if (!record) return null;
    if (record.suddenDeathFailed) {
      return {
        text: "Sudden Death ended on your first typo. Slow down slightly and focus on deliberate finger returns.",
        actionLabel: "Retry Cleanly",
        action: "retry"
      };
    }
    if (record.accuracy < 92) {
      return {
        text: `Accuracy was ${record.accuracy}%. Ease off speed by ~10% and aim for 96%+ — clean muscle memory drives faster net WPM.`,
        actionLabel: "Practice Weak Keys",
        action: "weak"
      };
    }
    if (record.consistency < 75) {
      return {
        text: `Your pace fluctuated (${record.consistency}% consistency). Turn on the Pace Ghost caret to smooth out bursts and pauses.`,
        actionLabel: "Enable Pace Caret",
        action: "pace"
      };
    }
    const missedCount = Object.keys(runKeyStats || {}).filter((k) => runKeyStats[k].misses > 0).length;
    if (record.isPB) {
      return {
        text: `Personal Best! ${record.wpm} WPM at ${record.accuracy}% accuracy. Ready to test your stamina on a 60-second run?`,
        actionLabel: "Try 60s Test",
        action: "60s"
      };
    }
    if (missedCount >= 2) {
      return {
        text: `Solid rhythm! Drilling the ${missedCount} keys you missed in this run will raise your net WPM even further.`,
        actionLabel: "Drill Missed Keys",
        action: "weak"
      };
    }
    return {
      text: `Crisp run (${record.wpm} WPM · ${record.accuracy}% acc). Try Developer Code mode or Dates & Currency drills next!`,
      actionLabel: "Try Code Mode",
      action: "code"
    };
  }

  function render() {
    const root = $("viewHome");
    if (!root) return;

    const history = KP.Storage.getHistory();
    const summary = KP.Storage.getSummaryStats();
    const bestAcc = history.length ? Math.max(...history.map((h) => h.accuracy || 0)) : 0;
    const daily = KP.Storage.getDailyActivity();
    const todayKey = KP.Storage.getTodayKey();
    const todaySec = daily[todayKey]?.seconds || 0;
    const goalMin = getDailyGoalMin();
    const goalPct = Math.min(100, Math.round((todaySec / (goalMin * 60)) * 100));
    const circumference = 2 * Math.PI * 38;
    const dashOffset = circumference - (goalPct / 100) * circumference;

    const lessonProg = KP.Storage.getLessonProgress();
    const lessonsDone = Object.values(lessonProg).filter((l) => l.stars >= 1).length;
    const weak = KP.Storage.getWeakKeys(4);
    const lv = getLevelInfo();
    const xpPct = Math.round((lv.intoLevel / lv.xpPerLevel) * 100);
    const badges = getBadges(summary, lv, lessonsDone, bestAcc);
    const unlockedCount = badges.filter((b) => b.ok).length;
    const challenge = getDailyChallenge();
    const todayRuns = history.filter((h) => h.dateKey === todayKey);
    const doneWarmup = todayRuns.length >= 1;
    const doneAdaptive = todayRuns.some((h) => h.mode === "practice" || h.subMode === "Weak-Key Drill" || h.subMode === "Letter Unlock");
    const doneBench = todayRuns.some((h) => (h.elapsed || 0) >= 55 || h.subMode === "1m");
    const adaptiveState = window.KP && KP.Adaptive ? KP.Adaptive.getState() : { unlockedCount: 6, totalLetters: 26 };
    const expLevel = KP.Storage.getSettings().experienceLevel || "";

    const greeting =
      summary.totalRuns === 0
        ? "Welcome to TypingStudio"
        : summary.streak >= 3
          ? `${summary.streak}-day streak — keep the momentum`
          : "Ready to sharpen your typing speed?";

    root.innerHTML = `
      <div class="level-picker">
        <span class="lp-label">Tailor TypingStudio to your level:</span>
        <div class="lp-pills">
          <button class="lp-btn ${expLevel === "beginner" ? "active" : ""}" data-exp="beginner">Beginner · Learning Keys</button>
          <button class="lp-btn ${expLevel === "intermediate" ? "active" : ""}" data-exp="intermediate">Intermediate · Building Speed</button>
          <button class="lp-btn ${expLevel === "pro" ? "active" : ""}" data-exp="pro">Pro · Max WPM &amp; Code</button>
        </div>
      </div>

      <div class="home-hero">
        <div style="position:relative;z-index:1">
          <div class="hero-eyebrow">
            <span>Lv. ${lv.level} · ${esc(lv.title)}</span>
            <span>·</span>
            <span>${lv.totalXP} XP</span>
          </div>
          <h1 class="hero-title">${esc(greeting)}</h1>
          <p class="hero-desc">
            A fast, distraction-free typing studio with live WPM tests, guided touch-typing lessons, adaptive weak-key drills, bot races, code syntax, live Wikipedia articles, and keystroke replay.
          </p>
          <div class="hero-cta-row">
            <button class="btn primary" data-go="test">Start 30s Speed Test</button>
            <button class="btn" data-go="unlock">Letter-Unlock Drill</button>
            <button class="btn" data-go="${weak.length ? "weak" : "code"}">${weak.length ? "Weak Keys" : "Code Mode"}</button>
          </div>
        </div>

        <div class="goal-card">
          <div class="goal-ring-wrap">
            <svg class="goal-ring" viewBox="0 0 92 92" aria-hidden="true">
              <circle class="goal-ring-bg" cx="46" cy="46" r="38"></circle>
              <circle class="goal-ring-fg" cx="46" cy="46" r="38"
                stroke-dasharray="${circumference.toFixed(1)}"
                stroke-dashoffset="${dashOffset.toFixed(1)}"></circle>
            </svg>
            <div class="goal-ring-center">
              <strong>${goalPct}%</strong>
              <small>goal</small>
            </div>
          </div>
          <div class="goal-info">
            <div class="goal-level">Daily Goal: ${Math.floor(todaySec / 60)}m / ${goalMin}m</div>
            <div class="goal-xp-bar"><div class="goal-xp-fill" style="width:${xpPct}%"></div></div>
            <div class="goal-meta">
              <span>${lv.intoLevel}/${lv.xpPerLevel} XP to Lv. ${lv.level + 1}</span>
              <select id="dailyGoalSelect" class="mini-select" style="padding:2px 6px;font-size:0.72rem" aria-label="Daily goal minutes">
                ${[5, 10, 15, 20, 30, 45, 60].map((m) => `<option value="${m}" ${m === goalMin ? "selected" : ""}>${m}m</option>`).join("")}
              </select>
            </div>
            <div class="goal-meta">
              <span>Best: <strong>${summary.bestWpm} WPM</strong></span>
              <span>Avg Acc: <strong>${summary.avgAcc || 0}%</strong></span>
            </div>
          </div>
        </div>
      </div>

      <div class="routine-card">
        <div class="home-section-head">
          <h3>Today's Guided Routine</h3>
          <span class="muted-small">${[doneWarmup, doneAdaptive, doneBench].filter(Boolean).length}/3 complete</span>
        </div>
        <div class="routine-steps">
          <button class="rt-step ${doneWarmup ? "done" : ""}" data-go="test">
            <span class="rt-num">${doneWarmup ? "✓" : "1"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">Warm-Up Run</span><span class="rt-sub">Quick 30s or 2m focus</span></span>
          </button>
          <button class="rt-step ${doneAdaptive ? "done" : ""}" data-go="unlock">
            <span class="rt-num">${doneAdaptive ? "✓" : "2"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">Adaptive Unlock (${adaptiveState.unlockedCount}/${adaptiveState.totalLetters})</span><span class="rt-sub">Keybr-style muscle memory</span></span>
          </button>
          <button class="rt-step ${doneBench ? "done" : ""}" data-go="bench1m">
            <span class="rt-num">${doneBench ? "✓" : "3"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">1-Minute Benchmark</span><span class="rt-sub">Lock in today's PB WPM</span></span>
          </button>
        </div>
      </div>

      <div class="home-section-head">
        <h3>Choose Your Practice Mode</h3>
        <span class="muted-small">Press <kbd>Ctrl+K</kbd> anytime to jump fast</span>
      </div>
      <div class="quick-grid">
        <button class="quick-card" data-go="test">
          <div class="qc-icon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>
          <div class="qc-title">Live Speed Test</div>
          <div class="qc-desc">Timed, word-count, quote &amp; prose benchmarks with live WPM, ghost caret, replay, and PNG score cards.</div>
          <div class="qc-foot"><span>${summary.totalRuns} completed</span><span>Start →</span></div>
        </button>
        <button class="quick-card" data-go="practice">
          <div class="qc-icon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
          <div class="qc-title">Touch Typing Course</div>
          <div class="qc-desc">17 structured lessons from Home Row to symbols with finger color-coding and 3-star mastery.</div>
          <div class="qc-foot"><span>${lessonsDone}/${KP.DATA.LESSONS.length} started</span><span>Open →</span></div>
        </button>
        <button class="quick-card" data-go="weak">
          <div class="qc-icon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
          <div class="qc-title">Weak-Key Trainer</div>
          <div class="qc-desc">Adaptive drills generated automatically from your slowest and most frequently missed keys.</div>
          <div class="qc-foot"><span>${weak.length ? `Targets: ${weak.map((w) => w.char.toUpperCase()).join(", ")}` : "Adaptive"}</span><span>Drill →</span></div>
        </button>
        <button class="quick-card" data-go="race">
          <div class="qc-icon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg></div>
          <div class="qc-title">Live Bot Race</div>
          <div class="qc-desc">Compete in real time against 3 adaptive AI typists from Beginner (35 WPM) to Elite (120 WPM).</div>
          <div class="qc-foot"><span>4-lane track</span><span>Race →</span></div>
        </button>
        <button class="quick-card" data-go="code">
          <div class="qc-icon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
          <div class="qc-title">Developer Code Mode</div>
          <div class="qc-desc">Build fluency on real JavaScript, TypeScript, Python, HTML/CSS, and Bash/SQL syntax with indentation.</div>
          <div class="qc-foot"><span>5 languages</span><span>Code →</span></div>
        </button>
        <button class="quick-card" data-go="custom">
          <div class="qc-icon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></div>
          <div class="qc-title">Custom Text &amp; Import</div>
          <div class="qc-desc">Paste notes, articles, or upload local .txt / .md / code files privately inside your browser.</div>
          <div class="qc-foot"><span>${KP.Storage.getCustomTexts().length} saved</span><span>Open →</span></div>
        </button>
      </div>

      <div class="home-bottom-grid">
        <div class="daily-card">
          <div class="routine-card">
        <div class="home-section-head">
          <h3>Today's Guided Routine</h3>
          <span class="muted-small">${[doneWarmup, doneAdaptive, doneBench].filter(Boolean).length}/3 complete</span>
        </div>
        <div class="routine-steps">
          <button class="rt-step ${doneWarmup ? "done" : ""}" data-go="test">
            <span class="rt-num">${doneWarmup ? "✓" : "1"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">Warm-Up Run</span><span class="rt-sub">Quick 30s or 2m focus</span></span>
          </button>
          <button class="rt-step ${doneAdaptive ? "done" : ""}" data-go="unlock">
            <span class="rt-num">${doneAdaptive ? "✓" : "2"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">Adaptive Unlock (${adaptiveState.unlockedCount}/${adaptiveState.totalLetters})</span><span class="rt-sub">Keybr-style muscle memory</span></span>
          </button>
          <button class="rt-step ${doneBench ? "done" : ""}" data-go="bench1m">
            <span class="rt-num">${doneBench ? "✓" : "3"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">1-Minute Benchmark</span><span class="rt-sub">Lock in today's PB WPM</span></span>
          </button>
        </div>
      </div>

      <div class="home-section-head">
            <h3>Daily Featured Quote</h3>
            <span class="level-badge">Today</span>
          </div>
          <div class="daily-quote">"${esc(challenge.text)}"<div class="muted-small" style="text-align:right;margin-top:6px">— ${esc(challenge.author)}</div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn primary" id="dailyTypeBtn">Type This Quote</button>
            <button class="btn" id="dailyWikiBtn">Fresh Wikipedia Article</button>
            <button class="btn" data-go="stats">View Analytics</button>
          </div>
        </div>

        <div class="daily-card">
          <div class="routine-card">
        <div class="home-section-head">
          <h3>Today's Guided Routine</h3>
          <span class="muted-small">${[doneWarmup, doneAdaptive, doneBench].filter(Boolean).length}/3 complete</span>
        </div>
        <div class="routine-steps">
          <button class="rt-step ${doneWarmup ? "done" : ""}" data-go="test">
            <span class="rt-num">${doneWarmup ? "✓" : "1"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">Warm-Up Run</span><span class="rt-sub">Quick 30s or 2m focus</span></span>
          </button>
          <button class="rt-step ${doneAdaptive ? "done" : ""}" data-go="unlock">
            <span class="rt-num">${doneAdaptive ? "✓" : "2"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">Adaptive Unlock (${adaptiveState.unlockedCount}/${adaptiveState.totalLetters})</span><span class="rt-sub">Keybr-style muscle memory</span></span>
          </button>
          <button class="rt-step ${doneBench ? "done" : ""}" data-go="bench1m">
            <span class="rt-num">${doneBench ? "✓" : "3"}</span>
            <span class="rt-info"><span class="rt-title" style="display:block">1-Minute Benchmark</span><span class="rt-sub">Lock in today's PB WPM</span></span>
          </button>
        </div>
      </div>

      <div class="home-section-head">
            <h3>Achievements</h3>
            <span class="muted-small">${unlockedCount}/${badges.length} unlocked</span>
          </div>
          <div class="badge-grid">
            ${badges
              .map(
                (b) => `
              <div class="ach-badge ${b.ok ? "unlocked" : ""}" title="${esc(b.sub)}">
                <div class="ach-icon">${b.mark}</div>
                <div class="ach-name">${esc(b.name)}</div>
                <div class="ach-sub">${esc(b.sub)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    $("dailyGoalSelect").onchange = (e) => setDailyGoalMin(Number(e.target.value));
    $("dailyTypeBtn").onclick = () => {
      if (KP.startCustomPassage) KP.startCustomPassage(`Daily Quote · ${challenge.author}`, challenge.text, "Daily");
    };
    $("dailyWikiBtn").onclick = async () => {
      const btn = $("dailyWikiBtn");
      btn.textContent = "Loading...";
      const item = await KP.Live.fetchLiveWikiParagraph();
      btn.textContent = "Fresh Wikipedia Article";
      if (KP.startCustomPassage) KP.startCustomPassage(item.title, item.text, item.live ? "Live" : "Prose");
    };

    root.querySelectorAll("[data-go]").forEach((btn) => {
      btn.onclick = () => {
        const dest = btn.dataset.go;
        if (KP.navigate) KP.navigate(dest);
      };
    });

    root.querySelectorAll("[data-exp]").forEach((btn) => {
      btn.onclick = () => {
        if (KP.applyExperiencePreset) KP.applyExperiencePreset(btn.dataset.exp);
        render();
      };
    });
  }

  return {
    render,
    getLevelInfo,
    getCoachingTip
  };
})();
