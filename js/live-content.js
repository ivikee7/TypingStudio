/* TypingStudio — Live Public Typing Feeds (with offline fallback) & Infinite Procedural Typing Generators */
window.KP = window.KP || {};

KP.Live = (function () {
  function getApiCfg() {
    const cfg = window.KP_CONFIG || {};
    return {
      enabled: !(cfg.FEATURES && cfg.FEATURES.LIVE_FEEDS === false),
      quoteUrl: (cfg.LIVE_API && cfg.LIVE_API.QUOTE_URL) || "https://dummyjson.com/quotes/random",
      wikiUrl: (cfg.LIVE_API && cfg.LIVE_API.WIKI_SUMMARY_URL) || "https://en.wikipedia.org/api/rest_v1/page/random/summary",
      timeoutMs: (cfg.LIVE_API && cfg.LIVE_API.TIMEOUT_MS) || 6000
    };
  }

  function fetchWithTimeout(url, ms) {
    const api = getApiCfg();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms || api.timeoutMs);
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
    const api = getApiCfg();
    try {
      if (!api.enabled) throw new Error("Live feeds disabled");
      const res = await fetchWithTimeout(api.quoteUrl, api.timeoutMs);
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
    const api = getApiCfg();
    try {
      if (!api.enabled) throw new Error("Live feeds disabled");
      const res = await fetchWithTimeout(api.wikiUrl, api.timeoutMs);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const extract = sanitizeTypingText(data.extract);
      if (extract.length < 80) throw new Error("Summary too short");
      const trimmed =
        extract.length > 440
          ? extract.slice(0, 440).replace(/[^.!?]*$/, "").trim() || extract.slice(0, 420)
          : extract;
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

  return {
    fetchLiveQuote,
    fetchLiveWikiParagraph
  };
})();

KP.Generators = (function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;

  // Infinite Numbers, Dates, Times, Percentages & Currency Drill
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

  // Infinite Hard Bigram & Flow Drill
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

  // Infinite Procedural Code Drill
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

  return {
    generateNumbersBusinessDrill,
    generateBigramDrill,
    generateCodeDrill
  };
})();
