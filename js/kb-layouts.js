/* TypingStudio — Native Visual Keyboard Layouts for All 30 World Languages */
window.KP = window.KP || {};

KP.KBLayouts = (function () {
  // Base ANSI code skeleton matching KP.DATA.KEYBOARD_ROWS (only character keys mapped per language)
  const ROW1_CODES = ["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Minus","Equal"];
  const ROW2_CODES = ["KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY","KeyU","KeyI","KeyO","KeyP","BracketLeft","BracketRight","Backslash"];
  const ROW3_CODES = ["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK","KeyL","Semicolon","Quote"];
  const ROW4_CODES = ["KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM","Comma","Period","Slash"];

  function mapStrings(r2, r2s, r3, r3s, r4, r4s, extra = {}) {
    const m = Object.assign({}, extra);
    const apply = (codes, base, shift) => {
      const bArr = Array.isArray(base) ? base : [...(base || "")];
      const sArr = Array.isArray(shift) ? shift : [...(shift || "")];
      codes.forEach((code, i) => {
        if (bArr[i] !== undefined) {
          m[code] = { label: bArr[i], shift: sArr[i] || "", key: bArr[i] };
        }
      });
    };
    if (r2) apply(ROW2_CODES, r2, r2s);
    if (r3) apply(ROW3_CODES, r3, r3s);
    if (r4) apply(ROW4_CODES, r4, r4s);
    return m;
  }

  // Official & Standard Native Keyboard Layouts
  const LAYOUTS = {
    en: { name: "US QWERTY", map: {} },

    // Official Hindi InScript (SSC CGL / CHSL / CPCT / Railway standard)
    hi: {
      name: "Hindi InScript",
      map: mapStrings(
        ["ौ","ै","ा","ी","ू","ब","ह","ग","द","ज","ड","़","ॉ"],
        ["औ","ऐ","आ","ई","ऊ","भ","ङ","घ","ध","झ","ढ","ञ","ऑ"],
        ["ो","े","्","ि","ु","प","र","क","त","च","ट"],
        ["ओ","ए","अ","इ","उ","फ","ऱ","ख","थ","छ","ठ"],
        ["ॉ","ं","म","न","व","ल","स",",",".","य"],
        ["ऑ","ँ","ण","ऩ","ऴ","ळ","श","ष","।","य़"]
      )
    },

    // Marathi InScript
    mr: {
      name: "Marathi InScript",
      map: mapStrings(
        ["ौ","ै","ा","ी","ू","ब","ह","ग","द","ज","ड","़","ॉ"],
        ["औ","ऐ","आ","ई","ऊ","भ","ङ","घ","ध","झ","ढ","ञ","ऑ"],
        ["ो","े","्","ि","ु","प","र","क","त","च","ट"],
        ["ओ","ए","अ","इ","उ","फ","ऱ","ख","थ","छ","ठ"],
        ["ॉ","ं","म","न","व","ल","स",",",".","य"],
        ["ऑ","ँ","ण","ऩ","ळ","ळ","श","ष","।","य़"]
      )
    },

    // Bengali InScript
    bn: {
      name: "Bengali InScript",
      map: mapStrings(
        ["ৌ","ৈ","া","ী","ূ","ব","হ","গ","দ","জ","ড","়",""],
        ["ঔ","ঐ","আ","ঈ","ঊ","ভ","ঙ","ঘ","ধ","ঝ","ঢ","ঞ",""],
        ["ো","ে","্","ি","ু","প","র","ক","ত","চ","ট"],
        ["ও","এ","অ","ই","উ","ফ","ৎ","খ","থ","ছ","ঠ"],
        ["","ং","ম","ন","ব","ল","স",",",".","য"],
        ["","ঁ","ণ","","","ळ","শ","ষ","।","য়"]
      )
    },

    // Tamil InScript
    ta: {
      name: "Tamil InScript",
      map: mapStrings(
        ["ௌ","ை","ா","ீ","ூ","ப","ஹ","க","த","ஜ","ட","ழ",""],
        ["ஔ","ஐ","ஆ","ஈ","ஊ","","ங","","","ஞ","","ற",""],
        ["ோ","ே","்","ி","ு","ப","ர","க","த","ச","ட"],
        ["ஓ","ஏ","அ","இ","உ","ண","ற","","","ள","ன"],
        ["ெ","ம","ம","ன","வ","ல","ஸ",",",".","ய"],
        ["எ","","ண","","","ழ","ஶ","ஷ",".",""]
      )
    },

    // Telugu InScript
    te: {
      name: "Telugu InScript",
      map: mapStrings(
        ["ౌ","ై","ా","ీ","ూ","బ","హ","గ","ద","జ","డ","़",""],
        ["ఔ","ఐ","ఆ","ఈ","ఊ","భ","ఙ","ఘ","ధ","ఝ","ఢ","ఞ",""],
        ["ో","ే","్","ి","ు","ప","ర","క","త","చ","ట"],
        ["ఓ","ఏ","అ","ఇ","ఉ","ఫ","ఱ","ఖ","థ","ఛ","ఠ"],
        ["ె","ం","మ","న","వ","ల","స",",",".","య"],
        ["ఎ","ఁ","ణ","","","ళ","శ","ష",".",""]
      )
    },

    // Gujarati InScript
    gu: {
      name: "Gujarati InScript",
      map: mapStrings(
        ["ૌ","ૈ","ા","ી","ૂ","બ","હ","ગ","દ","જ","ડ","़","ૉ"],
        ["ઔ","ઐ","આ","ઈ","ઊ","ભ","ઙ","ઘ","ધ","ઝ","ઢ","ઞ","ઑ"],
        ["ો","ે","્","િ","ુ","પ","ર","ક","ત","ચ","ટ"],
        ["ઓ","એ","અ","ઇ","ઉ","ફ","","ખ","થ","છ","ઠ"],
        ["ૅ","ં","મ","ન","વ","લ","સ",",",".","ય"],
        ["ઍ","ઁ","ણ","","","ળ","શ","ષ",".",""]
      )
    },

    // Arabic 101 (RTL)
    ar: {
      name: "Arabic 101",
      map: mapStrings(
        "ضصثقفغعهخحجد\\",
        "ًٌَُلإإ‘÷×؛<>",
        "شسيبلاتنمكط",
        "ٍِ][لأأـ،/:\"",
        "ئءؤرلاىةوزظ",
        "~ْ}{لآآ’,.؟"
      )
    },

    // Urdu Phonetic / Standard (RTL)
    ur: {
      name: "Urdu Standard",
      map: mapStrings(
        "ضصثقفغعهخحجد\\",
        "ًٌَُ؛‘÷×؛<>",
        "شسیبلاتنمکط",
        "ٍِ][پگـ،/:\"",
        "ئءؤرلایۃوزظ",
        "~ْ}{ژڈٹ’,.؟"
      )
    },

    // Persian (Farsi) (RTL)
    fa: {
      name: "Persian Standard",
      map: mapStrings(
        "ضصثقفغعهخحجچپ",
        "ًٌٍَُِّْ][}{|",
        "شسیبلاتنمکگ",
        "ؤئيإأآة»«:\"",
        "ظطزرذدئو./",
        "كٓژٰ‌ء،؛؟"
      )
    },

    // Hebrew SI-1452 (RTL)
    he: {
      name: "Hebrew SI-1452",
      map: mapStrings(
        "/'קראטוןםפ][\\",
        "QWERTYUIOP{}|",
        "שדגכעיחלךף,",
        "ASDFGHJKL:\"",
        "זסבהנמצתץ.",
        "ZXCVBNM<>?"
      )
    },

    // Russian ЙЦУКЕН
    ru: {
      name: "Russian ЙЦУКЕН",
      map: mapStrings(
        "йцукенгшщзхъ\\",
        "ЙЦУКЕНГШЩЗХЪ/",
        "фывапролджэ",
        "ФЫВАПРОЛДЖЭ",
        "ячсмитьбю.",
        "ЯЧСМИТЬБЮ,"
      )
    },

    // Ukrainian ЙЦУКЕН
    uk: {
      name: "Ukrainian ЙЦУКЕН",
      map: mapStrings(
        "йцукенгшщзхї\\",
        "ЙЦУКЕНГШЩЗХЇ/",
        "фівапролджє",
        "ФІВАПРОЛДЖЄ",
        "ячсмитьбю.",
        "ЯЧСМИТЬБЮ,"
      )
    },

    // Greek
    el: {
      name: "Greek Standard",
      map: mapStrings(
        ";ςερτυθιοπ[]\\",
        ":΅ΕΡΤΥΘΙΟΠ{}|",
        "ασδφγηξκλ΄'",
        "ΑΣΔΦΓΗΞΚΛ¨\"",
        "ζχψωβνμ,./",
        "ΖΧΨΩΒΝΜ<>?"
      )
    },

    // Korean 2-Set (Dubeolsik)
    ko: {
      name: "Korean 2-Set",
      map: mapStrings(
        "ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ[]\\",
        "ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ{}|",
        "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ;'",
        "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ:\"",
        "ㅋㅌㅊㅍㅠㅜㅡ,./",
        "ㅋㅌㅊㅍㅠㅜㅡ<>?"
      )
    },

    // Thai Kedmanee
    th: {
      name: "Thai Kedmanee",
      map: mapStrings(
        "ๆไำพะัีรนยบลฃ",
        "๐\"ฎฑธํ๊ณฯญฐ,ฅ",
        "ฟหกดเ้่าสวง",
        "ฤฆฏโฌ็๋ษศซ.",
        "ผปแอิืทมใฝ",
        "()ฉฮฺ์?ฒฬฦ"
      )
    },

    // French AZERTY
    fr: {
      name: "French AZERTY",
      map: mapStrings(
        "azertyuiop^$*",
        "AZERTYUIOP¨£µ",
        "qsdfghjklmù",
        "QSDFGHJKLM%",
        "wxcvbn,;:!",
        "WXCVBN?./§"
      )
    },

    // German QWERTZ
    de: {
      name: "German QWERTZ",
      map: mapStrings(
        "qwertzuiopü+#",
        "QWERTZUIOPÜ*'",
        "asdfghjklöä",
        "ASDFGHJKLÖÄ",
        "yxcvbnm,.-",
        "YXCVBNM;:_"
      )
    },

    // Spanish
    es: {
      name: "Spanish ISO",
      map: mapStrings(
        "qwertyuiop`+ç",
        "QWERTYUIOP^*Ç",
        "asdfghjklñ´",
        "ASDFGHJKLÑ¨",
        "zxcvbnm,.-",
        "ZXCVBNM;:_"
      )
    },

    // Portuguese
    pt: {
      name: "Portuguese",
      map: mapStrings(
        "qwertyuiop´[\\",
        "QWERTYUIOP`{|",
        "asdfghjklç~",
        "ASDFGHJKLÇ^",
        "zxcvbnm,.;",
        "ZXCVBNM<>:"
      )
    },

    // Italian
    it: {
      name: "Italian",
      map: mapStrings(
        "qwertyuiopè+ù",
        "QWERTYUIOPé*§",
        "asdfghjklòà",
        "ASDFGHJKLç°",
        "zxcvbnm,.-",
        "ZXCVBNM;:_"
      )
    },

    // Turkish Q
    tr: {
      name: "Turkish Q",
      map: mapStrings(
        "qwertyuıopğü,",
        "QWERTYUIOPĞÜ;",
        "asdfghjklşi",
        "ASDFGHJKLŞİ",
        "zxcvbnmöç.",
        "ZXCVBNMÖÇ:"
      )
    },

    // Polish Programmers
    pl: {
      name: "Polish (AltGr)",
      map: {
        KeyA: { label: "a", shift: "ą", key: "a" },
        KeyE: { label: "e", shift: "ę", key: "e" },
        KeyL: { label: "l", shift: "ł", key: "l" },
        KeyN: { label: "n", shift: "ń", key: "n" },
        KeyO: { label: "o", shift: "ó", key: "o" },
        KeyS: { label: "s", shift: "ś", key: "s" },
        KeyZ: { label: "z", shift: "ż", key: "z" },
        KeyX: { label: "x", shift: "ź", key: "x" },
        KeyC: { label: "c", shift: "ć", key: "c" }
      }
    },

    // Swedish
    sv: {
      name: "Swedish",
      map: mapStrings(
        "qwertyuiopå¨'",
        "QWERTYUIOPÅ^*",
        "asdfghjklöä",
        "ASDFGHJKLÖÄ",
        "zxcvbnm,.-",
        "ZXCVBNM;:_"
      )
    },

    // Turkish F (official Turkish competition layout)
    "tr-f": {
      name: "Turkish F",
      map: mapStrings(
        "fgğıodrnhpqwx",
        "FGĞIODRNHPQWX",
        "uieaütkmlyş",
        "UİEAÜTKMLYŞ",
        "jövcçzsb.,",
        "JÖVCÇZSB:;"
      )
    },

    // Dvorak (Ergonomic)
    dvorak: {
      name: "Dvorak (Ergonomic)",
      map: mapStrings(
        "',.pyfgcrl/=\\",
        "\"<>PYFGCRL?+|",
        "aoeuidhtns-",
        "AOEUIDHTNS_",
        ";qjkxbmwvz",
        ":QJKXBMWVZ"
      )
    },

    // Colemak (Ergonomic)
    colemak: {
      name: "Colemak (Ergonomic)",
      map: mapStrings(
        "qwfpgjluy;[]\\",
        "QWFPGJLUY:{}|",
        "arstdhneio'",
        "ARSTDHNEIO\"",
        "zxcvbkm,./",
        "ZXCVBKM<>?"
      )
    },

    // Colemak-DH (Mod-DH Ergonomic)
    "colemak-dh": {
      name: "Colemak-DH (Ergonomic)",
      map: mapStrings(
        "qwfpbjluy;[]\\",
        "QWFPBJLUY:{}|",
        "arstgmneio'",
        "ARSTGMNEIO\"",
        "zxcdvkh,./",
        "ZXCDVKH<>?"
      )
    },

    // Workman (Ergonomic)
    workman: {
      name: "Workman (Ergonomic)",
      map: mapStrings(
        "qdrwbjfup;[]\\",
        "QDRWBJFUP:{}|",
        "ashtgyneoi'",
        "ASHTGYNEOI\"",
        "zxmcvkl,./",
        "ZXMCVKL<>?"
      )
    },

    // Hindi Remington / Kruti Dev (Popular SSC/CPCT/State PSC exam layout)
    "hi-remington": {
      name: "Hindi Remington (Kruti Dev)",
      map: mapStrings(
        ["ु","ू","म","त","ज","ल","न","प","व","च","ख",",","़"],
        ["्","ः","ॅ","त्","ज्","ल्","न्","प्","व्","च्","क्ष","द्व","ॉ"],
        ["ं","े","क","ि","ह","ी","र","ा","स","य","श"],
        ["ं","ै","क्","थ","भ","ी","श्र","ा","स्","रू","श्"],
        ["्र","ग","ब","अ","इ","द","उ","ए","ण","ध"],
        ["र्","घ","ब्","ट","ठ","ड","ढ","झ","ङ","ध्"]
      )
    },

    // Vietnamese Telex hint
    vi: { name: "Vietnamese (Telex)", map: {} },
    // Chinese Pinyin / Japanese Romaji (typed phonetically on QWERTY)
    zh: { name: "Chinese (Pinyin IME)", map: {} },
    ja: { name: "Japanese (Romaji IME)", map: {} },
    id: { name: "Indonesian QWERTY", map: {} },
    sw: { name: "Swahili QWERTY", map: {} },
    nl: { name: "Dutch QWERTY", map: {} }
  };

  function getLayout(langCode) {
    return LAYOUTS[langCode] || LAYOUTS.en;
  }

  // Return full 5-row keyboard definitions for the given language code
  function getRowsForLanguage(langCode) {
    const layout = getLayout(langCode);
    const map = layout.map || {};
    return KP.DATA.KEYBOARD_ROWS.map((row) =>
      row.map((def) => {
        const override = map[def.code];
        if (!override) return def;
        return Object.assign({}, def, {
          label: override.label,
          shift: override.shift || "",
          key: override.key
        });
      })
    );
  }

  // Build dynamic character -> { code, shift, finger } lookup for the active language
  function buildCharMap(rows) {
    const charMap = {};
    rows.forEach((row) => {
      row.forEach((def) => {
        if (def.key && def.key.length > 0 && def.key !== "Control" && def.key !== "Meta" && def.key !== "Alt" && def.key !== "Fn" && def.key !== "Tab" && def.key !== "CapsLock" && def.key !== "Backspace" && def.key !== "ShiftLeft" && def.key !== "ShiftRight") {
          charMap[def.key] = { base: def.key, shift: false, code: def.code, finger: def.finger };
          if (/^[a-z]$/.test(def.key)) {
            charMap[def.key.toUpperCase()] = { base: def.key, shift: true, code: def.code, finger: def.finger };
          }
          if (def.key.length === 1 && def.key.toUpperCase() !== def.key) {
            charMap[def.key.toUpperCase()] = { base: def.key, shift: true, code: def.code, finger: def.finger };
          }
        }
        if (def.shift) {
          charMap[def.shift] = { base: def.key, shift: true, code: def.code, finger: def.finger };
        }
      });
    });
    return charMap;
  }

  function getAllLayoutOptions() {
    const groups = [
      { label: "Auto", items: [{ id: "auto", name: "Auto (Match Active Language)" }] },
      {
        label: "English & Ergonomic",
        items: ["en", "dvorak", "colemak", "colemak-dh", "workman"].map((id) => ({ id, name: LAYOUTS[id].name }))
      },
      {
        label: "European & Latin",
        items: ["fr", "de", "es", "pt", "it", "tr", "tr-f", "pl", "sv", "nl", "id", "sw", "vi"].map((id) => ({ id, name: LAYOUTS[id].name }))
      },
      {
        label: "Indian / Indic (Exam Layouts)",
        items: ["hi", "hi-remington", "mr", "bn", "ta", "te", "gu"].map((id) => ({ id, name: LAYOUTS[id].name }))
      },
      {
        label: "RTL, Cyrillic, Greek & Asian",
        items: ["ar", "ur", "fa", "he", "ru", "uk", "el", "ko", "th", "zh", "ja"].map((id) => ({ id, name: LAYOUTS[id].name }))
      }
    ];
    return groups;
  }

  // Map a physical keydown event (e.code + e.shiftKey) to the active layout's character.
  // Passes non-ASCII chars straight through so native OS keyboards/IMEs always work too!
  function mapKeyEvent(code, shiftKey, rawKey, layoutCode) {
    if (!rawKey) return rawKey;
    // If OS/IME already emitted a non-ASCII character (e.g. Hindi, Arabic, Russian, Japanese), pass it right through
    if (/[^\x20-\x7E]/.test(rawKey)) return rawKey;
    // Space always stays Space
    if (rawKey === " ") return " ";
    const layout = getLayout(layoutCode || "en");
    const override = layout && layout.map ? layout.map[code] : null;
    if (!override) return rawKey;
    if (shiftKey && override.shift) return override.shift;
    return override.key || override.label || rawKey;
  }

  const MARK_NAMES = {
    // Devanagari / Hindi / Marathi matras & signs
    "\u094d": "Halant (half)",
    "\u093e": "Aa matra",
    "\u093f": "i matra",
    "\u0940": "ee matra",
    "\u0941": "u matra",
    "\u0942": "oo matra",
    "\u0943": "ri matra",
    "\u0947": "e matra",
    "\u0948": "ai matra",
    "\u094b": "o matra",
    "\u094c": "au matra",
    "\u0949": "aw matra",
    "\u0902": "Bindu (n)",
    "\u0901": "Chandrabindu",
    "\u0903": "Visarga (:)",
    "\u093c": "Nukta",
    // Bengali
    "\u09cd": "Hasanta",
    "\u09be": "Aa kar",
    "\u09bf": "i kar",
    "\u09c0": "ee kar",
    "\u09c1": "u kar",
    "\u09c2": "oo kar",
    "\u09c7": "e kar",
    "\u09c8": "oi kar",
    "\u09cb": "o kar",
    "\u09cc": "ou kar",
    // Arabic / Urdu diacritics
    "\u064e": "Fatha",
    "\u064b": "Fathatan",
    "\u064f": "Damma",
    "\u064c": "Dammatan",
    "\u0650": "Kasra",
    "\u064d": "Kasratan",
    "\u0652": "Sukun",
    "\u0651": "Shadda"
  };

  function getMarkName(ch) {
    return MARK_NAMES[ch] || "";
  }

  const NON_LATIN_LAYOUTS = new Set([
    "hi", "hi-remington", "mr", "bn", "ta", "te", "gu",
    "ar", "ur", "fa", "he", "ru", "uk", "el", "ko", "th", "zh", "ja"
  ]);

  function detectScriptLayout(text, fallbackCode = "en") {
    const sample = String(text || "").slice(0, 160).trim();
    if (!sample) return fallbackCode || "en";
    if (/[\u0900-\u097F]/.test(sample)) {
      return fallbackCode === "mr" || fallbackCode === "hi-remington" ? fallbackCode : "hi";
    }
    if (/[\u0980-\u09FF]/.test(sample)) return "bn";
    if (/[\u0B80-\u0BFF]/.test(sample)) return "ta";
    if (/[\u0C00-\u0C7F]/.test(sample)) return "te";
    if (/[\u0A80-\u0AFF]/.test(sample)) return "gu";
    if (/[\u0600-\u06FF]/.test(sample)) return fallbackCode === "ur" || fallbackCode === "fa" ? fallbackCode : "ar";
    if (/[\u0590-\u05FF]/.test(sample)) return "he";
    if (/[\u0400-\u04FF]/.test(sample)) return fallbackCode === "uk" ? "uk" : "ru";
    if (/[\u0370-\u03FF]/.test(sample)) return "el";
    if (/[\uAC00-\uD7AF\u1100-\u11FF]/.test(sample)) return "ko";
    if (/[\u0E00-\u0E7F]/.test(sample)) return "th";
    if (/[\u3040-\u30FF]/.test(sample)) return "ja";
    if (/[\u4E00-\u9FFF]/.test(sample)) return fallbackCode === "ja" ? "ja" : "zh";
    // Text is Latin/ASCII (e.g. English quote, code, dates/$, bigrams): never overlay a non-Latin keyboard
    return NON_LATIN_LAYOUTS.has(fallbackCode) ? "en" : (fallbackCode || "en");
  }

  return {
    LAYOUTS,
    getLayout,
    getRowsForLanguage,
    buildCharMap,
    getAllLayoutOptions,
    mapKeyEvent,
    getMarkName,
    detectScriptLayout
  };
})();
