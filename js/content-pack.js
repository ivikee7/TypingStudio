/* KeyPulse — Massive Offline Content Expansion Pack (merges seamlessly into KP.DATA & KP.ENGLISH_DATA) */
window.KP = window.KP || {};

(function () {
  /* ==================== EXTRA TYPING CONTENT ==================== */
  if (KP.DATA) {
    // Extra high-value words per tier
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
      { text: "To write well is to think clearly. Every sentence you refine sharpens the mind behind it.", author: "KeyPulse Guide", length: "medium" },
      { text: "Creativity is intelligence having fun while exploring unfamiliar connections.", author: "Albert Einstein (adapted)", length: "medium" },
      { text: "Fluency in any language is built in quiet daily moments: listening with curiosity, speaking without fear, writing with honesty, and correcting mistakes gently.", author: "KeyPulse Guide", length: "long" },
      { text: "Amateurs wait for inspiration to strike before they begin. Professionals keep a steady schedule, show up even when energy feels low, and trust consistent effort to carry them forward.", author: "Steven Pressfield (adapted)", length: "long" },
      { text: "Technology works best when it stays out of your way and amplifies human focus, judgment, and kindness rather than competing endlessly for your attention.", author: "KeyPulse Guide", length: "long" },
      { text: "Real confidence is not the absence of mistakes; it is the calm conviction that you can notice an error, adapt quickly, and continue without losing your rhythm.", author: "KeyPulse Guide", length: "long" },
      { text: "Never underestimate the compound effect of reading ten thoughtful pages, writing one honest paragraph, and practicing ten calm minutes every single morning.", author: "KeyPulse Guide", length: "long" },
      { text: "Before you speak, let your words pass through three gates: Is it true? Is it necessary? Is it kind? Clear communication starts with quiet respect for the listener.", author: "Sufi Proverb (adapted)", length: "long" }
    );

    KP.DATA.PARAGRAPHS.push(
      {
        title: "The Power of Micro-Habits",
        text: "Most ambitious goals collapse not because people lack motivation, but because their starting plan is too heavy to survive a busy Tuesday. Shrinking a habit to five honest minutes removes friction completely. Once you sit down, open the page, and type the first calm sentence, momentum quietly takes care of the rest."
      },
      {
        title: "Listening as a Superpower",
        text: "In fast conversations, most people spend half their energy rehearsing what they plan to say next instead of hearing the person across the table. Truly attentive listeners catch subtle hesitation, ask sharper follow-up questions, and earn deep trust without needing to dominate the room."
      },
      {
        title: "How Maps Changed Exploration",
        text: "Before satellite imagery and digital navigation, cartographers stitched together sailors' logs, star sightings, and coastal sketches to chart unknown oceans. Every line carried a human story of risk and curiosity, reminding us that accurate knowledge always improves through patient observation and revision."
      },
      {
        title: "Designing Calm Software",
        text: "Great interfaces respect human attention. Instead of flashing banners and competing alerts, they present one unmistakable next action, respond in under a heartbeat, and let users develop effortless fluency through clean keyboard shortcuts and predictable layouts."
      },
      {
        title: "Sunrise Over the Valley",
        text: "Mist hovered lazily above the winding river as the first gold rim of sunlight crossed the distant ridge. Birds traded short musical calls across cedar branches while cyclists coasted silently down the winding lane toward the waking village bakery."
      },
      {
        title: "Why Sleep Unlocks Skill",
        text: "Practice during the day sketches fresh pathways across the brain, yet real consolidation happens quietly while you sleep. Musicians, athletes, and touch typists routinely notice that a tricky pattern that felt clunky on Tuesday morning clicks smoothly into muscle memory by Wednesday afternoon."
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
  }

  /* ==================== EXTRA ENGLISH FLUENCY CONTENT ==================== */
  if (KP.ENGLISH_DATA) {
    KP.ENGLISH_DATA.GRAMMAR_QUESTIONS.push(
      { id: "g27", topic: "Tenses", level: "B2", q: "This time next Friday, we ___ across the Mediterranean.", options: ["fly", "will fly", "will be flying", "have flown"], answer: 2, explain: "Use future continuous ('will be flying') for an action in progress at a specific future moment.", full: "This time next Friday, we will be flying across the Mediterranean." },
      { id: "g28", topic: "Tenses", level: "B1", q: "She ___ English since she was nine years old.", options: ["studies", "studied", "has been studying", "is studying"], answer: 2, explain: "Present perfect continuous connects a past start point ('since...') directly to the present.", full: "She has been studying English since she was nine years old." },
      { id: "g29", topic: "Tenses", level: "C1", q: "Scarcely ___ the announcement appeared when shares climbed sharply.", options: ["had", "has", "did", "was"], answer: 0, explain: "'Scarcely' at sentence start triggers inversion with past perfect: 'Scarcely had ... when ...'.", full: "Scarcely had the announcement appeared when shares climbed sharply." },
      { id: "g30", topic: "Articles", level: "B1", q: "My sister plays ___ violin in a youth orchestra.", options: ["a", "an", "the", "no article"], answer: 2, explain: "Use 'the' before musical instruments when speaking generally about playing them.", full: "My sister plays the violin in a youth orchestra." },
      { id: "g31", topic: "Articles", level: "B2", q: "We spent two weeks hiking near ___ Alps last August.", options: ["a", "an", "the", "no article"], answer: 2, explain: "Mountain ranges always take the definite article 'the'.", full: "We spent two weeks hiking near the Alps last August." },
      { id: "g32", topic: "Articles", level: "B2", q: "That was ___ unique opportunity to meet the founder.", options: ["a", "an", "the", "no article"], answer: 0, explain: "'Unique' starts with a /j/ ('yoo') consonant sound, so use 'a'.", full: "That was a unique opportunity to meet the founder." },
      { id: "g33", topic: "Prepositions", level: "B1", q: "Are you responsible ___ managing the release schedule?", options: ["to", "of", "for", "with"], answer: 2, explain: "The standard collocation is 'responsible for + noun/gerund'.", full: "Are you responsible for managing the release schedule?" },
      { id: "g34", topic: "Prepositions", level: "B2", q: "She apologized ___ arriving ten minutes late to the workshop.", options: ["for", "about", "of", "with"], answer: 0, explain: "Use 'apologize for + -ing/noun' (and 'apologize to + person').", full: "She apologized for arriving ten minutes late to the workshop." },
      { id: "g35", topic: "Prepositions", level: "B2", q: "His explanation differs sharply ___ what the data shows.", options: ["than", "with", "from", "against"], answer: 2, explain: "In standard formal English, 'differ from' is preferred.", full: "His explanation differs sharply from what the data shows." },
      { id: "g36", topic: "Prepositions", level: "C1", q: "The policy is aimed ___ reducing unnecessary paperwork.", options: ["to", "at", "for", "on"], answer: 1, explain: "'Aimed at + gerund' expresses the intended purpose.", full: "The policy is aimed at reducing unnecessary paperwork." },
      { id: "g37", topic: "Agreement", level: "B2", q: "Each of the participants ___ given a printed workbook.", options: ["were", "was", "are", "have been"], answer: 1, explain: "'Each' is always singular, so pair it with 'was'.", full: "Each of the participants was given a printed workbook." },
      { id: "g38", topic: "Agreement", level: "B2", q: "Mathematics ___ easier once you visualize the core patterns.", options: ["become", "becomes", "are becoming", "were"], answer: 1, explain: "Subject names ending in -s ('mathematics', 'physics', 'economics') are singular.", full: "Mathematics becomes easier once you visualize the core patterns." },
      { id: "g39", topic: "Agreement", level: "C1", q: "The CEO, along with two board members, ___ attending the summit.", options: ["are", "were", "is", "have been"], answer: 2, explain: "Phrases like 'along with' or 'as well as' do not make a singular subject plural.", full: "The CEO, along with two board members, is attending the summit." },
      { id: "g40", topic: "Conditionals", level: "B2", q: "If I were you, I ___ the proposal before sending it.", options: ["will double-check", "would double-check", "double-checked", "had checked"], answer: 1, explain: "Second conditional advice uses 'If I were you, I would + base verb'.", full: "If I were you, I would double-check the proposal before sending it." },
      { id: "g41", topic: "Conditionals", level: "C1", q: "___ it not been for your quick thinking, the file would be lost.", options: ["If", "Had", "Were", "Should"], answer: 1, explain: "Formal inverted third conditional drops 'if' and starts with 'Had'.", full: "Had it not been for your quick thinking, the file would be lost." },
      { id: "g42", topic: "Conditionals", level: "B2", q: "I wish I ___ spoken more slowly during the keynote.", options: ["have", "had", "would", "did"], answer: 1, explain: "Express regret about the past using 'wish + past perfect' ('had spoken').", full: "I wish I had spoken more slowly during the keynote." },
      { id: "g43", topic: "Passive & Modals", level: "B2", q: "You ___ submit the form until next Wednesday; there's no rush.", options: ["mustn't", "don't have to", "can't", "shouldn't"], answer: 1, explain: "'Don't have to' means no obligation; 'mustn't' means forbidden.", full: "You don't have to submit the form until next Wednesday; there's no rush." },
      { id: "g44", topic: "Passive & Modals", level: "B2", q: "By the end of the day, all tickets ___ resolved.", options: ["will have been", "will resolve", "have resolved", "are resolving"], answer: 0, explain: "Future perfect passive ('will have been resolved') fits actions completed before a future point.", full: "By the end of the day, all tickets will have been resolved." },
      { id: "g45", topic: "Passive & Modals", level: "B1", q: "She must ___ exhausted after traveling for twenty hours.", options: ["is", "be", "to be", "being"], answer: 1, explain: "Modal verbs ('must', 'might', 'should') are followed directly by the bare infinitive ('be').", full: "She must be exhausted after traveling for twenty hours." },
      { id: "g46", topic: "Confusables", level: "B1", q: "Please ___ the keys on the kitchen counter before leaving.", options: ["lie", "lay", "laid", "lying"], answer: 1, explain: "'Lay' takes a direct object ('lay the keys'). 'Lie' means to recline.", full: "Please lay the keys on the kitchen counter before leaving." },
      { id: "g47", topic: "Confusables", level: "B2", q: "Her presentation was ___ organized and easy to follow.", options: ["complement", "compliment", "completely", "complete"], answer: 2, explain: "Use the adverb 'completely' to modify the adjective 'organized'.", full: "Her presentation was completely organized and easy to follow." },
      { id: "g48", topic: "Confusables", level: "B2", q: "The team chose to ___ the older library with a faster alternative.", options: ["complement", "compliment", "adapt", "adopt"], answer: 0, explain: "'Complement' means to enhance or pair well with; 'compliment' means to praise.", full: "The team chose to complement the older library with a faster alternative." },
      { id: "g49", topic: "Confusables", level: "B1", q: "I'm not sure ___ laptop is charging near the window.", options: ["who's", "whose", "whom", "which's"], answer: 1, explain: "'Whose' shows possession. 'Who's' is short for 'who is' or 'who has'.", full: "I'm not sure whose laptop is charging near the window." },
      { id: "g50", topic: "Confusables", level: "B2", q: "She managed to ___ the team's morale during the crunch.", options: ["rise", "raise", "arose", "risen"], answer: 1, explain: "'Raise' is transitive and takes an object ('raise morale'). 'Rise' has no object.", full: "She managed to raise the team's morale during the crunch." }
    );

    KP.ENGLISH_DATA.ERROR_FIX_ITEMS.push(
      { wrong: "He works in this company since five years.", right: "He has worked in this company for five years.", hint: "Use present perfect + 'for' for duration up to now." },
      { wrong: "Can you explain me how this feature works?", right: "Can you explain to me how this feature works?", hint: "Always say 'explain to + person'." },
      { wrong: "I am very interesting in learning spoken English.", right: "I am very interested in learning spoken English.", hint: "Use '-ed' for how a person feels, '-ing' for what causes the feeling." },
      { wrong: "The informations you shared were very helpful.", right: "The information you shared was very helpful.", hint: "'Information' is uncountable — singular with 'was'." },
      { wrong: "If I will see her tomorrow, I will share the notes.", right: "If I see her tomorrow, I will share the notes.", hint: "First conditional uses present simple after 'if', not 'will'." },
      { wrong: "He speaks English very fluent and clear.", right: "He speaks English very fluently and clearly.", hint: "Use adverbs ('fluently', 'clearly') to modify the verb 'speaks'." },
      { wrong: "I didn't knew about the schedule change.", right: "I didn't know about the schedule change.", hint: "After 'didn't', always use the base form of the verb ('know')." },
      { wrong: "She suggested to take a short break.", right: "She suggested taking a short break.", hint: "'Suggest' takes a gerund (-ing) or a 'that' clause, not 'to + verb'." },
      { wrong: "Between you and I, this approach is simpler.", right: "Between you and me, this approach is simpler.", hint: "After prepositions like 'between', use the object pronoun 'me'." },
      { wrong: "There is too many tabs open in my browser.", right: "There are too many tabs open in my browser.", hint: "Plural noun 'tabs' requires 'There are'." }
    );

    KP.ENGLISH_DATA.VOCAB_DECK.push(
      { id: "v17", word: "versatile", ipa: "/ˈvɜːrsətl/", pos: "adjective", level: "B2", meaning: "Able to adapt or be used for many different functions.", spoken: "A versatile writer can shift smoothly from emails to essays.", written: "Python remains a remarkably versatile language across domains.", synonyms: ["adaptable", "flexible", "multipurpose"] },
      { id: "v18", word: "coherent", ipa: "/koʊˈhɪrənt/", pos: "adjective", level: "C1", meaning: "Logical, consistent, and clearly connected as a whole.", spoken: "Once you outline first, your talk feels much more coherent.", written: "The paper delivers a coherent argument backed by primary data.", synonyms: ["logical", "structured", "clear"] },
      { id: "v19", word: "lucid", ipa: "/ˈluːsɪd/", pos: "adjective", level: "C1", meaning: "Expressed clearly and effortlessly easy to understand.", spoken: "Her explanation of taxes was surprisingly lucid.", written: "The textbook offers a lucid introduction to probability.", synonyms: ["crystal-clear", "intelligible", "transparent"] },
      { id: "v20", word: "tenacious", ipa: "/təˈneɪʃəs/", pos: "adjective", level: "C1", meaning: "Holding firmly to a goal; persistent despite obstacles.", spoken: "Stay tenacious when debugging — the breakthrough is usually close.", written: "Tenacious research uncovered the root cause within days.", synonyms: ["persistent", "determined", "resolute"] },
      { id: "v21", word: "candid", ipa: "/ˈkændɪd/", pos: "adjective", level: "C1", meaning: "Truthful, straightforward, and frank in expression.", spoken: "I really appreciate your candid feedback on my pitch.", written: "A candid retrospective helps teams prevent repeat mistakes.", synonyms: ["frank", "honest", "direct"] },
      { id: "v22", word: "leverage", ipa: "/ˈlevərɪdʒ/", pos: "verb / noun", level: "B2", meaning: "Use something effectively to gain maximum advantage.", spoken: "We can leverage our existing templates to ship twice as fast.", written: "Modern educators leverage spaced repetition to boost retention.", synonyms: ["utilize", "harness", "capitalize on"] },
      { id: "v23", word: "tangible", ipa: "/ˈtændʒəbl/", pos: "adjective", level: "C1", meaning: "Real, concrete, and clearly measurable or perceivable.", spoken: "Ten minutes a day brings tangible progress within two weeks.", written: "The initiative produced tangible reductions in response time.", synonyms: ["concrete", "measurable", "real"] },
      { id: "v24", word: "proactive", ipa: "/proʊˈæktɪv/", pos: "adjective", level: "B2", meaning: "Taking action early to anticipate problems before they happen.", spoken: "Being proactive saves everyone last-minute stress.", written: "Proactive monitoring detects anomalies before users notice.", synonyms: ["forward-looking", "preventive", "hands-on"] },
      { id: "v25", word: "streamline", ipa: "/ˈstriːmlaɪn/", pos: "verb", level: "B2", meaning: "Make a system or process simpler, faster, and more efficient.", spoken: "Let's streamline onboarding down to three quick steps.", written: "Automating invoices streamlined monthly accounting.", synonyms: ["simplify", "optimize", "refine"] },
      { id: "v26", word: "paradigm", ipa: "/ˈpærədaɪm/", pos: "noun", level: "C2", meaning: "A typical model, framework, or dominant way of thinking.", spoken: "Remote work created a whole new paradigm for collaboration.", written: "The discovery shifted the prevailing scientific paradigm.", synonyms: ["model", "framework", "archetype"] },
      { id: "v27", word: "substantiate", ipa: "/səbˈstænʃieɪt/", pos: "verb", level: "C2", meaning: "Provide evidence to prove or support a claim.", spoken: "Can you substantiate that estimate with last month's numbers?", written: "Independent trials are needed to substantiate the claim.", synonyms: ["verify", "corroborate", "validate"] },
      { id: "v28", word: "rapport", ipa: "/ræˈpɔːr/", pos: "noun", level: "C1", meaning: "A close, harmonious relationship built on mutual understanding.", spoken: "She builds instant rapport with clients just by listening well.", written: "Establishing rapport early fosters candid dialogue.", synonyms: ["connection", "bond", "chemistry"] },
      { id: "v29", word: "conciliatory", ipa: "/kənˈsɪliətɔːri/", pos: "adjective", level: "C2", meaning: "Intended to calm anger and restore goodwill or agreement.", spoken: "His conciliatory tone eased tension in the room immediately.", written: "Both sides issued a conciliatory joint statement.", synonyms: ["peacemaking", "diplomatic", "appeasing"] },
      { id: "v30", word: "discerning", ipa: "/dɪˈsɜːrnɪŋ/", pos: "adjective", level: "C1", meaning: "Showing keen judgment, taste, and sharp perception.", spoken: "Discerning readers immediately spot fluff versus substance.", written: "Discerning investors look beyond short-term hype.", synonyms: ["perceptive", "astute", "selective"] },
      { id: "v31", word: "exemplify", ipa: "/ɪɡˈzemplɪfaɪ/", pos: "verb", level: "C1", meaning: "Be a clear, typical example of a quality or principle.", spoken: "Your calm response really exemplified true leadership.", written: "These case studies exemplify sustainable urban design.", synonyms: ["illustrate", "embody", "demonstrate"] },
      { id: "v32", word: "momentum", ipa: "/moʊˈmentəm/", pos: "noun", level: "B2", meaning: "Strength or driving force gained by continuous motion or progress.", spoken: "Keep your streak alive — momentum does half the heavy lifting.", written: "The project gained significant momentum after the demo.", synonyms: ["drive", "impetus", "traction"] },
      { id: "v33", word: "salient", ipa: "/ˈseɪliənt/", pos: "adjective", level: "C2", meaning: "Most noticeable, important, or standing out clearly.", spoken: "Share the three most salient takeaways before we wrap up.", written: "The report highlights the salient risks in section four.", synonyms: ["key", "prominent", "notable"] },
      { id: "v34", word: "eloquence", ipa: "/ˈeləkwəns/", pos: "noun", level: "C1", meaning: "Graceful, fluent, and deeply persuasive speaking or writing.", spoken: "Eloquence comes from honesty and simplicity, not big words.", written: "She spoke with quiet eloquence about community resilience.", synonyms: ["fluency", "expressiveness", "articulacy"] }
    );

    KP.ENGLISH_DATA.SPEAKING_SCENARIOS.push(
      {
        id: "restaurant",
        title: "Restaurant & Dining",
        level: "A2–B1",
        lines: [
          { speaker: "You", text: "Hello, could we get a table for two near the window if one is available?" },
          { speaker: "Host", text: "Of course! Right this way. Can I start you off with something to drink?" },
          { speaker: "You", text: "Just sparkling water with lemon for now, and could you tell us today's specials?" },
          { speaker: "You", text: "Everything was delicious, thank you. Could we have the check whenever you're ready?" }
        ]
      },
      {
        id: "doctor",
        title: "Doctor / Clinic Visit",
        level: "B1–B2",
        lines: [
          { speaker: "Doctor", text: "What brings you in today, and how long have you noticed these symptoms?" },
          { speaker: "You", text: "I've had a mild cough and fatigue since Tuesday, mostly worse at night." },
          { speaker: "You", text: "Should I avoid any specific foods or activities while recovering?" },
          { speaker: "Doctor", text: "Get plenty of rest, stay hydrated, and let us know if the fever returns." }
        ]
      },
      {
        id: "negotiation",
        title: "Salary & Project Negotiation",
        level: "C1",
        lines: [
          { speaker: "You", text: "I'm genuinely excited about the role and the impact this team is making." },
          { speaker: "You", text: "Given my recent track record, I was hoping we could explore a base closer to the market range." },
          { speaker: "Hiring Manager", text: "Thanks for sharing that transparently. Let me review what flexibility we have." },
          { speaker: "You", text: "I appreciate your openness and look forward to finding a package that works well for both of us." }
        ]
      }
    );

    KP.ENGLISH_DATA.PRONUNCIATION_DRILLS.push(
      { label: "Minimal Pair: /r/ vs /l/", text: "Bright red lights gleam along the long rural railway line." },
      { label: "Minimal Pair: /p/ vs /b/", text: "Pack the crisp paper bag before picking up the blue berries." },
      { label: "Ending Consonants (-ed)", text: "She watched, laughed, stopped briefly, and walked back to work." },
      { label: "Connected Speech", text: "What do you want to do once we finish checking every single detail?" }
    );

    KP.ENGLISH_DATA.EXPRESSIONS.push(
      { type: "Idiom", phrase: "once in a blue moon", meaning: "Very rarely.", example: "I only skip my morning practice once in a blue moon.", trap: "Always singular 'a blue moon'." },
      { type: "Idiom", phrase: "think outside the box", meaning: "Approach a problem creatively from an unexpected angle.", example: "Solving that bottleneck forced us to think outside the box.", trap: "Use sparingly in formal essays." },
      { type: "Idiom", phrase: "bite the bullet", meaning: "Face an unpleasant task bravely and get it over with.", example: "I decided to bite the bullet and record myself speaking English aloud.", trap: "Past tense is 'bit the bullet'." },
      { type: "Idiom", phrase: "learn the ropes", meaning: "Learn the basic skills of a new job or activity.", example: "Give yourself a couple of weeks to learn the ropes before judging your speed.", trap: "Used for onboarding or new habits." },
      { type: "Idiom", phrase: "the ball is in your court", meaning: "It is now your turn to decide or act.", example: "I sent the updated proposal, so the ball is in your court.", trap: "Usually said politely after handing off info." },
      { type: "Phrasal Verb", phrase: "figure out", meaning: "Solve or understand something after thinking.", example: "It took twenty minutes to figure out the layout bug.", trap: "Very natural in everyday speech." },
      { type: "Phrasal Verb", phrase: "carry on", meaning: "Continue doing what you were doing.", example: "Sorry for the interruption — please carry on with your story.", trap: "Common in both UK and US English." },
      { type: "Phrasal Verb", phrase: "point out", meaning: "Draw attention to a specific detail or fact.", example: "Thank you for pointing out that subtle typo in the headline.", trap: "Separable: 'point it out'." },
      { type: "Phrasal Verb", phrase: "run out of", meaning: "Use up the remaining supply of something.", example: "We ran out of time before covering the final question.", trap: "Always followed by a noun." },
      { type: "Phrasal Verb", phrase: "catch up", meaning: "Reach the same level, or reconnect with someone.", example: "Let's grab coffee Friday and catch up properly.", trap: "Use 'catch up on + work/sleep'." },
      { type: "Collocation", phrase: "meet a deadline", meaning: "Finish work on or before the due date.", example: "Clear priorities make it much easier to meet a deadline calmly.", trap: "Say 'meet', not 'catch' a deadline." },
      { type: "Collocation", phrase: "strong argument", meaning: "A well-supported, convincing point.", example: "She presented a strong argument backed by clear examples.", trap: "Say 'strong argument', not 'powerful rain'." },
      { type: "Collocation", phrase: "pay attention", meaning: "Focus carefully and notice details.", example: "Pay attention to rhythm instead of hammering every key.", trap: "Use 'pay', not 'give' attention." },
      { type: "Collocation", phrase: "reach an agreement", meaning: "Arrive at a shared decision.", example: "Both teams worked patiently to reach an agreement.", trap: "Formal alternative to 'agree'." },
      { type: "Collocation", phrase: "broaden your horizons", meaning: "Expand your knowledge, experience, or perspective.", example: "Reading across science and history quickly broadens your horizons.", trap: "Plural 'horizons' is standard." }
    );

    KP.ENGLISH_DATA.WRITING_PROMPTS.push(
      { id: "w6", category: "Thank-You Note", targetWords: 60, prompt: "Write a warm, sincere thank-you message to a mentor, teacher, or teammate who gave you helpful advice recently." },
      { id: "w7", category: "Executive Summary", targetWords: 95, prompt: "Summarize a recent project or challenge in three crisp paragraphs: Situation, Action, and Measurable Result." },
      { id: "w8", category: "Friendly Debate", targetWords: 120, prompt: "Is artificial intelligence making human writing better or lazier? Argue your position clearly with two specific examples." },
      { id: "w9", category: "Travel Story", targetWords: 110, prompt: "Describe a memorable meal, street, or view from a place you visited (or dream of visiting) using vivid sensory words." }
    );

    KP.ENGLISH_DATA.DICTATION_ITEMS.push(
      { level: "A2", text: "I usually drink a cup of warm tea before starting my morning lessons." },
      { level: "B1", text: "Could you please repeat that sentence a little more slowly so I can take notes?" },
      { level: "B1", text: "Reading aloud trains both your eyes and your voice to recognize natural phrasing." },
      { level: "B2", text: "Before sending an important email, pause for sixty seconds to trim unnecessary filler words." },
      { level: "B2", text: "Our quarterly review highlighted strong retention, steady growth, and faster customer onboarding." },
      { level: "C1", text: "Clarity is not achieved by oversimplifying complex ideas, but by organizing them in a logical sequence." },
      { level: "C1", text: "Great speakers rely on deliberate pauses, varied rhythm, and concrete stories rather than memorized scripts." },
      { level: "C2", text: "Although uncertainty is inherent in ambitious endeavors, disciplined preparation steadily narrows the margin for error." }
    );

    KP.ENGLISH_DATA.SCRAMBLE_ITEMS.push(
      { level: "B1", answer: "She apologized politely for arriving late to the presentation.", hint: "Remember 'apologize for + -ing'." },
      { level: "B2", answer: "No sooner had we begun than the lights flickered out.", hint: "Inversion with 'No sooner had ... than ...'." },
      { level: "B2", answer: "The report was written concisely and backed by reliable evidence.", hint: "Passive voice with parallel adjectives/participles." },
      { level: "C1", answer: "Were I given another chance, I would structure the talk differently.", hint: "Formal inverted second conditional starting with 'Were'." },
      { level: "B2", answer: "Listening actively enables you to respond with genuine empathy.", hint: "Gerund subject + infinitive complement." },
      { level: "C1", answer: "Never before had the team achieved such remarkably consistent accuracy.", hint: "Negative adverb inversion at sentence start." }
    );
  }
})();
