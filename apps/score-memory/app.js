(function () {
  "use strict";

  const DICT = {
  ar: {
    navPrivacy: "🛡️ سياسة الخصوصية",
    navHome: "🏠 كل تطبيقات الاستوديو",
    heroBadge: "رفيق جلسات الدومينو والورق والألعاب اللوحية بـ 14 لغة",
    heroTitle: 'Score Memory — <span class="gradient-text">حاسبة نقاط الألعاب</span> الذكية مع شلتك!',
    heroLead: "ودّع الورقة والقلم والخلافات على الحساب! سجّل نقاط أكثر من 22 لعبة جاهزة (دومينو 101، دومينو الأمريكاني مضاعفات 5، بلوت، طرنيب، تركس، أونو، كاتان، سكرو والمزيد) مع عدّاد نقاط الدومينو بالكاميرا (AI)، الإدخال الصوتي، نرد وعملة ثلاثية الأبعاد، ومشاركة القواعد بمسح الـ QR!",
    btnPlayStore: "حمّل التطبيق مجاناً من Google Play",
    btnPolicy: "سياسة الخصوصية الرسمية",
    cardTitle: "👑 Score Memory: Game Scorekeeper",
    specPresets: "قوالب الألعاب",
    specPresetsVal: "+22 لعبة جاهزة + صانع قوالب & QR",
    specAI: "الأدوات الذكية",
    specAIVal: "كاميرا دومينو AI • إدخال صوتي • حاسبة",
    specLangs: "اللغات والثيمات",
    specLangsVal: "14 لغة عالمية • 3 ثيمات • نسخ سحابي",
    featTitle: "✨ أهم مميزات تطبيق Score Memory",
    featSub: "مصمم خصيصاً لسهرات الألعاب العائلية والتنافسية بسرعة فائقة وبدون إنترنت.",
    f1Title: "🎲 +22 لعبة جاهزة ومشاركة بالـ QR",
    f1_1: "قوالب جاهزة لكل الألعاب: دومينو (101 ومضاعفات الـ 5)، بلوت (152)، طرنيب، تركس، هند، سكرو، أونو، كاتان، طاولة، شطرنج والمزيد.",
    f1_2: "صانع القواعد المخصصة ومسح QR: صمّم قواعد لعبتك الخاصة وشاركها مع أصدقائك بمسح الباركود بالكاميرا فوراً.",
    f1_3: "الفرق المحفوظة وبدء بلمسة واحدة: احفظ شلتك المعتادة وابدأ مباراة جديدة من الشاشة الرئيسية بضغطة زر.",
    f2Title: "📷 كاميرا دومينو AI ولوحة نتائج مزدوجة",
    f2_1: "عدّاد نقاط الدومينو بالكاميرا (AI): التقط صورة لقطع الدومينو المتبقية على الطاولة ليقوم التطبيق بعدّ النقاط تلقائياً أو استخدم لوحة القطع البصرية.",
    f2_2: "وضعان للعرض المباشر: بدّل بلمسة بين جدول الجولات التفصيلي (Ledger View) وبطاقات الطاولة الكبيرة (Big Table Cards) الواضحة لكل الجالسين.",
    f2_3: "إدخال صوتي وحاسبة مدمجة: أضف النقاط بصوتك أو استخدم الحاسبة المصغرة مع تبديل الموزع وتاج المتصدر تلقائياً.",
    f3Title: "🏆 إحصائيات 1 ضد 1، أدوات 3D، ونسخ سحابي",
    f3_1: "احتفال الفوز وقاعة الأساطير: مؤثرات تصفيق حية، رسم بياني لمسار المباراة، وألقاب مميزة مع إحصائيات المواجهات المباشرة 1v1.",
    f3_2: "حقيبة أدوات الطاولة والبطولات: نرد ثلاثي الأبعاد (1D / 2D / 3D)، رمي العملة 3D، قرعة من يبدأ، مؤقت الدور، وجدول بطولات خروج المغلوب.",
    f3_3: "14 لغة و3 ثيمات ونسخ Google Drive: ثيمات (OLED داكن، لاونج، ونهاري) مع نسخ احتياطي سحابي آمن عبر Google Drive."
  },
  en: {
    navPrivacy: "🛡️ Privacy Policy",
    navHome: "🏠 All Studio Apps",
    heroBadge: "THE ULTIMATE TABLETOP & GAME NIGHT SCOREKEEPER IN 14 LANGUAGES",
    heroTitle: 'Score Memory — Smart <span class="gradient-text">Game Scorekeeper</span> &amp; AI Domino Counter!',
    heroLead: "Ditch scrap paper and mental math! Track scores effortlessly across 22+ built-in presets (Dominoes 101, All Fives, Baloot, Tarneeb, Uno, Catan, Spades, Rummy & more) with an AI Domino Camera Pip Counter, Voice Score Entry, 3D Dice & Coin Toolkit, and instant QR Rule Sharing!",
    btnPlayStore: "Get It Free on Google Play",
    btnPolicy: "Official Privacy Policy",
    cardTitle: "👑 Score Memory: Game Scorekeeper",
    specPresets: "Game Presets",
    specPresetsVal: "22+ Built-In + Custom Builder & QR",
    specAI: "Smart Tools",
    specAIVal: "AI Domino Camera • Voice Entry • Mini Calc",
    specLangs: "Languages & Themes",
    specLangsVal: "14 Languages • 3 Themes • Drive Cloud Sync",
    featTitle: "✨ Complete Feature Highlights",
    featSub: "Engineered for fast, offline-first tabletop game nights with friends and family.",
    f1Title: "🎲 22+ Game Presets & Camera QR Sharing",
    f1_1: "22+ Built-In Cultural & Global Games: Dominoes 101, All Fives (Muggins), Mexican Train, Baloot, Tarneeb, Trix, Uno, Catan, Spades, Rummy, Skyjo, Backgammon & more.",
    f1_2: "Custom Rule Builder & QR Scanner: Configure win conditions, elimination limits, and quick-score buttons, then share rules instantly via Camera QR scan.",
    f1_3: "1-Tap Crew Quick-Start: Save your regular game night groups and launch a match in one tap from the Home screen.",
    f2Title: "📷 AI Domino Camera Scanner & Dual Scoreboard",
    f2_1: "AI Domino Camera Pip Counter: Snap a photo of remaining domino tiles on the table to automatically detect and sum pips, or use the interactive visual tile tapper.",
    f2_2: "Dual Scoreboard Views: Switch seamlessly between the round-by-round Ledger Table View and Big Table Cards Mode readable from across the table.",
    f2_3: "Voice Score Entry & Built-In Mini Calculator: Dictate round scores hands-free or sum complex hands with automatic dealer rotation and leader crown tracking.",
    f3Title: "🏆 1v1 Rivalry Stats, 3D Toolkit & Cloud Sync",
    f3_1: "Victory Fanfare & Hall of Fame: Celebrate wins with synthesized crowd applause, match momentum line graphs, Hall of Fame titles, and lifetime 1v1 rivalry records.",
    f3_2: "3D Tabletop Toolkit & Knockout Brackets: Built-in 3D Animated Dice Roller (1D/2D/3D), 3D Coin Flip, random starter picker, custom turn timer, and 4-player tournament brackets.",
    f3_3: "14 Languages, 3 Themes & Google Drive Backup: Play in 14 native languages across OLED Dark, Lounge, and Daylight themes with encrypted Google Drive cloud backup."
  }
};

  window.initCodeMahouAppPage({ dict: DICT, defaultLang: "ar" });
})();
