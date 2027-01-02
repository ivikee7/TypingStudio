/* TypingStudio — Persistence, Settings, Stats, Streaks, Lessons, Custom Texts, Export/Import */
window.KP = window.KP || {};

KP.Storage = (function () {
  const KEYS = {
    settings: "kp_settings_v1",
    history: "kp_history_v1",
    keyStats: "kp_keystats_v1",
    keyStatsByLang: "kp_keystats_lang_v1",
    lessons: "kp_lessons_v1",
    customTexts: "kp_custom_v1",
    personalBests: "kp_pb_v1",
    daily: "kp_daily_v1",
    lastReplay: "kp_last_replay_v1",
    dailyGoalMin: "kp_daily_goal_min_v1"
  };

  const DEFAULT_SETTINGS = {
    theme: "midnight",
    customAccent: "",
    experienceLevel: "", // "" | beginner | intermediate | pro
    fontFamily: "mono",
    fontSize: "lg",
    caretStyle: "bar",
    smoothCaret: true,
    showKeyboard: true,
    keyboardLayout: "auto", // auto | en | dvorak | colemak | colemak-dh | workman | hi | hi-remington | fr | de | ar | ru | ...
    useBuiltInLayout: true, // automatically type the active visual layout even on an English OS keyboard
    fingerColors: true,
    showHandGuide: true,
    focusMode: false,
    zenMode: false,
    showLiveWpm: true,
    soundProfile: "thock",
    soundVolume: 0.55,
    soundError: true,
    soundComplete: true,
    paceMode: "off", // off | pb | custom
    paceWpm: 60,
    strictMode: "normal", // normal | sudden | confidence | blind
    difficulty: "medium",
    punctuation: false,
    numbers: false,
    symbols: false,
    codeLang: "javascript",
    quoteLength: "all",
    timeDuration: 30,
    wordCount: 25,
    botWpm: 55
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore quota errors gracefully
    }
  }

  function getTodayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getSettings() {
    return Object.assign({}, DEFAULT_SETTINGS, readJSON(KEYS.settings, {}));
  }

  function saveSettings(partial) {
    const next = Object.assign({}, getSettings(), partial);
    writeJSON(KEYS.settings, next);
    return next;
  }

  function getHistory() {
    const arr = readJSON(KEYS.history, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveHistory(arr) {
    const limit = (window.KP_CONFIG && KP_CONFIG.HISTORY_LIMIT) || 500;
    writeJSON(KEYS.history, arr.slice(0, limit));
  }

  function getKeyStats(langCode = null) {
    if (!langCode || langCode === "all") return readJSON(KEYS.keyStats, {});
    const byLang = readJSON(KEYS.keyStatsByLang, {});
    if (byLang[langCode]) return byLang[langCode];
    // Existing pre-multilang keyStats belong to English
    return langCode === "en" ? readJSON(KEYS.keyStats, {}) : {};
  }

  function mergeKeyStats(runKeyStats, langCode = "en") {
    const mergeInto = (target) => {
      Object.keys(runKeyStats || {}).forEach((ch) => {
        const k = ch.toLowerCase();
        if (!target[k]) target[k] = { hits: 0, misses: 0, totalMs: 0, countMs: 0 };
        const src = runKeyStats[ch];
        target[k].hits += src.hits || 0;
        target[k].misses += src.misses || 0;
        target[k].totalMs += src.totalMs || 0;
        target[k].countMs += src.countMs || 0;
      });
    };

    const total = readJSON(KEYS.keyStats, {});
    mergeInto(total);
    writeJSON(KEYS.keyStats, total);

    const byLang = readJSON(KEYS.keyStatsByLang, {});
    if (!byLang[langCode]) byLang[langCode] = {};
    mergeInto(byLang[langCode]);
    writeJSON(KEYS.keyStatsByLang, byLang);
    return total;
  }

  function getPersonalBests() {
    return readJSON(KEYS.personalBests, {});
  }

  function getPBKey(entry) {
    if (entry.mode === "time") return `time_${entry.subMode || entry.duration}`;
    if (entry.mode === "words") return `words_${entry.subMode}`;
    if (entry.mode === "quote") return `quote_${entry.subMode || "all"}`;
    if (entry.mode === "code") return `code_${entry.subMode || "js"}`;
    return `${entry.mode}_${entry.subMode || "std"}`;
  }

  function recordResult(entry, runKeyStats, replayEvents) {
    const history = getHistory();
    const langCode = entry.lang || (window.KP && KP.Languages ? KP.Languages.getActiveCode() : "en");
    const record = Object.assign(
      {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        dateKey: getTodayKey(),
        lang: langCode
      },
      entry
    );

    const pbs = getPersonalBests();
    const pbKey = getPBKey(record);
    const prevPB = pbs[pbKey];
    let isPB = false;
    const eligibleForPB =
      record.accuracy >= 70 &&
      record.elapsed >= 4 &&
      ["time", "words", "quote", "paragraph", "code", "race"].includes(record.mode);

    if (eligibleForPB && (!prevPB || record.wpm > prevPB.wpm)) {
      isPB = true;
      pbs[pbKey] = {
        wpm: record.wpm,
        rawWpm: record.rawWpm,
        accuracy: record.accuracy,
        timestamp: record.timestamp,
        buckets: record.buckets || []
      };
      writeJSON(KEYS.personalBests, pbs);
    }
    record.isPB = isPB;
    record.pbKey = pbKey;

    history.unshift(record);
    saveHistory(history);

    mergeKeyStats(runKeyStats, langCode);

    // Update daily activity
    const daily = readJSON(KEYS.daily, {});
    const today = record.dateKey;
    if (!daily[today]) {
      daily[today] = { count: 0, seconds: 0, bestWpm: 0, sumWpm: 0 };
    }
    daily[today].count += 1;
    daily[today].seconds += Math.round(record.elapsed || 0);
    daily[today].bestWpm = Math.max(daily[today].bestWpm, record.wpm || 0);
    daily[today].sumWpm += record.wpm || 0;
    writeJSON(KEYS.daily, daily);

    // Update lesson progress if applicable
    if (record.mode === "practice" && record.lessonId) {
      updateLessonProgress(record.lessonId, record.wpm, record.accuracy, record.targetWpm, record.targetAcc);
    }

    if (replayEvents && replayEvents.length > 0) {
      try {
        sessionStorage.setItem(KEYS.lastReplay, JSON.stringify(replayEvents.slice(0, 2000)));
      } catch {
        // ignore sessionStorage overflow
      }
    }

    return { record, isPB, prevPB: prevPB ? prevPB.wpm : 0 };
  }

  function deleteResult(id) {
    const history = getHistory().filter((h) => h.id !== id);
    saveHistory(history);
    return history;
  }

  function getLessonProgress() {
    return readJSON(KEYS.lessons, {});
  }

  function updateLessonProgress(lessonId, wpm, acc, targetWpm = 30, targetAcc = 95) {
    const progress = getLessonProgress();
    const cur = progress[lessonId] || { bestWpm: 0, bestAcc: 0, stars: 0, attempts: 0 };
    cur.attempts += 1;
    cur.bestWpm = Math.max(cur.bestWpm, wpm);
    cur.bestAcc = Math.max(cur.bestAcc, acc);

    let stars = 0;
    if (acc >= Math.min(90, targetAcc - 5)) stars = 1;
    if (acc >= targetAcc && wpm >= Math.round(targetWpm * 0.75)) stars = 2;
    if (acc >= targetAcc && wpm >= targetWpm) stars = 3;
    cur.stars = Math.max(cur.stars, stars);
    cur.lastAt = Date.now();

    progress[lessonId] = cur;
    writeJSON(KEYS.lessons, progress);
    return cur;
  }

  function getCustomTexts() {
    const arr = readJSON(KEYS.customTexts, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveCustomText(title, text) {
    const list = getCustomTexts();
    const item = {
      id: `c_${Date.now()}`,
      title: (title || "Untitled Text").trim().slice(0, 60),
      text: text.trim().replace(/\r\n/g, "\n"),
      createdAt: Date.now()
    };
    list.unshift(item);
    writeJSON(KEYS.customTexts, list.slice(0, 50));
    return item;
  }

  function deleteCustomText(id) {
    const list = getCustomTexts().filter((t) => t.id !== id);
    writeJSON(KEYS.customTexts, list);
    return list;
  }

  function getDailyActivity() {
    return readJSON(KEYS.daily, {});
  }

  function getStreak() {
    const daily = getDailyActivity();
    let streak = 0;
    const cursor = new Date();
    let key = getTodayKey(cursor);
    if (!daily[key]) {
      cursor.setDate(cursor.getDate() - 1);
      key = getTodayKey(cursor);
    }
    while (daily[key] && daily[key].count > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
      key = getTodayKey(cursor);
    }
    return streak;
  }

  function getWeakKeys(limit = 6) {
    const stats = getKeyStats();
    const items = [];
    Object.keys(stats).forEach((ch) => {
      if (ch === " " || ch === "\n" || ch.length !== 1) return;
      const s = stats[ch];
      const total = s.hits + s.misses;
      if (total < 3) return;
      const errRate = s.misses / total;
      const avgMs = s.countMs > 0 ? s.totalMs / s.countMs : 0;
      const score = errRate * 100 + Math.max(0, (avgMs - 140) / 10);
      items.push({
        char: ch,
        hits: s.hits,
        misses: s.misses,
        total,
        errRate: Math.round(errRate * 1000) / 10,
        acc: Math.round((1 - errRate) * 1000) / 10,
        avgMs: Math.round(avgMs),
        score
      });
    });
    items.sort((a, b) => b.score - a.score);
    return items.slice(0, limit);
  }

  function getSummaryStats(langFilter = "all") {
    const all = getHistory();
    const history = langFilter && langFilter !== "all"
      ? all.filter((h) => (h.lang || "en") === langFilter)
      : all;
    if (history.length === 0) {
      return {
        totalRuns: 0,
        totalSeconds: 0,
        avgWpm: 0,
        bestWpm: 0,
        avgAcc: 0,
        streak: getStreak(),
        recent10Wpm: 0
      };
    }
    let sumWpm = 0;
    let sumAcc = 0;
    let bestWpm = 0;
    let totalSeconds = 0;
    history.forEach((h) => {
      sumWpm += h.wpm || 0;
      sumAcc += h.accuracy || 0;
      bestWpm = Math.max(bestWpm, h.wpm || 0);
      totalSeconds += h.elapsed || 0;
    });
    const recent = history.slice(0, 10);
    const recent10Wpm = Math.round(
      recent.reduce((acc, h) => acc + (h.wpm || 0), 0) / recent.length
    );
    return {
      totalRuns: history.length,
      totalSeconds: Math.round(totalSeconds),
      avgWpm: Math.round(sumWpm / history.length),
      bestWpm,
      avgAcc: Math.round((sumAcc / history.length) * 10) / 10,
      streak: getStreak(),
      recent10Wpm
    };
  }

  function exportAllJSON() {
    return JSON.stringify(
      {
        app: "TypingStudio",
        version: 1,
        exportedAt: new Date().toISOString(),
        settings: getSettings(),
        history: getHistory(),
        keyStats: getKeyStats(),
        lessons: getLessonProgress(),
        customTexts: getCustomTexts(),
        personalBests: getPersonalBests(),
        daily: getDailyActivity()
      },
      null,
      2
    );
  }

  function importAllJSON(jsonString) {
    const data = JSON.parse(jsonString);
    if (!data || typeof data !== "object") throw new Error("Invalid backup file");
    if (data.settings) writeJSON(KEYS.settings, Object.assign({}, DEFAULT_SETTINGS, data.settings));
    if (Array.isArray(data.history)) writeJSON(KEYS.history, data.history);
    if (data.keyStats) writeJSON(KEYS.keyStats, data.keyStats);
    if (data.lessons) writeJSON(KEYS.lessons, data.lessons);
    if (Array.isArray(data.customTexts)) writeJSON(KEYS.customTexts, data.customTexts);
    if (data.personalBests) writeJSON(KEYS.personalBests, data.personalBests);
    if (data.daily) writeJSON(KEYS.daily, data.daily);
    return true;
  }

  function exportHistoryCSV() {
    const history = getHistory();
    const header = "Date,Mode,SubMode,WPM,Raw WPM,Accuracy %,Consistency %,Errors,Elapsed (s),PB\n";
    const rows = history.map((h) =>
      [
        new Date(h.timestamp).toISOString(),
        h.mode,
        `"${String(h.subMode || "").replace(/"/g, '""')}"`,
        h.wpm,
        h.rawWpm,
        h.accuracy,
        h.consistency,
        h.incorrectChars || 0,
        h.elapsed,
        h.isPB ? "yes" : "no"
      ].join(",")
    );
    return header + rows.join("\n");
  }

  function getDailyGoalMin() {
    const def = (window.KP_CONFIG && KP_CONFIG.DEFAULT_DAILY_GOAL_MIN) || 30;
    try {
      const v = parseInt(localStorage.getItem(KEYS.dailyGoalMin) || String(def), 10);
      return Number.isFinite(v) && v >= 5 && v <= 180 ? v : def;
    } catch {
      return def;
    }
  }

  function setDailyGoalMin(mins) {
    try {
      localStorage.setItem(KEYS.dailyGoalMin, String(Math.max(5, Math.min(180, mins))));
    } catch {}
  }

  function getTodaySeconds() {
    const daily = getDailyActivity();
    return daily[getTodayKey()]?.seconds || 0;
  }

  function clearAllStats() {
    Object.keys(KEYS).forEach((k) => {
      if (k !== "settings") {
        try { localStorage.removeItem(KEYS[k]); } catch {}
      }
    });
  }

  return {
    DEFAULT_SETTINGS,
    getSettings,
    saveSettings,
    getHistory,
    deleteResult,
    getKeyStats,
    getPersonalBests,
    getPBKey,
    recordResult,
    getLessonProgress,
    getCustomTexts,
    saveCustomText,
    deleteCustomText,
    getDailyActivity,
    getStreak,
    getWeakKeys,
    getSummaryStats,
    getTodayKey,
    exportAllJSON,
    importAllJSON,
    exportHistoryCSV,
    getDailyGoalMin,
    setDailyGoalMin,
    getTodaySeconds,
    clearAllStats
  };
})();
