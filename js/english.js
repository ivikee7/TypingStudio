/* KeyPulse — English Practice Studio Controller (7 Modes + Speech Synthesis & Recognition + Writing Analyzer) */
window.KP = window.KP || {};

KP.English = (function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const STORAGE_KEY = "kp_english_v1";

  const defaultProgress = {
    xp: 0,
    grammarCorrect: 0,
    grammarTotal: 0,
    errorFixDone: 0,
    dictationScores: [],
    speakingScores: [],
    srs: {}, // wordId -> { interval, due, reps, ease }
    customVocab: [],
    drafts: []
  };

  function loadProgress() {
    try {
      return Object.assign({}, defaultProgress, JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
    } catch {
      return Object.assign({}, defaultProgress);
    }
  }

  let prog = loadProgress();
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch {}
    renderStatsStrip();
  }

  function addXP(amount) {
    prog.xp += amount;
    saveProgress();
  }

  const st = {
    initialized: false,
    subtab: "grammar",
    grammarTopic: "All Topics",
    grammarMode: "mcq", // mcq | fix
    grammarIdx: 0,
    grammarAnswered: false,
    fixIdx: 0,
    vocabIdx: 0,
    vocabFlipped: false,
    vocabLevel: "All",
    vocabQuizMode: false,
    scenarioId: "interview",
    exprFilter: "All",
    exprSearch: "",
    exprQuiz: false,
    exprQuizIdx: 0,
    promptIdx: 0,
    writingTimerSec: 0,
    writingInterval: null,
    dictIdx: 0,
    scrambleIdx: 0,
    scrambleWords: [],
    scramblePicked: [],
    voiceAccent: "US",
    speechRate: 1.0,
    activeRecognition: null
  };

  /* -------------------- Speech Helpers (Web Speech API) -------------------- */
  function speakText(text, rate = st.speechRate) {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices() || [];
    const targetLang = st.voiceAccent === "UK" ? "en-GB" : "en-US";
    const match =
      voices.find((v) => v.lang === targetLang) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.toLowerCase().slice(0, 2)));
    if (match) utter.voice = match;
    utter.lang = targetLang;
    window.speechSynthesis.speak(utter);
  }

  function normalizeWords(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9'\s]/g, "")
      .split(/\s+/)
      .filter(Boolean);
  }

  function diffWords(targetText, userText) {
    const targetRaw = String(targetText || "").trim().split(/\s+/).filter(Boolean);
    const tNorm = normalizeWords(targetText);
    const uNorm = normalizeWords(userText);

    const used = new Array(uNorm.length).fill(false);
    let matched = 0;
    const parts = targetRaw.map((raw, i) => {
      const tw = normalizeWords(raw)[0] || "";
      if (!tw) return esc(raw);
      // Match nearest unused identical word within small window
      let found = -1;
      for (let j = Math.max(0, i - 3); j < Math.min(uNorm.length, i + 4); j++) {
        if (!used[j] && uNorm[j] === tw) {
          found = j;
          break;
        }
      }
      if (found === -1) {
        found = uNorm.findIndex((uw, j) => !used[j] && uw === tw);
      }
      if (found !== -1) {
        used[found] = true;
        matched += 1;
        return `<span class="w-ok">${esc(raw)}</span>`;
      }
      return `<span class="w-miss">${esc(raw)}</span>`;
    });

    const pct = tNorm.length ? Math.round((matched / tNorm.length) * 100) : 0;
    return { html: parts.join(" "), pct, matched, total: tNorm.length };
  }

  function startSpeakingCapture(targetText, feedbackEl, btnEl) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      feedbackEl.hidden = false;
      feedbackEl.innerHTML = `<span style="color:var(--warning)">Live microphone scoring works in Chrome, Edge, and Safari. Use <strong>Listen</strong> + <strong>Type to Shadow</strong> in this browser!</span>`;
      return;
    }

    if (st.activeRecognition) {
      try { st.activeRecognition.stop(); } catch {}
      st.activeRecognition = null;
    }

    const rec = new SR();
    rec.lang = st.voiceAccent === "UK" ? "en-GB" : "en-US";
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    st.activeRecognition = rec;

    btnEl.classList.add("listening");
    btnEl.textContent = "Listening...";
    feedbackEl.hidden = false;
    feedbackEl.innerHTML = `<span class="muted-small">Speak the sentence clearly into your microphone...</span>`;

    let finalTranscript = "";
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const txt = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalTranscript += txt + " ";
        else interim += txt;
      }
      const combined = (finalTranscript + interim).trim();
      feedbackEl.innerHTML = `<div class="muted-small">Heard: "${esc(combined)}"</div>`;
    };

    rec.onerror = (e) => {
      btnEl.classList.remove("listening");
      btnEl.textContent = "🎙 Speak";
      feedbackEl.innerHTML = `<span style="color:var(--danger)">Mic error: ${esc(e.error)}. Check microphone permissions.</span>`;
    };

    rec.onend = () => {
      btnEl.classList.remove("listening");
      btnEl.textContent = "🎙 Speak";
      st.activeRecognition = null;
      const spoken = finalTranscript.trim();
      if (!spoken) return;
      const res = diffWords(targetText, spoken);
      prog.speakingScores.push(res.pct);
      prog.speakingScores = prog.speakingScores.slice(-30);
      addXP(res.pct >= 80 ? 15 : 6);
      feedbackEl.innerHTML = `<div><strong>Clarity Match: ${res.pct}%</strong> (${res.matched}/${res.total} words)</div><div style="margin-top:4px">${res.html}</div><div class="muted-small" style="margin-top:4px">Heard: "${esc(spoken)}"</div>`;
    };

    rec.start();
  }

  function sendToTypingArena(title, text) {
    if (window.KP && typeof KP.startCustomPassage === "function") {
      KP.startCustomPassage(title, text, "English");
    }
  }

  /* -------------------- Stats Strip -------------------- */
  function renderStatsStrip() {
    const strip = $("engStatsStrip");
    if (!strip) return;
    const gAcc = prog.grammarTotal ? Math.round((prog.grammarCorrect / prog.grammarTotal) * 100) : 0;
    const allVocab = getAllVocab();
    const dueCount = allVocab.filter((w) => {
      const s = prog.srs[w.id];
      return !s || s.due <= Date.now();
    }).length;
    const mastered = allVocab.filter((w) => prog.srs[w.id]?.interval >= 3).length;
    const dictAvg = prog.dictationScores.length
      ? Math.round(prog.dictationScores.reduce((a, b) => a + b, 0) / prog.dictationScores.length)
      : 0;
    const spkAvg = prog.speakingScores.length
      ? Math.round(prog.speakingScores.reduce((a, b) => a + b, 0) / prog.speakingScores.length)
      : 0;

    strip.innerHTML = [
      { label: "English XP", val: prog.xp },
      { label: "Grammar Acc", val: prog.grammarTotal ? `${gAcc}%` : "—" },
      { label: "Vocab Due", val: dueCount },
      { label: "Mastered", val: `${mastered}/${allVocab.length}` },
      { label: "Speaking Avg", val: spkAvg ? `${spkAvg}%` : "—" },
      { label: "Dictation Avg", val: dictAvg ? `${dictAvg}%` : "—" }
    ]
      .map((s) => `<div class="eng-stat-pill"><span>${s.label}</span><strong>${s.val}</strong></div>`)
      .join("");
  }

  /* -------------------- Subtab Switching -------------------- */
  function switchSubtab(name) {
    st.subtab = name;
    document.querySelectorAll(".eng-tab").forEach((b) => b.classList.toggle("active", b.dataset.engTab === name));
    document.querySelectorAll(".eng-panel").forEach((p) => p.classList.toggle("active", p.id === `eng-${name}`));

    if (name === "grammar") renderGrammar();
    if (name === "vocab") renderVocab();
    if (name === "speaking") renderSpeaking();
    if (name === "expressions") renderExpressions();
    if (name === "writing") renderWriting();
    if (name === "dictation") renderDictation();
    if (name === "scramble") renderScramble();
  }

  /* -------------------- 1. GRAMMAR LAB -------------------- */
  function getFilteredGrammar() {
    const all = KP.ENGLISH_DATA.GRAMMAR_QUESTIONS;
    return st.grammarTopic === "All Topics" ? all : all.filter((q) => q.topic === st.grammarTopic);
  }

  function renderGrammar() {
    const panel = $("eng-grammar");
    if (!panel) return;
    const topicsHtml = KP.ENGLISH_DATA.GRAMMAR_TOPICS.map(
      (t) => `<button class="filter-pill ${st.grammarTopic === t ? "active" : ""}" data-gtopic="${esc(t)}">${esc(t)}</button>`
    ).join("");

    const modeSwitch = `
      <div class="pill-row">
        <button class="filter-pill ${st.grammarMode === "mcq" ? "active" : ""}" data-gmode="mcq">Multiple Choice</button>
        <button class="filter-pill ${st.grammarMode === "endless" ? "active" : ""}" data-gmode="endless">Endless Generator</button>
        <button class="filter-pill ${st.grammarMode === "fix" ? "active" : ""}" data-gmode="fix">Fix the Sentence</button>
      </div>`;

    if (st.grammarMode === "fix") {
      const items = KP.ENGLISH_DATA.ERROR_FIX_ITEMS;
      const item = items[st.fixIdx % items.length];
      panel.innerHTML = `
        <div class="eng-toolbar">${modeSwitch}<span class="muted-small">Error Spotter ${st.fixIdx % items.length + 1}/${items.length}</span></div>
        <div class="quiz-card">
          <div class="quiz-meta"><span>Find and fix the grammar mistake below:</span><span class="level-badge">Error Fix</span></div>
          <div class="broken-sentence">${esc(item.wrong)}</div>
          <label class="field-label" for="fixInput">Type the corrected sentence:</label>
          <input type="text" id="fixInput" class="text-input" placeholder="Write the corrected version..." autocomplete="off" />
          <div class="quiz-footer">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn primary" id="checkFixBtn">Check Answer</button>
              <button class="btn" id="hintFixBtn">Show Hint</button>
              <button class="btn" id="nextFixBtn">Next →</button>
            </div>
            <button class="btn" id="typeFixBtn">Type in Arena</button>
          </div>
          <div id="fixFeedback" class="explain-box" hidden></div>
        </div>`;

      const fb = $("fixFeedback");
      $("checkFixBtn").onclick = () => {
        const val = ($("fixInput").value || "").trim();
        const res = diffWords(item.right, val);
        const exact = normalizeWords(val).join(" ") === normalizeWords(item.right).join(" ");
        prog.errorFixDone += exact ? 1 : 0;
        addXP(exact ? 15 : 4);
        fb.hidden = false;
        fb.innerHTML = exact
          ? `<strong>Perfect! (${res.pct}%)</strong> ${esc(item.hint)}`
          : `<strong>Close (${res.pct}% match).</strong><div style="margin-top:6px">Expected: ${res.html}</div><div style="margin-top:4px">${esc(item.hint)}</div>`;
      };
      $("hintFixBtn").onclick = () => {
        fb.hidden = false;
        fb.innerHTML = `<strong>Hint:</strong> ${esc(item.hint)}`;
      };
      $("nextFixBtn").onclick = () => { st.fixIdx += 1; renderGrammar(); };
      $("typeFixBtn").onclick = () => sendToTypingArena("Grammar Fix", item.right);
      return;
    }

    const isEndless = st.grammarMode === "endless" && KP.Generators;
    const list = isEndless ? [] : getFilteredGrammar();
    const q = isEndless ? KP.Generators.generateGrammarQuestion() : list[st.grammarIdx % list.length];
    panel.innerHTML = `
      <div class="eng-toolbar">
        ${modeSwitch}
        ${isEndless ? `<span class="muted-small">Infinite procedural questions — never repeats!</span>` : `<div class="pill-row">${topicsHtml}</div>`}
      </div>
      <div class="quiz-card">
        <div class="quiz-meta">
          <span>${esc(q.topic)}${isEndless ? " · Generated Live" : ` · Question ${(st.grammarIdx % list.length) + 1} of ${list.length}`}</span>
          <span class="level-badge">${esc(q.level)}</span>
        </div>
        <h3 class="quiz-question">${esc(q.q)}</h3>
        <div class="quiz-options">
          ${q.options.map((opt, i) => `<button class="quiz-opt" data-opt="${i}">${esc(opt)}</button>`).join("")}
        </div>
        <div id="gExplain" class="explain-box" hidden></div>
        <div class="quiz-footer">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn" id="gListenBtn">🔊 Listen</button>
            <button class="btn" id="gTypeBtn">Type Full Sentence</button>
          </div>
          <button class="btn primary" id="gNextBtn">Next Question →</button>
        </div>
      </div>`;

    st.grammarAnswered = false;
    panel.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.onclick = () => {
        if (st.grammarAnswered) return;
        st.grammarAnswered = true;
        const chosen = Number(btn.dataset.opt);
        const correct = chosen === q.answer;
        prog.grammarTotal += 1;
        if (correct) prog.grammarCorrect += 1;
        addXP(correct ? 12 : 3);

        panel.querySelectorAll(".quiz-opt").forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("is-correct");
          else if (idx === chosen) b.classList.add("is-wrong");
        });
        const exp = $("gExplain");
        exp.hidden = false;
        exp.innerHTML = `<strong>${correct ? "Correct!" : "Not quite."}</strong> ${esc(q.explain)}<div style="margin-top:6px"><em>${esc(q.full)}</em></div>`;
      };
    });
    $("gListenBtn").onclick = () => speakText(q.full);
    $("gTypeBtn").onclick = () => sendToTypingArena(`Grammar · ${q.topic}`, q.full);
    $("gNextBtn").onclick = () => { st.grammarIdx += 1; renderGrammar(); };
  }

  /* -------------------- 2. VOCABULARY & SRS -------------------- */
  function getAllVocab() {
    return [...(prog.customVocab || []), ...KP.ENGLISH_DATA.VOCAB_DECK];
  }

  function renderVocab() {
    const panel = $("eng-vocab");
    if (!panel) return;
    const all = getAllVocab();
    const levels = ["All", "B1", "B2", "C1", "C2", "Live"];
    const deck = st.vocabLevel === "All" ? all : all.filter((w) => w.level === st.vocabLevel);
    const card = deck[st.vocabIdx % Math.max(1, deck.length)] || all[0];

    const filterHtml = levels
      .map((l) => `<button class="filter-pill ${st.vocabLevel === l ? "active" : ""}" data-vlevel="${l}">${l}</button>`)
      .join("");

    const lookupBar = `
      <div class="card" style="padding:12px 14px;margin-bottom:14px">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <input type="text" id="dictSearchInput" class="mini-input" style="flex:1;min-width:180px" placeholder="Look up ANY English word online (e.g., serendipity)..." />
          <button class="btn primary" id="dictSearchBtn">Lookup &amp; Add</button>
          <button class="btn" id="addCustomCardBtn">+ Custom Card</button>
        </div>
        <div id="dictLookupStatus" class="muted-small" style="margin-top:6px" hidden></div>
        <div id="customCardForm" style="margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px" hidden>
          <input type="text" id="cvWord" class="mini-input" placeholder="Word *" />
          <input type="text" id="cvMeaning" class="mini-input" placeholder="Meaning *" />
          <input type="text" id="cvExample" class="mini-input" placeholder="Example sentence" />
          <button class="btn primary" id="cvSaveBtn">Save to Deck</button>
        </div>
      </div>`;

    if (st.vocabQuizMode) {
      const others = all.filter((w) => w.id !== card.id).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [card, ...others].sort(() => Math.random() - 0.5);
      panel.innerHTML = `
        <div class="eng-toolbar">
          <div class="pill-row">${filterHtml}</div>
          <button class="btn" id="vocabToggleQuiz">← Back to Flashcards</button>
        </div>
        <div class="quiz-card">
          <div class="quiz-meta"><span>Which word matches this meaning?</span><span class="level-badge">${esc(card.level)}</span></div>
          <h3 class="quiz-question">"${esc(card.meaning)}"</h3>
          <div class="quiz-options">
            ${opts.map((o) => `<button class="quiz-opt" data-vid="${o.id}">${esc(o.word)} <small style="color:var(--muted)">(${esc(o.pos)})</small></button>`).join("")}
          </div>
          <div id="vQuizExp" class="explain-box" hidden></div>
          <div class="quiz-footer">
            <button class="btn" id="vQuizListen">🔊 Pronounce</button>
            <button class="btn primary" id="vQuizNext">Next Word →</button>
          </div>
        </div>`;

      let done = false;
      panel.querySelectorAll(".quiz-opt").forEach((b) => {
        b.onclick = () => {
          if (done) return;
          done = true;
          const ok = b.dataset.vid === card.id;
          addXP(ok ? 10 : 2);
          panel.querySelectorAll(".quiz-opt").forEach((x) => {
            x.disabled = true;
            if (x.dataset.vid === card.id) x.classList.add("is-correct");
            else if (x === b) x.classList.add("is-wrong");
          });
          const exp = $("vQuizExp");
          exp.hidden = false;
          exp.innerHTML = `<strong>${esc(card.word)}</strong> ${esc(card.ipa)} — ${esc(card.spoken)}`;
        };
      });
      $("vocabToggleQuiz").onclick = () => { st.vocabQuizMode = false; renderVocab(); };
      $("vQuizListen").onclick = () => speakText(card.word);
      $("vQuizNext").onclick = () => { st.vocabIdx += 1; renderVocab(); };
      return;
    }

    const srsState = prog.srs[card.id] || { interval: 0, reps: 0 };
    panel.innerHTML = `
      ${lookupBar}
      <div class="eng-toolbar">
        <div class="pill-row">${filterHtml}</div>
        <button class="btn" id="vocabToggleQuiz">Quiz Mode</button>
      </div>
      <div class="vocab-layout">
        <div>
          <div class="flashcard" id="flashcardBox" title="Click to flip">
            <div>
              <div class="fc-top">
                <span class="level-badge">${esc(card.level)} · ${esc(card.pos)}</span>
                <button class="mini-btn" id="fcListenBtn">🔊 Listen</button>
              </div>
              <div class="fc-word">${esc(card.word)}</div>
              <div class="fc-ipa">${esc(card.ipa)}</div>
            </div>
            ${st.vocabFlipped
              ? `<div class="fc-back">
                  <div><strong>Meaning:</strong> ${esc(card.meaning)}</div>
                  <div class="fc-example"><small>Spoken</small>${esc(card.spoken)}</div>
                  <div class="fc-example"><small>Formal Written</small>${esc(card.written)}</div>
                  <div class="muted-small"><strong>Synonyms:</strong> ${esc(card.synonyms.join(", "))}</div>
                </div>`
              : `<div class="muted-small" style="margin-top:24px">Click card (or press Flip) to reveal meaning, spoken &amp; formal written examples.</div>`}
          </div>

          <div class="srs-row">
            <button class="srs-btn again" data-srs="0">Again<small>now</small></button>
            <button class="srs-btn hard" data-srs="1">Hard<small>1 day</small></button>
            <button class="srs-btn good" data-srs="3">Good<small>${Math.max(3, srsState.interval * 2 || 3)} days</small></button>
            <button class="srs-btn easy" data-srs="7">Easy<small>${Math.max(7, srsState.interval * 3 || 7)} days</small></button>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
            <button class="btn" id="fcFlipBtn">${st.vocabFlipped ? "Hide Details" : "Flip Card"}</button>
            <button class="btn" id="fcTypeBtn">Type Example in Arena</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>Word List (${deck.length})</h3><span class="muted-small">SRS Tracked</span></div>
          <div class="vocab-list-mini">
            ${deck
              .map((w, i) => {
                const iv = prog.srs[w.id]?.interval || 0;
                return `<button class="v-row ${i === st.vocabIdx % deck.length ? "active" : ""}" data-vjump="${i}">
                  <span><strong>${esc(w.word)}</strong> <small style="color:var(--muted)">${w.level}</small></span>
                  <span class="muted-small">${iv >= 3 ? "Mastered" : iv > 0 ? "Review" : "New"}</span>
                </button>`;
              })
              .join("")}
          </div>
        </div>
      </div>`;

    $("flashcardBox").onclick = (e) => {
      if (e.target.closest("#fcListenBtn")) return;
      st.vocabFlipped = !st.vocabFlipped;
      renderVocab();
    };
    $("fcFlipBtn").onclick = () => { st.vocabFlipped = !st.vocabFlipped; renderVocab(); };
    $("fcListenBtn").onclick = (e) => { e.stopPropagation(); speakText(`${card.word}. ${card.spoken}`); };
    $("fcTypeBtn").onclick = () => sendToTypingArena(`Vocab · ${card.word}`, `${card.spoken} ${card.written}`);
    $("vocabToggleQuiz").onclick = () => { st.vocabQuizMode = true; renderVocab(); };

    panel.querySelectorAll("[data-srs]").forEach((btn) => {
      btn.onclick = () => {
        const base = Number(btn.dataset.srs);
        const cur = prog.srs[card.id] || { interval: 0, reps: 0 };
        const nextInterval = base === 0 ? 0 : Math.max(base, cur.interval ? cur.interval * 2 : base);
        prog.srs[card.id] = {
          interval: nextInterval,
          due: Date.now() + nextInterval * 86400000,
          reps: cur.reps + 1
        };
        addXP(base > 0 ? 8 : 2);
        st.vocabIdx += 1;
        st.vocabFlipped = false;
        renderVocab();
      };
    });
    panel.querySelectorAll("[data-vjump]").forEach((btn) => {
      btn.onclick = () => {
        st.vocabIdx = Number(btn.dataset.vjump);
        st.vocabFlipped = false;
        renderVocab();
      };
    });

    // Live Dictionary Lookup & Custom Card wiring
    const dBtn = $("dictSearchBtn");
    if (dBtn) {
      dBtn.onclick = async () => {
        const inp = $("dictSearchInput");
        const status = $("dictLookupStatus");
        const word = (inp.value || "").trim();
        if (!word) return;
        status.hidden = false;
        status.textContent = `Looking up "${word}"...`;
        try {
          const entry = await KP.Live.lookupWord(word);
          prog.customVocab = prog.customVocab || [];
          prog.customVocab.unshift(entry);
          addXP(8);
          st.vocabLevel = "All";
          st.vocabIdx = 0;
          st.vocabFlipped = true;
          renderVocab();
        } catch (err) {
          status.textContent = err.message || "Could not look up word (check connection).";
        }
      };
      $("dictSearchInput").onkeydown = (e) => { if (e.key === "Enter") dBtn.click(); };
      $("addCustomCardBtn").onclick = () => {
        const form = $("customCardForm");
        form.hidden = !form.hidden;
      };
      $("cvSaveBtn").onclick = () => {
        const word = ($("cvWord").value || "").trim();
        const meaning = ($("cvMeaning").value || "").trim();
        const ex = ($("cvExample").value || "").trim();
        if (!word || !meaning) return;
        prog.customVocab = prog.customVocab || [];
        prog.customVocab.unshift({
          id: `custom_${Date.now()}`,
          word,
          ipa: "",
          pos: "custom",
          level: "Live",
          meaning,
          spoken: ex || `Use "${word}" in a sentence today.`,
          written: ex || `Practice "${word}" in your next draft.`,
          synonyms: ["—"]
        });
        addXP(10);
        st.vocabLevel = "All";
        st.vocabIdx = 0;
        st.vocabFlipped = true;
        renderVocab();
      };
    }
  }

  /* -------------------- 3. SPOKEN ENGLISH & PRONUNCIATION -------------------- */
  function renderSpeaking() {
    const panel = $("eng-speaking");
    if (!panel) return;
    const scenarios = KP.ENGLISH_DATA.SPEAKING_SCENARIOS;
    const sc = scenarios.find((s) => s.id === st.scenarioId) || scenarios[0];

    panel.innerHTML = `
      <div class="eng-toolbar">
        <div class="pill-row">
          ${scenarios.map((s) => `<button class="filter-pill ${s.id === sc.id ? "active" : ""}" data-scid="${s.id}">${esc(s.title)}</button>`).join("")}
        </div>
        <div class="speak-controls">
          <select id="engAccentSel" class="mini-select" aria-label="Voice accent">
            <option value="US" ${st.voiceAccent === "US" ? "selected" : ""}>US English</option>
            <option value="UK" ${st.voiceAccent === "UK" ? "selected" : ""}>UK English</option>
          </select>
          <select id="engRateSel" class="mini-select" aria-label="Speech speed">
            <option value="0.75" ${st.speechRate === 0.75 ? "selected" : ""}>0.75x Slow</option>
            <option value="1" ${st.speechRate === 1 ? "selected" : ""}>1.0x Normal</option>
            <option value="1.15" ${st.speechRate === 1.15 ? "selected" : ""}>1.15x Fast</option>
          </select>
        </div>
      </div>
      <div class="voice-note">Use <strong>Listen</strong> to hear native rhythm, <strong>Speak</strong> to score your pronunciation live via microphone (Chrome/Edge/Safari), or <strong>Type Shadow</strong> to lock it into typing speed.</div>
      <div class="dialogue-list">
        ${sc.lines
          .map(
            (line, i) => `
          <div class="dialogue-line ${line.speaker === "You" ? "is-you" : ""}">
            <div class="dl-head">
              <span class="dl-speaker">${esc(line.speaker)} · ${esc(sc.level)}</span>
              <div class="dl-actions">
                <button class="mini-btn" data-listen="${i}">🔊 Listen</button>
                <button class="mini-btn" data-slow="${i}">🐢 Slow</button>
                <button class="mini-btn mic-btn" data-mic="${i}">🎙 Speak</button>
                <button class="mini-btn" data-shadow="${i}">⌨ Type Shadow</button>
              </div>
            </div>
            <div class="dl-text">${esc(line.text)}</div>
            <div class="speech-feedback" id="spkFb_${i}" hidden></div>
          </div>`
          )
          .join("")}
      </div>

      <h3 class="tier-title" style="margin-top:24px">Pronunciation, Minimal Pairs &amp; Connected Speech</h3>
      <div class="drill-grid">
        ${KP.ENGLISH_DATA.PRONUNCIATION_DRILLS.map(
          (d, i) => `
          <div class="drill-card">
            <span class="drill-label">${esc(d.label)}</span>
            <div class="drill-text">${esc(d.text)}</div>
            <div class="dl-actions">
              <button class="mini-btn" data-dlisten="${i}">🔊 Listen</button>
              <button class="mini-btn mic-btn" data-dmic="${i}">🎙 Speak</button>
              <button class="mini-btn" data-dtype="${i}">⌨ Type</button>
            </div>
            <div class="speech-feedback" id="drFb_${i}" hidden></div>
          </div>`
        ).join("")}
      </div>`;

    $("engAccentSel").onchange = (e) => (st.voiceAccent = e.target.value);
    $("engRateSel").onchange = (e) => (st.speechRate = Number(e.target.value));

    panel.querySelectorAll("[data-listen]").forEach((b) => {
      b.onclick = () => speakText(sc.lines[Number(b.dataset.listen)].text, st.speechRate);
    });
    panel.querySelectorAll("[data-slow]").forEach((b) => {
      b.onclick = () => speakText(sc.lines[Number(b.dataset.slow)].text, 0.7);
    });
    panel.querySelectorAll("[data-mic]").forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.mic);
        startSpeakingCapture(sc.lines[i].text, $(`spkFb_${i}`), b);
      };
    });
    panel.querySelectorAll("[data-shadow]").forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.shadow);
        sendToTypingArena(`Speaking · ${sc.title}`, sc.lines[i].text);
      };
    });

    const drills = KP.ENGLISH_DATA.PRONUNCIATION_DRILLS;
    panel.querySelectorAll("[data-dlisten]").forEach((b) => {
      b.onclick = () => speakText(drills[Number(b.dataset.dlisten)].text, st.speechRate);
    });
    panel.querySelectorAll("[data-dmic]").forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.dmic);
        startSpeakingCapture(drills[i].text, $(`drFb_${i}`), b);
      };
    });
    panel.querySelectorAll("[data-dtype]").forEach((b) => {
      b.onclick = () => {
        const d = drills[Number(b.dataset.dtype)];
        sendToTypingArena(d.label, d.text);
      };
    });
  }

  /* -------------------- 4. IDIOMS, PHRASAL VERBS & COLLOCATIONS -------------------- */
  function renderExpressions() {
    const panel = $("eng-expressions");
    if (!panel) return;
    const types = ["All", "Idiom", "Phrasal Verb", "Collocation"];
    const q = st.exprSearch.trim().toLowerCase();
    const list = KP.ENGLISH_DATA.EXPRESSIONS.filter((e) => {
      if (st.exprFilter !== "All" && e.type !== st.exprFilter) return false;
      if (q && !`${e.phrase} ${e.meaning} ${e.example}`.toLowerCase().includes(q)) return false;
      return true;
    });

    panel.innerHTML = `
      <div class="eng-toolbar">
        <div class="pill-row">
          ${types.map((t) => `<button class="filter-pill ${st.exprFilter === t ? "active" : ""}" data-efilter="${t}">${t}</button>`).join("")}
        </div>
        <input type="search" id="exprSearchInput" class="mini-input" placeholder="Search phrases..." value="${esc(st.exprSearch)}" />
      </div>
      <div class="expr-grid">
        ${list
          .map(
            (item, i) => `
          <div class="expr-card">
            <div class="dl-head">
              <span class="level-badge">${esc(item.type)}</span>
              <div class="dl-actions">
                <button class="mini-btn" data-elisten="${i}">🔊</button>
                <button class="mini-btn" data-etype="${i}">⌨ Type</button>
              </div>
            </div>
            <div class="expr-phrase">${esc(item.phrase)}</div>
            <div class="expr-meaning">${esc(item.meaning)}</div>
            <div class="expr-example">"${esc(item.example)}"</div>
            <div class="expr-trap">Tip: ${esc(item.trap)}</div>
          </div>`
          )
          .join("")}
      </div>`;

    $("exprSearchInput").oninput = (e) => {
      st.exprSearch = e.target.value;
      renderExpressions();
      const inp = $("exprSearchInput");
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    };
    panel.querySelectorAll("[data-elisten]").forEach((b) => {
      b.onclick = () => {
        const it = list[Number(b.dataset.elisten)];
        speakText(`${it.phrase}. ${it.example}`);
      };
    });
    panel.querySelectorAll("[data-etype]").forEach((b) => {
      b.onclick = () => {
        const it = list[Number(b.dataset.etype)];
        sendToTypingArena(it.phrase, it.example);
      };
    });
  }

  /* -------------------- 5. WRITING LAB & LIVE COACH -------------------- */
  function analyzeWriting(text) {
    const clean = text.trim();
    const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
    const sentences = clean ? clean.split(/[.!?]+/).filter((s) => s.trim().length > 2) : [];
    const unique = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z]/g, "")).filter(Boolean));
    const avgWordsPerSent = sentences.length ? Math.round((words.length / sentences.length) * 10) / 10 : 0;
    const richness = words.length ? Math.round((unique.size / words.length) * 100) : 0;

    // Simple syllable counter for Flesch Reading Ease approximation
    const syllables = words.reduce((acc, w) => {
      const m = w.toLowerCase().replace(/[^a-z]/g, "").match(/[aeiouy]{1,2}/g);
      return acc + Math.max(1, m ? m.length : 1);
    }, 0);
    const flesch = words.length && sentences.length
      ? Math.max(0, Math.min(100, Math.round(206.835 - 1.015 * (words.length / sentences.length) - 84.6 * (syllables / words.length))))
      : 0;

    const tips = [];
    // Upgrade suggestions
    KP.ENGLISH_DATA.STYLE_UPGRADES.forEach((rule) => {
      if (rule.pattern.test(clean)) {
        rule.pattern.lastIndex = 0;
        tips.push({ type: "warn", msg: `Consider upgrading "${rule.tip}" → ${rule.suggest}.` });
      }
    });
    // Filler words
    const foundFillers = KP.ENGLISH_DATA.FILLER_WORDS.filter((f) =>
      new RegExp(`\\b${f}\\b`, "i").test(clean)
    );
    if (foundFillers.length) {
      tips.push({ type: "warn", msg: `Filler/hedge words spotted: ${foundFillers.join(", ")}. Trim for sharper prose.` });
    }
    // Run-on sentences
    const longCount = sentences.filter((s) => s.trim().split(/\s+/).length > 28).length;
    if (longCount) {
      tips.push({ type: "warn", msg: `${longCount} sentence${longCount > 1 ? "s exceed" : " exceeds"} 28 words — split for clearer rhythm.` });
    }
    // Double spaces
    if (/  +/.test(clean)) {
      tips.push({ type: "warn", msg: "Extra double spaces detected." });
    }
    // End punctuation
    if (clean.length > 20 && !/[.!?]$/.test(clean)) {
      tips.push({ type: "warn", msg: "End your final sentence with proper punctuation." });
    }
    // Lowercase start
    if (clean.length > 2 && /^[a-z]/.test(clean)) {
      tips.push({ type: "warn", msg: "Capitalize the first letter of your paragraph." });
    }
    // Passive voice hint
    const passiveHits = (clean.match(/\b(is|are|was|were|been|being)\s+\w+ed\b/gi) || []).length;
    if (passiveHits >= 2) {
      tips.push({ type: "warn", msg: `Found ${passiveHits} possible passive-voice phrases. Active verbs sound stronger.` });
    }

    if (!tips.length && words.length >= 25) {
      tips.push({ type: "good", msg: "Clean, sharp prose! Good sentence balance and zero filler clichés." });
    }

    return { wordCount: words.length, sentCount: sentences.length, avgWordsPerSent, richness, flesch, tips };
  }

  function renderWriting() {
    const panel = $("eng-writing");
    if (!panel) return;
    const prompts = KP.ENGLISH_DATA.WRITING_PROMPTS;
    const p = prompts[st.promptIdx % prompts.length];

    panel.innerHTML = `
      <div class="eng-toolbar">
        <div class="pill-row">
          ${prompts.map((pr, i) => `<button class="filter-pill ${i === st.promptIdx % prompts.length ? "active" : ""}" data-wp="${i}">${esc(pr.category)}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="writing-timer" id="wTimerDisp">${st.writingTimerSec ? formatMMSS(st.writingTimerSec) : "Timer off"}</span>
          <button class="mini-btn" id="wStart5">5 min</button>
          <button class="mini-btn" id="wStopTimer">Stop</button>
        </div>
      </div>
      <div class="writing-layout">
        <div class="card">
          <div class="writing-prompt-box"><strong>${esc(p.category)}</strong> (Target: ~${p.targetWords} words)<div style="margin-top:4px">${esc(p.prompt)}</div></div>
          <textarea id="writingArea" class="text-area" rows="11" placeholder="Write clearly in your own words. Live grammar &amp; style feedback updates on the right..."></textarea>
          <div class="custom-actions">
            <button class="btn" id="wSpeakBtn">🔊 Read Aloud</button>
            <button class="btn" id="wSaveDraftBtn">Save Draft</button>
            <button class="btn primary" id="wTypeDraftBtn">Practice Typing Draft</button>
          </div>
        </div>
        <div class="card">
          <div class="card-head"><h3>Live Writing Coach</h3></div>
          <div class="analyzer-grid" id="wMetrics"></div>
          <div class="coach-list" id="wTips"></div>
          <div style="margin-top:14px;border-top:1px solid var(--border);padding-top:10px">
            <div class="card-head"><h3>Saved Drafts (${prog.drafts.length})</h3></div>
            <div class="vocab-list-mini" style="max-height:130px" id="wDraftsList"></div>
          </div>
        </div>
      </div>`;

    const area = $("writingArea");
    const refreshAnalysis = () => {
      const a = analyzeWriting(area.value);
      $("wMetrics").innerHTML = [
        { k: "Words", v: `${a.wordCount}/${p.targetWords}` },
        { k: "Sentences", v: a.sentCount },
        { k: "Avg Length", v: `${a.avgWordsPerSent} w` },
        { k: "Readability", v: a.flesch || "—" },
        { k: "Lexical Richness", v: `${a.richness}%` },
        { k: "Read Time", v: `${Math.max(1, Math.ceil(a.wordCount / 200))}m` }
      ]
        .map((m) => `<div class="an-metric"><small>${m.k}</small><strong>${m.v}</strong></div>`)
        .join("");

      $("wTips").innerHTML = a.tips.length
        ? a.tips.map((t) => `<div class="coach-tip ${t.type === "good" ? "good" : ""}">${esc(t.msg)}</div>`).join("")
        : `<div class="muted-small">Write a paragraph to unlock readability scores, filler-word checks, and phrasing upgrades.</div>`;
    };

    const renderDrafts = () => {
      $("wDraftsList").innerHTML = prog.drafts.length
        ? prog.drafts
            .map(
              (d, i) => `<div class="v-row">
              <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(d.title)} (${d.words}w)</span>
              <div style="display:flex;gap:4px">
                <button class="mini-btn" data-dload="${i}">Load</button>
                <button class="del-btn" data-ddel="${i}">✕</button>
              </div>
            </div>`
            )
            .join("")
        : `<span class="muted-small">No saved drafts yet.</span>`;
    };

    area.oninput = refreshAnalysis;
    refreshAnalysis();
    renderDrafts();

    $("wSpeakBtn").onclick = () => {
      if (area.value.trim()) speakText(area.value.trim(), st.speechRate);
    };
    $("wSaveDraftBtn").onclick = () => {
      const txt = area.value.trim();
      if (txt.length < 10) return;
      prog.drafts.unshift({
        title: p.category,
        text: txt,
        words: txt.split(/\s+/).length,
        at: Date.now()
      });
      prog.drafts = prog.drafts.slice(0, 20);
      addXP(20);
      renderDrafts();
    };
    $("wTypeDraftBtn").onclick = () => {
      if (area.value.trim().length >= 5) sendToTypingArena(`Draft · ${p.category}`, area.value.trim());
    };
    $("wDraftsList").onclick = (e) => {
      const l = e.target.closest("[data-dload]");
      if (l) {
        area.value = prog.drafts[Number(l.dataset.dload)].text;
        refreshAnalysis();
        return;
      }
      const d = e.target.closest("[data-ddel]");
      if (d) {
        prog.drafts.splice(Number(d.dataset.ddel), 1);
        saveProgress();
        renderDrafts();
      }
    };

    $("wStart5").onclick = () => {
      clearInterval(st.writingInterval);
      st.writingTimerSec = 300;
      $("wTimerDisp").textContent = formatMMSS(st.writingTimerSec);
      st.writingInterval = setInterval(() => {
        st.writingTimerSec = Math.max(0, st.writingTimerSec - 1);
        const disp = $("wTimerDisp");
        if (disp) disp.textContent = formatMMSS(st.writingTimerSec);
        if (st.writingTimerSec === 0) clearInterval(st.writingInterval);
      }, 1000);
    };
    $("wStopTimer").onclick = () => {
      clearInterval(st.writingInterval);
      st.writingTimerSec = 0;
      $("wTimerDisp").textContent = "Timer off";
    };
  }

  function formatMMSS(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  /* -------------------- 6. DICTATION / LISTENING TEST -------------------- */
  function renderDictation() {
    const panel = $("eng-dictation");
    if (!panel) return;
    const list = KP.ENGLISH_DATA.DICTATION_ITEMS;
    const item = list[st.dictIdx % list.length];

    panel.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-meta">
          <span>Listening Dictation · ${(st.dictIdx % list.length) + 1}/${list.length}</span>
          <span class="level-badge">${esc(item.level)}</span>
        </div>
        <p class="section-sub" style="margin-bottom:14px">Listen closely and type the exact sentence you hear — punctuation included for mastery!</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          <button class="btn primary" id="dPlayNormal">🔊 Play Sentence</button>
          <button class="btn" id="dPlaySlow">🐢 Play Slow (0.7x)</button>
          <button class="btn" id="dRevealBtn">Peek Answer</button>
        </div>
        <textarea id="dInput" class="text-area" rows="3" placeholder="Type exactly what you heard..."></textarea>
        <div class="quiz-footer">
          <button class="btn primary" id="dCheckBtn">Grade Dictation</button>
          <button class="btn" id="dNextBtn">Next Sentence →</button>
        </div>
        <div id="dResult" class="dictation-diff" hidden></div>
      </div>`;

    $("dPlayNormal").onclick = () => speakText(item.text, 1.0);
    $("dPlaySlow").onclick = () => speakText(item.text, 0.7);
    $("dRevealBtn").onclick = () => {
      const box = $("dResult");
      box.hidden = false;
      box.innerHTML = `<strong>Original:</strong> ${esc(item.text)}`;
    };
    $("dCheckBtn").onclick = () => {
      const typed = ($("dInput").value || "").trim();
      const res = diffWords(item.text, typed);
      prog.dictationScores.push(res.pct);
      prog.dictationScores = prog.dictationScores.slice(-30);
      addXP(res.pct >= 90 ? 18 : res.pct >= 70 ? 10 : 4);
      const box = $("dResult");
      box.hidden = false;
      box.innerHTML = `<div><strong>Accuracy: ${res.pct}%</strong> (${res.matched}/${res.total} words matched)</div><div style="margin-top:6px">${res.html}</div>`;
    };
    $("dNextBtn").onclick = () => { st.dictIdx += 1; renderDictation(); };
  }

  /* -------------------- 7. SENTENCE SCRAMBLE & BUILDER -------------------- */
  function loadScrambleItem() {
    const list = KP.ENGLISH_DATA.SCRAMBLE_ITEMS;
    const item = list[st.scrambleIdx % list.length];
    const words = item.answer.split(/\s+/);
    st.scrambleWords = words
      .map((w, i) => ({ w, i, r: Math.random() }))
      .sort((a, b) => a.r - b.r);
    st.scramblePicked = [];
  }

  function renderScramble() {
    const panel = $("eng-scramble");
    if (!panel) return;
    const list = KP.ENGLISH_DATA.SCRAMBLE_ITEMS;
    const item = list[st.scrambleIdx % list.length];
    if (!st.scrambleWords.length) loadScrambleItem();

    panel.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-meta">
          <span>Sentence Builder · ${(st.scrambleIdx % list.length) + 1}/${list.length}</span>
          <span class="level-badge">${esc(item.level)}</span>
        </div>
        <p class="section-sub" style="margin-bottom:12px">Tap the words in the right grammatical order. <strong>Hint:</strong> ${esc(item.hint)}</p>
        <div class="scramble-target" id="scrTarget">
          ${st.scramblePicked.length
            ? st.scramblePicked.map((p, idx) => `<button class="word-chip placed" data-unpick="${idx}">${esc(p.w)}</button>`).join("")
            : `<span class="muted-small">Click words below to build the sentence...</span>`}
        </div>
        <div class="scramble-pool" id="scrPool">
          ${st.scrambleWords
            .map((obj, idx) => {
              const used = st.scramblePicked.some((p) => p.i === obj.i);
              return `<button class="word-chip ${used ? "used" : ""}" data-pick="${idx}">${esc(obj.w)}</button>`;
            })
            .join("")}
        </div>
        <div id="scrFb" class="explain-box" hidden></div>
        <div class="quiz-footer">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn primary" id="scrCheckBtn">Check Order</button>
            <button class="btn" id="scrResetBtn">Reset</button>
            <button class="btn" id="scrListenBtn">🔊 Listen Hint</button>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn" id="scrTypeBtn">Type Sentence</button>
            <button class="btn primary" id="scrNextBtn">Next →</button>
          </div>
        </div>
      </div>`;

    panel.querySelectorAll("[data-pick]").forEach((b) => {
      b.onclick = () => {
        const obj = st.scrambleWords[Number(b.dataset.pick)];
        if (!st.scramblePicked.some((p) => p.i === obj.i)) {
          st.scramblePicked.push(obj);
          renderScramble();
        }
      };
    });
    panel.querySelectorAll("[data-unpick]").forEach((b) => {
      b.onclick = () => {
        st.scramblePicked.splice(Number(b.dataset.unpick), 1);
        renderScramble();
      };
    });
    $("scrResetBtn").onclick = () => { st.scramblePicked = []; renderScramble(); };
    $("scrListenBtn").onclick = () => speakText(item.answer, 0.9);
    $("scrTypeBtn").onclick = () => sendToTypingArena("Sentence Builder", item.answer);
    $("scrCheckBtn").onclick = () => {
      const built = st.scramblePicked.map((p) => p.w).join(" ");
      const ok = built === item.answer;
      const fb = $("scrFb");
      fb.hidden = false;
      if (ok) {
        addXP(15);
        fb.innerHTML = `<strong>Spot on!</strong> ${esc(item.answer)}`;
      } else {
        const res = diffWords(item.answer, built);
        fb.innerHTML = `<strong>Almost (${res.pct}% word match).</strong> Target: ${esc(item.answer)}`;
      }
    };
    $("scrNextBtn").onclick = () => {
      st.scrambleIdx += 1;
      loadScrambleItem();
      renderScramble();
    };
  }

  /* -------------------- Root Event Delegation -------------------- */
  function init() {
    const view = $("viewEnglish");
    if (!view || st.initialized) {
      renderStatsStrip();
      return;
    }
    st.initialized = true;

    view.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-eng-tab]");
      if (tab) return switchSubtab(tab.dataset.engTab);

      const gtopic = e.target.closest("[data-gtopic]");
      if (gtopic) {
        st.grammarTopic = gtopic.dataset.gtopic;
        st.grammarIdx = 0;
        return renderGrammar();
      }
      const gmode = e.target.closest("[data-gmode]");
      if (gmode) {
        st.grammarMode = gmode.dataset.gmode;
        return renderGrammar();
      }
      const vlevel = e.target.closest("[data-vlevel]");
      if (vlevel) {
        st.vocabLevel = vlevel.dataset.vlevel;
        st.vocabIdx = 0;
        st.vocabFlipped = false;
        return renderVocab();
      }
      const sc = e.target.closest("[data-scid]");
      if (sc) {
        st.scenarioId = sc.dataset.scid;
        return renderSpeaking();
      }
      const ef = e.target.closest("[data-efilter]");
      if (ef) {
        st.exprFilter = ef.dataset.efilter;
        return renderExpressions();
      }
      const wp = e.target.closest("[data-wp]");
      if (wp) {
        st.promptIdx = Number(wp.dataset.wp);
        return renderWriting();
      }
    });

    renderStatsStrip();
    switchSubtab("grammar");
  }

  return {
    init,
    switchSubtab
  };
})();
