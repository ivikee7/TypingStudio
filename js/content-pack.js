/* TypingStudio — Expanded Typing Content Pack (words, quotes, prose paragraphs, code snippets) */
window.KP = window.KP || {};

(function () {
  if (!KP.DATA) return;

  const extraMedium = (
    "ability absence academy account achieve acquire action active actual adapt adjust " +
    "advance advice affect afford agency agenda agree ahead airport alarm album alert " +
    "alive allow almost alone along alter amazing amount analysis ancient anger angle " +
    "animal annual answer anxious anyone anyway appeal apply approach approval argue " +
    "arise arrange arrest arrive article artist aside aspect assert assess asset assist " +
    "assume assure athlete attach attack attempt attend attitude attract auction author " +
    "avenue average avoid awake award aware awesome awful balance balcony bamboo banana " +
    "barrier basket battery beauty become bedroom before behave behind belief belong " +
    "benefit besides better beyond bicycle billion blanket border borrow bottle bounce " +
    "branch brand brave breath breeze bridge brief bright brilliant broaden broken budget " +
    "buffer builder bullet bundle burden butter button cabin cable calendar calm camera " +
    "campus cancel candle canyon canvas capable capital carbon career carpet carrot castle " +
    "casual catalog caution ceiling cell central ceramic cereal chain chair chalk chance " +
    "chapter charge charity charm chart chase cheap cheese cherry chicken choice chorus " +
    "chrome chronic chunk cinema citizen citrus civil claim clarify classic clause client " +
    "climate clinic clock closet clover cluster coach coastal coffee cohort collar column " +
    "combat combine comedy comfort comic command comment commit common compact company " +
    "compass compel compete compile complex comply compose concept concern concert concise " +
    "confirm connect consent consist console contact contain content contest context control " +
    "convert cookie copper copy corner correct cotton council counter county couple courage " +
    "course cousin cover craft crash cream create credit creek cricket crisis crisp critic"
  ).split(/\s+/).filter(Boolean);

  const extraHard = (
    "abbreviation acceleration accountability acknowledgment acquisition adaptation " +
    "administration adversarial aesthetic algorithmic ambiguity amplification analytical " +
    "anticipation applicability apprenticeship articulation aspiration assimilation " +
    "authenticity authorization automation availability bandwidth benchmark brainstorming " +
    "breakthrough bureaucracy calculation capability categorization certification " +
    "circumstance clarification classification cognitive collaboration commercialization " +
    "commitment communication compatibility compensation competence compilation complexity " +
    "comprehension compromise computation concentration conceptualization concurrence " +
    "confidentiality confirmation conflict congestion connectivity conscientiousness " +
    "conservation consideration consistency consolidation constellation constitution " +
    "consultation consumption contamination continuity contribution convergence " +
    "coordination correlation credibility creativity curiosity customization decentralization " +
    "declaration decomposition dedication default deficiency definition delegation " +
    "deliberation demonstration deployment depreciation derivation description " +
    "designation determination diagnostic differentiation digitalization dimension " +
    "dissemination diversification documentation durability ecosystem effectiveness " +
    "elaboration elasticity electrification elimination emancipation embodiment " +
    "emergence emphasis empirical empowerment encapsulation encouragement endorsement"
  ).split(/\s+/).filter(Boolean);

  KP.DATA.WORD_LISTS.medium = Array.from(new Set([...KP.DATA.WORD_LISTS.medium, ...extraMedium]));
  KP.DATA.WORD_LISTS.hard = Array.from(new Set([...KP.DATA.WORD_LISTS.hard, ...extraHard]));

  KP.DATA.QUOTES.push(
    { text: "Clarity precedes mastery.", author: "Robin Sharma", length: "short" },
    { text: "Small daily improvements over time lead to stunning results.", author: "Robin Sharma", length: "short" },
    { text: "Make it work, make it right, make it fast.", author: "Kent Beck", length: "short" },
    { text: "Energy flows where attention goes.", author: "Tony Robbins", length: "short" },
    { text: "Action cures fear and hesitation.", author: "David J. Schwartz", length: "short" },
    { text: "Done is better than perfect when learning a new skill.", author: "Sheryl Sandberg (adapted)", length: "short" },
    { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln (attrib.)", length: "medium" },
    { text: "The best time to plant a tree was twenty years ago. The second best time is now.", author: "Chinese Proverb", length: "medium" },
    { text: "Knowing is not enough; we must apply. Willing is not enough; we must do.", author: "Bruce Lee", length: "medium" },
    { text: "A journey of a thousand miles begins with a single deliberate step.", author: "Lao Tzu", length: "medium" },
    { text: "To write well is to think clearly. Every sentence you refine sharpens the mind behind it.", author: "TypingStudio Guide", length: "medium" },
    { text: "Creativity is intelligence having fun while exploring unfamiliar connections.", author: "Albert Einstein (adapted)", length: "medium" },
    { text: "Amateurs wait for inspiration to strike before they begin. Professionals keep a steady schedule, show up even when energy feels low, and trust consistent effort to carry them forward.", author: "Steven Pressfield (adapted)", length: "long" },
    { text: "Technology works best when it stays out of your way and amplifies human focus, judgment, and precision rather than competing endlessly for your attention.", author: "TypingStudio Guide", length: "long" },
    { text: "Real confidence is not the absence of mistakes; it is the calm conviction that you can notice an error, adapt quickly, and continue without losing your rhythm.", author: "TypingStudio Guide", length: "long" },
    { text: "Never underestimate the compound effect of reading ten thoughtful pages, practicing ten calm minutes, and staying consistent every single morning.", author: "TypingStudio Guide", length: "long" }
  );

  KP.DATA.PARAGRAPHS.push(
    {
      title: "The Power of Micro-Habits",
      text: "Most ambitious goals collapse not because people lack motivation, but because their starting plan is too heavy to survive a busy Tuesday. Shrinking a habit to five honest minutes removes friction completely. Once you sit down, open the page, and type the first calm sentence, momentum quietly takes care of the rest."
    },
    {
      title: "Designing Calm Software",
      text: "Great interfaces respect human attention. Instead of flashing banners and competing alerts, they present one unmistakable next action, respond in under a heartbeat, and let users develop effortless fluency through clean keyboard shortcuts and predictable layouts."
    },
    {
      title: "How Maps Changed Exploration",
      text: "Before satellite imagery and digital navigation, cartographers stitched together sailors' logs, star sightings, and coastal sketches to chart unknown oceans. Every line carried a human story of risk and curiosity, reminding us that accurate knowledge always improves through patient observation and revision."
    },
    {
      title: "Sunrise Over the Valley",
      text: "Mist hovered lazily above the winding river as the first gold rim of sunlight crossed the distant ridge. Birds traded short musical calls across cedar branches while cyclists coasted silently down the winding lane toward the waking village bakery."
    },
    {
      title: "Why Sleep Unlocks Skill",
      text: "Practice during the day sketches fresh pathways across the brain, yet real consolidation happens quietly while you sleep. Musicians, athletes, and touch typists routinely notice that a tricky pattern that felt clunky on Tuesday morning clicks smoothly into muscle memory by Wednesday afternoon."
    },
    {
      title: "Speed Through Calm Rhythm",
      text: "Top typists rarely look rushed. Their shoulders stay dropped, their fingers glide barely above the keycaps, and their eyes read two words ahead of the cursor. Smooth pacing eliminates hesitation and builds faster net speed than frantic bursts."
    }
  );

  KP.DATA.CODE_SNIPPETS.javascript.push(
    `const chunk = (arr, size) =>\n  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>\n    arr.slice(i * size, i * size + size)\n  );`,
    `const retry = async (fn, tries = 3) => {\n  for (let i = 0; i < tries; i++) {\n    try { return await fn(); }\n    catch (err) { if (i === tries - 1) throw err; }\n  }\n};`
  );
  KP.DATA.CODE_SNIPPETS.typescript.push(
    `export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {\n  const out = {} as Pick<T, K>;\n  for (const k of keys) out[k] = obj[k];\n  return out;\n}`
  );
  KP.DATA.CODE_SNIPPETS.python.push(
    `def flatten(nested: list) -> list:\n    out = []\n    for item in nested:\n        if isinstance(item, list):\n            out.extend(flatten(item))\n        else:\n            out.append(item)\n    return out`,
    `squares = {n: n * n for n in range(1, 11) if n % 2 == 0}\nprint(sorted(squares.items()))`
  );
  KP.DATA.CODE_SNIPPETS.htmlcss.push(
    `.pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  padding: 0.35rem 0.85rem;\n  border-radius: 999px;\n}`,
    `<nav aria-label="Main">\n  <a href="./index.html">Home</a>\n  <a href="./docs.html">Guide</a>\n</nav>`
  );
  KP.DATA.CODE_SNIPPETS.bash.push(
    `find ./src -name "*.ts" -type f | xargs wc -l | sort -n | tail -n 10`,
    `WITH ranked AS (\n  SELECT user_id, wpm, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY wpm DESC) AS rn\n  FROM sessions\n)\nSELECT user_id, wpm FROM ranked WHERE rn = 1;`
  );
})();
