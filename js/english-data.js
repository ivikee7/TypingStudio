/* KeyPulse — Curated English Practice Data (Grammar, Vocab, Speaking, Idioms, Writing, Dictation, Scramble) */
window.KP = window.KP || {};

KP.ENGLISH_DATA = (function () {
  /* -------------------- 1. GRAMMAR MCQ BANK -------------------- */
  const GRAMMAR_TOPICS = [
    "All Topics",
    "Tenses",
    "Articles",
    "Prepositions",
    "Agreement",
    "Conditionals",
    "Passive & Modals",
    "Confusables"
  ];

  const GRAMMAR_QUESTIONS = [
    // Tenses
    {
      id: "g1", topic: "Tenses", level: "B1",
      q: "She ___ in Lisbon for five years before moving to Madrid.",
      options: ["lived", "has lived", "had lived", "is living"],
      answer: 2,
      explain: "Use past perfect ('had lived') for an action completed before another past action ('moving to Madrid').",
      full: "She had lived in Lisbon for five years before moving to Madrid."
    },
    {
      id: "g2", topic: "Tenses", level: "B1",
      q: "By the time we reach the station, the train ___.",
      options: ["leaves", "will have left", "has left", "left"],
      answer: 1,
      explain: "Use future perfect ('will have left') to describe something completed before a future moment.",
      full: "By the time we reach the station, the train will have left."
    },
    {
      id: "g3", topic: "Tenses", level: "A2",
      q: "I ___ my keys twice this week.",
      options: ["lost", "have lost", "am losing", "was losing"],
      answer: 1,
      explain: "Use present perfect ('have lost') with unfinished time periods like 'this week'.",
      full: "I have lost my keys twice this week."
    },
    {
      id: "g4", topic: "Tenses", level: "B2",
      q: "While the engineers ___ the server, traffic spiked unexpectedly.",
      options: ["restarted", "were restarting", "have restarted", "restart"],
      answer: 1,
      explain: "Use past continuous ('were restarting') for an ongoing background action interrupted by a shorter past event.",
      full: "While the engineers were restarting the server, traffic spiked unexpectedly."
    },
    {
      id: "g5", topic: "Tenses", level: "B2",
      q: "No sooner ___ the meeting started than the fire alarm rang.",
      options: ["has", "had", "did", "was"],
      answer: 1,
      explain: "After 'No sooner' at the start of a sentence, invert the past perfect auxiliary: 'No sooner had the meeting started...'.",
      full: "No sooner had the meeting started than the fire alarm rang."
    },
    // Articles
    {
      id: "g6", topic: "Articles", level: "A2",
      q: "It took us ___ hour to find a parking spot near the museum.",
      options: ["a", "an", "the", "no article"],
      answer: 1,
      explain: "The 'h' in 'hour' is silent, so it begins with a vowel sound and takes 'an'.",
      full: "It took us an hour to find a parking spot near the museum."
    },
    {
      id: "g7", topic: "Articles", level: "B1",
      q: "She is studying at ___ university in northern Italy.",
      options: ["a", "an", "the", "no article"],
      answer: 0,
      explain: "'University' starts with a /j/ ('y') consonant sound, so use 'a', not 'an'.",
      full: "She is studying at a university in northern Italy."
    },
    {
      id: "g8", topic: "Articles", level: "B2",
      q: "___ honesty is often the most effective policy in leadership.",
      options: ["A", "An", "The", "No article"],
      answer: 3,
      explain: "Abstract uncountable nouns used in a general sense take no article.",
      full: "Honesty is often the most effective policy in leadership."
    },
    {
      id: "g9", topic: "Articles", level: "B1",
      q: "We stayed at ___ hotel you recommended last month.",
      options: ["a", "an", "the", "no article"],
      answer: 2,
      explain: "Use 'the' when the noun is specific and already known to the listener ('you recommended').",
      full: "We stayed at the hotel you recommended last month."
    },
    // Prepositions
    {
      id: "g10", topic: "Prepositions", level: "A2",
      q: "The product launch is scheduled ___ Friday morning.",
      options: ["in", "at", "on", "by"],
      answer: 2,
      explain: "Use 'on' for specific days and parts of specific days ('on Friday morning').",
      full: "The product launch is scheduled on Friday morning."
    },
    {
      id: "g11", topic: "Prepositions", level: "B1",
      q: "She is very good ___ explaining complex ideas simply.",
      options: ["in", "at", "with", "for"],
      answer: 1,
      explain: "The adjective collocation is 'good at + noun/gerund' for skills and abilities.",
      full: "She is very good at explaining complex ideas simply."
    },
    {
      id: "g12", topic: "Prepositions", level: "B2",
      q: "Everyone insisted ___ checking the figures one more time.",
      options: ["on", "in", "about", "to"],
      answer: 0,
      explain: "The verb 'insist' takes the preposition 'on' followed by a noun or -ing verb.",
      full: "Everyone insisted on checking the figures one more time."
    },
    {
      id: "g13", topic: "Prepositions", level: "B2",
      q: "Our team has been focused on accessibility ___ the very beginning.",
      options: ["for", "since", "from", "during"],
      answer: 1,
      explain: "Use 'since' with a specific starting point in time together with present perfect continuous.",
      full: "Our team has been focused on accessibility since the very beginning."
    },
    // Subject-Verb Agreement
    {
      id: "g14", topic: "Agreement", level: "B1",
      q: "Neither the manager nor the developers ___ aware of the delay.",
      options: ["was", "were", "is", "has been"],
      answer: 1,
      explain: "With 'neither...nor', the verb agrees with the nearest subject ('the developers' → plural 'were').",
      full: "Neither the manager nor the developers were aware of the delay."
    },
    {
      id: "g15", topic: "Agreement", level: "B2",
      q: "The list of required documents ___ posted on the portal.",
      options: ["are", "were", "is", "have been"],
      answer: 2,
      explain: "The core subject is singular ('The list'), not 'documents', so use 'is'.",
      full: "The list of required documents is posted on the portal."
    },
    {
      id: "g16", topic: "Agreement", level: "B2",
      q: "Ten kilometers ___ a long distance to jog before breakfast.",
      options: ["are", "is", "were", "have"],
      answer: 1,
      explain: "Amounts of distance, time, and money treated as a single unit take a singular verb ('is').",
      full: "Ten kilometers is a long distance to jog before breakfast."
    },
    // Conditionals
    {
      id: "g17", topic: "Conditionals", level: "B1",
      q: "If I ___ more time tomorrow, I would review your entire draft.",
      options: ["have", "had", "will have", "would have"],
      answer: 1,
      explain: "Second conditional (hypothetical present/future): 'If + past simple, would + base verb'.",
      full: "If I had more time tomorrow, I would review your entire draft."
    },
    {
      id: "g18", topic: "Conditionals", level: "B2",
      q: "If they had tested the backup earlier, they ___ the outage.",
      options: ["would avoid", "will avoid", "would have avoided", "avoided"],
      answer: 2,
      explain: "Third conditional (unreal past): 'If + past perfect, would have + past participle'.",
      full: "If they had tested the backup earlier, they would have avoided the outage."
    },
    {
      id: "g19", topic: "Conditionals", level: "B1",
      q: "Unless you ___ the form now, the reservation will expire.",
      options: ["confirm", "confirmed", "will confirm", "confirming"],
      answer: 0,
      explain: "'Unless' means 'if not' and is followed by present simple in first conditional clauses.",
      full: "Unless you confirm the form now, the reservation will expire."
    },
    // Passive & Modals
    {
      id: "g20", topic: "Passive & Modals", level: "B2",
      q: "You ___ have left your phone in the conference room; check the desk.",
      options: ["should", "might", "mustn't", "ought"],
      answer: 1,
      explain: "Use 'might have + past participle' to express a polite or uncertain possibility about the past.",
      full: "You might have left your phone in the conference room; check the desk."
    },
    {
      id: "g21", topic: "Passive & Modals", level: "B2",
      q: "The final report needs ___ before Friday at noon.",
      options: ["submit", "to submit", "to be submitted", "submitting to"],
      answer: 2,
      explain: "Passive infinitive ('to be submitted') is required because the report receives the action.",
      full: "The final report needs to be submitted before Friday at noon."
    },
    {
      id: "g22", topic: "Passive & Modals", level: "B1",
      q: "Would you mind ___ the window a little?",
      options: ["open", "to open", "opening", "opened"],
      answer: 2,
      explain: "The polite expression 'Would you mind...?' is always followed by a gerund (-ing).",
      full: "Would you mind opening the window a little?"
    },
    // Confusables
    {
      id: "g23", topic: "Confusables", level: "B1",
      q: "The new sleep schedule had a positive ___ on his energy.",
      options: ["affect", "effect", "affection", "effective"],
      answer: 1,
      explain: "'Effect' is usually a noun meaning result; 'affect' is usually a verb meaning to influence.",
      full: "The new sleep schedule had a positive effect on his energy."
    },
    {
      id: "g24", topic: "Confusables", level: "B2",
      q: "There are ___ distractions in the library than in the cafe.",
      options: ["less", "fewer", "lesser", "little"],
      answer: 1,
      explain: "Use 'fewer' with countable plural nouns ('distractions') and 'less' with uncountable nouns.",
      full: "There are fewer distractions in the library than in the cafe."
    },
    {
      id: "g25", topic: "Confusables", level: "A2",
      q: "The company updated ___ privacy policy last quarter.",
      options: ["it's", "its", "its'", "it is"],
      answer: 1,
      explain: "'Its' is possessive (no apostrophe). 'It's' always means 'it is' or 'it has'.",
      full: "The company updated its privacy policy last quarter."
    },
    {
      id: "g26", topic: "Confusables", level: "B2",
      q: "Could you please ___ me whether the workshop is still open?",
      options: ["say", "tell", "speak", "talk"],
      answer: 1,
      explain: "Use 'tell + person' ('tell me whether...'). 'Say' does not take a direct personal object without 'to'.",
      full: "Could you please tell me whether the workshop is still open?"
    }
  ];

  /* -------------------- 2. ERROR-FIX TYPING DRILLS -------------------- */
  const ERROR_FIX_ITEMS = [
    {
      wrong: "She don't like waking up early on cold mornings.",
      right: "She doesn't like waking up early on cold mornings.",
      hint: "Third-person singular subject ('She') requires 'doesn't', not 'don't'."
    },
    {
      wrong: "I am agree with your point about clear communication.",
      right: "I agree with your point about clear communication.",
      hint: "'Agree' is a verb, not an adjective — drop 'am'."
    },
    {
      wrong: "He gave me a good advice before the interview.",
      right: "He gave me good advice before the interview.",
      hint: "'Advice' is uncountable — don't use 'a' before it (or say 'a piece of advice')."
    },
    {
      wrong: "We discussed about the budget during the call.",
      right: "We discussed the budget during the call.",
      hint: "'Discuss' does not take the preposition 'about'."
    },
    {
      wrong: "I look forward to meet you next Thursday.",
      right: "I look forward to meeting you next Thursday.",
      hint: "Here 'to' is a preposition, so follow it with a gerund ('meeting')."
    },
    {
      wrong: "This bridge is more longer than the old one.",
      right: "This bridge is longer than the old one.",
      hint: "Avoid double comparatives — use either 'longer' or 'more + long adjective'."
    },
    {
      wrong: "Everyone should bring their own laptop to the workshop.",
      right: "Everyone should bring their own laptop to the workshop.",
      hint: "Actually correct! Singular 'they/their' is standard modern English."
    },
    {
      wrong: "She went to the London to attend a design summit.",
      right: "She went to London to attend a design summit.",
      hint: "City names do not take the article 'the'."
    },
    {
      wrong: "Despite of the heavy rain, the match continued.",
      right: "Despite the heavy rain, the match continued.",
      hint: "Use 'despite' without 'of' (or 'in spite of')."
    },
    {
      wrong: "He asked me where do I work currently.",
      right: "He asked me where I currently work.",
      hint: "Reported/indirect questions use statement word order (subject before verb)."
    }
  ].filter((x) => x.wrong !== x.right);

  /* -------------------- 3. CEFR VOCABULARY & SRS DECK -------------------- */
  const VOCAB_DECK = [
    {
      id: "v1", word: "articulate", ipa: "/ɑːrˈtɪkjələt/", pos: "adj / verb", level: "B2",
      meaning: "Able to express ideas clearly, fluently, and persuasively.",
      spoken: "She's really articulate when she explains tricky concepts.",
      written: "The proposal failed to articulate a measurable timeline.",
      synonyms: ["eloquent", "clear", "expressive"]
    },
    {
      id: "v2", word: "concise", ipa: "/kənˈsaɪs/", pos: "adjective", level: "B2",
      meaning: "Giving a lot of information clearly using few words.",
      spoken: "Keep your update concise so everyone has time to share.",
      written: "A concise executive summary improves readability dramatically.",
      synonyms: ["brief", "succinct", "crisp"]
    },
    {
      id: "v3", word: "resilient", ipa: "/rɪˈzɪljənt/", pos: "adjective", level: "B2",
      meaning: "Able to recover quickly from difficulties or adapt under pressure.",
      spoken: "Our team stayed resilient even after two sudden deadline shifts.",
      written: "Resilient infrastructure withstands unexpected traffic spikes.",
      synonyms: ["adaptable", "robust", "tough"]
    },
    {
      id: "v4", word: "pragmatic", ipa: "/præɡˈmætɪk/", pos: "adjective", level: "C1",
      meaning: "Dealing with things sensibly and realistically rather than theoretically.",
      spoken: "Let's take a pragmatic approach and ship the simplest fix first.",
      written: "The committee adopted a pragmatic compromise to resolve the impasse.",
      synonyms: ["practical", "realistic", "sensible"]
    },
    {
      id: "v5", word: "ambiguous", ipa: "/æmˈbɪɡjuəs/", pos: "adjective", level: "C1",
      meaning: "Open to more than one interpretation; unclear or imprecise.",
      spoken: "That email felt a bit ambiguous — can you clarify the date?",
      written: "Ambiguous wording in contracts often triggers costly disputes.",
      synonyms: ["vague", "unclear", "equivocal"]
    },
    {
      id: "v6", word: "mitigate", ipa: "/ˈmɪtɪɡeɪt/", pos: "verb", level: "C1",
      meaning: "To make something less severe, harmful, or painful.",
      spoken: "How can we mitigate the risk before launch day?",
      written: "Diversifying supply chains helps mitigate geopolitical disruption.",
      synonyms: ["reduce", "ease", "alleviate"]
    },
    {
      id: "v7", word: "compelling", ipa: "/kəmˈpelɪŋ/", pos: "adjective", level: "C1",
      meaning: "Evoking strong interest, attention, or convincing agreement.",
      spoken: "You made a really compelling argument during the demo.",
      written: "The study presents compelling evidence for regular sleep.",
      synonyms: ["persuasive", "captivating", "convincing"]
    },
    {
      id: "v8", word: "collaborate", ipa: "/kəˈlæbəreɪt/", pos: "verb", level: "B1",
      meaning: "To work jointly with others toward a shared goal.",
      spoken: "We love to collaborate with designers right from day one.",
      written: "Cross-functional teams collaborate more effectively with clear ownership.",
      synonyms: ["cooperate", "partner", "team up"]
    },
    {
      id: "v9", word: "nuance", ipa: "/ˈnuːɑːns/", pos: "noun", level: "C1",
      meaning: "A subtle difference in meaning, tone, expression, or feeling.",
      spoken: "Tone adds a lot of nuance when you speak English naturally.",
      written: "Translators must preserve cultural nuance rather than literal phrasing.",
      synonyms: ["subtlety", "shade", "distinction"]
    },
    {
      id: "v10", word: "ubiquitous", ipa: "/juːˈbɪkwɪtəs/", pos: "adjective", level: "C2",
      meaning: "Present, appearing, or found seemingly everywhere.",
      spoken: "Video calls have become ubiquitous in remote work.",
      written: "Smartphones are now ubiquitous across nearly every age demographic.",
      synonyms: ["everywhere", "pervasive", "omnipresent"]
    },
    {
      id: "v11", word: "eloquent", ipa: "/ˈeləkwənt/", pos: "adjective", level: "C1",
      meaning: "Fluent, graceful, and persuasive in speaking or writing.",
      spoken: "Her toast at the wedding was genuinely eloquent and warm.",
      written: "The author delivers an eloquent defense of public libraries.",
      synonyms: ["articulate", "fluent", "silver-tongued"]
    },
    {
      id: "v12", word: "feasible", ipa: "/ˈfiːzəbl/", pos: "adjective", level: "B2",
      meaning: "Possible and practical to do easily or conveniently.",
      spoken: "Is it feasible to finish the prototype before Friday?",
      written: "Solar microgrids are increasingly feasible in rural regions.",
      synonyms: ["viable", "achievable", "practical"]
    },
    {
      id: "v13", word: "inevitable", ipa: "/ɪnˈevɪtəbl/", pos: "adjective", level: "B2",
      meaning: "Certain to happen; impossible to avoid.",
      spoken: "Mistakes are inevitable when you're learning a new language.",
      written: "Automation made several legacy workflows inevitable to retire.",
      synonyms: ["unavoidable", "certain", "inescapable"]
    },
    {
      id: "v14", word: "meticulous", ipa: "/məˈtɪkjələs/", pos: "adjective", level: "C1",
      meaning: "Showing great attention to detail; very careful and precise.",
      spoken: "She keeps meticulous notes after every client call.",
      written: "Meticulous testing prevented a serious regression in production.",
      synonyms: ["thorough", "precise", "careful"]
    },
    {
      id: "v15", word: "empathy", ipa: "/ˈempəθi/", pos: "noun", level: "B2",
      meaning: "The ability to understand and share the feelings of another person.",
      spoken: "Good leaders listen with empathy before offering advice.",
      written: "Product design begins with genuine empathy for user frustration.",
      synonyms: ["compassion", "understanding", "sensitivity"]
    },
    {
      id: "v16", word: "catalyst", ipa: "/ˈkætəlɪst/", pos: "noun", level: "C1",
      meaning: "A person or event that precipitates a rapid change or progress.",
      spoken: "Moving abroad was the catalyst that made me fluent.",
      written: "Open-source tools acted as a catalyst for modern web innovation.",
      synonyms: ["spark", "trigger", "driver"]
    }
  ];

  /* -------------------- 4. SPOKEN ENGLISH DIALOGUES & PRONUNCIATION -------------------- */
  const SPEAKING_SCENARIOS = [
    {
      id: "interview",
      title: "Job Interview",
      level: "B2–C1",
      lines: [
        { speaker: "Interviewer", text: "Could you walk me through a challenge you solved recently?" },
        { speaker: "You", text: "Certainly. Last quarter, our checkout page slowed down significantly during peak hours." },
        { speaker: "You", text: "I profiled the queries, identified a bottleneck, and reduced load time by sixty percent." },
        { speaker: "Interviewer", text: "What did you learn from collaborating with your team on that fix?" },
        { speaker: "You", text: "I learned that sharing early benchmarks helps everyone stay aligned and move faster." }
      ]
    },
    {
      id: "standup",
      title: "Daily Work Standup",
      level: "B1–B2",
      lines: [
        { speaker: "You", text: "Yesterday I wrapped up the onboarding flow and fixed two layout bugs." },
        { speaker: "You", text: "Today I'm focusing on keyboard navigation and writing automated tests." },
        { speaker: "Teammate", text: "Are you blocked by anything right now?" },
        { speaker: "You", text: "No hard blockers, though a quick design review this afternoon would be helpful." }
      ]
    },
    {
      id: "smalltalk",
      title: "Networking & Small Talk",
      level: "B1",
      lines: [
        { speaker: "Alex", text: "Hi there! How are you finding the conference so far?" },
        { speaker: "You", text: "It's been fantastic. The morning keynote on human-centered design really stood out." },
        { speaker: "Alex", text: "I caught that one too! What kind of work brings you here?" },
        { speaker: "You", text: "I build web tools that help people learn practical skills faster. How about you?" }
      ]
    },
    {
      id: "travel",
      title: "Hotel & Travel",
      level: "A2–B1",
      lines: [
        { speaker: "You", text: "Good afternoon, I have a reservation under the name Patel for three nights." },
        { speaker: "Desk", text: "Welcome! Could I see your passport and a card for incidentals?" },
        { speaker: "You", text: "Of course. By the way, would it be possible to request a quiet room on a higher floor?" },
        { speaker: "Desk", text: "Absolutely, I have a lovely room ready on the eighth floor." }
      ]
    },
    {
      id: "support",
      title: "Polite Problem Resolution",
      level: "B2",
      lines: [
        { speaker: "You", text: "Thanks for getting back to me. I noticed a duplicate charge on my latest invoice." },
        { speaker: "Agent", text: "I'm sorry about that! Let me pull up your account right away." },
        { speaker: "You", text: "I appreciate your help. Could you send a confirmation email once the refund is issued?" },
        { speaker: "Agent", text: "Certainly, you'll receive the confirmation within the next ten minutes." }
      ]
    }
  ];

  const PRONUNCIATION_DRILLS = [
    { label: "Minimal Pair: /ɪ/ vs /iː/", text: "Please sit in that seat; don't slip when you sleep on the ship." },
    { label: "Minimal Pair: /θ/ vs /s/", text: "Think through three smooth thoughts before you thank the author." },
    { label: "Minimal Pair: /v/ vs /w/", text: "Very warm winds swept past the vast valley village every evening." },
    { label: "Natural Contractions", text: "I'd've called if I'd known you're already heading back to town." },
    { label: "Rhythm & Stress", text: "Whether the weather is cold or hot, we weather the weather together." },
    { label: "Tongue Twister: Clarity", text: "Six sleek swans swam swiftly southwards past seven quiet streams." }
  ];

  /* -------------------- 5. IDIOMS, PHRASAL VERBS & COLLOCATIONS -------------------- */
  const EXPRESSIONS = [
    { type: "Idiom", phrase: "break the ice", meaning: "Start a conversation to ease awkward silence.", example: "A quick joke helped break the ice at the beginning of the workshop.", trap: "Don't use it literally unless talking about ice." },
    { type: "Idiom", phrase: "on the same page", meaning: "Having a shared understanding or agreement.", example: "Let's double-check the timeline so everyone stays on the same page.", trap: "Always 'on the same page', not 'in'." },
    { type: "Idiom", phrase: "hit the nail on the head", meaning: "Describe a situation or cause with exact accuracy.", example: "Maya hit the nail on the head when she pointed out the hidden bottleneck.", trap: "Often paired with a short explanation." },
    { type: "Idiom", phrase: "cut corners", meaning: "Do something cheaply or carelessly to save time or effort.", example: "We refused to cut corners on accessibility before shipping.", trap: "Carries a negative meaning." },
    { type: "Idiom", phrase: "get out of hand", meaning: "Become difficult or impossible to control.", example: "The scope got out of hand once we added five extra requests.", trap: "Not 'out of the hand'." },
    { type: "Phrasal Verb", phrase: "bring up", meaning: "Mention or introduce a topic in conversation.", example: "I'm glad you brought up testing during the planning meeting.", trap: "Can also mean to raise a child." },
    { type: "Phrasal Verb", phrase: "put off", meaning: "Postpone or delay doing something.", example: "Stop putting off that difficult email and send a clear two-line reply.", trap: "Followed by noun or -ing verb." },
    { type: "Phrasal Verb", phrase: "look into", meaning: "Investigate or examine something carefully.", example: "I'll look into the payment issue and update you before lunch.", trap: "More natural in speech than 'investigate'." },
    { type: "Phrasal Verb", phrase: "come across", meaning: "Find or meet unexpectedly; or give a certain impression.", example: "You come across as calm and confident when you pause before answering.", trap: "No preposition change needed." },
    { type: "Phrasal Verb", phrase: "follow up", meaning: "Take further action or check back on something earlier.", example: "I'll follow up on Tuesday with the revised slides.", trap: "One word as a noun/adj ('follow-up email')." },
    { type: "Collocation", phrase: "make a decision", meaning: "Choose after thinking carefully.", example: "We need to make a decision before the end of the week.", trap: "Never say 'do a decision'." },
    { type: "Collocation", phrase: "heavy rain", meaning: "Strong, intense rainfall.", example: "Flights were delayed because of heavy rain near the coast.", trap: "Say 'heavy rain', not 'strong rain'." },
    { type: "Collocation", phrase: "take a risk", meaning: "Act despite possible loss or failure.", example: "Learning to speak publicly means being willing to take a risk.", trap: "Use 'take', not 'make' or 'do'." },
    { type: "Collocation", phrase: "deeply appreciate", meaning: "Feel strong, sincere gratitude.", example: "I deeply appreciate your thoughtful feedback on my draft.", trap: "Great upgrade over 'really like'." },
    { type: "Collocation", phrase: "keep in mind", meaning: "Remember and consider something important.", example: "Keep in mind that clear structure matters more than fancy vocabulary.", trap: "Usually followed by a 'that' clause." }
  ];

  /* -------------------- 6. WRITING PROMPTS & UPGRADES -------------------- */
  const WRITING_PROMPTS = [
    {
      id: "w1", category: "Professional Email", targetWords: 80,
      prompt: "Write a concise, polite email to a colleague rescheduling tomorrow's design review to Thursday afternoon while proposing two time slots and thanking them for their flexibility."
    },
    {
      id: "w2", category: "Opinion Essay (IELTS Style)", targetWords: 140,
      prompt: "Some people believe daily reading is the fastest way to improve writing, while others say active speaking practice matters more. Discuss both views and share your own opinion with clear examples."
    },
    {
      id: "w3", category: "Spoken-to-Written Rewrite", targetWords: 90,
      prompt: "Explain how your favorite piece of technology works to a curious 12-year-old using simple, vivid language and zero jargon."
    },
    {
      id: "w4", category: "Daily Reflection", targetWords: 100,
      prompt: "Describe one small habit that improved your focus, confidence, or communication this year, and explain how you kept it consistent."
    },
    {
      id: "w5", category: "Product / Project Pitch", targetWords: 110,
      prompt: "Pitch an app or community project that solves an everyday problem in your city. Include the problem, your solution, and the first milestone."
    }
  ];

  const STYLE_UPGRADES = [
    { pattern: /\bvery good\b/gi, tip: "very good", suggest: "excellent / compelling / remarkable" },
    { pattern: /\bvery bad\b/gi, tip: "very bad", suggest: "severe / poor / detrimental" },
    { pattern: /\bvery big\b/gi, tip: "very big", suggest: "substantial / massive / significant" },
    { pattern: /\bvery small\b/gi, tip: "very small", suggest: "minimal / subtle / modest" },
    { pattern: /\bvery important\b/gi, tip: "very important", suggest: "crucial / essential / vital" },
    { pattern: /\bvery fast\b/gi, tip: "very fast", suggest: "rapid / swift / instant" },
    { pattern: /\ba lot of\b/gi, tip: "a lot of", suggest: "numerous / considerable / plenty of" },
    { pattern: /\bget better\b/gi, tip: "get better", suggest: "improve / strengthen / refine" },
    { pattern: /\breally nice\b/gi, tip: "really nice", suggest: "thoughtful / pleasant / welcoming" },
    { pattern: /\bthing\b/gi, tip: "thing", suggest: "be more specific (factor, tool, aspect, detail)" }
  ];

  const FILLER_WORDS = ["very", "really", "just", "actually", "basically", "literally", "kind of", "sort of", "maybe", "stuff"];

  /* -------------------- 7. DICTATION PASSAGES -------------------- */
  const DICTATION_ITEMS = [
    { level: "A2", text: "Please remember to bring your notebook to the meeting on Monday morning." },
    { level: "B1", text: "Speaking aloud for ten minutes every day builds confidence much faster than memorizing grammar charts." },
    { level: "B1", text: "Clear writing is simply clear thinking made visible on the page." },
    { level: "B2", text: "Although the weather forecast predicted heavy rain, the outdoor festival attracted thousands of enthusiastic visitors." },
    { level: "B2", text: "Effective communication depends as much on careful listening as it does on choosing accurate words." },
    { level: "C1", text: "Sustainable progress rarely arrives through sudden intensity; instead, it compounds quietly through consistent daily practice." },
    { level: "C1", text: "Despite initial skepticism from the committee, the pilot program delivered measurable improvements across every key metric." }
  ];

  /* -------------------- 8. SENTENCE SCRAMBLE & BUILDER -------------------- */
  const SCRAMBLE_ITEMS = [
    {
      level: "B1",
      answer: "Practice every day and your fluency will grow steadily.",
      hint: "Compound sentence connecting habit + future result."
    },
    {
      level: "B2",
      answer: "Not only is she concise, but she is also persuasive.",
      hint: "Inversion structure with 'Not only ... but also ...'."
    },
    {
      level: "B2",
      answer: "Had I known about the delay, I would have left later.",
      hint: "Formal inverted third conditional."
    },
    {
      level: "B1",
      answer: "Listening carefully helps you catch subtle changes in tone.",
      hint: "Gerund phrase acting as the subject."
    },
    {
      level: "C1",
      answer: "The clearer your structure, the easier your message is to follow.",
      hint: "Double comparative ('The ..., the ...')."
    },
    {
      level: "B2",
      answer: "Despite feeling nervous, he delivered an articulate presentation.",
      hint: "Contrast clause using 'Despite + -ing'."
    }
  ];

  return {
    GRAMMAR_TOPICS,
    GRAMMAR_QUESTIONS,
    ERROR_FIX_ITEMS,
    VOCAB_DECK,
    SPEAKING_SCENARIOS,
    PRONUNCIATION_DRILLS,
    EXPRESSIONS,
    WRITING_PROMPTS,
    STYLE_UPGRADES,
    FILLER_WORDS,
    DICTATION_ITEMS,
    SCRAMBLE_ITEMS
  };
})();
