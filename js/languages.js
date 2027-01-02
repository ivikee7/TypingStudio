/* TypingStudio — Global 30-Language Pack + RTL/IME Auto-Detection */
window.KP = window.KP || {};

KP.Languages = (function () {
  const STORE_KEY = "kp_lang_v1";

  const RTL_REGEX = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;
  const CJK_REGEX = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]/;

  const LIST = [
    {
      code: "en", name: "English", native: "English", dir: "ltr", ime: false, wiki: "en",
      words: [], // uses full KP.DATA.WORD_LISTS
      sentences: []
    },
    {
      code: "hi", name: "Hindi", native: "हिन्दी", dir: "ltr", ime: true, wiki: "hi",
      words: "और का की के में है को से पर यह वह जो ने एक कर भी ही तो अब जब हम आप वे साथ दिन रात घर मन जल काम नाम समय जीवन सत्य प्रेम शिक्षा भारत भाषा ज्ञान प्रयास अभ्यास गति सफलता शांत समय ध्यान".split(" "),
      sentences: [
        "नियमित अभ्यास से आपकी टाइपिंग गति और सटीकता दोनों तेजी से बढ़ती हैं।",
        "धैर्य और एकाग्रता किसी भी प्रतियोगी परीक्षा में सफलता की सबसे मजबूत कुंजी हैं।"
      ]
    },
    {
      code: "mr", name: "Marathi", native: "मराठी", dir: "ltr", ime: true, wiki: "mr",
      words: "आणि आहे च्या मध्ये एक दोन तीन घर मन पाणी काम वेळ ज्ञान शिक्षा सराव वेग अचूकता प्रयत्न यश शांतता मराठी भाषा जीवन मित्र पुस्तक शाळा देश".split(" "),
      sentences: [
        "दररोज थोडा वेळ सराव केल्यास टायपिंगचा वेग आणि अचूकता नक्कीच सुधारते."
      ]
    },
    {
      code: "bn", name: "Bengali", native: "বাংলা", dir: "ltr", ime: true, wiki: "bn",
      words: "এবং এই সেই একটি আমি তুমি আমরা তারা কাজ সময় জীবন শিক্ষা বাংলা ভাষা জ্ঞান অনুশীলন গতি নির্ভুলতা সাফল্য শান্ত মন বই বন্ধু দেশ সকাল".split(" "),
      sentences: [
        "প্রতিদিন নিয়মিত অনুশীলন করলে আপনার টাইপিংয়ের গতি ও নির্ভুলতা দ্রুত বৃদ্ধি পাবে।"
      ]
    },
    {
      code: "ta", name: "Tamil", native: "தமிழ்", dir: "ltr", ime: true, wiki: "ta",
      words: "மற்றும் இது அது நான் நீ நாம் அவர்கள் வேலை நேரம் வாழ்க்கை கல்வி தமிழ் மொழி அறிவு பயிற்சி வேகம் துல்லியம் வெற்றி அமைதி மனம் புத்தகம்".split(" "),
      sentences: [
        "தினமும் தொடர்ந்து பயிற்சி செய்தால் தட்டச்சு வேகமும் துல்லியமும் சிறப்பாக உயரும்."
      ]
    },
    {
      code: "te", name: "Telugu", native: "తెలుగు", dir: "ltr", ime: true, wiki: "te",
      words: "మరియు ఇది అది నేను మీరు మనం వారు పని సమయం జీవితం విద్య తెలుగు భాష జ్ఞానం సాధన వేగం ఖచ్చితత్వం విజయం శాంతి పుస్తకం".split(" "),
      sentences: [
        "ప్రతిరోజూ క్రమం తప్పకుండా సాధన చేస్తే టైపింగ్ వేగం మరియు ఖచ్చితత్వం పెరుగుతాయి."
      ]
    },
    {
      code: "gu", name: "Gujarati", native: "ગુજરાતી", dir: "ltr", ime: true, wiki: "gu",
      words: "અને આ તે હું તમે આપણે તેઓ કામ સમય જીવન શિક્ષણ ગુજરાતી ભાષા જ્ઞાન મહાવરો ઝડપ ચોકસાઈ સફળતા શાંત મન પુસ્તક મિત્ર દેશ".split(" "),
      sentences: [
        "દરરોજ નિયમિત મહાવરો કરવાથી ટાઇપિંગની ઝડપ અને ચોકસાઈ બંને સુધરે છે."
      ]
    },
    {
      code: "es", name: "Spanish", native: "Español", dir: "ltr", ime: false, wiki: "es",
      words: "el la de que y a en un ser se no haber por con su para como estar tener le lo todo pero más hacer o poder decir este ir otro ese la si me ya ver porque dar cuando él muy sin vez mucho saber qué sobre mi alguno mismo yo también hasta año dos querer entre así primero desde grande eso ni nos llegar pasar tiempo".split(" "),
      sentences: [
        "La práctica constante y tranquila siempre supera a la prisa cuando buscas velocidad y precisión.",
        "Escribir con ritmo natural te permite pensar con claridad mientras tus dedos se mueven solos."
      ]
    },
    {
      code: "fr", name: "French", native: "Français", dir: "ltr", ime: false, wiki: "fr",
      words: "le de un être et à il avoir ne je son que se qui ce dans en du elle au pour pas que vous par sur faire plus dire me on mais nous comme ou si leur y aller voir savoir pouvoir falloir vouloir bien aussi tout autre même temps vie jour main mot".split(" "),
      sentences: [
        "La régularité et la précision construisent naturellement une grande vitesse de frappe.",
        "Prenez le temps de garder les poignets détendus et le regard fixé sur l'écran."
      ]
    },
    {
      code: "de", name: "German", native: "Deutsch", dir: "ltr", ime: false, wiki: "de",
      words: "der die und in den von zu das mit sich des auf für ist im dem nicht ein eine als auch es an werden aus er hat dass sie nach wird bei einer um am sind noch wie einem über einen so zum kann haben nur oder aber vor zur bis mehr durch man sein wurde jetzt".split(" "),
      sentences: [
        "Gleichmäßiges Üben stärkt das Muskelgedächtnis und reduziert Tippfehler zuverlässig.",
        "Wer zunächst auf Genauigkeit achtet, erreicht bald mühelos eine hohe Schreibgeschwindigkeit."
      ]
    },
    {
      code: "pt", name: "Portuguese", native: "Português", dir: "ltr", ime: false, wiki: "pt",
      words: "de a o que e do da em um para é com não uma os no se na por mais as dos como mas foi ao ele das tem à seu sua ou ser quando muito há nos já está eu também só pelo pela até isso ela entre era depois sem mesmo aos ter seus".split(" "),
      sentences: [
        "A prática diária transforma esforço consciente em fluidez natural no teclado.",
        "Mantenha o ritmo constante e priorize a precisão antes de buscar velocidade máxima."
      ]
    },
    {
      code: "it", name: "Italian", native: "Italiano", dir: "ltr", ime: false, wiki: "it",
      words: "di a da in con su per tra fra il lo la i gli le che e non un una si è come più ma sono nel nella alla questo quello essere avere fare dire andare tempo giorno mano lavoro vita mondo mente calma studio ritmo".split(" "),
      sentences: [
        "La costanza quotidiana rende la scrittura sulla tastiera fluida, precisa e naturale."
      ]
    },
    {
      code: "ru", name: "Russian", native: "Русский", dir: "ltr", ime: false, wiki: "ru",
      words: "и в не что он на я с со как а то все она так его но да ты к у же вы за бы по только ее мне было вот от меня еще нет о из ему теперь когда даже ну вдруг ли если уже или ни быть был него до вас нибудь".split(" "),
      sentences: [
        "Регулярная практика развивает уверенный ритм, точность и высокую скорость печати.",
        "Старайтесь не смотреть на клавиатуру и возвращать пальцы на основную позицию."
      ]
    },
    {
      code: "uk", name: "Ukrainian", native: "Українська", dir: "ltr", ime: false, wiki: "uk",
      words: "і в не що він на я з як а то все вона так його але та ти до ще вже за по тільки мені було від мене або чи бути час день життя робота слово мова наука практика швидкість точність успіх спокій".split(" "),
      sentences: [
        "Щоденна практика допомагає друкувати швидко, впевнено та майже без помилок."
      ]
    },
    {
      code: "ar", name: "Arabic", native: "العربية", dir: "rtl", ime: false, wiki: "ar",
      words: "في من على إلى عن مع هذا هذه ذلك التي الذي هو هي أن إن كان لا ما كل بعض عند بعد قبل وقت يوم عمل حياة علم لغة كتاب تعلم تدريب سرعة دقة نجاح هدوء تركيز يد كلمة".split(" "),
      sentences: [
        "الممارسة اليومية الهادئة تبني سرعة عالية ودقة ممتازة في الكتابة على لوحة المفاتيح.",
        "ركز على الدقة أولا وسوف تأتي السرعة تلقائيا مع مرور الوقت."
      ]
    },
    {
      code: "ur", name: "Urdu", native: "اردو", dir: "rtl", ime: true, wiki: "ur",
      words: "اور میں کا کی کے ہے ہیں کو سے پر یہ وہ جو ایک کر بھی ہی تو اب جب ہم آپ کام وقت زندگی تعلیم اردو زبان علم مشق رفتار درستگی کامیابی سکون دل کتاب".split(" "),
      sentences: [
        "روزانہ باقاعدہ مشق سے ٹائپنگ کی رفتار اور درستگی دونوں بہتر ہوتی ہیں۔"
      ]
    },
    {
      code: "fa", name: "Persian", native: "فارسی", dir: "rtl", ime: false, wiki: "fa",
      words: "در به از که و را با این آن یک هم برای است بود شد من تو ما شما کار زمان زندگی آموزش فارسی زبان تمرین سرعت دقت موفقیت آرامش کتاب".split(" "),
      sentences: [
        "تمرین منظم و روزانه سرعت و دقت شما را در تایپ به طور چشمگیری افزایش می‌دهد."
      ]
    },
    {
      code: "he", name: "Hebrew", native: "עברית", dir: "rtl", ime: false, wiki: "he",
      words: "של את לא הוא היא זה על עם כל גם או אם רק עד יש היה זמן יום עבודה חיים לימוד עברית שפה תרגול מהירות דיוק הצלחה ספר יד מילה".split(" "),
      sentences: [
        "תרגול יומי עקבי משפר את מהירות ההקלדה ואת רמת הדיוק לאורך זמן."
      ]
    },
    {
      code: "zh", name: "Chinese", native: "中文", dir: "ltr", ime: true, wiki: "zh",
      words: "的 一 是 在 不 了 有 和 人 这 中 大 为 上 个 国 我 以 要 他 时 来 用 们 生 到 作 地 于 出 就 分 对 成 会 可 主 发 年 动 同 工 也 能 下 过 子 说 产 种 面 而 方 后 多 定 行 学 法 所 民 得 经".split(" "),
      sentences: [
        "每天坚持安静练习，你的打字速度和准确率都会稳步提升。",
        "先保证输入准确，再逐步提高节奏，效率会高得多。"
      ]
    },
    {
      code: "ja", name: "Japanese", native: "日本語", dir: "ltr", ime: true, wiki: "ja",
      words: "私 あなた 時間 毎日 練習 速度 正確 集中 成長 仕事 学習 日本語 言葉 画面 入力 成功 習慣 静か リズム 基本 継続 目標 記録".split(" "),
      sentences: [
        "毎日の落ち着いた練習が、正確なタイピングと確かな速度を育てます。",
        "まずは正確さを意識して、少しずつリズムを上げていきましょう。"
      ]
    },
    {
      code: "ko", name: "Korean", native: "한국어", dir: "ltr", ime: true, wiki: "ko",
      words: "그 이 저 것 나 너 우리 시간 매일 연습 속도 정확 집중 성장 일 학습 한국어 단어 화면 입력 성공 습관 리듬 기본 계속 목표".split(" "),
      sentences: [
        "매일 꾸준히 연습하면 타자 속도와 정확도가 자연스럽게 향상됩니다.",
        "처음에는 정확도에 집중하고, 점차 편안한 리듬으로 속도를 높여 보세요."
      ]
    },
    {
      code: "el", name: "Greek", native: "Ελληνικά", dir: "ltr", ime: false, wiki: "el",
      words: "και το να με σε που για από δεν είναι θα μια ένα αυτό χρόνος ημέρα δουλειά ζωή μάθηση ελληνικά γλώσσα πρακτική ταχύτητα ακρίβεια επιτυχία ηρεμία".split(" "),
      sentences: [
        "Η καθημερινή εξάσκηση χτίζει σταθερό ρυθμό, ακρίβεια και υψηλή ταχύτητα πληκτρολόγησης."
      ]
    },
    {
      code: "tr", name: "Turkish", native: "Türkçe", dir: "ltr", ime: false, wiki: "tr",
      words: "ve bir bu da de için ile ne o ben sen biz ama çok daha var yok zaman gün iş hayat eğitim türkçe dil pratik hız doğruluk başarı odak sakin".split(" "),
      sentences: [
        "Düzenli pratik yapmak klavye hızınızı ve doğruluk oranınızı kalıcı olarak geliştirir."
      ]
    },
    {
      code: "pl", name: "Polish", native: "Polski", dir: "ltr", ime: false, wiki: "pl",
      words: "i w nie na z do się to jest że o jak ale czy po za od dla czas dzień praca życie nauka polski język praktyka szybkość dokładność sukces spokój".split(" "),
      sentences: [
        "Codzienna spokojna praktyka buduje płynność, dokładność i wysoką szybkość pisania."
      ]
    },
    {
      code: "vi", name: "Vietnamese", native: "Tiếng Việt", dir: "ltr", ime: true, wiki: "vi",
      words: "và là của có trong không được một người thời gian mỗi ngày luyện tập tốc độ chính xác tập trung học tiếng việt công việc thành công thói quen nhịp".split(" "),
      sentences: [
        "Luyện tập đều đặn mỗi ngày giúp bạn nâng cao cả tốc độ lẫn độ chính xác khi gõ phím."
      ]
    },
    {
      code: "id", name: "Indonesian", native: "Bahasa Indonesia", dir: "ltr", ime: false, wiki: "id",
      words: "yang dan di ke dari ini itu untuk dengan pada adalah tidak akan bisa ada kami kita mereka waktu hari kerja hidup belajar latihan cepat akurat fokus sukses tenang".split(" "),
      sentences: [
        "Latihan rutin setiap hari membantu membangun kecepatan dan ketepatan mengetik secara alami."
      ]
    },
    {
      code: "th", name: "Thai", native: "ไทย", dir: "ltr", ime: true, wiki: "th",
      words: "และ ใน ของ มี ที่ เป็น ไม่ ได้ เวลา วัน ทำงาน ชีวิต การเรียน ภาษาไทย ฝึกฝน ความเร็ว แม่นยำ สำเร็จ สงบ สมาธิ".split(" "),
      sentences: [
        "การฝึกพิมพ์อย่างสม่ำเสมอทุกวันจะช่วยเพิ่มทั้งความเร็วและความแม่นยำได้อย่างมั่นคง"
      ]
    },
    {
      code: "sw", name: "Swahili", native: "Kiswahili", dir: "ltr", ime: false, wiki: "sw",
      words: "na kwa ya wa katika ni si au kama hili ile muda siku kazi maisha elimu kiswahili lugha mazoezi kasi usahihi mafanikio utulivu".split(" "),
      sentences: [
        "Mazoezi ya kila siku hujenga kasi na usahihi mkubwa wa kuandika kwenye kibodi."
      ]
    },
    {
      code: "nl", name: "Dutch", native: "Nederlands", dir: "ltr", ime: false, wiki: "nl",
      words: "de het een van en in te is op dat voor met zijn die niet aan er ook als bij maar om tot tijd dag werk leven leren nederlands taal oefenen snelheid precies succes".split(" "),
      sentences: [
        "Dagelijks rustig oefenen zorgt vanzelf voor meer ritme, nauwkeurigheid en typsnelheid."
      ]
    },
    {
      code: "sv", name: "Swedish", native: "Svenska", dir: "ltr", ime: false, wiki: "sv",
      words: "och i att det som en på är av för med till den har inte om ett vi men så tid dag arbete liv lärande svenska språk träna hastighet noggrannhet framgång".split(" "),
      sentences: [
        "Regelbunden träning bygger snabbt både säkerhet, flyt och hög skrivhastighet."
      ]
    }
  ];

  function getActiveCode() {
    try {
      const code = localStorage.getItem(STORE_KEY) || "en";
      return LIST.some((l) => l.code === code) ? code : "en";
    } catch {
      return "en";
    }
  }

  function setActiveCode(code) {
    if (!LIST.some((l) => l.code === code)) return;
    try {
      localStorage.setItem(STORE_KEY, code);
    } catch {}
  }

  function getActive() {
    const code = getActiveCode();
    return LIST.find((l) => l.code === code) || LIST[0];
  }

  function detectDir(text, fallback = "ltr") {
    const sample = String(text || "").slice(0, 80);
    if (RTL_REGEX.test(sample)) return "rtl";
    return fallback || "ltr";
  }

  function isCJK(text) {
    return CJK_REGEX.test(String(text || "").slice(0, 40));
  }

  function generateText(count = 40, seed = null) {
    const lang = getActive();
    if (lang.code === "en" || !lang.words || lang.words.length === 0) return null; // use standard English engine
    const rand = seed && KP.Engine ? KP.Engine.mulberry32(KP.Engine.hashSeed(seed)) : Math.random;
    const sep = lang.code === "zh" || lang.code === "ja" || lang.code === "th" ? " " : " ";
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(lang.words[Math.floor(rand() * lang.words.length)]);
    }
    return out.join(sep);
  }

  // Split text safely into user-perceived grapheme clusters so combining marks (Devanagari, Thai, Arabic, Vietnamese) stay intact!
  function splitGraphemes(text) {
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      const seg = new Intl.Segmenter(getActiveCode() || "en", { granularity: "grapheme" });
      return Array.from(seg.segment(text), (s) => s.segment);
    }
    return Array.from(text);
  }

  return {
    LIST,
    getActiveCode,
    setActiveCode,
    getActive,
    detectDir,
    isCJK,
    generateText,
    splitGraphemes
  };
})();
