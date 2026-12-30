/* KeyPulse — Optional Live Public Content Feeds (with offline fallback) + Infinite Procedural Generators */
window.KP = window.KP || {};

KP.Live = (function () {
  function fetchWithTimeout(url, ms = 6000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
  }

  function sanitizeTypingText(raw) {
    return String(raw || "")
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/[—–]/g, "-")
      .replace(/…/g, "...")
      .replace(/\s+/g, " ")
      .replace(/[^\x20-\x7E]/g, "")
      .trim();
  }

  // Fresh quote from public CORS-friendly API (falls back to local quotes)
  async function fetchLiveQuote() {
    try {
      const res = await fetchWithTimeout("https://dummyjson.com/quotes/random");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const text = sanitizeTypingText(data.quote);
      if (text.length < 15) throw new Error("Short quote");
      return {
        live: true,
        title: `Live Quote · ${data.author || "Unknown"}`,
        text,
        author: data.author || ""
      };
    } catch {
      const q = KP.DATA.QUOTES[Math.floor(Math.random() * KP.DATA.QUOTES.length)];
      return {
        live: false,
        title: `Quote · ${q.author}`,
        text: q.text,
        author: q.author
      };
    }
  }

  // Fresh real-world reading paragraph from Wikipedia REST API (falls back to local prose)
  async function fetchLiveWikiParagraph() {
    try {
      const res = await fetchWithTimeout("https://en.wikipedia.org/api/rest_v1/page/random/summary");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const extract = sanitizeTypingText(data.extract);
      if (extract.length < 80) throw new Error("Summary too short");
      // Keep to crisp 2-4 sentences (~320-480 chars) ideal for typing practice
      const trimmed = extract.length > 440 ? extract.slice(0, 440).replace(/[^.!?]*$/, "").trim() || extract.slice(0, 420) : extract;
      return {
        live: true,
        title: `Wikipedia · ${data.title}`,
        text: trimmed,
        url: data.content_urls?.desktop?.page || ""
      };
    } catch {
      const p = KP.DATA.PARAGRAPHS[Math.floor(Math.random() * KP.DATA.PARAGRAPHS.length)];
      return {
        live: false,
        title: p.title,
        text: p.text,
        url: ""
      };
    }
  }

  // Live English Dictionary lookup via Free Dictionary API
  async function lookupWord(word) {
    const clean = String(word || "").trim().toLowerCase().replace(/[^a-z-]/g, "");
    if (!clean) throw new Error("Enter a valid English word.");
    const res = await fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`);
    if (!res.ok) throw new Error(`Word "${clean}" not found.`);
    const arr = await res.json();
    const entry = arr[0];
    if (!entry) throw new Error("No entry found.");
    const firstMeaning = entry.meanings?.[0] || {};
    const firstDef = firstMeaning.definitions?.[0] || {};
    const phonetic = entry.phonetic || (entry.phonetics || []).find((p) => p.text)?.text || "";
    const audioUrl = (entry.phonetics || []).find((p) => p.audio)?.audio || "";
    const synonyms = Array.from(
      new Set([...(firstMeaning.synonyms || []), ...(firstDef.synonyms || [])])
    ).slice(0, 4);

    return {
      id: `custom_${clean}_${Date.now()}`,
      word: entry.word || clean,
      ipa: phonetic,
      pos: firstMeaning.partOfSpeech || "word",
      level: "Live",
      meaning: firstDef.definition || "No definition returned.",
      spoken: firstDef.example || `Try using "${entry.word || clean}" naturally in a sentence today.`,
      written: `In formal writing, "${entry.word || clean}" adds precision and clarity.`,
      synonyms: synonyms.length ? synonyms : ["—"],
      audioUrl
    };
  }

  return {
    fetchLiveQuote,
    fetchLiveWikiParagraph,
    lookupWord
  };
})();

KP.Generators = (function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;

  // 1. Infinite Numbers, Dates, Times, Percentages & Currency Drill
  function generateNumbersBusinessDrill(count = 18) {
    const currencies = ["$", "€", "£"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const items = [];
    for (let i = 0; i < count; i++) {
      const kind = i % 5;
      if (kind === 0) items.push(`${pick(currencies)}${randInt(12, 980)}.${String(randInt(0, 99)).padStart(2, "0")}`);
      else if (kind === 1) items.push(`${pick(months)} ${randInt(1, 28)}, ${randInt(2020, 2027)}`);
      else if (kind === 2) items.push(`${String(randInt(8, 22)).padStart(2, "0")}:${pick(["00", "15", "30", "45"])}`);
      else if (kind === 3) items.push(`${randInt(1, 99)}.${randInt(0, 9)}%`);
      else items.push(`#${randInt(1000, 9999)}-${randInt(10, 99)}`);
    }
    return items.join(" ");
  }

  // 2. Infinite Hard Bigram & Flow Drill
  function generateBigramDrill(targetBigram = null, count = 24) {
    const pairs = ["th", "he", "in", "er", "qu", "wr", "ph", "ck", "gh", "io", "ai", "st", "ng", "pr", "cr"];
    const pair = targetBigram || pick(pairs);
    const matches = KP.DATA.WORD_LISTS.medium
      .concat(KP.DATA.WORD_LISTS.hard)
      .filter((w) => w.toLowerCase().includes(pair));
    const pool = matches.length >= 10 ? matches : KP.DATA.WORD_LISTS.medium;
    const out = [];
    for (let i = 0; i < count; i++) out.push(pick(pool));
    return { pair, text: out.join(" ") };
  }

  // 3. Infinite Procedural Code Drill
  function generateCodeDrill() {
    const names = ["items", "scores", "users", "events", "tasks", "notes", "records"];
    const fns = ["transform", "summarize", "filterActive", "normalize", "computeStats", "groupItems"];
    const keys = ["status", "level", "category", "score", "accuracy", "priority"];
    const arr = pick(names);
    const fn = pick(fns);
    const key = pick(keys);
    const threshold = randInt(50, 98);
    const templates = [
      `export function ${fn}(${arr}) {\n  return ${arr}\n    .filter((x) => x.${key} >= ${threshold})\n    .map((x) => ({ ...x, ok: true }));\n}`,
      `def ${fn.toLowerCase()}(${arr}: list[dict]) -> list:\n    return [x for x in ${arr} if x.get("${key}", 0) >= ${threshold}]`,
      `SELECT ${key}, COUNT(*) AS total\nFROM ${arr}\nWHERE score >= ${threshold}\nGROUP BY ${key}\nORDER BY total DESC;`
    ];
    return pick(templates);
  }

  // 4. Infinite Procedural Grammar Question Generator (never runs out!)
  function generateGrammarQuestion() {
    const kind = randInt(0, 3);
    if (kind === 0) {
      // Infinite Articles (a / an)
      const cases = [
        { phrase: "honest mistake", ans: "an", why: "Silent 'h' starts with a vowel sound." },
        { phrase: "university degree", ans: "a", why: "'University' starts with a /j/ ('y') consonant sound." },
        { phrase: "urgent message", ans: "an", why: "Starts with a vowel sound /ɜː/." },
        { phrase: "unique perspective", ans: "a", why: "'Unique' starts with a /j/ consonant sound." },
        { phrase: "hour-long call", ans: "an", why: "Silent 'h' → vowel sound." },
        { phrase: "European conference", ans: "a", why: "'European' starts with a /j/ consonant sound." },
        { phrase: "ambitious plan", ans: "an", why: "Starts with a vowel sound." },
        { phrase: "one-way street", ans: "a", why: "'One' starts with a /w/ consonant sound." }
      ];
      const c = pick(cases);
      const opts = ["a", "an", "the", "no article"];
      return {
        id: "proc_" + Date.now(),
        topic: "Endless Drill",
        level: "Adaptive",
        q: `She shared ___ ${c.phrase} during the discussion.`,
        options: opts,
        answer: opts.indexOf(c.ans),
        explain: c.why,
        full: `She shared ${c.ans} ${c.phrase} during the discussion.`
      };
    }
    if (kind === 1) {
      // Infinite Prepositions (in / on / at)
      const cases = [
        { time: "Monday morning", ans: "on", why: "Use 'on' for days and parts of specific days." },
        { time: "6:30 p.m.", ans: "at", why: "Use 'at' for exact clock times." },
        { time: "October", ans: "in", why: "Use 'in' for months, seasons, and years." },
        { time: "the weekend", ans: "on", why: "US English uses 'on the weekend' (UK: 'at the weekend')." },
        { time: "midnight", ans: "at", why: "Use 'at' with midnight, noon, and night." },
        { time: "2027", ans: "in", why: "Use 'in' before calendar years." }
      ];
      const c = pick(cases);
      const opts = ["in", "on", "at", "by"];
      return {
        id: "proc_" + Date.now(),
        topic: "Endless Drill",
        level: "Adaptive",
        q: `The workshop begins ___ ${c.time}.`,
        options: opts,
        answer: opts.indexOf(c.ans),
        explain: c.why,
        full: `The workshop begins ${c.ans} ${c.time}.`
      };
    }
    if (kind === 2) {
      // Infinite Subject-Verb Agreement
      const subjects = [
        { s: "The collection of essays", sg: true },
        { s: "Each of the volunteers", sg: true },
        { s: "Neither the coach nor the players", sg: false },
        { s: "Several members of the team", sg: false },
        { s: "The quality of the recordings", sg: true },
        { s: "Both the design and the copy", sg: false }
      ];
      const c = pick(subjects);
      const opts = ["is", "are", "was", "were"];
      const ans = c.sg ? "is" : "are";
      return {
        id: "proc_" + Date.now(),
        topic: "Endless Drill",
        level: "Adaptive",
        q: `${c.s} ___ ready for the final review right now.`,
        options: opts,
        answer: opts.indexOf(ans),
        explain: c.sg
          ? "The core grammatical subject is singular, so use 'is'."
          : "The governing subject is plural, so use 'are'.",
        full: `${c.s} ${ans} ready for the final review right now.`
      };
    }
    // Infinite Confusables (fewer/less, its/it's, affect/effect)
    const nouns = [
      { n: "errors", ans: "fewer", why: "'Errors' is countable plural → use 'fewer'." },
      { n: "patience", ans: "less", why: "'Patience' is uncountable → use 'less'." },
      { n: "typos", ans: "fewer", why: "'Typos' is countable plural → use 'fewer'." },
      { n: "noise", ans: "less", why: "'Noise' is uncountable → use 'less'." },
      { n: "interruptions", ans: "fewer", why: "'Interruptions' is countable plural → use 'fewer'." },
      { n: "energy", ans: "less", why: "'Energy' is uncountable → use 'less'." }
    ];
    const c = pick(nouns);
    const opts = ["fewer", "less", "few", "little"];
    return {
      id: "proc_" + Date.now(),
      topic: "Endless Drill",
      level: "Adaptive",
      q: `With steady pacing, you make ___ ${c.n} overall.`,
      options: opts,
      answer: opts.indexOf(c.ans),
      explain: c.why,
      full: `With steady pacing, you make ${c.ans} ${c.n} overall.`
    };
  }

  return {
    generateNumbersBusinessDrill,
    generateBigramDrill,
    generateCodeDrill,
    generateGrammarQuestion
  };
})();
