/* TypingStudio — Main UI Controller & Application Orchestrator */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = {
    settings: KP.Storage.getSettings(),
    view: "home", // home | test | practice | race | custom | stats
    mode: "time", // time | words | quote | paragraph | code | practice | custom | race
    activeLesson: null,
    activeCustom: null,
    activeWeakDrill: false,
    activeUnlockDrill: false,
    activeDuel: null,
    activeExam: null,
    mp: { active: false, roomUrl: "", rivalProgress: 0, rivalWpm: 0, rivalFinishedAt: null, started: false },
    session: null,
    charSpans: [],
    rafId: null,
    tabArmed: false,
    tabTimer: null,
    isComposing: false,
    lastResult: null,
    lastEvents: [],
    replay: { timer: null, playing: false, index: 0 },
    bots: [],
    cmdSelected: 0,
    cmdItems: [],
    lastSoundProfile: "thock"
  };

  /* -------------------- DOM Refs -------------------- */
  const el = {
    appShell: $("appShell"),
    streakCount: $("streakCount"),
    configBar: $("configBar"),
    metaBar: $("metaBar"),
    metaPills: $("metaPills"),
    subModeGroup: $("subModeGroup"),
    diffLabel: $("diffLabel"),
    strictLabel: $("strictLabel"),
    paceLabel: $("paceLabel"),
    activeContextBanner: $("activeContextBanner"),
    ctxBadge: $("ctxBadge"),
    ctxTitle: $("ctxTitle"),
    ctxExitBtn: $("ctxExitBtn"),
    arenaAdaptiveWrap: $("arenaAdaptiveWrap"),
    arenaAdaptiveLabel: $("arenaAdaptiveLabel"),
    arenaAdaptiveMeta: $("arenaAdaptiveMeta"),
    arenaAdaptiveStrip: $("arenaAdaptiveStrip"),
    practiceAdaptiveStrip: $("practiceAdaptiveStrip"),
    adaptiveTargetSel: $("adaptiveTargetSel"),
    raceTrack: $("raceTrack"),
    raceLanes: $("raceLanes"),
    botSpeedSelect: $("botSpeedSelect"),
    liveHud: $("liveHud"),
    hudPrimary: $("hudPrimary"),
    hudPrimaryLabel: $("hudPrimaryLabel"),
    hudDailyText: $("hudDailyText"),
    finishNowBtn: $("finishNowBtn"),
    hudWpm: $("hudWpm"),
    hudRaw: $("hudRaw"),
    hudAcc: $("hudAcc"),
    hudStreak: $("hudStreak"),
    hudErrors: $("hudErrors"),
    progressFill: $("progressFill"),
    progressPace: $("progressPace"),
    stageWrapper: $("stageWrapper"),
    typingInput: $("typingInput"),
    typingStage: $("typingStage"),
    textViewport: $("textViewport"),
    textContent: $("textContent"),
    caret: $("caret"),
    paceCaret: $("paceCaret"),
    blurOverlay: $("blurOverlay"),
    pauseOverlay: $("pauseOverlay"),
    capsWarning: $("capsWarning"),
    imeWarning: $("imeWarning"),
    nextKeyStrip: $("nextKeyStrip"),
    liveTypedEcho: $("liveTypedEcho"),
    quoteAuthor: $("quoteAuthor"),
    vkSection: $("vkSection"),
    vkStage: $("vkStage"),
    virtualKeyboard: $("virtualKeyboard"),
    handOverlay: $("handOverlay"),
    handGuideToggle: $("handGuideToggle"),
    fingerHint: $("fingerHint"),
    fingerColorsToggle: $("fingerColorsToggle"),
    shortcutBar: $("shortcutBar"),
    resultsPanel: $("resultsPanel"),
    resPbBadge: $("resPbBadge"),
    resSuddenBadge: $("resSuddenBadge"),
    resWpm: $("resWpm"),
    resModeLabel: $("resModeLabel"),
    resAcc: $("resAcc"),
    resRaw: $("resRaw"),
    resCons: $("resCons"),
    resTime: $("resTime"),
    resChars: $("resChars"),
    resCombo: $("resCombo"),
    resLessonBanner: $("resLessonBanner"),
    resRaceBanner: $("resRaceBanner"),
    resExamScorecard: $("resExamScorecard"),
    resCoachCallout: $("resCoachCallout"),
    resultsChart: $("resultsChart"),
    resMissedKeys: $("resMissedKeys"),
    resSlowBigrams: $("resSlowBigrams"),
    replayPlayBtn: $("replayPlayBtn"),
    replaySpeedSelect: $("replaySpeedSelect"),
    replayClock: $("replayClock"),
    replayScrub: $("replayScrub"),
    replayOutput: $("replayOutput"),
    lessonsContainer: $("lessonsContainer"),
    practiceWeakBanner: $("practiceWeakBanner"),
    customTitleInput: $("customTitleInput"),
    customTextInput: $("customTextInput"),
    customFileInput: $("customFileInput"),
    customLibraryList: $("customLibraryList"),
    customCount: $("customCount"),
    kpiGrid: $("kpiGrid"),
    trendChart: $("trendChart"),
    activityHeatmap: $("activityHeatmap"),
    analyticsKeyboard: $("analyticsKeyboard"),
    keyStatsBody: $("keyStatsBody"),
    keySortSelect: $("keySortSelect"),
    historyBody: $("historyBody"),
    historySearch: $("historySearch"),
    settingsModal: $("settingsModal"),
    themeGrid: $("themeGrid"),
    cmdModal: $("cmdModal"),
    cmdInput: $("cmdInput"),
    cmdList: $("cmdList"),
    toast: $("toast"),
    confettiCanvas: $("confettiCanvas")
  };

  /* -------------------- Utilities -------------------- */
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.toast.hidden = true), 2400);
  }

  function applySettings() {
    const s = state.settings;
    document.documentElement.setAttribute("data-theme", s.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const themeObj = KP.DATA.THEMES.find((t) => t.id === s.theme);
    if (metaTheme && themeObj) metaTheme.setAttribute("content", themeObj.swatches[0]);

    // Optional custom hex accent color override
    if (s.customAccent && /^#[0-9a-fA-F]{6}$/.test(s.customAccent)) {
      document.documentElement.style.setProperty("--accent", s.customAccent);
      const r = parseInt(s.customAccent.slice(1, 3), 16);
      const g = parseInt(s.customAccent.slice(3, 5), 16);
      const b = parseInt(s.customAccent.slice(5, 7), 16);
      document.documentElement.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.16)`);
    } else {
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-soft");
    }

    const fontMap = {
      mono: "var(--font-mono)",
      serif: "var(--font-serif)",
      sans: "var(--font-ui)",
      dyslexic: '"Verdana", "Trebuchet MS", var(--font-ui)'
    };
    const sizeMap = { sm: "1.2rem", md: "1.38rem", lg: "1.55rem", xl: "1.82rem" };
    document.documentElement.style.setProperty("--font-typing", fontMap[s.fontFamily] || fontMap.mono);
    document.documentElement.style.setProperty("--typing-size", sizeMap[s.fontSize] || sizeMap.lg);

    el.caret.className = `caret ${s.caretStyle || "bar"}${s.smoothCaret ? " smooth" : ""}`;
    document.body.classList.toggle("focus-enabled", !!s.focusMode);
    document.body.classList.toggle("zen-mode", !!s.zenMode);
    document.body.classList.toggle("hide-live-wpm", !s.showLiveWpm);

    el.vkSection.hidden = !s.showKeyboard;
    el.fingerColorsToggle.checked = !!s.fingerColors;
    el.handGuideToggle.checked = !!s.showHandGuide;
    el.vkStage.classList.toggle("no-hands", !s.showHandGuide);

    const soundOn = s.soundProfile !== "off" && s.soundVolume > 0;
    if (s.soundProfile !== "off") state.lastSoundProfile = s.soundProfile;
    const soundBtn = $("soundQuickBtn");
    $("soundIconOn").hidden = !soundOn;
    $("soundIconOff").hidden = soundOn;
    soundBtn.classList.toggle("is-sound-on", soundOn);
    soundBtn.classList.toggle("is-muted", !soundOn);
    soundBtn.setAttribute("aria-pressed", String(soundOn));
    soundBtn.setAttribute("title", soundOn ? `Sound: On (${s.soundProfile}) — click to mute` : "Sound: Muted — click to unmute");

    const zenActive = !!s.zenMode;
    const zenBtn = $("zenBtn");
    $("zenIconEnter").hidden = zenActive;
    $("zenIconExit").hidden = !zenActive;
    $("exitZenBtn").hidden = !zenActive;
    zenBtn.classList.toggle("is-zen-active", zenActive);
    zenBtn.setAttribute("aria-pressed", String(zenActive));
    zenBtn.setAttribute("title", zenActive ? "Exit Fullscreen Focus Mode (Esc)" : "Enter Fullscreen Focus Mode");

    el.diffLabel.textContent = s.difficulty;
    el.strictLabel.textContent = s.strictMode;
    el.paceLabel.textContent =
      s.paceMode === "off" ? "off" : s.paceMode === "pb" ? "PB ghost" : `${s.paceWpm} wpm`;
    el.botSpeedSelect.value = String(s.botWpm || 55);

    KP.Keyboard.render(el.virtualKeyboard, {
      fingerColors: s.fingerColors,
      heatmap: false,
      langCode: getEffectiveLayoutCode(state.session?.lang, state.session?.targetText)
    });
    requestAnimationFrame(() => {
      if (state.session) {
        KP.Keyboard.highlightNext(
          el.virtualKeyboard,
          state.session.targetText[state.session.typed.length],
          el.fingerHint,
          el.handOverlay,
          s.showHandGuide
        );
      }
    });

    el.streakCount.textContent = `${KP.Storage.getStreak()}d`;
    if (window.KP && KP.Languages && $("langBtnLabel")) {
      const lang = KP.Languages.getActive();
      $("langBtnLabel").textContent = lang.code.toUpperCase();
    }
  }

  function updateConfigUI() {
    document.querySelectorAll("[data-toggle]").forEach((btn) => {
      const k = btn.dataset.toggle;
      btn.classList.toggle("active", !!state.settings[k]);
    });

    document.querySelectorAll("#primaryModes .cfg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });

    const isTimeOrWords = state.mode === "time" || state.mode === "words" || state.mode === "race";
    $("modeGroup").style.display = isTimeOrWords ? "flex" : "none";

    // Build submode options
    let html = "";
    if (state.mode === "time") {
      const presets = [
        [15, "15s"],
        [30, "30s"],
        [60, "1m"],
        [120, "2m"],
        [300, "5m"],
        [600, "10m"],
        [0, "∞ free"]
      ];
      presets.forEach(([sec, label]) => {
        html += `<button class="cfg-btn ${state.settings.timeDuration === sec ? "active" : ""}" data-sub="time:${sec}">${label}</button>`;
      });
      const isCustom = !presets.some(([sec]) => sec === state.settings.timeDuration);
      const customLabel = isCustom
        ? state.settings.timeDuration >= 60 && state.settings.timeDuration % 60 === 0
          ? `${state.settings.timeDuration / 60}m`
          : `${state.settings.timeDuration}s`
        : "custom";
      html += `<button class="cfg-btn ${isCustom ? "active" : ""}" data-sub="time:custom">${customLabel}</button>`;
    } else if (state.mode === "words") {
      [10, 25, 50, 100].forEach((n) => {
        html += `<button class="cfg-btn ${state.settings.wordCount === n ? "active" : ""}" data-sub="words:${n}">${n}</button>`;
      });
      const isCustom = ![10, 25, 50, 100].includes(state.settings.wordCount);
      html += `<button class="cfg-btn ${isCustom ? "active" : ""}" data-sub="words:custom">${isCustom ? state.settings.wordCount : "custom"}</button>`;
    } else if (state.mode === "quote") {
      ["all", "short", "medium", "long"].forEach((q) => {
        html += `<button class="cfg-btn ${state.settings.quoteLength === q ? "active" : ""}" data-sub="quote:${q}">${q}</button>`;
      });
    } else if (state.mode === "code") {
      [
        ["javascript", "JS"],
        ["typescript", "TS"],
        ["python", "Py"],
        ["htmlcss", "HTML/CSS"],
        ["bash", "CLI/SQL"]
      ].forEach(([id, label]) => {
        html += `<button class="cfg-btn ${state.settings.codeLang === id ? "active" : ""}" data-sub="code:${id}">${label}</button>`;
      });
    }
    el.subModeGroup.innerHTML = html;
  }

  /* -------------------- View Routing -------------------- */
  function switchView(viewName) {
    stopReplay();
    state.view = viewName;
    document.querySelectorAll(".nav-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.view === viewName);
    });

    const isArena = viewName === "test" || viewName === "race";
    if (!isArena) state.activeExam = null;
    $("viewHome").classList.toggle("active", viewName === "home");
    $("viewArena").classList.toggle("active", isArena);
    $("viewPractice").classList.toggle("active", viewName === "practice");
    $("viewExams").classList.toggle("active", viewName === "exams");
    $("viewCustom").classList.toggle("active", viewName === "custom");
    $("viewStats").classList.toggle("active", viewName === "stats");

    if (viewName === "home") {
      if (window.KP && KP.Home) KP.Home.render();
    } else if (viewName === "practice") {
      renderPracticeView();
    } else if (viewName === "exams") {
      if (window.KP && KP.Exams) {
        KP.Exams.renderView($("viewExams"), { onStart: (preset) => startExamSession(preset) });
      }
    } else if (viewName === "custom") {
      renderCustomLibrary();
    } else if (viewName === "stats") {
      renderAnalyticsView();
    } else if (viewName === "race") {
      state.activeLesson = null;
      state.activeCustom = null;
      state.activeWeakDrill = false;
      state.activeUnlockDrill = false;
      state.activeDuel = null;
      state.mode = "race";
      startNewSession();
    } else if (viewName === "test") {
      if (state.mode === "race" || state.mode === "practice" || state.mode === "custom") {
        state.mode = "time";
      }
      state.activeLesson = null;
      state.activeCustom = null;
      state.activeWeakDrill = false;
      state.activeUnlockDrill = false;
      state.activeDuel = null;
      startNewSession();
    }
  }

  function showArenaForContext() {
    document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
    $("viewHome").classList.remove("active");
    $("viewPractice").classList.remove("active");
    $("viewExams").classList.remove("active");
    $("viewCustom").classList.remove("active");
    $("viewStats").classList.remove("active");
    $("viewArena").classList.add("active");
  }

  function startExamSession(preset) {
    state.activeExam = preset;
    state.activeLesson = null;
    state.activeCustom = null;
    state.activeWeakDrill = false;
    state.activeUnlockDrill = false;
    state.activeDuel = null;
    state.mode = "time";
    showArenaForContext();
    stopLoop();
    stopReplay();
    document.body.classList.remove("is-typing");

    const durSec = Math.max(60, (preset.durationMin || 5) * 60);
    // Repeat passage if needed for longer exams
    let text = preset.passage || "";
    while (text.split(/\s+/).length < Math.min(350, preset.durationMin * 42)) {
      text += " " + preset.passage;
    }

    state.session = KP.Engine.createSession({
      mode: "time",
      subMode: `exam-${preset.id}`,
      duration: durSec,
      title: preset.name,
      lang: preset.lang || "en",
      targetText: text.trim(),
      strictMode: preset.allowBackspace === false ? "confidence" : "normal"
    });

    el.configBar.hidden = true;
    el.metaPills.hidden = true;
    el.raceTrack.hidden = true;
    el.arenaAdaptiveWrap.hidden = true;
    el.activeContextBanner.hidden = false;
    el.ctxBadge.textContent = "Exam Mode";
    el.ctxTitle.textContent = `${preset.name} · Target ${preset.targetWpm} WPM · Min ${preset.minAcc}% · ${preset.allowBackspace ? "BS OK" : "No BS"}`;
    el.ctxExitBtn.hidden = false;

    el.resultsPanel.hidden = true;
    el.liveHud.hidden = false;
    el.stageWrapper.hidden = false;
    el.shortcutBar.hidden = false;
    el.pauseOverlay.hidden = true;
    el.blurOverlay.hidden = true;
    el.finishNowBtn.hidden = true;
    el.quoteAuthor.hidden = true;

    applyScriptDirection(text, preset.lang);
    renderTargetText();
    updateHUD(0);
    el.progressFill.style.width = "0%";
    el.typingInput.value = "";
    focusStage();
    requestAnimationFrame(() => {
      updateCaret(false);
      updateActiveWordHighlight();
      KP.Keyboard.highlightNext(el.virtualKeyboard, text.trim()[0], el.fingerHint, el.handOverlay, state.settings.showHandGuide);
    });
  }

  function getEffectiveLayoutCode(overrideLangCode = null, sampleText = null) {
    if (state.settings.keyboardLayout && state.settings.keyboardLayout !== "auto") {
      return state.settings.keyboardLayout;
    }
    const base = overrideLangCode || (window.KP && KP.Languages ? KP.Languages.getActiveCode() : "en");
    if (sampleText && window.KP && KP.KBLayouts && KP.KBLayouts.detectScriptLayout) {
      return KP.KBLayouts.detectScriptLayout(sampleText, base);
    }
    return base;
  }

  function applyScriptDirection(text, overrideLangCode = null) {
    const activeLang = window.KP && KP.Languages ? KP.Languages.getActive() : { code: "en", dir: "ltr" };
    const effectiveCode = getEffectiveLayoutCode(overrideLangCode || activeLang.code, text);
    const dir = window.KP && KP.Languages ? KP.Languages.detectDir(text, effectiveCode === "en" ? "ltr" : activeLang.dir) : "ltr";
    el.typingStage.setAttribute("dir", dir);
    el.replayOutput.setAttribute("dir", dir);
    const nonLatin = /[^\x00-\x7F\u00C0-\u024F]/.test(String(text || "").slice(0, 120));
    el.typingStage.classList.toggle("is-non-latin", nonLatin);
    // Always show the native visual keyboard whenever showKeyboard is enabled (all 30 languages!)
    el.vkSection.hidden = !state.settings.showKeyboard;
    if (window.KP && KP.Keyboard) {
      KP.Keyboard.render(el.virtualKeyboard, {
        fingerColors: state.settings.fingerColors,
        heatmap: false,
        langCode: effectiveCode
      });
    }
  }

  /* -------------------- Session Builder -------------------- */
  function buildSessionConfig(forceSame = false, overrideSeed = null, overrideChallenge = null) {
    const s = state.settings;
    const prev = state.session;

    if (forceSame && prev) {
      return {
        mode: prev.mode,
        subMode: prev.subMode,
        lang: prev.lang,
        duration: prev.duration,
        targetText: prev.targetText,
        author: prev.author,
        title: prev.title,
        seed: prev.seed,
        lessonId: prev.lessonId,
        targetWpm: prev.targetWpm,
        targetAcc: prev.targetAcc,
        strictMode: s.strictMode
      };
    }

    if (overrideChallenge) {
      const c = overrideChallenge;
      const seed = c.seed || KP.Engine.generateSeed();
      if (c.mode === "time") {
        return {
          mode: "time",
          subMode: `${c.duration || 30}s`,
          duration: c.duration || 30,
          seed,
          strictMode: s.strictMode,
          targetText: KP.Engine.generateWordsText({
            count: Math.max(90, Math.round((c.duration || 30) * 3.2)),
            difficulty: c.diff || s.difficulty,
            punctuation: !!c.punct,
            numbers: !!c.num,
            symbols: !!c.sym,
            seed
          })
        };
      }
      if (c.mode === "words") {
        return {
          mode: "words",
          subMode: `${c.count || 25}`,
          seed,
          strictMode: s.strictMode,
          targetText: KP.Engine.generateWordsText({
            count: c.count || 25,
            difficulty: c.diff || s.difficulty,
            punctuation: !!c.punct,
            numbers: !!c.num,
            symbols: !!c.sym,
            seed
          })
        };
      }
      if (c.text) {
        return {
          mode: "custom",
          subMode: "challenge",
          title: c.title || "Shared Challenge",
          targetText: c.text,
          strictMode: s.strictMode
        };
      }
    }

    if (state.activeLesson) {
      return {
        mode: "practice",
        subMode: state.activeLesson.title,
        title: state.activeLesson.title,
        lessonId: state.activeLesson.id,
        targetWpm: state.activeLesson.targetWpm,
        targetAcc: state.activeLesson.targetAcc,
        targetText: state.activeLesson.text,
        strictMode: "normal"
      };
    }

    if (state.activeUnlockDrill && window.KP && KP.Adaptive) {
      const lesson = KP.Adaptive.generateLessonText(26);
      return {
        mode: "practice",
        subMode: "Letter Unlock",
        title: `Focus Key: "${lesson.focus.toUpperCase()}" (${lesson.unlocked.length}/26 unlocked)`,
        targetText: lesson.text,
        strictMode: s.strictMode === "sudden" ? "sudden" : s.strictMode === "fix-error" ? "fix-error" : "normal"
      };
    }

    if (state.mp.active) {
      state.bots = [
        { id: "you", name: "You", cls: "is-you", wpm: 0, progress: 0, finishedAt: null, isYou: true },
        { id: "p2", name: "Live Rival", cls: "is-bot-1", wpm: state.mp.rivalWpm, progress: state.mp.rivalProgress, finishedAt: state.mp.rivalFinishedAt, isMp: true }
      ];
      renderRaceLanes(0);
      return;
    }
    if (state.activeDuel) {
      const d = state.activeDuel;
      const seed = d.seed || KP.Engine.generateSeed();
      const targetText =
        d.text ||
        KP.Engine.generateWordsText({
          count: d.count || 32,
          difficulty: d.diff || s.difficulty,
          punctuation: !!d.punct,
          numbers: !!d.num,
          symbols: !!d.sym,
          seed
        });
      return {
        mode: "race",
        subMode: `duel-${d.rivalWpm}wpm`,
        seed,
        title: `Duel vs ${d.rivalWpm} WPM Ghost`,
        targetText,
        strictMode: "normal"
      };
    }

    if (state.activeWeakDrill) {
      const weak = KP.Storage.getWeakKeys(6);
      return {
        mode: "practice",
        subMode: "Weak-Key Drill",
        title: weak.length
          ? `Weak Keys: ${weak.map((w) => w.char.toUpperCase()).join(", ")}`
          : "Balanced Accuracy Drill",
        targetText: KP.Engine.generateWeakKeyDrill(weak, 30),
        strictMode: "normal"
      };
    }

    if (state.activeCustom) {
      return {
        mode: "custom",
        subMode: state.activeCustom.title || "Custom",
        title: state.activeCustom.title || "Custom Text",
        targetText: state.activeCustom.text,
        strictMode: s.strictMode
      };
    }

    const seed = overrideSeed || KP.Engine.generateSeed();

    if (state.mode === "race") {
      return {
        mode: "race",
        subMode: `${s.botWpm}wpm`,
        seed,
        strictMode: "normal",
        targetText: KP.Engine.generateWordsText({
          count: 32,
          difficulty: s.difficulty,
          punctuation: s.punctuation,
          numbers: s.numbers,
          symbols: s.symbols,
          seed
        })
      };
    }

    if (state.mode === "time") {
      const dur = state.settings.timeDuration; // 0 = unlimited free practice
      const isUnlimited = dur === 0;
      const wordEstimate = isUnlimited ? 80 : Math.min(350, Math.max(90, Math.round(dur * 2.2)));
      return {
        mode: "time",
        subMode: isUnlimited ? "unlimited" : dur >= 60 && dur % 60 === 0 ? `${dur / 60}m` : `${dur}s`,
        duration: dur,
        unlimited: isUnlimited,
        seed,
        strictMode: s.strictMode,
        targetText: KP.Engine.generateWordsText({
          count: wordEstimate,
          difficulty: s.difficulty,
          punctuation: s.punctuation,
          numbers: s.numbers,
          symbols: s.symbols,
          seed
        })
      };
    }

    if (state.mode === "words") {
      const n = s.wordCount || 25;
      return {
        mode: "words",
        subMode: `${n}`,
        seed,
        strictMode: s.strictMode,
        targetText: KP.Engine.generateWordsText({
          count: n,
          difficulty: s.difficulty,
          punctuation: s.punctuation,
          numbers: s.numbers,
          symbols: s.symbols,
          seed
        })
      };
    }

    if (state.mode === "quote") {
      const activeLang = window.KP && KP.Languages ? KP.Languages.getActive() : { code: "en" };
      if (activeLang.code !== "en" && activeLang.sentences && activeLang.sentences.length) {
        let text = "";
        if (s.quoteLength === "long") {
          text = activeLang.sentences.join(" ");
          if (text.length < 110 && activeLang.words && activeLang.words.length) {
            text += " " + KP.Languages.generateText(18, seed);
          }
        } else if (s.quoteLength === "medium" && activeLang.sentences.length > 1) {
          text = activeLang.sentences.slice(0, 2).join(" ");
        } else {
          text = activeLang.sentences[Math.floor(Math.random() * activeLang.sentences.length)];
        }
        return {
          mode: "quote",
          subMode: s.quoteLength,
          lang: activeLang.code,
          targetText: text,
          author: `${activeLang.name} Practice`,
          strictMode: s.strictMode
        };
      }
      const pool =
        s.quoteLength === "all"
          ? KP.DATA.QUOTES
          : KP.DATA.QUOTES.filter((q) => q.length === s.quoteLength);
      const q = pool[Math.floor(Math.random() * pool.length)] || KP.DATA.QUOTES[0];
      return {
        mode: "quote",
        subMode: s.quoteLength,
        lang: "en",
        targetText: q.text,
        author: q.author,
        strictMode: s.strictMode
      };
    }

    if (state.mode === "paragraph") {
      const activeLang = window.KP && KP.Languages ? KP.Languages.getActive() : { code: "en" };
      if (activeLang.code !== "en" && activeLang.sentences && activeLang.sentences.length) {
        const base = activeLang.sentences.join(" ");
        const extra = activeLang.words && activeLang.words.length ? " " + KP.Languages.generateText(24, seed) : "";
        return {
          mode: "paragraph",
          subMode: activeLang.code,
          lang: activeLang.code,
          title: `${activeLang.name} Prose (${activeLang.native})`,
          targetText: `${base}${extra}`.trim(),
          strictMode: s.strictMode
        };
      }
      const p = KP.DATA.PARAGRAPHS[Math.floor(Math.random() * KP.DATA.PARAGRAPHS.length)];
      return {
        mode: "paragraph",
        subMode: p.title,
        lang: "en",
        title: p.title,
        targetText: p.text,
        strictMode: s.strictMode
      };
    }

    if (state.mode === "code") {
      const snippets = KP.DATA.CODE_SNIPPETS[s.codeLang] || KP.DATA.CODE_SNIPPETS.javascript;
      const sn = snippets[Math.floor(Math.random() * snippets.length)];
      return {
        mode: "code",
        subMode: s.codeLang,
        lang: "en",
        title: `Code · ${s.codeLang}`,
        targetText: sn,
        strictMode: s.strictMode
      };
    }

    return {
      mode: "time",
      subMode: "30s",
      duration: 30,
      seed,
      targetText: KP.Engine.generateWordsText({ count: 90, difficulty: "medium", seed })
    };
  }

  function startNewSession(forceSame = false, overrideChallenge = null) {
    stopLoop();
    stopReplay();
    document.body.classList.remove("is-typing");

    const cfg = buildSessionConfig(forceSame, null, overrideChallenge);
    state.session = KP.Engine.createSession(cfg);

    // Update UI visibility
    const showCfg = ["time", "words", "quote", "paragraph", "code"].includes(cfg.mode);
    el.configBar.hidden = !showCfg;
    el.metaPills.hidden = !showCfg;

    const showBanner = !!state.activeLesson || state.activeWeakDrill || !!state.activeCustom || cfg.mode === "paragraph" || cfg.mode === "code" || !!overrideChallenge;
    if (state.activeLesson) {
      el.ctxBadge.textContent = "Lesson";
      el.ctxTitle.textContent = `${state.activeLesson.title} (Goal: ${state.activeLesson.targetWpm} WPM · ${state.activeLesson.targetAcc}%)`;
      el.ctxExitBtn.hidden = false;
      el.activeContextBanner.hidden = false;
    } else if (state.activeUnlockDrill) {
      el.ctxBadge.textContent = "Adaptive Unlock";
      el.ctxTitle.textContent = cfg.title;
      el.ctxExitBtn.hidden = false;
      el.activeContextBanner.hidden = false;
    } else if (state.activeDuel) {
      el.ctxBadge.textContent = "Ghost Duel";
      el.ctxTitle.textContent = `Beat your friend's ${state.activeDuel.rivalWpm} WPM ghost (${state.activeDuel.rivalAcc || 96}% acc)`;
      el.ctxExitBtn.hidden = false;
      el.activeContextBanner.hidden = false;
    } else if (state.activeWeakDrill) {
      el.ctxBadge.textContent = "Adaptive Drill";
      el.ctxTitle.textContent = cfg.title;
      el.ctxExitBtn.hidden = false;
      el.activeContextBanner.hidden = false;
    } else if (state.activeCustom) {
      el.ctxBadge.textContent = "Custom";
      el.ctxTitle.textContent = cfg.title;
      el.ctxExitBtn.hidden = false;
      el.activeContextBanner.hidden = false;
    } else if (overrideChallenge) {
      el.ctxBadge.textContent = "Challenge";
      el.ctxTitle.textContent = `Shared ${cfg.mode} test`;
      el.ctxExitBtn.hidden = false;
      el.activeContextBanner.hidden = false;
    } else if (cfg.mode === "code" || cfg.mode === "paragraph") {
      el.ctxBadge.textContent = cfg.mode;
      el.ctxTitle.textContent = cfg.title || "";
      el.ctxExitBtn.hidden = true;
      el.activeContextBanner.hidden = false;
    } else {
      el.activeContextBanner.hidden = true;
    }

    el.arenaAdaptiveWrap.hidden = !state.activeUnlockDrill;
    if (state.activeUnlockDrill && window.KP && KP.Adaptive) {
      const ast = KP.Adaptive.getState();
      el.arenaAdaptiveLabel.textContent = `Focus Key: ${ast.focus.toUpperCase()} (${ast.unlockedCount}/${ast.totalLetters} unlocked)`;
      el.arenaAdaptiveMeta.textContent = `Target: ${ast.targetWpm} WPM per key to unlock next`;
      KP.Adaptive.renderStrip(el.arenaAdaptiveStrip);
    }

    el.raceTrack.hidden = cfg.mode !== "race";
    if (cfg.mode === "race") initBots();

    el.resultsPanel.hidden = true;
    el.liveHud.hidden = false;
    el.stageWrapper.hidden = false;
    el.shortcutBar.hidden = false;
    el.vkSection.hidden = !state.settings.showKeyboard;

    el.typingStage.classList.toggle("code-mode", cfg.mode === "code");
    el.quoteAuthor.hidden = !cfg.author;
    el.quoteAuthor.textContent = cfg.author ? `— ${cfg.author}` : "";

    applyScriptDirection(cfg.targetText, cfg.lang);

    el.pauseOverlay.hidden = true;
    el.blurOverlay.hidden = true;
    el.finishNowBtn.hidden = true;

    updateConfigUI();
    renderTargetText();
    updateHUD(0);
    el.progressFill.style.width = "0%";
    el.progressPace.hidden = state.settings.paceMode === "off";
    el.paceCaret.hidden = state.settings.paceMode === "off";
    el.textContent.style.transform = "translateY(0px)";
    state.scrollOffset = 0;

    el.typingInput.value = "";
    focusStage();

    requestAnimationFrame(() => {
      updateCaret(false);
      updateActiveWordHighlight();
      KP.Keyboard.highlightNext(el.virtualKeyboard, cfg.targetText[0], el.fingerHint, el.handOverlay, state.settings.showHandGuide);
    });
  }

  function renderTargetText() {
    const text = state.session.targetText;
    const frag = document.createDocumentFragment();
    const spans = [];

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const sp = document.createElement("span");
      sp.className = ch === "\n" ? "ch nl" : "ch";
      sp.textContent = ch === "\n" ? "\n" : ch;
      frag.appendChild(sp);
      spans.push(sp);
    }

    el.textContent.innerHTML = "";
    el.textContent.appendChild(frag);
    state.charSpans = spans;
  }

  function appendMoreWordsToSession(count = 60) {
    const s = state.session;
    if (!s) return;
    const more = KP.Engine.generateWordsText({
      count,
      difficulty: state.settings.difficulty,
      punctuation: state.settings.punctuation,
      numbers: state.settings.numbers,
      symbols: state.settings.symbols
    });
    const addition = " " + more;
    s.targetText += addition;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < addition.length; i++) {
      const sp = document.createElement("span");
      sp.className = "ch";
      sp.textContent = addition[i];
      frag.appendChild(sp);
      state.charSpans.push(sp);
    }
    el.textContent.appendChild(frag);
  }

  function updateCaret(isTyping = false) {
    if (!state.session) return;
    const idx = Math.min(state.session.typed.length, state.charSpans.length - 1);
    const sp = state.charSpans[idx];
    if (!sp) return;

    const x = sp.offsetLeft;
    const y = sp.offsetTop;
    const h = sp.offsetHeight || 28;
    const lineH = parseFloat(getComputedStyle(el.textContent).lineHeight) || h;
    const isCode = state.session.mode === "code";

    // Snap vertical scroll cleanly to whole lines so no line is half-clipped
    const visibleLines = isCode ? 6 : 3;
    const currentLine = Math.floor((y + 2) / lineH);
    const keepLine = isCode ? 2 : 1; // keep active line on row 2 in 3-line mode
    const scrollLines = Math.max(0, currentLine - keepLine);
    const scrollTarget = Math.round(scrollLines * lineH);
    state.scrollOffset = scrollTarget;
    el.textContent.style.transform = `translateY(-${scrollTarget}px)`;

    const w = state.settings.caretStyle === "block" || state.settings.caretStyle === "underline"
      ? Math.max(10, sp.offsetWidth)
      : 2.5;

    const localY = y - scrollTarget;
    const topPos = state.settings.caretStyle === "underline" ? localY + h - 3 : localY + 3;
    el.caret.style.transform = `translate(${x}px, ${topPos}px)`;
    el.caret.style.height = state.settings.caretStyle === "underline" ? "3px" : `${Math.max(18, h - 6)}px`;
    el.caret.style.width = `${w}px`;
    el.caret.classList.toggle("typing", isTyping);

    if (visibleLines === 3 && state.settings.paceMode !== "off") {
      el.paceCaret.style.opacity = "0.65";
    }
  }

  function updatePaceCaret(elapsedSec) {
    if (!state.session || state.settings.paceMode === "off") return;
    let targetWpm = state.settings.paceWpm || 60;
    if (state.settings.paceMode === "pb") {
      const pbs = KP.Storage.getPersonalBests();
      const key = KP.Storage.getPBKey(state.session);
      if (pbs[key]) targetWpm = pbs[key].wpm;
    }

    const charsExpected = (targetWpm * 5 * elapsedSec) / 60;
    const idx = Math.min(Math.floor(charsExpected), state.charSpans.length - 1);
    const sp = state.charSpans[Math.max(0, idx)];
    if (sp) {
      const localY = sp.offsetTop - (state.scrollOffset || 0) + 3;
      const vpH = el.textViewport.clientHeight || 160;
      const outOfView = localY < -10 || localY > vpH;
      el.paceCaret.style.opacity = outOfView ? "0" : "0.65";
      el.paceCaret.style.transform = `translate(${sp.offsetLeft}px, ${localY}px)`;
      el.paceCaret.style.height = `${Math.max(18, (sp.offsetHeight || 28) - 6)}px`;
    }

    const totalLen = Math.max(1, state.session.targetText.length);
    const pct =
      state.session.mode === "time" && state.session.duration > 0
        ? Math.min(100, (elapsedSec / state.session.duration) * 100)
        : Math.min(100, (charsExpected / totalLen) * 100);
    el.progressPace.style.left = `${pct}%`;
  }

  // Check whether index `i` is followed by combining marks (Devanagari/Indic/Thai/Arabic vowel signs)
  const COMBINING_RE = /[\u0300-\u036F\u064B-\u065F\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962-\u0963\u0981-\u0983\u09BC-\u09CD\u09D7\u0A01-\u0A03\u0A3C-\u0A4D\u0A81-\u0A83\u0ABC-\u0ACD\u0B01-\u0B03\u0B3C-\u0B4D\u0B82-\u0B83\u0BBE-\u0BCD\u0C00-\u0C03\u0C3E-\u0C56\u0C81-\u0C83\u0CBC-\u0CCD\u0D00-\u0D03\u0D3B-\u0D4D\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/;

  function syncIndicClusterVisuals() {
    if (!state.session || !state.charSpans.length) return;
    const text = state.session.targetText;
    const typed = state.session.typed;
    const typedLen = typed.length;

    // For complex scripts, group virama/halant conjuncts (e.g., त + ् + य = त्य) cleanly
    // so a syllable NEVER falsely turns bright white before ALL its keys are typed!
    const isComplexScript = /[\u0900-\u0DFF\u0E00-\u0E7F\u0600-\u06FF]/.test(text.slice(0, 120));
    if (isComplexScript) {
      let i = 0;
      while (i < text.length) {
        let j = i + 1;
        while (j < text.length) {
          if (COMBINING_RE.test(text[j])) {
            j++;
          } else if (text[j - 1] === "\u094d" || text[j - 1] === "\u09cd" || text[j - 1] === "\u0a4d" || text[j - 1] === "\u0acd" || text[j - 1] === "\u0bcd" || text[j - 1] === "\u0c4d") {
            // Virama/halant binds the following consonant into the same visual conjunct!
            j++;
          } else {
            break;
          }
        }
        if (typedLen > i && typedLen < j) {
          let anyErr = false;
          for (let k = i; k < typedLen; k++) {
            if (typed[k] !== text[k]) anyErr = true;
          }
          for (let k = i; k < j; k++) {
            const sp = state.charSpans[k];
            if (!sp) continue;
            sp.classList.remove("correct", "incorrect", "is-next");
            sp.classList.add(anyErr ? "incorrect" : "is-next");
          }
        } else if (typedLen >= j && j - i > 1) {
          let anyErr = false;
          for (let k = i; k < j; k++) {
            if (typed[k] !== text[k]) anyErr = true;
          }
          for (let k = i; k < j; k++) {
            const sp = state.charSpans[k];
            if (!sp) continue;
            sp.classList.remove("is-next", "correct", "incorrect");
            sp.classList.add(anyErr ? "incorrect" : "correct");
          }
        }
        i = j;
      }
    }

    // Hide duplicate top strip during complex scripts — the unified inline bar inside the stage keeps eyes locked in one spot!
    if (el.liveTypedEcho) {
      if (!isComplexScript) {
        el.liveTypedEcho.hidden = true;
        if (el.nextKeyStrip) el.nextKeyStrip.hidden = !state.settings.showHandGuide;
      } else {
        el.liveTypedEcho.hidden = false;
        if (el.nextKeyStrip) el.nextKeyStrip.hidden = true;
        let wordStart = typedLen;
        while (wordStart > 0 && text[wordStart - 1] !== " " && text[wordStart - 1] !== "\n") wordStart--;
        let wordEnd = typedLen;
        while (wordEnd < text.length && text[wordEnd] !== " " && text[wordEnd] !== "\n") wordEnd++;
        const word = text.slice(wordStart, wordEnd);
        const typedSlice = typed.slice(wordStart, typedLen);
        const targetSlice = text.slice(wordStart, typedLen);
        const hasErr = typedSlice !== targetSlice;

        const layoutCode = getEffectiveLayoutCode(state.activeExam?.lang || state.session?.lang, state.session?.targetText);
        const charMap =
          window.KP && KP.KBLayouts
            ? KP.KBLayouts.buildCharMap(KP.KBLayouts.getRowsForLanguage(layoutCode))
            : KP.DATA.CHAR_TO_KEY_INFO;
        const cleanPhys = (c) =>
          c ? c.replace(/^Key/, "").replace(/^Digit/, "").replace("BracketLeft", "[").replace("BracketRight", "]").replace("Semicolon", ";").replace("Quote", "'").replace("Comma", ",").replace("Period", ".").replace("Slash", "/").replace("Minus", "-").replace("Equal", "=").replace("Backslash", "\\") : "";

        const chNow = text[typedLen];
        let stepsHtml = "";
        if (chNow === " ") {
          stepsHtml = `<span class="ks-pill ks-now">Space <b class="ks-key">␣</b></span>`;
        } else if (word) {
          stepsHtml = Array.from(word)
            .map((c, offset) => {
              const absIdx = wordStart + offset;
              const m = window.KP && KP.KBLayouts ? KP.KBLayouts.getMarkName(c) : "";
              const ci = charMap[c] || KP.DATA.CHAR_TO_KEY_INFO[c];
              const pk = cleanPhys(ci?.code);
              const cls = absIdx < typedLen ? "ks-done" : absIdx === typedLen ? "ks-now" : "ks-todo";
              const label = m ? `${c} <small>${m}</small>` : esc(c);
              const keyTag = absIdx === typedLen && pk ? ` <b class="ks-key">${ci?.shift ? "⇧" : ""}${esc(pk)}</b>` : "";
              return `<span class="ks-pill ${cls}">${label}${keyTag}</span>`;
            })
            .join('<span class="ks-arrow">›</span>');
        }

        el.liveTypedEcho.innerHTML = `
          <div class="lte-steps">${stepsHtml}</div>
          <div class="lte-typed">
            <span>Typed:</span>
            <strong class="${hasErr ? "has-err" : ""}">${esc(typedSlice || "—")}</strong>
          </div>
        `;
      }
    }
  }

  function updateNextKeyStrip() {
    if (!el.nextKeyStrip || !state.session || state.session.status === "finished") return;
    const text = state.session.targetText;
    const idx = state.session.typed.length;
    const ch = text[idx];
    if (!ch) {
      el.nextKeyStrip.innerHTML = "";
      return;
    }

    const layoutCode = getEffectiveLayoutCode(state.activeExam?.lang || state.session?.lang, state.session?.targetText);
    const charMap =
      window.KP && KP.KBLayouts
        ? KP.KBLayouts.buildCharMap(KP.KBLayouts.getRowsForLanguage(layoutCode))
        : KP.DATA.CHAR_TO_KEY_INFO;

    const cleanPhys = (c) =>
      c ? c.replace(/^Key/, "").replace(/^Digit/, "").replace("BracketLeft", "[").replace("BracketRight", "]").replace("Semicolon", ";").replace("Quote", "'").replace("Comma", ",").replace("Period", ".").replace("Slash", "/").replace("Minus", "-").replace("Equal", "=").replace("Backslash", "\\") : "";

    const info = charMap[ch] || KP.DATA.CHAR_TO_KEY_INFO[ch];
    const physKey = cleanPhys(info?.code);
    const fingerName = info?.finger ? KP.DATA.FINGER_NAMES[info.finger] || "" : "";
    const markName = window.KP && KP.KBLayouts ? KP.KBLayouts.getMarkName(ch) : "";
    const niceChar = ch === " " ? "Space" : ch === "\n" ? "Enter" : ch;
    const shiftBadge = info?.shift ? `<span class="nks-shift">+ Shift</span>` : "";
    const keyBadge = physKey ? `<span class="nks-key">Key: ${esc(physKey)}</span>` : "";

    // Extract current word & render live step-by-step keystroke breakdown for complex scripts (Indic/Arabic)
    let start = idx;
    while (start > 0 && text[start - 1] !== " " && text[start - 1] !== "\n") start--;
    let end = idx;
    while (end < text.length && text[end] !== " " && text[end] !== "\n") end++;
    const word = text.slice(start, end);
    const isComplex = /[\u0900-\u0DFF\u0E00-\u0E7F\u0600-\u06FF]/.test(word);

    if (isComplex && ch !== " " && ch !== "\n") {
      const stepsHtml = Array.from(word).map((c, offset) => {
        const absIdx = start + offset;
        const m = window.KP && KP.KBLayouts ? KP.KBLayouts.getMarkName(c) : "";
        const ci = charMap[c] || KP.DATA.CHAR_TO_KEY_INFO[c];
        const pk = cleanPhys(ci?.code);
        const cls = absIdx < idx ? "ks-done" : absIdx === idx ? "ks-now" : "ks-todo";
        const label = m ? `${c} <small>${m}</small>` : esc(c);
        const keyTag = absIdx === idx && pk ? ` <b class="ks-key">${ci?.shift ? "⇧" : ""}${esc(pk)}</b>` : "";
        return `<span class="ks-pill ${cls}">${label}${keyTag}</span>`;
      }).join('<span class="ks-arrow">›</span>');

      el.nextKeyStrip.innerHTML = `<div class="ks-bar">${stepsHtml}</div>${fingerName ? `<span class="hint-cue">${esc(fingerName)}${info?.shift ? " + Shift" : ""}</span>` : ""}`;
      return;
    }

    el.nextKeyStrip.innerHTML = `
      <span>Next:</span>
      <span class="nks-char">${esc(niceChar)}</span>
      ${markName ? `<span class="nks-key">${esc(markName)}</span>` : ""}
      ${shiftBadge}
      ${keyBadge}
      ${fingerName ? `<span>· ${esc(fingerName)}</span>` : ""}
    `;
  }

  function updateActiveWordHighlight() {
    if (!state.session || !state.charSpans.length) return;
    const text = state.session.targetText;
    const pos = Math.min(state.session.typed.length, text.length - 1);

    // Clear previous active word & next-char marker quickly
    if (state._activeWordRange) {
      for (let i = state._activeWordRange[0]; i <= state._activeWordRange[1]; i++) {
        state.charSpans[i]?.classList.remove("word-active", "is-next");
      }
    }
    if (state._lastNextSpan) state._lastNextSpan.classList.remove("is-next");

    if (state.session.mode !== "code") {
      let start = pos;
      while (start > 0 && text[start - 1] !== " " && text[start - 1] !== "\n") start--;
      let end = pos;
      while (end < text.length - 1 && text[end] !== " " && text[end] !== "\n") end++;
      for (let i = start; i <= end; i++) {
        const sp = state.charSpans[i];
        if (sp && !sp.classList.contains("correct") && !sp.classList.contains("incorrect")) {
          sp.classList.add("word-active");
        }
      }
      state._activeWordRange = [start, end];
    }

    const nextSpan = state.charSpans[state.session.typed.length];
    if (nextSpan) {
      nextSpan.classList.add("is-next");
      state._lastNextSpan = nextSpan;
    }

    syncIndicClusterVisuals();
    updateNextKeyStrip();
  }

  /* -------------------- Bot Race -------------------- */
  function initBots() {
    if (state.mp.active) {
      state.bots = [
        { id: "you", name: "You", cls: "is-you", wpm: 0, progress: 0, finishedAt: null, isYou: true },
        { id: "p2", name: "Live Rival", cls: "is-bot-1", wpm: state.mp.rivalWpm, progress: state.mp.rivalProgress, finishedAt: state.mp.rivalFinishedAt, isMp: true }
      ];
      renderRaceLanes(0);
      return;
    }
    if (state.activeDuel) {
      const dw = state.activeDuel.rivalWpm || 60;
      state.bots = [
        { id: "you", name: "You", cls: "is-you", wpm: 0, progress: 0, finishedAt: null, isYou: true },
        { id: "duel", name: "Friend Ghost", cls: "is-bot-2", targetWpm: dw, progress: 0, finishedAt: null, wobble: 0.04 }
      ];
      renderRaceLanes(0);
      return;
    }
    const base = Number(state.settings.botWpm) || 55;
    state.bots = [
      { id: "you", name: "You", cls: "is-you", wpm: 0, progress: 0, finishedAt: null, isYou: true },
      { id: "b1", name: "PulseBot", cls: "is-bot-1", targetWpm: Math.max(20, Math.round(base * 0.85)), progress: 0, finishedAt: null, wobble: 0.12 },
      { id: "b2", name: "SwiftType", cls: "is-bot-2", targetWpm: base, progress: 0, finishedAt: null, wobble: 0.08 },
      { id: "b3", name: "TurboKeys", cls: "is-bot-3", targetWpm: Math.round(base * 1.16), progress: 0, finishedAt: null, wobble: 0.1 }
    ];
    renderRaceLanes(0);
  }

  function renderRaceLanes(elapsedSec) {
    if (!state.session || state.session.mode !== "race") return;
    const len = Math.max(1, state.session.targetText.length);
    const youPct = Math.min(100, (state.session.typed.length / len) * 100);
    const metrics = KP.Engine.calculateMetrics({
      targetText: state.session.targetText,
      typed: state.session.typed,
      totalKeystrokes: state.session.totalKeystrokes,
      totalErrors: state.session.totalErrors,
      elapsedSec,
      buckets: state.session.buckets
    });

    state.bots.forEach((b) => {
      if (b.isYou) {
        b.progress = youPct;
        b.wpm = metrics.wpm;
      } else if (b.isMp) {
        b.progress = state.mp.rivalProgress;
        b.wpm = state.mp.rivalWpm;
        b.finishedAt = state.mp.rivalFinishedAt;
      } else if (elapsedSec > 0 && b.finishedAt === null) {
        const wave = 1 + Math.sin(elapsedSec * 1.1 + b.targetWpm) * b.wobble;
        const chars = (b.targetWpm * wave * 5 * elapsedSec) / 60;
        b.progress = Math.min(100, (chars / len) * 100);
        b.wpm = Math.round(b.targetWpm * wave);
        if (b.progress >= 100) b.finishedAt = elapsedSec;
      }
    });

    el.raceLanes.innerHTML = state.bots
      .map(
        (b) => `
      <div class="race-lane">
        <span class="lane-name ${b.isYou ? "is-you" : ""}">${esc(b.name)}</span>
        <div class="lane-track"><div class="lane-fill ${b.cls}" style="width:${b.progress.toFixed(1)}%"></div></div>
        <span class="lane-stat">${b.finishedAt ? `${b.finishedAt.toFixed(1)}s` : `${b.wpm} wpm`}</span>
      </div>`
      )
      .join("");
  }

  /* -------------------- Typing Input Handler -------------------- */
  function startIfNeeded() {
    if (!state.session || state.session.status !== "idle") return;
    state.session.status = "running";
    state.session.startedAt = performance.now();
    state.session.lastKeyTime = state.session.startedAt;
    document.body.classList.add("is-typing");
    startLoop();
  }

  function handleCharInput(ch, keyCodeForFlash = null) {
    const s = state.session;
    if (!s || s.status === "finished" || s.status === "paused") return;

    startIfNeeded();

    const now = performance.now();
    const elapsedSec = KP.Engine.getElapsedSec(s, now);
    const idx = s.typed.length;
    if (idx >= s.targetText.length) return;

    const expected = s.targetText[idx];
    const normCh = String(ch).normalize ? String(ch).normalize("NFC") : String(ch);
    const normExp = String(expected).normalize ? String(expected).normalize("NFC") : String(expected);
    const ok = normCh === normExp;

    // Stop-on-Error (Monkeytype-style fix-error mode): refuse to advance until right key is pressed
    if (!ok && s.strictMode === "fix-error") {
      s.totalKeystrokes += 1;
      s.totalErrors += 1;
      s.secErrors += 1;
      s.streak = 0;
      const statKey = expected.toLowerCase();
      if (!s.runKeyStats[statKey]) s.runKeyStats[statKey] = { hits: 0, misses: 0, totalMs: 0, countMs: 0 };
      s.runKeyStats[statKey].misses += 1;
      s.events.push({ t: Math.round(elapsedSec * 1000), type: "char", ch, expected, ok: false });
      const info = KP.DATA.CHAR_TO_KEY_INFO[ch];
      KP.Audio.playError(state.settings.soundError, state.settings.soundVolume);
      KP.Keyboard.flashKey(el.virtualKeyboard, keyCodeForFlash || (info && info.code), false);
      el.typingStage.classList.remove("shake-err");
      void el.typingStage.offsetWidth;
      el.typingStage.classList.add("shake-err");
      return;
    }

    s.typed += ch;
    s.totalKeystrokes += 1;
    s.secKeys += 1;

    // Latency & per-key stats
    const dt = now - (s.lastKeyTime || now);
    s.lastKeyTime = now;
    const statKey = expected.toLowerCase();
    if (!s.runKeyStats[statKey]) {
      s.runKeyStats[statKey] = { hits: 0, misses: 0, totalMs: 0, countMs: 0 };
    }
    if (ok) {
      s.runKeyStats[statKey].hits += 1;
      s.streak += 1;
      s.maxStreak = Math.max(s.maxStreak, s.streak);
      s.secCorrect += 1;
    } else {
      s.runKeyStats[statKey].misses += 1;
      s.totalErrors += 1;
      s.secErrors += 1;
      s.streak = 0;
    }
    if (dt > 15 && dt < 2000) {
      s.runKeyStats[statKey].totalMs += dt;
      s.runKeyStats[statKey].countMs += 1;
    }

    s.events.push({ t: Math.round(elapsedSec * 1000), type: "char", ch, expected, ok });

    // Visual span update
    const span = state.charSpans[idx];
    if (span) {
      span.classList.remove("correct", "incorrect", "blind-typed");
      if (s.strictMode === "blind") {
        span.classList.add("blind-typed");
      } else {
        span.classList.add(ok ? "correct" : "incorrect");
      }
    }

    // Audio & keyboard feedback
    KP.Audio.playKey(
      state.settings.soundProfile,
      state.settings.soundVolume,
      ch === " ",
      false
    );
    if (!ok && s.strictMode !== "blind") {
      KP.Audio.playError(state.settings.soundError, state.settings.soundVolume);
    }

    const info = KP.DATA.CHAR_TO_KEY_INFO[ch];
    KP.Keyboard.flashKey(el.virtualKeyboard, keyCodeForFlash || (info && info.code), ok || s.strictMode === "blind");
    KP.Keyboard.highlightNext(el.virtualKeyboard, s.targetText[s.typed.length], el.fingerHint, el.handOverlay, state.settings.showHandGuide);

    updateCaret(true);
    updateActiveWordHighlight();

    // Sudden Death failure check
    if (!ok && s.strictMode === "sudden") {
      s.suddenDeathFailed = true;
      finishSession();
      return;
    }

    // Auto-append fresh words seamlessly in long timed / unlimited sessions
    if (s.mode === "time" && s.targetText.length - s.typed.length < 160) {
      appendMoreWordsToSession(60);
    }

    // Check completion (non-time modes or end of buffer)
    if (s.typed.length >= s.targetText.length) {
      finishSession();
    }
  }

  function handleBackspace() {
    const s = state.session;
    if (!s || s.status !== "running") return;
    if (s.strictMode === "confidence") {
      showToast("Backspace disabled in Confidence mode");
      return;
    }
    if (s.typed.length === 0) return;

    const now = performance.now();
    const elapsedSec = KP.Engine.getElapsedSec(s, now);
    s.typed = s.typed.slice(0, -1);
    const idx = s.typed.length;
    const span = state.charSpans[idx];
    if (span) span.classList.remove("correct", "incorrect", "blind-typed");

    s.events.push({ t: Math.round(elapsedSec * 1000), type: "bs" });

    KP.Audio.playKey(state.settings.soundProfile, state.settings.soundVolume, false, true);
    KP.Keyboard.flashKey(el.virtualKeyboard, "Backspace", true);
    KP.Keyboard.highlightNext(el.virtualKeyboard, s.targetText[idx], el.fingerHint, el.handOverlay, state.settings.showHandGuide);
    updateCaret(true);
    updateActiveWordHighlight();
  }

  function handleBackspaceWord() {
    const s = state.session;
    if (!s || s.status !== "running" || s.strictMode === "confidence" || s.typed.length === 0) return;
    // Remove trailing spaces, then remove characters back to previous space/newline
    let targetLen = s.typed.length;
    while (targetLen > 0 && (s.typed[targetLen - 1] === " " || s.typed[targetLen - 1] === "\n")) targetLen--;
    while (targetLen > 0 && s.typed[targetLen - 1] !== " " && s.typed[targetLen - 1] !== "\n") targetLen--;
    const steps = s.typed.length - targetLen;
    for (let i = 0; i < steps; i++) handleBackspace();
  }

  function startLoop() {
    stopLoop();
    const tick = () => {
      const s = state.session;
      if (!s || s.status !== "running") return;
      const elapsedSec = KP.Engine.getElapsedSec(s);

      KP.Engine.recordBucketUpTo(s, elapsedSec);
      updateHUD(elapsedSec);
      updatePaceCaret(elapsedSec);
      if (s.mode === "race") {
        renderRaceLanes(elapsedSec);
        if (state.mp.active && KP.Multiplayer) {
          const pct = Math.min(100, (s.typed.length / Math.max(1, s.targetText.length)) * 100);
          const m = KP.Engine.calculateMetrics({ targetText: s.targetText, typed: s.typed, totalKeystrokes: s.totalKeystrokes, totalErrors: s.totalErrors, elapsedSec, buckets: s.buckets });
          KP.Multiplayer.send({ type: "progress", progress: pct, wpm: m.wpm });
        }
      }

      if (s.mode === "time" && s.duration > 0 && elapsedSec >= s.duration) {
        finishSession();
        return;
      }

      state.rafId = requestAnimationFrame(tick);
    };
    state.rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function updateHUD(elapsedSec) {
    const s = state.session;
    if (!s) return;

    const metrics = KP.Engine.calculateMetrics({
      targetText: s.targetText,
      typed: s.typed,
      totalKeystrokes: s.totalKeystrokes,
      totalErrors: s.totalErrors,
      elapsedSec,
      buckets: s.buckets
    });

    const formatClock = (sec) => {
      const total = Math.max(0, Math.floor(sec));
      const m = Math.floor(total / 60);
      const r = String(total % 60).padStart(2, "0");
      return m > 0 ? `${m}:${r}` : sec < 10 && s.status === "running" && s.duration > 0 ? sec.toFixed(1) : `${Math.ceil(sec)}`;
    };

    if (s.mode === "time") {
      if (s.duration === 0) {
        el.hudPrimary.textContent = `${Math.floor(elapsedSec / 60)}:${String(Math.floor(elapsedSec % 60)).padStart(2, "0")}`;
        el.hudPrimaryLabel.textContent = "∞ free practice";
        el.progressFill.style.width = "100%";
      } else {
        const rem = Math.max(0, s.duration - elapsedSec);
        el.hudPrimary.textContent = formatClock(rem);
        el.hudPrimaryLabel.textContent = rem >= 60 ? "min left" : "seconds left";
        el.progressFill.style.width = `${Math.min(100, (elapsedSec / s.duration) * 100)}%`;
      }
    } else {
      const totalWords = s.targetText.trim().split(/\s+/).length;
      const typedWords = s.typed.trim() ? s.typed.trim().split(/\s+/).length : 0;
      el.hudPrimary.textContent = `${Math.min(typedWords, totalWords)}/${totalWords}`;
      el.hudPrimaryLabel.textContent = "words";
      el.progressFill.style.width = `${Math.min(100, (s.typed.length / Math.max(1, s.targetText.length)) * 100)}%`;
    }

    // Live daily goal readout (saved + active elapsed time)
    const todaySaved = KP.Storage.getTodaySeconds();
    const todayTotal = todaySaved + (s.status === "running" || s.status === "paused" ? elapsedSec : 0);
    const goalMin = KP.Storage.getDailyGoalMin();
    el.hudDailyText.textContent = `${Math.floor(todayTotal / 60)}m/${goalMin}m`;

    // Show Finish & Save button whenever a session has meaningful progress
    el.finishNowBtn.hidden = !(s.status === "running" || s.status === "paused") || elapsedSec < 2;

    el.hudWpm.textContent = s.status === "idle" ? "0" : metrics.wpm;
    el.hudRaw.textContent = s.status === "idle" ? "0" : metrics.rawWpm;
    el.hudAcc.textContent = s.strictMode === "blind" && s.status === "running" ? "••" : `${metrics.accuracy}%`;
    el.hudStreak.textContent = s.streak;
    el.hudErrors.textContent = s.strictMode === "blind" && s.status === "running" ? "•" : s.totalErrors;
  }

  function togglePause() {
    const s = state.session;
    if (!s || s.status === "idle" || s.status === "finished") return;
    if (s.status === "running") {
      s.status = "paused";
      s.pausedAt = performance.now();
      stopLoop();
      el.pauseOverlay.hidden = false;
      document.body.classList.remove("is-typing");
    } else if (s.status === "paused") {
      s.pausedTotalMs += performance.now() - s.pausedAt;
      s.status = "running";
      el.pauseOverlay.hidden = true;
      document.body.classList.add("is-typing");
      focusStage();
      startLoop();
    }
  }

  function finishSession() {
    const s = state.session;
    if (!s || s.status === "finished") return;
    s.status = "finished";
    s.finishedAt = performance.now();
    stopLoop();
    document.body.classList.remove("is-typing");

    const elapsedSec =
      s.mode === "time" && s.duration > 0 && !s.suddenDeathFailed && KP.Engine.getElapsedSec(s, s.finishedAt) >= s.duration
        ? s.duration
        : Math.max(0.5, KP.Engine.getElapsedSec(s, s.finishedAt));

    KP.Engine.recordBucketUpTo(s, elapsedSec);

    const metrics = KP.Engine.calculateMetrics({
      targetText: s.targetText,
      typed: s.typed,
      totalKeystrokes: s.totalKeystrokes,
      totalErrors: s.totalErrors,
      elapsedSec,
      buckets: s.buckets
    });

    const activeLangCode = window.KP && KP.Languages ? KP.Languages.getActiveCode() : "en";
    const resolvedLang =
      s.lang ||
      (window.KP && KP.KBLayouts && KP.KBLayouts.detectScriptLayout
        ? KP.KBLayouts.detectScriptLayout(s.targetText, activeLangCode)
        : activeLangCode);
    const entry = Object.assign(
      {
        mode: s.mode,
        subMode: s.subMode,
        duration: s.duration,
        lang: resolvedLang === "hi-remington" ? "hi" : resolvedLang,
        lessonId: s.lessonId,
        targetWpm: s.targetWpm,
        targetAcc: s.targetAcc,
        maxStreak: s.maxStreak,
        buckets: s.buckets,
        suddenDeathFailed: s.suddenDeathFailed
      },
      metrics
    );

    const { record, isPB } = KP.Storage.recordResult(entry, s.runKeyStats, s.events);
    state.lastResult = record;
    state.lastEvents = s.events.slice();

    // Update Keybr-style A-Z adaptive letter mastery from every run
    if (window.KP && KP.Adaptive) {
      const adRes = KP.Adaptive.recordRun(s.runKeyStats);
      if (adRes.newlyUnlocked) {
        setTimeout(() => showToast(`New letter unlocked: ${adRes.newlyUnlocked.toUpperCase()}! (${adRes.unlockedCount}/${adRes.totalLetters})`), 600);
      }
    }

    KP.Audio.playComplete(state.settings.soundComplete, state.settings.soundVolume, isPB);
    el.streakCount.textContent = `${KP.Storage.getStreak()}d`;
    if (state.mp.active && KP.Multiplayer) {
      KP.Multiplayer.send({ type: "finish", elapsed: elapsedSec, wpm: record.wpm });
    }

    renderResults(record, s, isPB);
    if (isPB && !s.suddenDeathFailed) launchConfetti();
  }

  /* -------------------- Results & Replay -------------------- */
  function renderResults(record, session, isPB) {
    el.liveHud.hidden = true;
    el.stageWrapper.hidden = true;
    el.vkSection.hidden = true;
    el.shortcutBar.hidden = true;
    el.resultsPanel.hidden = false;

    el.resWpm.textContent = record.wpm;
    el.resAcc.textContent = `${record.accuracy}%`;
    el.resRaw.textContent = record.rawWpm;
    el.resCons.textContent = `${record.consistency}%`;
    el.resTime.textContent = `${record.elapsed}s`;
    el.resChars.textContent = `${record.correctChars}/${record.incorrectChars}/${record.extraChars}/${record.missedChars}`;
    el.resCombo.textContent = record.maxStreak || 0;
    el.resModeLabel.textContent = `${record.mode}${record.subMode ? " " + record.subMode : ""}${session.strictMode !== "normal" ? " · " + session.strictMode : ""}`;
    el.resPbBadge.hidden = !isPB;
    el.resSuddenBadge.hidden = !record.suddenDeathFailed;

    if (state.activeExam) {
      const ex = state.activeExam;
      const attempt = KP.Exams.recordAttempt(ex, record);
      el.resExamScorecard.hidden = false;
      el.resExamScorecard.className = `exam-scorecard ${attempt.passed ? "pass" : "fail"}`;
      el.resExamScorecard.innerHTML = `
        <div>
          <span class="exam-res-pill ${attempt.passed ? "pass" : "fail"}">${attempt.passed ? "QUALIFIED · PASS" : "NOT QUALIFIED · FAIL"}</span>
          <div style="font-weight:800;margin-top:4px">${esc(ex.name)}</div>
        </div>
        <div class="esc-checks">
          <span>Speed: <strong>${record.wpm}/${ex.targetWpm} WPM</strong> ${record.wpm >= ex.targetWpm ? "✓" : "✗"}</span>
          <span>Acc: <strong>${record.accuracy}%/${ex.minAcc}%</strong> ${record.accuracy >= ex.minAcc ? "✓" : "✗"}</span>
          <span>KDPH: <strong>${attempt.kdph.toLocaleString()}</strong></span>
        </div>
        <button class="mini-btn" id="printScorecardBtn">Print Scorecard</button>`;
      const pBtn = $("printScorecardBtn");
      if (pBtn) pBtn.onclick = () => window.print();
    } else {
      el.resExamScorecard.hidden = true;
    }

    // Lesson banner
    if (session.mode === "practice" && session.lessonId) {
      const prog = KP.Storage.getLessonProgress()[session.lessonId];
      const stars = prog ? prog.stars : 0;
      const starStr = "★".repeat(stars) + "☆".repeat(3 - stars);
      el.resLessonBanner.hidden = false;
      el.resLessonBanner.innerHTML = `<span>Lesson Complete: <strong>${esc(session.title)}</strong> — Mastery ${starStr}</span><button class="mini-btn" id="nextLessonInlineBtn">Next Lesson →</button>`;
      const nextBtn = $("nextLessonInlineBtn");
      if (nextBtn) nextBtn.onclick = goToNextLesson;
    } else {
      el.resLessonBanner.hidden = true;
    }

    // Bot race podium
    if (session.mode === "race" && state.bots.length) {
      const ranked = state.bots.slice().sort((a, b) => {
        if (a.finishedAt !== null && b.finishedAt !== null) return a.finishedAt - b.finishedAt;
        if (a.finishedAt !== null) return -1;
        if (b.finishedAt !== null) return 1;
        return b.progress - a.progress;
      });
      const place = ranked.findIndex((b) => b.isYou) + 1;
      const ord = ["1st", "2nd", "3rd", "4th"][place - 1] || `${place}th`;
      const duelHeadline = state.activeDuel
        ? place === 1
          ? `YOU WON the duel vs ${state.activeDuel.rivalWpm} WPM!`
          : `So close — Friend Ghost won (${state.activeDuel.rivalWpm} WPM)`
        : `You finished ${ord}!`;
      el.resRaceBanner.hidden = false;
      el.resRaceBanner.innerHTML = `<strong>${esc(duelHeadline)}</strong> ${ranked
        .map(
          (b, i) =>
            `<span class="podium-item ${b.isYou ? "is-you" : ""}">#${i + 1} ${esc(b.name)} (${b.wpm} wpm)</span>`
        )
        .join("")}`;
    } else {
      el.resRaceBanner.hidden = true;
    }

    // Smart coaching insight
    const tip = window.KP && KP.Home ? KP.Home.getCoachingTip(record, session.runKeyStats) : null;
    if (tip) {
      el.resCoachCallout.hidden = false;
      el.resCoachCallout.innerHTML = `<span><strong>Coach Tip:</strong> ${esc(tip.text)}</span><button class="mini-btn" id="resCoachBtn">${esc(tip.actionLabel)}</button>`;
      $("resCoachBtn").onclick = () => {
        if (tip.action === "retry") startNewSession(true);
        else if (tip.action === "weak") launchWeakDrill();
        else if (tip.action === "pace") { updateSetting({ paceMode: "pb" }); startNewSession(false); }
        else if (tip.action === "60s") { state.mode = "time"; updateSetting({ timeDuration: 60 }); startNewSession(false); }
        else if (tip.action === "code") { KP.navigate("code"); }
      };
    } else {
      el.resCoachCallout.hidden = true;
    }

    // SVG WPM & Error chart
    KP.Charts.renderTimelineChart(el.resultsChart, record.buckets);

    // Missed keys chips
    const missed = Object.keys(session.runKeyStats)
      .filter((k) => session.runKeyStats[k].misses > 0)
      .map((k) => ({ key: k, misses: session.runKeyStats[k].misses }))
      .sort((a, b) => b.misses - a.misses)
      .slice(0, 6);

    el.resMissedKeys.innerHTML = missed.length
      ? missed
          .map(
            (m) =>
              `<span class="diag-chip">${m.key === " " ? "Space" : m.key === "\n" ? "Enter" : esc(m.key)} <strong>×${m.misses}</strong></span>`
          )
          .join("")
      : `<span class="muted-small">Zero misses — spotless run!</span>`;

    // Slowest bigrams chips
    const bigrams = KP.Engine.extractTopBigrams(session.events);
    el.resSlowBigrams.innerHTML = bigrams.length
      ? bigrams
          .map((b) => `<span class="diag-chip slow">${esc(b.pair)} <strong>${b.avgMs}ms</strong></span>`)
          .join("")
      : `<span class="muted-small">Type longer words to analyze bigrams.</span>`;

    // Replay setup
    state.replay.index = state.lastEvents.length;
    el.replayScrub.max = String(Math.max(1, state.lastEvents.length));
    el.replayScrub.value = String(state.lastEvents.length);
    renderReplayAt(state.lastEvents.length);
  }

  function renderReplayAt(count) {
    const events = state.lastEvents;
    const clamped = Math.max(0, Math.min(events.length, count));
    let out = "";
    let lastT = 0;

    for (let i = 0; i < clamped; i++) {
      const ev = events[i];
      lastT = ev.t || lastT;
      if (ev.type === "bs") {
        // Remove last span token cleanly
        const lastIdx = out.lastIndexOf("<span");
        if (lastIdx !== -1) out = out.slice(0, lastIdx);
      } else {
        const ch = ev.ch === "\n" ? "↵\n" : esc(ev.ch);
        out += `<span class="${ev.ok ? "rp-ok" : "rp-err"}">${ch}</span>`;
      }
    }

    el.replayOutput.innerHTML = out || `<span class="muted-small">Press Play to replay your keystrokes.</span>`;
    el.replayClock.textContent = `${(lastT / 1000).toFixed(1)}s`;
    el.replayOutput.scrollTop = el.replayOutput.scrollHeight;
  }

  function toggleReplay() {
    if (!state.lastEvents.length) return;
    if (state.replay.playing) {
      stopReplay();
      return;
    }
    if (state.replay.index >= state.lastEvents.length) {
      state.replay.index = 0;
      el.replayScrub.value = "0";
    }
    state.replay.playing = true;
    el.replayPlayBtn.textContent = "Pause";

    const step = () => {
      if (!state.replay.playing) return;
      const cur = state.lastEvents[state.replay.index];
      if (!cur) {
        stopReplay();
        return;
      }
      state.replay.index += 1;
      el.replayScrub.value = String(state.replay.index);
      renderReplayAt(state.replay.index);

      const next = state.lastEvents[state.replay.index];
      if (!next) {
        stopReplay();
        return;
      }
      const speed = Number(el.replaySpeedSelect.value) || 2;
      const delay = Math.max(16, Math.min(400, (next.t - cur.t) / speed));
      state.replay.timer = setTimeout(step, delay);
    };
    step();
  }

  function stopReplay() {
    state.replay.playing = false;
    clearTimeout(state.replay.timer);
    state.replay.timer = null;
    if (el.replayPlayBtn) el.replayPlayBtn.textContent = "Play";
  }

  /* -------------------- Practice Studio -------------------- */
  function renderPracticeView() {
    if (window.KP && KP.Adaptive) {
      KP.Adaptive.renderStrip(el.practiceAdaptiveStrip);
      if (el.adaptiveTargetSel) el.adaptiveTargetSel.value = String(KP.Adaptive.getState().targetWpm);
    }
    const progress = KP.Storage.getLessonProgress();
    const weak = KP.Storage.getWeakKeys(6);

    el.practiceWeakBanner.innerHTML = weak.length
      ? `<div><strong>Detected weak keys:</strong> ${weak
          .map(
            (w) =>
              `<span class="diag-chip" style="margin-left:6px">${w.char.toUpperCase()} <strong>${w.acc}%</strong> · ${w.avgMs}ms</span>`
          )
          .join("")}</div><span class="muted-small">Adaptive drills emphasize these keys automatically.</span>`
      : `<div><strong>Complete a few tests or lessons</strong> to unlock personalized weak-key diagnostics and adaptive drills.</div>`;

    const tiers = [];
    const tierMap = {};
    KP.DATA.LESSONS.forEach((l) => {
      if (!tierMap[l.tier]) {
        tierMap[l.tier] = [];
        tiers.push(l.tier);
      }
      tierMap[l.tier].push(l);
    });

    el.lessonsContainer.innerHTML = tiers
      .map(
        (tier) => `
      <div class="tier-block">
        <h3 class="tier-title">${esc(tier)}</h3>
        <div class="lesson-grid">
          ${tierMap[tier]
            .map((l) => {
              const p = progress[l.id];
              const stars = p ? p.stars : 0;
              return `
              <button class="lesson-card" data-lesson-id="${l.id}">
                <div class="lesson-top">
                  <span class="lesson-keys">${esc(l.keys)}</span>
                  <span class="lesson-stars" aria-label="${stars} of 3 stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
                </div>
                <div class="lesson-title">${esc(l.title)}</div>
                <div class="lesson-desc">${esc(l.desc)}</div>
                <div class="lesson-foot">
                  <span>Goal: ${l.targetWpm} WPM · ${l.targetAcc}%</span>
                  <span>${p ? `Best: ${p.bestWpm}` : "New"}</span>
                </div>
              </button>`;
            })
            .join("")}
        </div>
      </div>`
      )
      .join("");
  }

  function launchLesson(lessonId) {
    const lesson = KP.DATA.LESSONS.find((l) => l.id === lessonId);
    if (!lesson) return;
    state.activeLesson = lesson;
    state.activeCustom = null;
    state.activeWeakDrill = false;
    state.mode = "practice";
    showArenaForContext();
    startNewSession();
  }

  function goToNextLesson() {
    if (!state.activeLesson) return;
    const idx = KP.DATA.LESSONS.findIndex((l) => l.id === state.activeLesson.id);
    const next = KP.DATA.LESSONS[idx + 1] || KP.DATA.LESSONS[0];
    launchLesson(next.id);
  }

  function launchWeakDrill() {
    state.activeLesson = null;
    state.activeCustom = null;
    state.activeUnlockDrill = false;
    state.activeDuel = null;
    state.activeWeakDrill = true;
    state.mode = "practice";
    showArenaForContext();
    startNewSession();
  }

  function launchAdaptiveUnlock() {
    state.activeLesson = null;
    state.activeCustom = null;
    state.activeWeakDrill = false;
    state.activeDuel = null;
    state.activeUnlockDrill = true;
    state.mode = "practice";
    showArenaForContext();
    startNewSession();
  }

  /* -------------------- Custom Text Library -------------------- */
  function renderCustomLibrary() {
    const list = KP.Storage.getCustomTexts();
    el.customCount.textContent = `${list.length} saved`;
    if (!list.length) {
      el.customLibraryList.innerHTML = `<div class="chart-empty">No saved texts yet. Paste text or upload a file on the left.</div>`;
      return;
    }
    el.customLibraryList.innerHTML = list
      .map(
        (item) => `
      <div class="custom-item">
        <div class="custom-item-info">
          <div class="custom-item-title">${esc(item.title)}</div>
          <div class="custom-item-preview">${esc(item.text.slice(0, 90))}</div>
        </div>
        <div class="custom-item-btns">
          <button class="mini-btn" data-custom-run="${item.id}">Type</button>
          <button class="del-btn" data-custom-del="${item.id}" title="Delete">✕</button>
        </div>
      </div>`
      )
      .join("");
  }

  /* -------------------- Analytics Dashboard -------------------- */
  function getAnalyticsLangFilter() {
    const sel = $("statsLangFilter");
    const active = window.KP && KP.Languages ? KP.Languages.getActiveCode() : "en";
    return sel && sel.value === "all" ? "all" : active;
  }

  function renderAnalyticsView() {
    const activeLang = window.KP && KP.Languages ? KP.Languages.getActive() : { code: "en", name: "English", native: "English" };
    const langFilter = getAnalyticsLangFilter();
    const sel = $("statsLangFilter");
    if (sel) {
      sel.options[0].textContent = `${activeLang.native} (${activeLang.code.toUpperCase()})`;
    }

    const summary = KP.Storage.getSummaryStats(langFilter);
    const hours = Math.floor(summary.totalSeconds / 3600);
    const mins = Math.floor((summary.totalSeconds % 3600) / 60);
    const timeFormatted = hours > 0 ? `${hours}h ${mins}m` : `${mins}m ${summary.totalSeconds % 60}s`;

    el.kpiGrid.innerHTML = [
      { label: "Best WPM", value: summary.bestWpm },
      { label: "Average WPM", value: summary.avgWpm },
      { label: "Last 10 Avg", value: summary.recent10Wpm },
      { label: "Avg Accuracy", value: `${summary.avgAcc}%` },
      { label: "Tests Taken", value: summary.totalRuns },
      { label: "Time Typed", value: timeFormatted },
      { label: "Day Streak", value: `${summary.streak}d` }
    ]
      .map((k) => `<div class="kpi-card"><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div></div>`)
      .join("");

    const allHist = KP.Storage.getHistory();
    const history = langFilter === "all" ? allHist : allHist.filter((h) => (h.lang || "en") === langFilter);
    const effectiveLayout = getEffectiveLayoutCode(activeLang.code);
    const layoutName = window.KP && KP.KBLayouts ? KP.KBLayouts.getLayout(effectiveLayout).name : "US QWERTY";

    const hmTitle = $("heatmapTitle");
    if (hmTitle) hmTitle.textContent = `Keyboard Accuracy Heatmap · ${layoutName}`;

    KP.Charts.renderHistoryTrendChart(el.trendChart, history);
    KP.Charts.renderActivityHeatmap(el.activityHeatmap, KP.Storage.getDailyActivity());
    KP.Keyboard.render(el.analyticsKeyboard, {
      heatmap: true,
      keyStats: KP.Storage.getKeyStats(langFilter),
      langCode: effectiveLayout
    });

    // Global speed percentile & PB by mode grid
    const pBadge = $("percentileBadge");
    const pDesc = $("percentileDesc");
    const pbGrid = $("pbModeGrid");
    if (pBadge && pbGrid) {
      const b = summary.bestWpm;
      const pctLabel =
        b === 0 ? "Unranked" :
        b >= 110 ? "Top 1%" :
        b >= 95 ? "Top 3%" :
        b >= 80 ? "Top 8%" :
        b >= 65 ? "Top 20%" :
        b >= 50 ? "Top 38%" :
        b >= 35 ? "Top 62%" : "Building Base";
      pBadge.textContent = pctLabel;
      pDesc.textContent = b > 0
        ? `Your personal best of ${b} WPM places you roughly in the ${pctLabel} of global typists (average is ~40 WPM).`
        : "Complete a typing test to unlock your global speed percentile estimate.";

      // Compute PBs directly from the language-filtered history so switching EN -> HI -> BN updates every single tile!
      const pbs = {};
      history.forEach((h) => {
        const key = KP.Storage.getPBKey(h);
        if (!pbs[key] || (h.wpm || 0) > pbs[key].wpm) {
          pbs[key] = { wpm: h.wpm || 0, accuracy: h.accuracy || 0 };
        }
      });
      const slots = [
        ["time_15s", "15s"], ["time_30s", "30s"], ["time_1m", "1m"], ["time_2m", "2m"],
        ["time_5m", "5m"], ["time_10m", "10m"], ["words_25", "25 words"], ["words_50", "50 words"],
        ["words_100", "100 words"], ["code_javascript", "JS Code"], ["code_python", "Python"]
      ];
      pbGrid.innerHTML = slots
        .map(([key, label]) => {
          const hit = pbs[key];
          return `<div class="pb-tile"><span>${label}</span><strong>${hit ? hit.wpm : "—"}</strong><small>${hit ? `${hit.accuracy}% acc` : "no run"}</small></div>`;
        })
        .join("");
    }

    renderKeyStatsTable();
    renderHistoryTable();
  }

  function renderKeyStatsTable() {
    const stats = KP.Storage.getKeyStats(getAnalyticsLangFilter());
    const sortBy = el.keySortSelect.value;
    const rows = Object.keys(stats)
      .filter((k) => k.length === 1 && k !== " " && k !== "\n")
      .map((k) => {
        const s = stats[k];
        const total = s.hits + s.misses;
        const acc = total ? ((s.hits / total) * 100) : 100;
        const err = total ? ((s.misses / total) * 100) : 0;
        const avgMs = s.countMs ? Math.round(s.totalMs / s.countMs) : 0;
        return { key: k, hits: s.hits, misses: s.misses, total, acc, err, avgMs };
      });

    rows.sort((a, b) => {
      if (sortBy === "latency") return b.avgMs - a.avgMs;
      if (sortBy === "total") return b.total - a.total;
      return b.err - a.err || b.misses - a.misses;
    });

    el.keyStatsBody.innerHTML = rows.length
      ? rows
          .slice(0, 40)
          .map(
            (r) => `
          <tr>
            <td><strong>${esc(r.key.toUpperCase())}</strong></td>
            <td>${r.acc.toFixed(1)}%</td>
            <td>${r.hits}</td>
            <td style="color:${r.misses ? "var(--danger)" : "inherit"}">${r.misses}</td>
            <td>${r.avgMs ? `${r.avgMs} ms` : "—"}</td>
          </tr>`
          )
          .join("")
      : `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:18px">No keystroke data yet.</td></tr>`;
  }

  function renderHistoryTable() {
    const q = (el.historySearch.value || "").trim().toLowerCase();
    const langFilter = getAnalyticsLangFilter();
    const list = KP.Storage.getHistory().filter((h) => {
      if (langFilter !== "all" && (h.lang || "en") !== langFilter) return false;
      if (!q) return true;
      return `${h.mode} ${h.subMode || ""} ${h.lang || "en"}`.toLowerCase().includes(q);
    });

    el.historyBody.innerHTML = list.length
      ? list
          .slice(0, 100)
          .map(
            (h) => `
          <tr>
            <td>${new Date(h.timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</td>
            <td><span class="lang-tag" style="margin-right:4px">${esc((h.lang || "en").toUpperCase())}</span>${esc(h.mode)} ${esc(h.subMode || "")} ${h.isPB ? '<span class="pb-badge">PB</span>' : ""}</td>
            <td><strong>${h.wpm}</strong></td>
            <td>${h.rawWpm}</td>
            <td>${h.accuracy}%</td>
            <td>${h.consistency}%</td>
            <td>${h.elapsed}s</td>
            <td><button class="del-btn" data-hist-del="${h.id}" title="Delete run">✕</button></td>
          </tr>`
          )
          .join("")
      : `<tr><td colspan="8" style="text-align:center;color:var(--muted);padding:18px">No matching tests found.</td></tr>`;
  }

  /* -------------------- Settings & Themes -------------------- */
  function openSettings() {
    const s = state.settings;
    el.themeGrid.innerHTML = KP.DATA.THEMES.map(
      (t) => `
      <button class="theme-card ${t.id === s.theme ? "active" : ""}" data-theme-id="${t.id}">
        <div class="theme-swatches">${t.swatches.map((c) => `<span style="background:${c}"></span>`).join("")}</div>
        <strong>${t.name}</strong>
      </button>`
    ).join("");

    $("setFontFamily").value = s.fontFamily;
    if (window.KP && KP.Languages) {
      $("setLanguage").innerHTML = KP.Languages.LIST.map(
        (l) => `<option value="${l.code}">${esc(l.native)} (${esc(l.name)})</option>`
      ).join("");
      $("setLanguage").value = KP.Languages.getActiveCode();
    }
    if (window.KP && KP.KBLayouts) {
      $("setKeyboardLayout").innerHTML = KP.KBLayouts.getAllLayoutOptions()
        .map(
          (g) => `<optgroup label="${esc(g.label)}">${g.items
            .map((it) => `<option value="${it.id}">${esc(it.name)}</option>`)
            .join("")}</optgroup>`
        )
        .join("");
      $("setKeyboardLayout").value = s.keyboardLayout || "auto";
    }
    $("setFontSize").value = s.fontSize;
    $("setCaretStyle").value = s.caretStyle;
    $("setSmoothCaret").checked = !!s.smoothCaret;
    $("setBuiltInLayout").checked = s.useBuiltInLayout !== false;
    $("setFocusMode").checked = !!s.focusMode;
    $("setLiveWpm").checked = !!s.showLiveWpm;
    $("setHandGuide").checked = !!s.showHandGuide;
    $("setCustomAccent").value = s.customAccent || "#f59e0b";
    $("setPaceWpm").value = s.paceWpm;
    $("setSoundProfile").value = s.soundProfile;
    $("setSoundVolume").value = s.soundVolume;
    $("setSoundError").checked = !!s.soundError;
    $("setSoundComplete").checked = !!s.soundComplete;
    el.settingsModal.hidden = false;
  }

  function updateSetting(patch) {
    state.settings = KP.Storage.saveSettings(patch);
    applySettings();
    updateConfigUI();
    requestAnimationFrame(() => updateCaret(false));
  }

  /* -------------------- Command Palette -------------------- */
  function buildCommands() {
    const cmds = [
      { label: "Go to Home Dashboard", tag: "view", run: () => switchView("home") },
      { label: "Open Quick Guide & Help", tag: "modal", run: () => ($("helpModal").hidden = false) },
      { label: "Live Test — Time 15s", tag: "mode", run: () => { state.mode = "time"; updateSetting({ timeDuration: 15 }); switchView("test"); } },
      { label: "Live Test — Time 30s", tag: "mode", run: () => { state.mode = "time"; updateSetting({ timeDuration: 30 }); switchView("test"); } },
      { label: "Live Test — Time 2m (Quick Break)", tag: "mode", run: () => { state.mode = "time"; updateSetting({ timeDuration: 120 }); switchView("test"); } },
      { label: "Live Test — Time 5m", tag: "mode", run: () => { state.mode = "time"; updateSetting({ timeDuration: 300 }); switchView("test"); } },
      { label: "Live Test — Time 10m", tag: "mode", run: () => { state.mode = "time"; updateSetting({ timeDuration: 600 }); switchView("test"); } },
      { label: "Live Test — Unlimited Free Practice (∞)", tag: "mode", run: () => { state.mode = "time"; updateSetting({ timeDuration: 0 }); switchView("test"); } },
      { label: "Live Test — Time 60s", tag: "mode", run: () => { state.mode = "time"; updateSetting({ timeDuration: 60 }); switchView("test"); } },
      { label: "Live Test — 25 Words", tag: "mode", run: () => { state.mode = "words"; updateSetting({ wordCount: 25 }); switchView("test"); } },
      { label: "Live Test — 50 Words", tag: "mode", run: () => { state.mode = "words"; updateSetting({ wordCount: 50 }); switchView("test"); } },
      { label: "Live Test — Quote", tag: "mode", run: () => { state.mode = "quote"; switchView("test"); } },
      { label: "Live Test — Code (JavaScript)", tag: "mode", run: () => { state.mode = "code"; updateSetting({ codeLang: "javascript" }); switchView("test"); } },
      { label: "Live Test — Code (Python)", tag: "mode", run: () => { state.mode = "code"; updateSetting({ codeLang: "python" }); switchView("test"); } },
      { label: "Open Bot Race", tag: "view", run: () => switchView("race") },
      { label: "Open Competitive Exam Simulator (SSC / RRB / Civil / IELTS)", tag: "view", run: () => switchView("exams") },
      { label: "Change Keyboard Layout (QWERTY, Dvorak, Colemak, InScript, Remington...)", tag: "layout", run: () => { openSettings(); setTimeout(() => $("setKeyboardLayout").focus(), 40); } },
      { label: "Change Typing Language (30+ World Languages)", tag: "lang", run: () => $("langBtn").click() },
      { label: "Open Practice Studio", tag: "view", run: () => switchView("practice") },
      { label: "Live Wikipedia Article (Fresh Reading)", tag: "live", run: () => launchLiveWiki() },
      { label: "Live Quote (Random Online)", tag: "live", run: () => launchLiveQuote() },
      { label: "Procedural: Numbers, Dates & Currency Drill", tag: "drill", run: () => launchProcNumbers() },
      { label: "Procedural: Hard Bigram Fluency Drill", tag: "drill", run: () => launchProcBigram() },
      { label: "Procedural: Infinite Code Generator", tag: "drill", run: () => launchProcCode() },
      { label: "Adaptive Letter-Unlock Drill (Keybr-style)", tag: "drill", run: () => launchAdaptiveUnlock() },
      { label: "Start Adaptive Weak-Key Drill", tag: "drill", run: () => launchWeakDrill() },
      { label: "Open Custom Text & Import", tag: "view", run: () => switchView("custom") },
      { label: "Open Analytics & Heatmap", tag: "view", run: () => switchView("stats") },
      { label: "Toggle Zen Mode", tag: "setting", run: () => toggleFullscreenZen() },
      { label: "Toggle On-Screen Keyboard", tag: "setting", run: () => updateSetting({ showKeyboard: !state.settings.showKeyboard }) },
      { label: "Toggle Visual Finger Suggestion (Hands)", tag: "setting", run: () => updateSetting({ showHandGuide: !state.settings.showHandGuide }) },
      { label: "Toggle Focus Mode", tag: "setting", run: () => updateSetting({ focusMode: !state.settings.focusMode }) },
      { label: "Toggle Punctuation", tag: "setting", run: () => { updateSetting({ punctuation: !state.settings.punctuation }); startNewSession(); } },
      { label: "Toggle Numbers", tag: "setting", run: () => { updateSetting({ numbers: !state.settings.numbers }); startNewSession(); } },
      { label: "Open Settings & Audio", tag: "modal", run: () => openSettings() }
    ];
    KP.DATA.THEMES.forEach((t) => {
      cmds.push({ label: `Theme: ${t.name}`, tag: "theme", run: () => updateSetting({ theme: t.id }) });
    });
    return cmds;
  }

  function openCmdPalette() {
    el.cmdModal.hidden = false;
    el.cmdInput.value = "";
    state.cmdSelected = 0;
    renderCmdList();
    setTimeout(() => el.cmdInput.focus(), 20);
  }

  function renderCmdList() {
    const q = el.cmdInput.value.trim().toLowerCase();
    const all = buildCommands();
    state.cmdItems = q ? all.filter((c) => `${c.label} ${c.tag}`.toLowerCase().includes(q)) : all;
    state.cmdSelected = Math.min(state.cmdSelected, Math.max(0, state.cmdItems.length - 1));
    el.cmdList.innerHTML = state.cmdItems
      .map(
        (c, i) =>
          `<button class="cmd-item ${i === state.cmdSelected ? "selected" : ""}" data-cmd-idx="${i}"><span>${esc(c.label)}</span><small>${c.tag}</small></button>`
      )
      .join("");
  }

  /* -------------------- Confetti Celebration -------------------- */
  function launchConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#f59e0b", "#34d399", "#38bdf8", "#fb7185", "#a78bfa", "#facc15"];
    const parts = Array.from({ length: 70 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.25,
      vx: (Math.random() - 0.5) * 11,
      vy: -6 - Math.random() * 7,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 75 + Math.random() * 35
    }));
    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      parts.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.life -= 1;
        ctx.globalAlpha = Math.max(0, p.life / 90);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size * 0.65);
      });
      if (alive && frame++ < 130) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(draw);
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function focusStage() {
    el.typingInput.focus({ preventScroll: true });
    el.typingStage.classList.add("is-focused");
    el.blurOverlay.hidden = true;
  }

  function toggleFullscreenZen(forceState = null) {
    const next = forceState !== null ? forceState : !state.settings.zenMode;
    updateSetting({ zenMode: next });

    if (next) {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
      showToast("Fullscreen focus mode — press Esc or top-right button to exit");
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    requestAnimationFrame(() => {
      updateCaret(false);
      if (state.session) {
        KP.Keyboard.renderHandOverlay(
          el.virtualKeyboard,
          el.handOverlay,
          state.session.targetText[state.session.typed.length],
          state.settings.showHandGuide
        );
      }
    });
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    // Top nav
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    $("brandBtn").addEventListener("click", () => switchView("home"));

    // Language picker modal wiring
    const langModal = $("langModal");
    const langSearch = $("langSearchInput");
    const langGrid = $("langGrid");
    function renderLangGrid() {
      if (!window.KP || !KP.Languages) return;
      const q = (langSearch.value || "").trim().toLowerCase();
      const activeCode = KP.Languages.getActiveCode();
      const list = q
        ? KP.Languages.LIST.filter((l) => `${l.name} ${l.native} ${l.code}`.toLowerCase().includes(q))
        : KP.Languages.LIST;
      langGrid.innerHTML = list
        .map(
          (l) => `<button class="lang-card ${l.code === activeCode ? "active" : ""}" data-lang-pick="${l.code}">
            <span class="lang-native">${esc(l.native)}</span>
            <span class="lang-en"><span>${esc(l.name)}</span>${l.dir === "rtl" ? '<span class="lang-tag">RTL</span>' : l.ime ? '<span class="lang-tag">IME</span>' : ""}</span>
          </button>`
        )
        .join("");
    }
    $("langBtn").addEventListener("click", () => {
      langSearch.value = "";
      renderLangGrid();
      langModal.hidden = false;
      setTimeout(() => langSearch.focus(), 20);
    });
    $("closeLangBtn").addEventListener("click", () => (langModal.hidden = true));
    function refreshCurrentViewForLanguage(active) {
      $("langBtnLabel").textContent = active.code.toUpperCase();
      KP.Keyboard.render(el.virtualKeyboard, {
        fingerColors: state.settings.fingerColors,
        heatmap: false,
        langCode: getEffectiveLayoutCode(active.code)
      });
      if (state.view === "test") startNewSession(false);
      else if (state.view === "stats") renderAnalyticsView();
      else if (state.view === "home") KP.Home?.render();
      else if (state.view === "practice") renderPracticeView();
      else if (state.view === "exams") KP.Exams?.renderView($("viewExams"), { onStart: (preset) => startExamSession(preset) });
    }

    langModal.addEventListener("click", (e) => {
      if (e.target === langModal) langModal.hidden = true;
      const pick = e.target.closest("[data-lang-pick]");
      if (pick && KP.Languages) {
        KP.Languages.setActiveCode(pick.dataset.langPick);
        const active = KP.Languages.getActive();
        langModal.hidden = true;
        refreshCurrentViewForLanguage(active);
        showToast(`Language switched to ${active.native} (${active.name})`);
      }
    });
    langSearch.addEventListener("input", renderLangGrid);

    document.querySelectorAll("[data-seo-go]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        if (KP.navigate) KP.navigate(a.dataset.seoGo);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    $("helpBtn").addEventListener("click", () => ($("helpModal").hidden = false));
    $("closeHelpBtn").addEventListener("click", () => ($("helpModal").hidden = true));
    $("helpModal").addEventListener("click", (e) => {
      if (e.target === $("helpModal")) $("helpModal").hidden = true;
    });

    $("cmdPaletteBtn").addEventListener("click", openCmdPalette);
    $("settingsBtn").addEventListener("click", openSettings);
    $("closeSettingsBtn").addEventListener("click", () => (el.settingsModal.hidden = true));

    $("soundQuickBtn").addEventListener("click", () => {
      const currentlyOn = state.settings.soundProfile !== "off" && state.settings.soundVolume > 0;
      if (currentlyOn) {
        state.lastSoundProfile = state.settings.soundProfile;
        updateSetting({ soundProfile: "off" });
        showToast("Sound muted");
      } else {
        const restore = state.lastSoundProfile && state.lastSoundProfile !== "off" ? state.lastSoundProfile : "thock";
        const vol = state.settings.soundVolume > 0 ? state.settings.soundVolume : 0.55;
        updateSetting({ soundProfile: restore, soundVolume: vol });
        KP.Audio.playKey(restore, vol, false, false);
        showToast(`Sound enabled (${restore})`);
      }
    });

    $("zenBtn").addEventListener("click", () => toggleFullscreenZen());
    $("exitZenBtn").addEventListener("click", () => toggleFullscreenZen(false));
    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && state.settings.zenMode) {
        updateSetting({ zenMode: false });
      }
    });

    // Config toggles
    document.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.toggle;
        updateSetting({ [k]: !state.settings[k] });
        startNewSession();
      });
    });

    document.querySelectorAll("#primaryModes .cfg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        state.activeLesson = null;
        state.activeCustom = null;
        state.activeWeakDrill = false;
        startNewSession();
      });
    });

    el.subModeGroup.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sub]");
      if (!btn) return;
      const [type, val] = btn.dataset.sub.split(":");
      if (type === "time") {
        if (val === "custom") {
          const maxSec = (window.KP_CONFIG && KP_CONFIG.MAX_CUSTOM_DURATION_SEC) || 3600;
          const maxMin = Math.round(maxSec / 60);
          const input = prompt(`Enter custom duration in minutes (e.g. 3, 15, 30) or seconds with 's' (e.g. 45s). Max ${maxMin}m:`, "15");
          if (!input) return;
          const trimmed = input.trim().toLowerCase();
          const sec = trimmed.endsWith("s") ? parseInt(trimmed, 10) : parseInt(trimmed, 10) * 60;
          if (!Number.isFinite(sec) || sec < 10 || sec > maxSec) {
            return showToast(`Enter between 10s and ${maxMin} minutes`);
          }
          updateSetting({ timeDuration: sec });
        } else {
          updateSetting({ timeDuration: Number(val) });
        }
      } else if (type === "words") {
        if (val === "custom") {
          const input = prompt("Enter custom word count (5–300):", String(state.settings.wordCount));
          const num = parseInt(input, 10);
          if (!Number.isFinite(num) || num < 5 || num > 300) return;
          updateSetting({ wordCount: num });
        } else {
          updateSetting({ wordCount: Number(val) });
        }
      } else if (type === "quote") {
        updateSetting({ quoteLength: val });
      } else if (type === "code") {
        updateSetting({ codeLang: val });
      }
      startNewSession();
    });

    // Meta chips
    $("diffChip").addEventListener("click", () => {
      const order = ["easy", "medium", "hard", "expert"];
      const next = order[(order.indexOf(state.settings.difficulty) + 1) % order.length];
      updateSetting({ difficulty: next });
      startNewSession();
    });

    $("strictChip").addEventListener("click", () => {
      const order = ["normal", "fix-error", "sudden", "confidence", "blind"];
      const next = order[(order.indexOf(state.settings.strictMode) + 1) % order.length];
      updateSetting({ strictMode: next });
      startNewSession();
      showToast(next === "fix-error" ? "Rule: fix-error (must fix typos to advance)" : `Rule: ${next}`);
    });

    $("paceChip").addEventListener("click", () => {
      const order = ["off", "pb", "custom"];
      const next = order[(order.indexOf(state.settings.paceMode) + 1) % order.length];
      updateSetting({ paceMode: next });
      el.progressPace.hidden = next === "off";
      el.paceCaret.hidden = next === "off";
    });

    $("liveWikiBtn").addEventListener("click", launchLiveWiki);
    $("liveQuoteBtn").addEventListener("click", launchLiveQuote);
    $("procNumsBtn").addEventListener("click", launchProcNumbers);
    $("procBigramBtn").addEventListener("click", launchProcBigram);

    $("shareChallengeBtn").addEventListener("click", () => {
      if (!state.session) return;
      const payload = {
        mode: state.session.mode,
        duration: state.session.duration,
        count: state.settings.wordCount,
        diff: state.settings.difficulty,
        punct: state.settings.punctuation,
        num: state.settings.numbers,
        sym: state.settings.symbols,
        seed: state.session.seed
      };
      if (state.session.mode === "custom" || state.session.mode === "quote") {
        payload.text = state.session.targetText.slice(0, 600);
        payload.title = state.session.title || "Shared Challenge";
      }
      const enc = KP.Engine.encodeChallenge(payload);
      const url = `${location.origin}${location.pathname}#challenge=${enc}`;
      navigator.clipboard?.writeText(url).catch(() => {});
      showToast("Shareable challenge link copied!");
    });

    el.ctxExitBtn.addEventListener("click", () => {
      state.activeDuel = null;
      if (state.activeExam) {
        state.activeExam = null;
        return switchView("exams");
      }
      if (state.activeLesson || state.activeWeakDrill || state.activeUnlockDrill) switchView("practice");
      else if (state.activeCustom) switchView("custom");
      else switchView("test");
    });

    el.botSpeedSelect.addEventListener("change", () => {
      updateSetting({ botWpm: Number(el.botSpeedSelect.value) });
      startNewSession();
    });

    // Stage buttons & focus
    $("restartBtn").addEventListener("click", () => startNewSession(true));
    $("newTextBtn").addEventListener("click", () => startNewSession(false));
    $("pauseBtn").addEventListener("click", togglePause);
    $("finishNowBtn").addEventListener("click", () => {
      if (state.session && (state.session.status === "running" || state.session.status === "paused")) {
        finishSession();
      }
    });
    $("resumeBtn").addEventListener("click", togglePause);
    $("pauseRestartBtn").addEventListener("click", () => startNewSession(true));
    $("toggleKbBtn").addEventListener("click", () => updateSetting({ showKeyboard: !state.settings.showKeyboard }));
    el.fingerColorsToggle.addEventListener("change", () => updateSetting({ fingerColors: el.fingerColorsToggle.checked }));
    el.handGuideToggle.addEventListener("change", () => updateSetting({ showHandGuide: el.handGuideToggle.checked }));

    el.typingStage.addEventListener("click", focusStage);
    el.typingInput.addEventListener("blur", () => {
      if (state.session && state.session.status === "running" && el.settingsModal.hidden && el.cmdModal.hidden) {
        el.typingStage.classList.remove("is-focused");
        el.blurOverlay.hidden = false;
      }
    });
    el.typingInput.addEventListener("focus", () => {
      el.typingStage.classList.add("is-focused");
      el.blurOverlay.hidden = true;
    });

    // IME composition warning
    el.typingInput.addEventListener("compositionstart", () => {
      state.isComposing = true;
      el.imeWarning.hidden = false;
    });
    el.typingInput.addEventListener("compositionend", (e) => {
      state.isComposing = false;
      el.imeWarning.hidden = true;
      const data = e.data || "";
      for (const ch of data) handleCharInput(ch);
      el.typingInput.value = "";
    });

    // Mobile/virtual keyboard input fallback
    el.typingInput.addEventListener("input", () => {
      if (state.isComposing) return;
      const val = el.typingInput.value;
      if (val) {
        for (const ch of val) handleCharInput(ch);
        el.typingInput.value = "";
      }
    });

    // Physical keyboard handling
    window.addEventListener("keydown", (e) => {
      // Detect Caps Lock
      if (e.getModifierState) {
        el.capsWarning.hidden = !e.getModifierState("CapsLock");
      }

      // Ctrl+K Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (el.cmdModal.hidden) openCmdPalette();
        else el.cmdModal.hidden = true;
        return;
      }

      // Modal open navigation
      if (!el.cmdModal.hidden) {
        if (e.key === "Escape") {
          el.cmdModal.hidden = true;
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          state.cmdSelected = Math.min(state.cmdItems.length - 1, state.cmdSelected + 1);
          renderCmdList();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          state.cmdSelected = Math.max(0, state.cmdSelected - 1);
          renderCmdList();
        } else if (e.key === "Enter" && state.cmdItems[state.cmdSelected]) {
          e.preventDefault();
          const fn = state.cmdItems[state.cmdSelected].run;
          el.cmdModal.hidden = true;
          fn();
        }
        return;
      }

      if (!el.settingsModal.hidden) {
        if (e.key === "Escape") el.settingsModal.hidden = true;
        return;
      }

      if (!$("helpModal").hidden) {
        if (e.key === "Escape") $("helpModal").hidden = true;
        return;
      }

      if (!$("langModal").hidden) {
        if (e.key === "Escape") $("langModal").hidden = true;
        return;
      }

      if (e.key === "?" && !isFormField && !$("viewArena").classList.contains("active")) {
        e.preventDefault();
        $("helpModal").hidden = false;
        return;
      }

      // Skip typing capture when inside form fields in non-arena views
      const tag = document.activeElement?.tagName;
      const isFormField = (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") && document.activeElement !== el.typingInput;
      if (isFormField) return;

      // Only handle arena shortcuts when arena is visible
      const arenaActive = $("viewArena").classList.contains("active");
      if (!arenaActive) return;

      if (e.key === "Escape") {
        e.preventDefault();
        if (state.settings.zenMode) {
          toggleFullscreenZen(false);
          return;
        }
        if (state.session && (state.session.status === "running" || state.session.status === "paused")) {
          togglePause();
        }
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        state.tabArmed = true;
        clearTimeout(state.tabTimer);
        state.tabTimer = setTimeout(() => (state.tabArmed = false), 700);
        startNewSession(true);
        return;
      }

      if (e.key === "Enter" && state.tabArmed) {
        e.preventDefault();
        state.tabArmed = false;
        startNewSession(false);
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && state.activeLesson) {
        e.preventDefault();
        goToNextLesson();
        return;
      }

      // Allow Ctrl+Backspace to delete whole word; ignore other system modifiers
      if ((e.ctrlKey || e.metaKey || e.altKey) && !(e.key === "Backspace" && (e.ctrlKey || e.altKey))) return;

      // If results screen is open, Enter starts next test
      if (!el.resultsPanel.hidden) {
        if (e.key === "Enter") {
          e.preventDefault();
          startNewSession(false);
        }
        return;
      }

      if (state.session && state.session.status === "paused") return;

      if (e.key === "Backspace") {
        e.preventDefault();
        focusStage();
        if (e.ctrlKey || e.altKey) {
          handleBackspaceWord();
        } else {
          handleBackspace();
        }
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        focusStage();
        handleCharInput("\n", "Enter");
        return;
      }

      if (e.key.length === 1 && !state.isComposing) {
        e.preventDefault();
        focusStage();
        let out = e.key;
        if (state.settings.useBuiltInLayout !== false && window.KP && KP.KBLayouts) {
          const layoutCode = getEffectiveLayoutCode(state.activeExam?.lang || state.session?.lang, state.session?.targetText);
          out = KP.KBLayouts.mapKeyEvent(e.code, e.shiftKey, e.key, layoutCode);
        }
        // Support multi-codepoint keys (e.g., Remington क्ष / Arabic لا) seamlessly
        for (const ch of out) {
          handleCharInput(ch, e.code);
        }
      }
    });

    // Results actions
    $("resNextBtn").addEventListener("click", () => {
      if (state.activeUnlockDrill) return launchAdaptiveUnlock();
      startNewSession(false);
    });
    $("resRetryBtn").addEventListener("click", () => startNewSession(true));
    $("resWeakDrillBtn").addEventListener("click", launchWeakDrill);
    $("resDuelBtn").addEventListener("click", () => {
      if (!state.session || !state.lastResult) return;
      const duel = {
        duel: true,
        seed: state.session.seed,
        diff: state.settings.difficulty,
        punct: state.settings.punctuation,
        num: state.settings.numbers,
        sym: state.settings.symbols,
        count: Math.min(45, state.session.targetText.trim().split(/\s+/).length),
        rivalWpm: Math.max(15, state.lastResult.wpm),
        rivalAcc: state.lastResult.accuracy,
        text: state.session.targetText.length > 420
          ? state.session.targetText.slice(0, 420).replace(/\s+\S*$/, "").trim()
          : state.session.targetText
      };
      const enc = KP.Engine.encodeChallenge(duel);
      const url = `${location.origin}${location.pathname}#duel=${enc}`;
      navigator.clipboard?.writeText(url).catch(() => {});
      showToast("Ghost Duel link copied — send it to a friend!");
    });
    $("resShareCardBtn").addEventListener("click", () => {
      if (state.lastResult) KP.Charts.exportResultCardPNG(state.lastResult, el.resModeLabel.textContent);
    });
    $("resCopyBtn").addEventListener("click", () => {
      if (!state.lastResult) return;
      const r = state.lastResult;
      const summary = `TypingStudio · ${el.resModeLabel.textContent}\n${r.wpm} WPM | ${r.accuracy}% Acc | ${r.rawWpm} Raw | ${r.consistency}% Consistency | ${r.elapsed}s`;
      navigator.clipboard?.writeText(summary).catch(() => {});
      showToast("Summary copied to clipboard!");
    });

    // Replay controls
    el.replayPlayBtn.addEventListener("click", toggleReplay);
    el.replayScrub.addEventListener("input", () => {
      stopReplay();
      state.replay.index = Number(el.replayScrub.value);
      renderReplayAt(state.replay.index);
    });

    // Practice view
    $("launchUnlockBtn").addEventListener("click", launchAdaptiveUnlock);
    $("launchAdaptiveBtn").addEventListener("click", launchWeakDrill);
    el.adaptiveTargetSel.addEventListener("change", (e) => {
      if (window.KP && KP.Adaptive) {
        KP.Adaptive.setTargetWpm(Number(e.target.value));
        KP.Adaptive.renderStrip(el.practiceAdaptiveStrip);
      }
    });
    el.lessonsContainer.addEventListener("click", (e) => {
      const card = e.target.closest("[data-lesson-id]");
      if (card) launchLesson(card.dataset.lessonId);
    });

    // Custom view
    $("saveCustomBtn").addEventListener("click", () => {
      const text = el.customTextInput.value.trim();
      if (text.length < 10) return showToast("Enter at least 10 characters");
      KP.Storage.saveCustomText(el.customTitleInput.value || "Custom Text", text);
      renderCustomLibrary();
      showToast("Saved to your local library");
    });

    $("startCustomBtn").addEventListener("click", () => {
      const text = el.customTextInput.value.trim().replace(/\r\n/g, "\n");
      if (text.length < 5) return showToast("Paste some text first");
      state.activeCustom = { title: el.customTitleInput.value.trim() || "Custom Text", text };
      state.activeLesson = null;
      state.activeWeakDrill = false;
      state.mode = "custom";
      showArenaForContext();
      startNewSession();
    });

    el.customFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        el.customTitleInput.value = file.name.replace(/\.[^.]+$/, "");
        el.customTextInput.value = String(reader.result || "").slice(0, 8000);
        showToast(`Loaded ${file.name}`);
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    el.customLibraryList.addEventListener("click", (e) => {
      const runBtn = e.target.closest("[data-custom-run]");
      if (runBtn) {
        const item = KP.Storage.getCustomTexts().find((t) => t.id === runBtn.dataset.customRun);
        if (!item) return;
        state.activeCustom = item;
        state.activeLesson = null;
        state.activeWeakDrill = false;
        state.mode = "custom";
        showArenaForContext();
        startNewSession();
        return;
      }
      const delBtn = e.target.closest("[data-custom-del]");
      if (delBtn) {
        KP.Storage.deleteCustomText(delBtn.dataset.customDel);
        renderCustomLibrary();
      }
    });

    // Analytics events
    $("statsLangFilter").addEventListener("change", renderAnalyticsView);
    el.keySortSelect.addEventListener("change", renderKeyStatsTable);
    el.historySearch.addEventListener("input", renderHistoryTable);
    el.historyBody.addEventListener("click", (e) => {
      const del = e.target.closest("[data-hist-del]");
      if (!del) return;
      KP.Storage.deleteResult(del.dataset.histDel);
      renderAnalyticsView();
    });

    $("exportCsvBtn").addEventListener("click", () => {
      downloadFile(KP.Storage.exportHistoryCSV(), "typingstudio-history.csv", "text/csv");
    });
    $("exportJsonBtn").addEventListener("click", () => {
      downloadFile(KP.Storage.exportAllJSON(), "typingstudio-backup.json", "application/json");
    });
    $("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          KP.Storage.importAllJSON(String(reader.result || ""));
          state.settings = KP.Storage.getSettings();
          applySettings();
          renderAnalyticsView();
          showToast("Backup restored successfully!");
        } catch {
          showToast("Invalid JSON backup file");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Settings modal listeners
    el.settingsModal.addEventListener("click", (e) => {
      if (e.target === el.settingsModal) el.settingsModal.hidden = true;
      const tCard = e.target.closest("[data-theme-id]");
      if (tCard) {
        updateSetting({ theme: tCard.dataset.themeId });
        el.themeGrid.querySelectorAll(".theme-card").forEach((c) => c.classList.toggle("active", c === tCard));
      }
    });

    $("setFontFamily").addEventListener("change", (e) => updateSetting({ fontFamily: e.target.value }));
    $("setLanguage").addEventListener("change", (e) => {
      if (!KP.Languages) return;
      KP.Languages.setActiveCode(e.target.value);
      const active = KP.Languages.getActive();
      $("langBtnLabel").textContent = active.code.toUpperCase();
      applySettings();
      if (state.view === "test") startNewSession(false);
      else if (state.view === "stats") renderAnalyticsView();
      else if (state.view === "home") KP.Home?.render();
      else if (state.view === "practice") renderPracticeView();
      else if (state.view === "exams") KP.Exams?.renderView($("viewExams"), { onStart: (preset) => startExamSession(preset) });
      showToast(`Language: ${active.native} (${active.name})`);
    });
    $("setKeyboardLayout").addEventListener("change", (e) => {
      updateSetting({ keyboardLayout: e.target.value });
      if (state.view === "stats") renderAnalyticsView();
      const label = e.target.value === "auto" ? "Auto (Match Language)" : (KP.KBLayouts?.getLayout(e.target.value)?.name || e.target.value);
      showToast(`Keyboard layout: ${label}`);
    });
    $("setFontSize").addEventListener("change", (e) => updateSetting({ fontSize: e.target.value }));
    $("setCaretStyle").addEventListener("change", (e) => updateSetting({ caretStyle: e.target.value }));
    $("setSmoothCaret").addEventListener("change", (e) => updateSetting({ smoothCaret: e.target.checked }));
    $("setBuiltInLayout").addEventListener("change", (e) => updateSetting({ useBuiltInLayout: e.target.checked }));
    $("setFocusMode").addEventListener("change", (e) => updateSetting({ focusMode: e.target.checked }));
    $("setLiveWpm").addEventListener("change", (e) => updateSetting({ showLiveWpm: e.target.checked }));
    $("setHandGuide").addEventListener("change", (e) => updateSetting({ showHandGuide: e.target.checked }));
    $("setCustomAccent").addEventListener("input", (e) => updateSetting({ customAccent: e.target.value }));
    $("resetAccentBtn").addEventListener("click", () => updateSetting({ customAccent: "" }));

    // Live 1v1 P2P Multiplayer Room wiring
    const mpBar = $("mpBar");
    const mpStatus = $("mpStatus");
    const mpJoinForm = $("mpJoinForm");
    const mpCopyBtn = $("mpCopyBtn");
    const mpStartBtn = $("mpStartBtn");
    const mpLeaveBtn = $("mpLeaveBtn");

    function resetMpUI() {
      state.mp = { active: false, roomUrl: "", rivalProgress: 0, rivalWpm: 0, rivalFinishedAt: null, started: false };
      mpBar.hidden = true;
      mpJoinForm.hidden = true;
      mpCopyBtn.hidden = true;
      mpStartBtn.hidden = true;
      mpLeaveBtn.hidden = true;
      $("raceTrackTitle").textContent = "Live Bot Race";
    }

    function mpCallbacks() {
      return {
        onWaiting: ({ roomCode }) => {
          mpStatus.textContent = `Room ${roomCode} created — waiting for a friend to join...`;
          mpCopyBtn.hidden = false;
          mpLeaveBtn.hidden = false;
        },
        onConnected: ({ role, roomCode }) => {
          state.mp.active = true;
          $("raceTrackTitle").textContent = `Live 1v1 · Room ${roomCode}`;
          mpStatus.textContent = role === "host" ? "Friend connected! Click Start Race to begin." : "Connected! Waiting for host to start...";
          mpStartBtn.hidden = role !== "host";
          mpLeaveBtn.hidden = false;
          mpJoinForm.hidden = true;
        },
        onMessage: (msg) => {
          if (msg.type === "start") {
            state.mp.rivalProgress = 0;
            state.mp.rivalWpm = 0;
            state.mp.rivalFinishedAt = null;
            state.activeDuel = null;
            state.activeCustom = { title: "Live 1v1 Race", text: msg.text };
            state.mode = "race";
            startNewSession();
            showToast("GO! Race is live!");
          } else if (msg.type === "progress") {
            state.mp.rivalProgress = msg.progress || 0;
            state.mp.rivalWpm = msg.wpm || 0;
            renderRaceLanes(KP.Engine.getElapsedSec(state.session));
          } else if (msg.type === "finish") {
            state.mp.rivalProgress = 100;
            state.mp.rivalWpm = msg.wpm || 0;
            state.mp.rivalFinishedAt = msg.elapsed || 0;
            renderRaceLanes(KP.Engine.getElapsedSec(state.session));
            showToast(`Rival finished in ${(msg.elapsed || 0).toFixed(1)}s (${msg.wpm} WPM)`);
          }
        },
        onDisconnected: () => {
          showToast("Rival disconnected");
          resetMpUI();
          initBots();
        },
        onError: (msg) => {
          mpStatus.textContent = `Error: ${msg}`;
        }
      };
    }

    $("mpHostBtn").addEventListener("click", async () => {
      if (!KP.Multiplayer) return;
      mpBar.hidden = false;
      mpJoinForm.hidden = true;
      mpStatus.textContent = "Creating live room...";
      try {
        const res = await KP.Multiplayer.hostRoom(mpCallbacks());
        state.mp.roomUrl = res.url;
        navigator.clipboard?.writeText(res.url).catch(() => {});
        showToast(`Room ${res.roomCode} ready — link copied!`);
      } catch (err) {
        mpStatus.textContent = err.message || "Could not create room.";
      }
    });

    $("mpJoinToggleBtn").addEventListener("click", () => {
      mpBar.hidden = false;
      mpJoinForm.hidden = false;
      $("mpCodeInput").focus();
    });

    $("mpJoinBtn").addEventListener("click", async () => {
      const code = ($("mpCodeInput").value || "").trim().toUpperCase();
      if (!code || !KP.Multiplayer) return;
      mpStatus.textContent = `Joining room ${code}...`;
      try {
        await KP.Multiplayer.joinRoom(code, mpCallbacks());
        state.mp.roomUrl = `${location.origin}${location.pathname}#room=${code}`;
      } catch (err) {
        mpStatus.textContent = err.message || "Could not join room.";
      }
    });

    mpCopyBtn.addEventListener("click", () => {
      if (state.mp.roomUrl) {
        navigator.clipboard?.writeText(state.mp.roomUrl).catch(() => {});
        showToast("Room link copied!");
      }
    });

    mpStartBtn.addEventListener("click", () => {
      if (!KP.Multiplayer) return;
      const raceText = KP.Engine.generateWordsText({ count: 32, difficulty: state.settings.difficulty });
      let count = 3;
      mpStartBtn.hidden = true;
      mpStatus.textContent = `Starting in ${count}...`;
      const timer = setInterval(() => {
        count -= 1;
        if (count > 0) {
          mpStatus.textContent = `Starting in ${count}...`;
        } else {
          clearInterval(timer);
          mpStatus.textContent = "Race live! Go!";
          KP.Multiplayer.send({ type: "start", text: raceText });
          state.mp.rivalProgress = 0;
          state.mp.rivalWpm = 0;
          state.mp.rivalFinishedAt = null;
          state.activeCustom = { title: "Live 1v1 Race", text: raceText };
          state.mode = "race";
          startNewSession();
        }
      }, 850);
    });

    mpLeaveBtn.addEventListener("click", () => {
      KP.Multiplayer?.disconnect();
      resetMpUI();
      startNewSession();
    });
    $("setPaceWpm").addEventListener("change", (e) => updateSetting({ paceWpm: Math.max(15, Math.min(220, Number(e.target.value) || 60)) }));
    $("setSoundProfile").addEventListener("change", (e) => {
      updateSetting({ soundProfile: e.target.value });
      KP.Audio.playKey(e.target.value, state.settings.soundVolume, false, false);
    });
    $("setSoundVolume").addEventListener("input", (e) => updateSetting({ soundVolume: Number(e.target.value) }));
    $("setSoundError").addEventListener("change", (e) => updateSetting({ soundError: e.target.checked }));
    $("setSoundComplete").addEventListener("change", (e) => updateSetting({ soundComplete: e.target.checked }));

    $("clearDataBtn").addEventListener("click", () => {
      if (!confirm("Reset all typing history, personal bests, lesson stars, and key stats?")) return;
      KP.Storage.clearAllStats();
      el.streakCount.textContent = "0d";
      showToast("All local stats cleared");
      if (state.view === "stats") renderAnalyticsView();
      if (state.view === "practice") renderPracticeView();
    });

    // Command palette events
    el.cmdModal.addEventListener("click", (e) => {
      if (e.target === el.cmdModal) el.cmdModal.hidden = true;
      const item = e.target.closest("[data-cmd-idx]");
      if (item) {
        const idx = Number(item.dataset.cmdIdx);
        const fn = state.cmdItems[idx]?.run;
        el.cmdModal.hidden = true;
        if (fn) fn();
      }
    });
    el.cmdInput.addEventListener("input", () => {
      state.cmdSelected = 0;
      renderCmdList();
    });

    // Window resize recalculates caret & reaching hand overlay cleanly
    window.addEventListener("resize", () => {
      updateCaret(false);
      if (state.session) {
        KP.Keyboard.renderHandOverlay(
          el.virtualKeyboard,
          el.handOverlay,
          state.session.targetText[state.session.typed.length],
          state.settings.showHandGuide
        );
      }
    });
  }

  /* -------------------- Bootstrap -------------------- */
  function checkUrlChallenge() {
    const hash = location.hash || "";
    const roomMatch = hash.match(/^#room=([A-Za-z0-9]{4,8})/);
    if (roomMatch) {
      history.replaceState(null, "", location.pathname + location.search);
      return { kind: "room", code: roomMatch[1].toUpperCase() };
    }
    const duelMatch = hash.match(/^#duel=([A-Za-z0-9\-_]+)/);
    if (duelMatch) {
      const decoded = KP.Engine.decodeChallenge(duelMatch[1]);
      if (decoded) {
        history.replaceState(null, "", location.pathname + location.search);
        return { kind: "duel", data: decoded };
      }
    }
    const match = hash.match(/^#challenge=([A-Za-z0-9\-_]+)/);
    if (!match) return null;
    const decoded = KP.Engine.decodeChallenge(match[1]);
    if (decoded) {
      history.replaceState(null, "", location.pathname + location.search);
      return { kind: "challenge", data: decoded };
    }
    return null;
  }

  function init() {
    // Always exit stale zen mode on fresh page load (browsers don't restore fullscreen across reloads)
    if (state.settings.zenMode) state.settings.zenMode = false;
    applySettings();
    bindEvents();
    const shared = checkUrlChallenge();
    if (shared && shared.kind === "room") {
      switchView("race");
      $("mpBar").hidden = false;
      $("mpJoinForm").hidden = false;
      $("mpCodeInput").value = shared.code;
      setTimeout(() => $("mpJoinBtn").click(), 250);
      showToast(`Joining live 1v1 room ${shared.code}...`);
    } else if (shared && shared.kind === "duel") {
      state.activeDuel = shared.data;
      state.mode = "race";
      showArenaForContext();
      startNewSession();
      showToast(`Ghost Duel loaded! Beat ${shared.data.rivalWpm} WPM!`);
    } else if (shared && shared.kind === "challenge") {
      state.mode = shared.data.mode || "time";
      showArenaForContext();
      startNewSession(false, shared.data);
      showToast("Loaded shared challenge!");
    } else if (location.hash === "#test") {
      switchView("test");
    } else if (location.hash === "#practice") {
      switchView("practice");
    } else if (location.hash === "#exams") {
      switchView("exams");
    } else if (location.hash === "#race") {
      switchView("race");
    } else if (location.hash === "#code") {
      KP.navigate("code");
    } else {
      switchView("home");
    }
  }

  async function launchLiveWiki() {
    if (!KP.Live) return;
    showToast("Fetching a fresh Wikipedia article...");
    const item = await KP.Live.fetchLiveWikiParagraph();
    KP.startCustomPassage(item.title, item.text, item.live ? "Live" : "Offline Prose");
  }

  async function launchLiveQuote() {
    if (!KP.Live) return;
    showToast("Fetching a fresh quote...");
    const item = await KP.Live.fetchLiveQuote();
    KP.startCustomPassage(item.title, item.text, item.live ? "Live" : "Quote");
  }

  function launchProcNumbers() {
    if (!KP.Generators) return;
    KP.startCustomPassage("Numbers, Dates & Currency", KP.Generators.generateNumbersBusinessDrill(18), "Drill");
  }

  function launchProcBigram() {
    if (!KP.Generators) return;
    const d = KP.Generators.generateBigramDrill(null, 24);
    KP.startCustomPassage(`Bigram Focus: "${d.pair}"`, d.text, "Drill");
  }

  function launchProcCode() {
    if (!KP.Generators) return;
    state.activeCustom = { title: "Procedural Code Drill", text: KP.Generators.generateCodeDrill() };
    state.activeLesson = null;
    state.activeWeakDrill = false;
    state.mode = "code";
    showArenaForContext();
    startNewSession();
  }

  // Public bridge so Home & generators can launch any passage or navigate cleanly
  window.KP = window.KP || {};
  KP.startCustomPassage = function (title, text, badge) {
    state.activeCustom = { title: `${badge ? badge + " · " : ""}${title}`, text };
    state.activeLesson = null;
    state.activeWeakDrill = false;
    state.mode = "custom";
    showArenaForContext();
    startNewSession();
  };
  KP.applyExperiencePreset = function (level) {
    if (level === "beginner") {
      updateSetting({ experienceLevel: "beginner", showKeyboard: true, showHandGuide: true, fingerColors: true, strictMode: "fix-error", difficulty: "easy" });
      if (KP.Adaptive) KP.Adaptive.setTargetWpm(25);
      showToast("Configured for Beginner: Finger Guide & Fix-Error ON");
    } else if (level === "intermediate") {
      updateSetting({ experienceLevel: "intermediate", showKeyboard: true, showHandGuide: false, fingerColors: true, strictMode: "normal", difficulty: "medium" });
      if (KP.Adaptive) KP.Adaptive.setTargetWpm(35);
      showToast("Configured for Intermediate: Balanced Speed & Accuracy");
    } else if (level === "pro") {
      updateSetting({ experienceLevel: "pro", showKeyboard: false, showHandGuide: false, focusMode: true, smoothCaret: true, strictMode: "normal", difficulty: "hard" });
      if (KP.Adaptive) KP.Adaptive.setTargetWpm(60);
      showToast("Configured for Pro: Distraction-free Focus & Hard Words");
    }
  };

  KP.navigate = function (dest) {
    if (dest === "weak") return launchWeakDrill();
    if (dest === "unlock") return launchAdaptiveUnlock();
    if (dest === "bench1m") {
      state.mode = "time";
      updateSetting({ timeDuration: 60 });
      state.activeLesson = null;
      state.activeCustom = null;
      state.activeWeakDrill = false;
      state.activeUnlockDrill = false;
      state.activeDuel = null;
      showArenaForContext();
      startNewSession();
      document.querySelectorAll(".nav-tab").forEach((t) => t.classList.toggle("active", t.dataset.view === "test"));
      return;
    }
    if (dest === "code") {
      state.mode = "code";
      state.activeLesson = null;
      state.activeCustom = null;
      state.activeWeakDrill = false;
      showArenaForContext();
      startNewSession();
      document.querySelectorAll(".nav-tab").forEach((t) => t.classList.toggle("active", t.dataset.view === "test"));
      return;
    }
    switchView(dest);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
