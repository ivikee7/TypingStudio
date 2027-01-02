/* TypingStudio — Core Typing Engine, Seeded Generator & Replay Tracker */
window.KP = window.KP || {};

KP.Engine = (function () {
  // Deterministic PRNG for shareable challenge links
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateSeed() {
    return Math.floor(Math.random() * 9000000 + 1000000).toString(36);
  }

  function generateWordsText({ count = 40, difficulty = "medium", punctuation = false, numbers = false, symbols = false, seed = null }) {
    if (window.KP && KP.Languages && KP.Languages.getActiveCode() !== "en") {
      const langText = KP.Languages.generateText(count, seed);
      if (langText) return langText;
    }
    const list = KP.DATA.WORD_LISTS[difficulty] || KP.DATA.WORD_LISTS.medium;
    const rand = seed ? mulberry32(hashSeed(seed)) : Math.random;
    const words = [];
    let startSentence = true;

    for (let i = 0; i < count; i++) {
      if (numbers && rand() < 0.14) {
        const digits = Math.floor(rand() * 3) + 1;
        const max = Math.pow(10, digits);
        const min = digits === 1 ? 0 : Math.pow(10, digits - 1);
        words.push(String(Math.floor(rand() * (max - min)) + min));
        startSentence = false;
        continue;
      }
      if (symbols && rand() < 0.1) {
        const sym = KP.DATA.SYMBOLS_POOL[Math.floor(rand() * KP.DATA.SYMBOLS_POOL.length)];
        const base = list[Math.floor(rand() * list.length)];
        words.push(rand() < 0.5 ? `${sym}${base}` : `${base}${sym}`);
        startSentence = false;
        continue;
      }

      let w = list[Math.floor(rand() * list.length)];
      if (punctuation && startSentence) {
        w = w.charAt(0).toUpperCase() + w.slice(1);
        startSentence = false;
      }
      if (punctuation && i < count - 1 && rand() < 0.22) {
        const p = KP.DATA.PUNCT_ENDINGS[Math.floor(rand() * KP.DATA.PUNCT_ENDINGS.length)];
        w += p;
        if (p === "." || p === "!" || p === "?") startSentence = true;
      } else if (punctuation && i === count - 1) {
        w += ".";
      }
      words.push(w);
    }
    return words.join(" ");
  }

  function generateWeakKeyDrill(weakKeys, count = 28) {
    const targets = (weakKeys && weakKeys.length > 0 ? weakKeys : ["e", "t", "a", "r", "i", "s"]).map((k) =>
      typeof k === "string" ? k.toLowerCase() : String(k.char || "").toLowerCase()
    );
    const pool = KP.DATA.WORD_LISTS.medium;
    const weighted = pool.filter((w) => targets.some((t) => w.toLowerCase().includes(t)));
    const source = weighted.length >= 12 ? weighted : pool;
    const out = [];
    for (let i = 0; i < count; i++) {
      if (i % 5 === 4 && targets.length > 0) {
        // Short focused letter pattern cluster
        const a = targets[Math.floor(Math.random() * targets.length)];
        const b = targets[Math.floor(Math.random() * targets.length)];
        out.push(`${a}${b}${a}${b}`);
      } else {
        out.push(source[Math.floor(Math.random() * source.length)]);
      }
    }
    return out.join(" ");
  }

  function computeConsistency(buckets) {
    const vals = (buckets || []).map((b) => b.wpm).filter((v) => v > 0);
    if (vals.length < 2) return 100;
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    if (mean === 0) return 0;
    const variance = vals.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / vals.length;
    const sd = Math.sqrt(variance);
    const cov = sd / mean;
    return Math.max(0, Math.min(100, Math.round((1 - cov * 0.85) * 100)));
  }

  function calculateMetrics({ targetText, typed, totalKeystrokes, totalErrors, elapsedSec, buckets }) {
    const mins = Math.max(elapsedSec, 0.25) / 60;
    let correct = 0;
    let incorrect = 0;
    const len = Math.min(typed.length, targetText.length);
    for (let i = 0; i < len; i++) {
      if (typed[i] === targetText[i]) correct++;
      else incorrect++;
    }
    const extra = Math.max(0, typed.length - targetText.length);
    const missed = Math.max(0, targetText.length - typed.length);

    // Standard typing speed formula: 5 characters = 1 word
    const netWpm = Math.max(0, Math.round((correct / 5) / mins));
    const rawWpm = Math.max(0, Math.round((totalKeystrokes / 5) / mins));
    const accBase = Math.max(1, totalKeystrokes);
    const accuracy =
      totalKeystrokes === 0
        ? 100
        : Math.max(0, Math.min(100, Math.round(((totalKeystrokes - totalErrors) / accBase) * 1000) / 10));
    const consistency = computeConsistency(buckets);

    return {
      wpm: netWpm,
      rawWpm,
      accuracy,
      consistency,
      correctChars: correct,
      incorrectChars: incorrect,
      extraChars: extra,
      missedChars: missed,
      totalKeystrokes,
      totalErrors,
      elapsed: Math.round(elapsedSec * 10) / 10
    };
  }

  function extractTopBigrams(events) {
    const map = {};
    for (let i = 1; i < events.length; i++) {
      const prev = events[i - 1];
      const cur = events[i];
      if (!prev || !cur || cur.type !== "char" || prev.type !== "char") continue;
      if (prev.expected === " " || cur.expected === " " || prev.expected === "\n" || cur.expected === "\n") continue;
      const dt = cur.t - prev.t;
      if (dt <= 0 || dt > 2500) continue;
      const pair = (prev.expected + cur.expected).toLowerCase();
      if (!/^[a-z]{2}$/.test(pair)) continue;
      if (!map[pair]) map[pair] = { sum: 0, count: 0, misses: 0 };
      map[pair].sum += dt;
      map[pair].count += 1;
      if (!cur.ok) map[pair].misses += 1;
    }
    return Object.keys(map)
      .map((pair) => ({
        pair,
        avgMs: Math.round(map[pair].sum / map[pair].count),
        count: map[pair].count,
        misses: map[pair].misses
      }))
      .sort((a, b) => b.avgMs - a.avgMs)
      .slice(0, 6);
  }

  function createSession(config) {
    return {
      id: Date.now().toString(36),
      mode: config.mode || "time",
      subMode: config.subMode || "",
      lang: config.lang || "",
      duration: config.duration || 0,
      targetText: config.targetText || "",
      author: config.author || "",
      title: config.title || "",
      seed: config.seed || "",
      lessonId: config.lessonId || null,
      targetWpm: config.targetWpm || 0,
      targetAcc: config.targetAcc || 0,
      strictMode: config.strictMode || "normal",
      typed: "",
      status: "idle", // idle | running | paused | finished
      startedAt: 0,
      pausedAt: 0,
      pausedTotalMs: 0,
      finishedAt: 0,
      lastKeyTime: 0,
      totalKeystrokes: 0,
      totalErrors: 0,
      streak: 0,
      maxStreak: 0,
      buckets: [],
      secErrors: 0,
      secKeys: 0,
      secCorrect: 0,
      lastBucketSec: 0,
      runKeyStats: {},
      events: [],
      suddenDeathFailed: false
    };
  }

  function getElapsedSec(session, now = performance.now()) {
    if (session.status === "idle") return 0;
    const end =
      session.status === "finished"
        ? session.finishedAt
        : session.status === "paused"
          ? session.pausedAt
          : now;
    return Math.max(0, (end - session.startedAt - session.pausedTotalMs) / 1000);
  }

  function recordBucketUpTo(session, elapsedSec) {
    const sec = Math.floor(elapsedSec);
    if (sec <= session.lastBucketSec || sec <= 0) return;

    const mins = Math.max(elapsedSec, 0.5) / 60;
    let correct = 0;
    const len = Math.min(session.typed.length, session.targetText.length);
    for (let i = 0; i < len; i++) {
      if (session.typed[i] === session.targetText[i]) correct++;
    }
    const avgWpm = Math.max(0, Math.round((correct / 5) / mins));
    const avgRaw = Math.max(0, Math.round((session.totalKeystrokes / 5) / mins));

    while (session.lastBucketSec < sec) {
      session.lastBucketSec += 1;
      const isLatest = session.lastBucketSec === sec;
      const instantRaw = isLatest ? Math.round((session.secKeys / 5) * 60) : avgRaw;
      session.buckets.push({
        sec: session.lastBucketSec,
        wpm: avgWpm,
        raw: Math.max(avgWpm, Math.min(instantRaw || avgRaw, Math.round(avgRaw * 1.6 + 20))),
        errors: isLatest ? session.secErrors : 0
      });
    }
    session.secErrors = 0;
    session.secKeys = 0;
    session.secCorrect = 0;
  }

  // Encode/decode shareable challenge in URL hash
  function encodeChallenge(obj) {
    try {
      const json = JSON.stringify(obj);
      const bytes = new TextEncoder().encode(json);
      let bin = "";
      bytes.forEach((b) => (bin += String.fromCharCode(b)));
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch {
      return "";
    }
  }

  function decodeChallenge(encoded) {
    try {
      const padded = encoded.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((encoded.length + 3) % 4);
      const bin = atob(padded);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  return {
    hashSeed,
    mulberry32,
    generateSeed,
    generateWordsText,
    generateWeakKeyDrill,
    computeConsistency,
    calculateMetrics,
    extractTopBigrams,
    createSession,
    getElapsedSec,
    recordBucketUpTo,
    encodeChallenge,
    decodeChallenge
  };
})();
