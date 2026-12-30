/* TypingStudio — Keybr-Style Adaptive Letter-Unlocking Muscle Memory Engine */
window.KP = window.KP || {};

KP.Adaptive = (function () {
  const STORE_KEY = "kp_adaptive_v1";

  // Ordered by English typing utility (vowels + most frequent consonants first)
  const ORDER = [
    "e", "n", "i", "t", "r", "l",
    "s", "a", "u", "o", "d", "y",
    "c", "h", "g", "m", "p", "b",
    "k", "v", "w", "f", "z", "x",
    "q", "j"
  ];
  const VOWELS = new Set(["a", "e", "i", "o", "u", "y"]);

  const INITIAL_UNLOCKED = 6; // e, n, i, t, r, l
  const DEFAULT_STATE = {
    unlockedCount: INITIAL_UNLOCKED,
    targetWpm: 35,
    letters: {} // letter -> { samples: [wpm...], hits, misses, mastered: bool }
  };

  function load() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return Object.assign({}, DEFAULT_STATE, parsed, {
        letters: parsed.letters || {}
      });
    } catch {
      return Object.assign({}, DEFAULT_STATE, { letters: {} });
    }
  }

  let data = load();

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch {}
  }

  function getUnlocked() {
    return ORDER.slice(0, Math.max(INITIAL_UNLOCKED, Math.min(ORDER.length, data.unlockedCount)));
  }

  function getLetterConfidence(ch) {
    const l = data.letters[ch];
    if (!l || !l.samples || l.samples.length === 0) return { pct: 0, wpm: 0, acc: 100, mastered: false };
    const recent = l.samples.slice(-12);
    const avgWpm = Math.round(recent.reduce((a, b) => a + b, 0) / recent.length);
    const total = (l.hits || 0) + (l.misses || 0);
    const acc = total > 0 ? Math.round(((l.hits || 0) / total) * 100) : 100;
    const wpmRatio = Math.min(1, avgWpm / Math.max(15, data.targetWpm));
    const accPenalty = acc < 90 ? 0.65 : acc < 95 ? 0.85 : 1;
    const pct = Math.min(100, Math.round(wpmRatio * accPenalty * 100));
    const mastered = pct >= 95 && recent.length >= 4 && acc >= 92;
    return { pct, wpm: avgWpm, acc, mastered };
  }

  function getFocusLetter() {
    const unlocked = getUnlocked();
    let weakest = unlocked[unlocked.length - 1];
    let lowest = Infinity;
    unlocked.forEach((ch) => {
      const c = getLetterConfidence(ch);
      if (!c.mastered && c.pct < lowest) {
        lowest = c.pct;
        weakest = ch;
      }
    });
    return weakest;
  }

  // Generate pronounceable pseudo-words using only unlocked letters, emphasizing focusLetter
  function generateLessonText(wordCount = 26) {
    const unlocked = getUnlocked();
    const vowels = unlocked.filter((c) => VOWELS.has(c));
    const consonants = unlocked.filter((c) => !VOWELS.has(c));
    const focus = getFocusLetter();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const safeV = vowels.length ? vowels : ["e", "i"];
    const safeC = consonants.length ? consonants : ["n", "t", "r", "l"];

    const words = [];
    for (let i = 0; i < wordCount; i++) {
      const len = 3 + Math.floor(Math.random() * 4); // 3-6 letters
      let w = "";
      let wantVowel = Math.random() < 0.3;
      const forceFocusPos = i % 2 === 0 ? Math.floor(Math.random() * len) : -1;

      for (let j = 0; j < len; j++) {
        if (j === forceFocusPos) {
          w += focus;
          wantVowel = !VOWELS.has(focus);
        } else if (wantVowel) {
          w += pick(safeV);
          wantVowel = false;
        } else {
          w += pick(safeC);
          wantVowel = true;
        }
      }
      words.push(w);
    }
    return { focus, unlocked, text: words.join(" ") };
  }

  // Update per-letter confidence from a finished session's runKeyStats
  function recordRun(runKeyStats) {
    let newlyUnlocked = null;
    Object.keys(runKeyStats || {}).forEach((raw) => {
      const ch = raw.toLowerCase();
      if (!ORDER.includes(ch)) return;
      const st = runKeyStats[raw];
      if (!st || st.hits + st.misses === 0) return;

      if (!data.letters[ch]) data.letters[ch] = { samples: [], hits: 0, misses: 0, mastered: false };
      const rec = data.letters[ch];
      rec.hits += st.hits || 0;
      rec.misses += st.misses || 0;

      if (st.countMs > 0) {
        const avgMs = st.totalMs / st.countMs;
        // Convert average inter-key latency (ms) to equivalent WPM
        const equivWpm = Math.max(8, Math.min(180, Math.round(12000 / Math.max(55, avgMs))));
        rec.samples.push(equivWpm);
        rec.samples = rec.samples.slice(-24);
      }

      const conf = getLetterConfidence(ch);
      rec.mastered = conf.mastered;
    });

    // Check if ALL unlocked letters are ready to unlock the next letter
    const unlocked = getUnlocked();
    const readyToAdvance = unlocked.every((ch) => getLetterConfidence(ch).pct >= 80);
    if (readyToAdvance && data.unlockedCount < ORDER.length) {
      data.unlockedCount += 1;
      newlyUnlocked = ORDER[data.unlockedCount - 1];
    }

    save();
    return { newlyUnlocked, unlockedCount: data.unlockedCount, totalLetters: ORDER.length };
  }

  function setTargetWpm(wpm) {
    data.targetWpm = Math.max(20, Math.min(120, Number(wpm) || 35));
    save();
  }

  function getState() {
    return {
      unlockedCount: data.unlockedCount,
      totalLetters: ORDER.length,
      targetWpm: data.targetWpm,
      unlocked: getUnlocked(),
      focus: getFocusLetter()
    };
  }

  function renderStrip(container) {
    if (!container) return;
    const unlocked = new Set(getUnlocked());
    const focus = getFocusLetter();

    container.innerHTML = ORDER.map((ch) => {
      const isUnlocked = unlocked.has(ch);
      const conf = getLetterConfidence(ch);
      const cls = !isUnlocked
        ? "ad-key is-locked"
        : conf.mastered
          ? "ad-key is-mastered"
          : ch === focus
            ? "ad-key is-focus"
            : "ad-key is-active";
      const title = !isUnlocked
        ? `${ch.toUpperCase()}: Locked`
        : `${ch.toUpperCase()}: ${conf.wpm} WPM · ${conf.acc}% acc (${conf.pct}%)`;
      return `<div class="${cls}" title="${title}">
        <span>${ch.toUpperCase()}</span>
        <i style="width:${isUnlocked ? conf.pct : 0}%"></i>
      </div>`;
    }).join("");
  }

  function reset() {
    data = { unlockedCount: INITIAL_UNLOCKED, targetWpm: 35, letters: {} };
    save();
  }

  return {
    ORDER,
    getUnlocked,
    getFocusLetter,
    getLetterConfidence,
    generateLessonText,
    recordRun,
    setTargetWpm,
    getState,
    renderStrip,
    reset
  };
})();
