/* TypingStudio — Data Module: wordlists, quotes, paragraphs, code snippets, lessons, keyboard map, themes */
window.KP = window.KP || {};

KP.DATA = (function () {
  const WORDS_EASY = (
    "the be to of and a in that have I it for not on with he as you do at this but his by from " +
    "they we say her she or an will my one all would there their what so up out if about who get " +
    "which go me when make can like time no just him know take people into year your good some " +
    "could them see other than then now look only come its over think also back after use two how " +
    "our work first well way even new want because any these give day most us great need feel " +
    "try leave call keep let begin seem help talk turn start show hear play run move live hold " +
    "bring happen write sit stand lose pay meet set learn lead read grow open walk win offer " +
    "love stay wait send fall cut reach kill pass sell pull break pick wear plan stop end " +
    "land home hand high long small large next early young right left real true free full hard " +
    "fast slow warm cool dark light soft loud clean clear easy sure fine safe close near far " +
    "book city door eye face food girl boy house kind life line list mind name part room side " +
    "song star story table town tree water word world year air arm art bag bed box car cat dog " +
    "cup ear egg fun hat key leg map pen red sun tea top"
  ).split(/\s+/).filter(Boolean);

  const WORDS_MEDIUM = [
    ...WORDS_EASY,
    ...("system program question number during always without however another between thought " +
    "might story example paper group often important until children river carry state science " +
    "enough watch almost above mountain simple several toward against pattern center person " +
    "money serve appear road map rain rule govern pull cold notice voice unit power town fine " +
    "certain fly fall lead cry machine note wait plan figure field travel wood main special " +
    "clear tail produce fact street inch multiply nothing course stay wheel force blue object " +
    "decide surface deep moon island foot busy test record boat common gold possible plane " +
    "wonder laugh thousand ago check game shape equate miss brought heat snow tire yes distant " +
    "fill east paint language among grand ball wave drop heart present heavy dance engine " +
    "position wide sail material size vary settle speak weight general matter circle pair " +
    "include divide syllable felt perhaps pick sudden count square reason length represent " +
    "subject region energy hunt probable ride believe fraction forest window store summer " +
    "train sleep prove lone exercise wall catch mount wish sky board joy winter written wild " +
    "instrument kept glass grass edge sign visit past soft bright weather month million bear " +
    "finish happy hope flower clothe strange gone jump baby eight village meet root buy raise " +
    "solve metal whether push seven third shall held hair describe cook floor either result " +
    "burn hill safe century consider type coast copy phrase silent tall sand soil roll finger " +
    "value fight beat excite natural sense ear else quite broke case middle moment scale loud " +
    "spring observe straight consonant nation dictionary milk speed method organ section dress " +
    "cloud surprise quiet stone tiny climb cool design poor experiment bottom single stick flat " +
    "twenty skin smile crease hole trade melody trip office receive row mouth exact symbol least " +
    "trouble shout except wrote seed tone join suggest clean break lady yard rise bad blow oil " +
    "blood touch grew mix team wire cost lost brown garden equal sent choose fell fit flow fair " +
    "bank collect save control decimal gentle woman captain practice separate difficult doctor " +
    "please protect noon whose locate ring character insect caught period indicate radio spoke " +
    "atom human effect electric expect crop modern element hit student corner party supply bone " +
    "rail imagine provide agree thus capital chair danger fruit rich thick soldier process " +
    "operate guess necessary sharp wing create neighbor wash bat rather crowd corn compare poem " +
    "string bell depend meat rub tube famous dollar stream fear sight thin triangle planet hurry").split(/\s+/).filter(Boolean)
  ];

  const WORDS_HARD = [
    ...WORDS_MEDIUM.slice(80),
    ...("architecture algorithm benchmark calibration choreography configuration consciousness " +
    "contemporary contradiction correspondence cryptography deliberately denominator development " +
    "differentiate discipline efficiency equilibrium exaggeration extraordinary flexibility " +
    "foundation framework generalization hardware hierarchy hypothesis implementation independent " +
    "infrastructure innovation intelligence interface interpretation investigation journalism " +
    "jurisdiction knowledge labyrinth legislation maintenance manipulation measurement mechanism " +
    "metaphor methodology microphone microscope miniature momentum narrative navigation negotiation " +
    "neuroscience observation optimization orchestration orientation paradigm parallel parameter " +
    "parliament particular perception performance persistence perspective phenomenon philosophy " +
    "photography polymerase portfolio possibility precision prediction preference preparation " +
    "presentation preservation probability procedure productivity professionalism progression " +
    "pronunciation proportion protocol psychology publication qualification quantitative " +
    "questionnaire radiation recognition recommendation reconstruction reflection reliability " +
    "renaissance repetition repository representation requirement reservation resilience resolution " +
    "responsibility restoration restriction revolution satellite scholarship screenshot sculpture " +
    "semiconductor sensitivity sequence significance simulation sophistication specification " +
    "stability standardization statistic strategy structure subscription substantial substitution " +
    "sufficient suggestion summary supervision sustainability synchronization synthesis " +
    "technology temperature tendency terminology theoretical threshold tolerance tournament " +
    "transaction transformation transition transparency transportation tremendous turbulence " +
    "uncertainty understanding uniform unique universal unpredictable utility validation variable " +
    "variation velocity verification vibration virtual vocabulary vulnerability warehouse " +
    "waterfall wavelength wilderness wonderful workshop").split(/\s+/).filter(Boolean)
  ];

  const WORDS_EXPERT = Array.from(new Set(
    ("accommodate acknowledge acquaintance acquire algorithm ambiguous analogous anonymous " +
    "appropriate approximate archaeology arctic asymmetric auxiliary bourgeoisie bureaucracy " +
    "camouflage Caribbean catastrophe cemetery changeable chauffeur chlorophyll chromosome " +
    "colleague colonel commemorate commitment committee conscientious consensus corollary " +
    "correspondence counterfeit curriculum dachshund deceive definitely desiccate dilemma " +
    "diphthong disappoint disastrous discipline eclectic effervescent eighth embarrass " +
    "encyclopedia entrepreneur epitome equilibrium erroneous escalate exaggerate exhilarate " +
    "existence extraneous Fahrenheit fluorescent foreign forfeit gauge government grammar " +
    "guarantee harassment height hierarchy humorous hygiene hypocrisy idiosyncrasy imminent " +
    "impromptu inaccessible incidental indispensable inevitable inoculate instantaneous " +
    "irresistible jeopardize juxtaposition kaleidoscope knowledgeable labyrinth leisure liaison " +
    "lieutenant longevity luminescence maintenance maneuver marshmallow mediocre melancholy " +
    "metamorphosis millennium minuscule mischievous mnemonic mosquito myriad necessary negligible " +
    "neuroscience noticeable nuisance obedience occurrence omission onomatopoeia ophthalmology " +
    "orchestrate oscillating paradigm parallel parliament pastime perceived perseverance " +
    "phenomenon pharaoh playwright pneumonia poignant possession prairie precede prerogative " +
    "privilege pronunciation protagonist pseudonym psychology pursue questionnaire queue " +
    "quintessential raspberry receipt receive recommend reconnaissance reference repertoire " +
    "resilient restaurant rhythm ridicule sacrilege schedule scissors secretary seize sergeant " +
    "silhouette sovereignty spontaneity subtlety supersede susceptible symmetry synonymous " +
    "synesthesia temperature threshold twelfth tyranny ubiquitous unanimous unnecessary " +
    "unscrupulous vacuum vengeance vermilion vicissitude vigilant villain Wednesday weird " +
    "whimsical xerophyte xylophone yacht zealous zephyr").split(/\s+/).filter(Boolean)
  ));

  const WORD_LISTS = {
    easy: WORDS_EASY,
    medium: Array.from(new Set(WORDS_MEDIUM)),
    hard: Array.from(new Set(WORDS_HARD)),
    expert: WORDS_EXPERT
  };

  const QUOTES = [
    { text: "Simplicity is about subtracting the obvious and adding the meaningful.", author: "John Maeda", length: "short" },
    { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds", length: "short" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", length: "short" },
    { text: "First, solve the problem. Then, write the code.", author: "John Johnson", length: "short" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", length: "short" },
    { text: "Quality is not an act, it is a habit.", author: "Aristotle", length: "short" },
    { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson", length: "medium" },
    { text: "You can never understand everything. But you should push yourself to understand the system.", author: "Ryan Dahl", length: "medium" },
    { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler", length: "medium" },
    { text: "The secret of getting ahead is getting started. The secret of getting started is breaking your complex overwhelming tasks into small manageable tasks.", author: "Mark Twain", length: "medium" },
    { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier", length: "short" },
    { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant", length: "medium" },
    { text: "In the middle of difficulty lies opportunity. Keep moving forward with steady focus and calm precision.", author: "Albert Einstein (adapted)", length: "medium" },
    { text: "Details matter, it is worth waiting to get it right. Precision today creates speed tomorrow.", author: "Steve Jobs", length: "medium" },
    { text: "Good design is as little design as possible. Less, but better, because it concentrates on the essential aspects, and the products are not burdened with non-essentials.", author: "Dieter Rams", length: "long" },
    { text: "The computer was born to solve problems that did not exist before. Yet the clearest tools always stay quiet, fast, and dependable under your fingertips.", author: "Bill Gates (adapted)", length: "long" },
    { text: "Fast typing is not about hammering keys at maximum force; it is about relaxing your shoulders, keeping your wrists neutral, maintaining a steady rhythm, and trusting muscle memory to carry your hands across the home row.", author: "TypingStudio Guide", length: "long" },
    { text: "Science is a way of thinking much more than it is a body of knowledge. Every observation invites a sharper question, and every careful test brings us closer to how the world truly behaves.", author: "Carl Sagan (adapted)", length: "long" },
    { text: "Measuring programming progress by lines of code is like measuring aircraft building progress by weight. Clarity, resilience, and simplicity matter far more than sheer volume.", author: "Bill Gates (adapted)", length: "long" }
  ];

  const PARAGRAPHS = [
    {
      title: "Morning Coffee & Craft",
      text: "Early morning light slanted across the wooden desk while steam curled steadily from the ceramic mug. Before opening a single inbox, he spent ten calm minutes warming up his fingers on simple prose. Rhythm always came before speed: whenever a sentence flowed cleanly without backtracking, the words seemed to assemble themselves effortlessly."
    },
    {
      title: "The Ocean Clock",
      text: "Across every coastline on Earth, tides rise and fall on a schedule kept faithfully by gravity. Twice a day the harbor fills around weathered pilings, lifting small wooden boats into gentle motion, and twice a day it retreats to expose wet stones, tangled kelp, and smooth ribbons of sand glistening under the pale sky."
    },
    {
      title: "Building Fast Tools",
      text: "Software that responds instantly feels different in your hands. Even a delay of forty milliseconds introduces tiny friction between thought and action. When an interface stays lightweight, predictable, and free of clutter, users forget the glass screen between themselves and their work and sink straight into flow."
    },
    {
      title: "Libraries After Rain",
      text: "There is a particular silence inside old brick libraries just after an afternoon thunderstorm. Rainwater drips past tall arched windows while readers turn crisp paper pages underneath pools of amber lamplight. Every shelf holds thousands of hours of patient research distilled into clear sentences waiting to be rediscovered."
    },
    {
      title: "Precision Through Rhythm",
      text: "Musicians and touch typists share an identical training principle: slow practice builds fast reflexes. Pushing far beyond your comfort zone too early teaches your fingers to hesitate and hunt for keys. Instead, aim for ninety-seven percent accuracy, breathe evenly, keep your eyes ahead of the cursor, and let genuine speed arrive on its own."
    },
    {
      title: "Observatory Night",
      text: "Above the tree line, the mountain air turns razor thin and bitterly clear. Inside the rotating dome, astronomers verify coordinates, calibrate narrow sensors, and log faint photons that left distant galaxies millions of years ago. Patience is the quiet engine behind every discovery made beneath the winter stars."
    }
  ];

  const CODE_SNIPPETS = {
    javascript: [
      `const debounce = (fn, delay = 250) => {\n  let timer = null;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n};`,
      `function groupBy(items, getKey) {\n  return items.reduce((acc, item) => {\n    const key = getKey(item);\n    (acc[key] = acc[key] || []).push(item);\n    return acc;\n  }, {});\n}`,
      `async function fetchJson(url, options = {}) {\n  const res = await fetch(url, options);\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return await res.json();\n}`
    ],
    typescript: [
      `interface Result<T> {\n  ok: boolean;\n  data?: T;\n  error?: string;\n}\n\nexport function unwrap<T>(res: Result<T>): T {\n  if (!res.ok || res.data === undefined) {\n    throw new Error(res.error ?? "Missing value");\n  }\n  return res.data;\n}`,
      `type KeyStat = { hits: number; misses: number; totalMs: number };\n\nconst accuracy = (stat: KeyStat): number => {\n  const total = stat.hits + stat.misses;\n  return total === 0 ? 100 : Math.round((stat.hits / total) * 100);\n};`
    ],
    python: [
      `def binary_search(nums: list[int], target: int) -> int:\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1`,
      `from collections import Counter\n\ndef top_bigrams(text: str, n: int = 5) -> list[tuple[str, int]]:\n    clean = text.lower().strip()\n    pairs = [clean[i:i+2] for i in range(len(clean) - 1) if clean[i:i+2].isalpha()]\n    return Counter(pairs).most_common(n)`
    ],
    htmlcss: [
      `<article class="card" data-state="active">\n  <header class="card__head">\n    <h3>Live Speed Test</h3>\n    <span class="badge">60s</span>\n  </header>\n  <p class="card__body">Focus on rhythm first.</p>\n</article>`,
      `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n  align-items: start;\n}`
    ],
    bash: [
      `git status --short && git diff --stat\ngit checkout -b feat/typing-engine\ngit add . && git commit -m "feat: add live wpm chart"\ngit push -u origin feat/typing-engine`,
      `SELECT mode, COUNT(*) AS runs, ROUND(AVG(wpm), 1) AS avg_wpm\nFROM test_results\nWHERE accuracy >= 95\nGROUP BY mode\nORDER BY avg_wpm DESC;`
    ]
  };

  const LESSONS = [
    // Tier 1: Home Row Foundations
    {
      id: "hr-1",
      tier: "Home Row Foundations",
      title: "Index Anchors: F & J",
      desc: "Rest both index fingers on the tactile bumps. Tap gently and stay relaxed.",
      keys: "fj",
      targetWpm: 25,
      targetAcc: 95,
      text: "fff jjj fjf jfj ffj jjf fff jjj fj fj jf jf ffjj jjff fjfj jfjf fjjf jffj fff jjj"
    },
    {
      id: "hr-2",
      tier: "Home Row Foundations",
      title: "Core Four: D, F, J, K",
      desc: "Add your middle fingers on D and K without lifting index fingers far.",
      keys: "dfjk",
      targetWpm: 28,
      targetAcc: 95,
      text: "dfd jkj fjdk kdjf ddf jjk dfjk kjfd fdfd jkjk dfdf kjkj fj dk jd kf fdkj jkdf ddfk jjkd"
    },
    {
      id: "hr-3",
      tier: "Home Row Foundations",
      title: "Ring Fingers: S & L",
      desc: "Bring ring fingers online for balanced rhythm across the center row.",
      keys: "asdfjkl;",
      targetWpm: 30,
      targetAcc: 95,
      text: "asd jkl; asdf jkl; sad lad ask dad fall flask lass salad flask; add all; ask dad; sad lad;"
    },
    {
      id: "hr-4",
      tier: "Home Row Foundations",
      title: "Center Reach: G & H",
      desc: "Index fingers stretch inward to G and H then snap straight back home.",
      keys: "asdfghjkl;",
      targetWpm: 32,
      targetAcc: 95,
      text: "fg jh fghj gfhj half glad dash flash glass shall lash hash lag hag gash saga flag; had a glad flash;"
    },
    // Tier 2: Top Row Mastery
    {
      id: "tr-1",
      tier: "Top Row Mastery",
      title: "Inner Top Reach: E, R, U, I",
      desc: "Smooth upward extensions for four of the most frequent English vowels and consonants.",
      keys: "erui",
      targetWpm: 34,
      targetAcc: 95,
      text: "red rid rud fire fair sure rule true ride dear gear hear here tier pier lie die user sure fire"
    },
    {
      id: "tr-2",
      tier: "Top Row Mastery",
      title: "Outer Top Reach: Q, W, O, P",
      desc: "Train your pinkies and ring fingers cleanly upward without twisting wrists.",
      keys: "qwop",
      targetWpm: 35,
      targetAcc: 95,
      text: "pop top pot low row slow flow power tower quiet equip quote word work port pool loop soup"
    },
    {
      id: "tr-3",
      tier: "Top Row Mastery",
      title: "Center Top Stretch: T & Y",
      desc: "Reach index fingers neatly to T and Y while keeping elbows still.",
      keys: "ty",
      targetWpm: 36,
      targetAcc: 96,
      text: "try type tight theory yet yellow style pretty steady little letter party forty today history"
    },
    // Tier 3: Bottom Row Precision
    {
      id: "br-1",
      tier: "Bottom Row Precision",
      title: "Inner Bottom: V, B, N, M",
      desc: "Index fingers dip lightly downward for V, B, N, and M.",
      keys: "vbnm",
      targetWpm: 35,
      targetAcc: 95,
      text: "van ban man vim bin nim move name menu main never November river number member moment"
    },
    {
      id: "br-2",
      tier: "Bottom Row Precision",
      title: "Full Bottom: Z, X, C, Comma, Period",
      desc: "Control pinky and ring curls cleanly for Z, X, C, and sentence stops.",
      keys: "zxc,.",
      targetWpm: 35,
      targetAcc: 95,
      text: "zinc, exact, cozy. next box, crisp jazz. mix calm, focus clear. quick extra, vivid zone."
    },
    // Tier 4: Numbers & Symbols
    {
      id: "ns-1",
      tier: "Numbers & Symbols",
      title: "Number Row Sprint",
      desc: "Practice long upward reaches to digits 0-9 while keeping eyes on the screen.",
      keys: "1234567890",
      targetWpm: 30,
      targetAcc: 95,
      text: "19 28 37 46 50 102 204 385 491 560 718 829 930 2026 14:30 98.5% 42-17 100 3.14 8080"
    },
    {
      id: "ns-2",
      tier: "Numbers & Symbols",
      title: "Punctuation & Quotes",
      desc: "Master commas, colons, apostrophes, question marks, and quotation pairs.",
      keys: ".,?!'\":;-",
      targetWpm: 34,
      targetAcc: 95,
      text: "Wait: isn't it faster to type cleanly? \"Yes,\" she said; \"rhythm beats haste every day!\""
    },
    {
      id: "ns-3",
      tier: "Numbers & Symbols",
      title: "Code Brackets & Operators",
      desc: "Essential developer symbols: parentheses, braces, brackets, arrows, and logic ops.",
      keys: "()[]{}<>=+-*/!&|",
      targetWpm: 28,
      targetAcc: 94,
      text: "const fn = (a, b) => ({ sum: a + b, ok: a >= 0 && b !== null }); arr[i] = map.get(id) || 0;"
    },
    // Tier 5: Bigrams & Fluency
    {
      id: "bf-1",
      tier: "Bigrams & Flow",
      title: "High-Frequency Bigrams",
      desc: "Drill the most common two-letter combinations in English for effortless velocity.",
      keys: "th he in er an re on at",
      targetWpm: 45,
      targetAcc: 96,
      text: "the then there their other another here hear inner enter rather theater weather pattern"
    },
    {
      id: "bf-2",
      tier: "Bigrams & Flow",
      title: "Trigrams & Suffixes",
      desc: "Automate -ing, -tion, -ment, -ness, and -able endings as single fluid bursts.",
      keys: "ing tion ment ness",
      targetWpm: 48,
      targetAcc: 96,
      text: "typing learning flowing creation motion attention movement moment kindness stillness capable stable"
    },
    {
      id: "bf-3",
      tier: "Bigrams & Flow",
      title: "Shift Key Alternation",
      desc: "Always press Shift with the opposite hand for clean capitalization rhythm.",
      keys: "Shift",
      targetWpm: 42,
      targetAcc: 96,
      text: "Alice met Bob in Tokyo on Monday. Paris, London, Berlin, and New York share bright mornings."
    },
    // Tier 6: Code & CLI Mastery
    {
      id: "cc-1",
      tier: "Code & CLI Mastery",
      title: "Shell & Git Commands",
      desc: "Build speed on real command-line flags, slashes, pipes, and hyphens.",
      keys: "-_/.|",
      targetWpm: 38,
      targetAcc: 95,
      text: "git status -sb; git log --oneline -n 5 | grep feat; npm run build -- --base=./"
    },
    {
      id: "cc-2",
      tier: "Code & CLI Mastery",
      title: "JavaScript Expressions",
      desc: "Fluid arrow functions, destructuring, template literals, and array chaining.",
      keys: "{}=>`$",
      targetWpm: 35,
      targetAcc: 95,
      text: "const top = scores.filter((s) => s.acc >= 95).map(({ wpm }) => wpm).sort((a, b) => b - a);"
    }
  ];

  const KEYBOARD_ROWS = [
    [
      { label: "`", shift: "~", code: "Backquote", key: "`", finger: "lp" },
      { label: "1", shift: "!", code: "Digit1", key: "1", finger: "lp" },
      { label: "2", shift: "@", code: "Digit2", key: "2", finger: "lr" },
      { label: "3", shift: "#", code: "Digit3", key: "3", finger: "lm" },
      { label: "4", shift: "$", code: "Digit4", key: "4", finger: "li" },
      { label: "5", shift: "%", code: "Digit5", key: "5", finger: "li" },
      { label: "6", shift: "^", code: "Digit6", key: "6", finger: "ri" },
      { label: "7", shift: "&", code: "Digit7", key: "7", finger: "ri" },
      { label: "8", shift: "*", code: "Digit8", key: "8", finger: "rm" },
      { label: "9", shift: "(", code: "Digit9", key: "9", finger: "rr" },
      { label: "0", shift: ")", code: "Digit0", key: "0", finger: "rp" },
      { label: "-", shift: "_", code: "Minus", key: "-", finger: "rp" },
      { label: "=", shift: "+", code: "Equal", key: "=", finger: "rp" },
      { label: "⌫", code: "Backspace", key: "Backspace", width: 1.85, mod: true, finger: "rp" }
    ],
    [
      { label: "Tab", code: "Tab", key: "Tab", width: 1.45, mod: true, finger: "lp" },
      { label: "Q", code: "KeyQ", key: "q", finger: "lp" },
      { label: "W", code: "KeyW", key: "w", finger: "lr" },
      { label: "E", code: "KeyE", key: "e", finger: "lm" },
      { label: "R", code: "KeyR", key: "r", finger: "li" },
      { label: "T", code: "KeyT", key: "t", finger: "li" },
      { label: "Y", code: "KeyY", key: "y", finger: "ri" },
      { label: "U", code: "KeyU", key: "u", finger: "ri" },
      { label: "I", code: "KeyI", key: "i", finger: "rm" },
      { label: "O", code: "KeyO", key: "o", finger: "rr" },
      { label: "P", code: "KeyP", key: "p", finger: "rp" },
      { label: "[", shift: "{", code: "BracketLeft", key: "[", finger: "rp" },
      { label: "]", shift: "}", code: "BracketRight", key: "]", finger: "rp" },
      { label: "\\", shift: "|", code: "Backslash", key: "\\", width: 1.4, finger: "rp" }
    ],
    [
      { label: "Caps", code: "CapsLock", key: "CapsLock", width: 1.75, mod: true, finger: "lp" },
      { label: "A", code: "KeyA", key: "a", finger: "lp" },
      { label: "S", code: "KeyS", key: "s", finger: "lr" },
      { label: "D", code: "KeyD", key: "d", finger: "lm" },
      { label: "F", code: "KeyF", key: "f", finger: "li", bump: true },
      { label: "G", code: "KeyG", key: "g", finger: "li" },
      { label: "H", code: "KeyH", key: "h", finger: "ri" },
      { label: "J", code: "KeyJ", key: "j", finger: "ri", bump: true },
      { label: "K", code: "KeyK", key: "k", finger: "rm" },
      { label: "L", code: "KeyL", key: "l", finger: "rr" },
      { label: ";", shift: ":", code: "Semicolon", key: ";", finger: "rp" },
      { label: "'", shift: "\"", code: "Quote", key: "'", finger: "rp" },
      { label: "Enter", code: "Enter", key: "\n", width: 2.1, mod: true, finger: "rp" }
    ],
    [
      { label: "Shift", code: "ShiftLeft", key: "ShiftLeft", width: 2.25, mod: true, finger: "lp" },
      { label: "Z", code: "KeyZ", key: "z", finger: "lp" },
      { label: "X", code: "KeyX", key: "x", finger: "lr" },
      { label: "C", code: "KeyC", key: "c", finger: "lm" },
      { label: "V", code: "KeyV", key: "v", finger: "li" },
      { label: "B", code: "KeyB", key: "b", finger: "li" },
      { label: "N", code: "KeyN", key: "n", finger: "ri" },
      { label: "M", code: "KeyM", key: "m", finger: "ri" },
      { label: ",", shift: "<", code: "Comma", key: ",", finger: "rm" },
      { label: ".", shift: ">", code: "Period", key: ".", finger: "rr" },
      { label: "/", shift: "?", code: "Slash", key: "/", finger: "rp" },
      { label: "Shift", code: "ShiftRight", key: "ShiftRight", width: 2.6, mod: true, finger: "rp" }
    ],
    [
      { label: "Ctrl", code: "ControlLeft", key: "Control", width: 1.35, mod: true, finger: "lp" },
      { label: "Meta", code: "MetaLeft", key: "Meta", width: 1.15, mod: true, finger: "th" },
      { label: "Alt", code: "AltLeft", key: "Alt", width: 1.25, mod: true, finger: "th" },
      { label: "Space", code: "Space", key: " ", width: 6.2, finger: "th" },
      { label: "Alt", code: "AltRight", key: "Alt", width: 1.25, mod: true, finger: "th" },
      { label: "Fn", code: "Fn", key: "Fn", width: 1.15, mod: true, finger: "rp" },
      { label: "Ctrl", code: "ControlRight", key: "Control", width: 1.35, mod: true, finger: "rp" }
    ]
  ];

  const FINGER_NAMES = {
    lp: "Left Pinky",
    lr: "Left Ring",
    lm: "Left Middle",
    li: "Left Index",
    ri: "Right Index",
    rm: "Right Middle",
    rr: "Right Ring",
    rp: "Right Pinky",
    th: "Thumb"
  };

  const THEMES = [
    { id: "midnight", name: "Midnight Slate", swatches: ["#0f131b", "#181f2c", "#f59e0b", "#e2e8f0"] },
    { id: "dracula", name: "Dracula", swatches: ["#282a36", "#343746", "#bd93f9", "#f8f8f2"] },
    { id: "tokyo", name: "Tokyo Night", swatches: ["#1a1b26", "#24283b", "#7aa2f7", "#c0caf5"] },
    { id: "catppuccin", name: "Catppuccin Mocha", swatches: ["#1e1e2e", "#2a2a3d", "#f5c2e7", "#cdd6f4"] },
    { id: "monokai", name: "Monokai Pro", swatches: ["#272822", "#34352e", "#a6e22e", "#f8f8f2"] },
    { id: "nord", name: "Nord Frost", swatches: ["#2e3440", "#3b4252", "#88c0d0", "#eceff4"] },
    { id: "paper", name: "Paper Light", swatches: ["#f6f3ee", "#ece6dc", "#d97706", "#1f242d"] },
    { id: "forest", name: "Forest Terminal", swatches: ["#111c17", "#1a2b23", "#4ade80", "#e2f5ea"] },
    { id: "sunset", name: "Sunset Synth", swatches: ["#1c1326", "#2a1b38", "#fb7185", "#fae8ff"] },
    { id: "contrast", name: "High Contrast", swatches: ["#000000", "#111111", "#facc15", "#ffffff"] }
  ];

  const PUNCT_ENDINGS = [".", ".", ".", ",", ",", "!", "?", ";", ":"];
  const SYMBOLS_POOL = ["@", "#", "$", "%", "&", "*", "(", ")", "-", "_", "+", "=", "/", ":"];

  const CHAR_TO_KEY_INFO = {};
  KEYBOARD_ROWS.forEach((row) => {
    row.forEach((def) => {
      if (def.key && def.key.length === 1) {
        CHAR_TO_KEY_INFO[def.key] = { base: def.key, shift: false, code: def.code, finger: def.finger };
        if (/[a-z]/.test(def.key)) {
          CHAR_TO_KEY_INFO[def.key.toUpperCase()] = { base: def.key, shift: true, code: def.code, finger: def.finger };
        }
      }
      if (def.shift) {
        CHAR_TO_KEY_INFO[def.shift] = { base: def.key, shift: true, code: def.code, finger: def.finger };
      }
    });
  });

  return {
    WORD_LISTS,
    QUOTES,
    PARAGRAPHS,
    CODE_SNIPPETS,
    LESSONS,
    KEYBOARD_ROWS,
    FINGER_NAMES,
    THEMES,
    PUNCT_ENDINGS,
    SYMBOLS_POOL,
    CHAR_TO_KEY_INFO
  };
})();
