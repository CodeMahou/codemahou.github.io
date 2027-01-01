(function () {
  "use strict";

  const DICT = {
    en: {
      backPortfolio: "← All Apps",
      badge: "7 Egyptian Card Games • Baladi Café",
      title: "El-Komi: Egyptian Card Games",
      lead: "Play 7 classic Egyptian card games in one richly crafted Baladi Café app with original Oud music and interactive Tea Rounds! Challenge 3-level Offline AI (Beginner, Medium, Moallem), host Local Wi-Fi & Hotspot tables with zero internet, or join Online Public & Private rooms via 6-letter codes & QR invites in 12 languages.",
      btnPlay: "Get it on Google Play",
      btnPolicy: "Privacy Policy",
      gamesHeader: "🃏 7 Authentic Egyptian Card Games",
      gamesSub: "Every mode is powered by a faithful rule engine, smart AI, auto-save, Local Wi-Fi, and Online multiplayer.",
      g1Title: "♦️ El-Komi (Flying Komi)",
      g1Desc: "Authentic Egyptian rules: opening 4-card check, pile stacking, Basra, Jack Basra (10 or 30 pts), Komi Burn, card count, 150 Fora & 210 Faysal for 2, 3, or 4 players (2v2).",
      g2Title: "🎯 Classic Basra",
      g2Desc: "Classic sum-capture Basra with 7♦ Komi sweeps (sum ≤ 10 with no face cards), Jack captures, and automatic visual highlighting for multi-card table combinations.",
      g3Title: "👑 El-Shayeb & El-Bosta",
      g3Desc: "El-Shayeb (51-card Old Maid) with interactive opponent card fan & suspense effects, plus fast-paced El-Bosta (Egyptian Crazy Eights) with 7 wilds, +2 stacking, skips, and reversals.",
      g4Title: "🏆 Tarneeb (2v2 Partnership)",
      g4Desc: "Classic 4-player partnership bidding (7 to 13), trump suit selection, smart partner-aware AI, and trick-taking matches to 31, 41, or 61.",
      g5Title: "🃏 Egyptian Concan (Rummy)",
      g5Desc: "Double 52-card deck + 2 Jokers, sets & runs melding, lay-offs, Joker swaps, and strategic closing for 2 to 4 players.",
      g6Title: "📊 Estimation (4-Player)",
      g6Desc: "Individual 4-player trick-taking with Call, With, Dash Call, strict last-bidder (sum ≠ 13) rule, and authentic Egyptian positive/negative scoring.",
      featHeader: "✨ Crafted for the Ultimate Café Table",
      featSub: "Designed for smooth native Android performance whether you are online with friends or offline on the go.",
      f1Title: "☕ Interactive Tea Round & Oud Music",
      f1Desc: "A steaming Egyptian glass of tea arrives on a brass tray mid-match — sip it yourself or treat the whole table, accompanied by original Oud loops and crisp card SFX.",
      f2Title: "🌍 Public & Private Online Rooms",
      f2Desc: "Jump into Quick Match or create Private 6-letter rooms with instant QR codes & Share Sheet links, live presence tracking, and optional AI takeover if someone disconnects.",
      f3Title: "📡 Offline Local Wi-Fi & Hotspot",
      f3Desc: "Play with friends on the same Wi-Fi or mobile hotspot with zero internet via automatic NSD room discovery, direct IP join, or zero-permission QR scan.",
      f4Title: "🧠 3-Tier Smart AI (\"Moallem\" Mode)",
      f4Desc: "Practice solo against Beginner, Medium, or Moallem AI with real card-counting memory, 2v2 partner awareness, and automatic offline save & resume.",
      f5Title: "🌐 12 Global Languages (RTL & LTR)",
      f5Desc: "Instant in-app switching across Arabic, English, French, German, Spanish, Portuguese, Turkish, Russian, Indonesian, Hindi, Japanese, and Simplified Chinese.",
      f6Title: "🎨 Table Themes, Guides & Stats",
      f6Desc: "Customize felt table themes, Egyptian card backs, Portrait/Landscape orientation, animation speed, illustrated How-to-Play guides, and personal Fora win stats.",
      shotsHeader: "App Screenshots",
      shotsSub: "Explore El-Komi's Baladi Café table, multiplayer lobbies, and themes in English and Arabic."
    },
    ar: {
      backPortfolio: "→ جميع التطبيقات",
      badge: "7 ألعاب كوتشينة مصرية • القهوة البلدي",
      title: "الكومى: ألعاب الكوتشينة المصرية",
      lead: "استمتع بـ 7 ألعاب كوتشينة مصرية أصيلة في تطبيق واحد فخم بأجواء القهوة البلدي وموسيقى العود الأصلية وميزة \"دور الشاي\" التفاعلية! العب أوفلاين ضد ذكاء اصطناعي (مبتدئ، متوسط، معلم)، أو مع أصحابك على نفس شبكة الـ Wi-Fi والهوتسبوت بدون نت، أو أونلاين بغرف عامة وخاصة بكود من 6 حروف ومسح QR وبـ 12 لغة.",
      btnPlay: "حمّله مجاناً من Google Play",
      btnPolicy: "سياسة الخصوصية",
      gamesHeader: "🃏 7 ألعاب كوتشينة مصرية أصيلة",
      gamesSub: "كل لعبة مبنية بمحرك قواعد دقيق، وذكاء اصطناعي متدرج، وحفظ تلقائي، ولعب جماعي محلي وأونلاين.",
      g1Title: "♦️ الكومي الطاير (El-Komi)",
      g1Desc: "القواعد المصرية الأصيلة كاملة: مراجعة أول 4 ورقات، التراكم، البصرة، بصرة الولد (10 أو 30 نقطة)، حرق الكومي، عدّ الورق، الفورة (150) والفيصل (210) لـ 2 أو 3 أو 4 لاعبين (2 ضد 2).",
      g2Title: "🎯 البصرة التجميع (Classic Basra)",
      g2Desc: "تجميع الورق على الأرض، قواعد الكومي 7♦ (مجموع ≤ 10 بدون صور)، الولد، والبصرات مع تمييز تلقائي للورق المسحوب.",
      g3Title: "👑 الشايب والبوستة (السبعة)",
      g3Desc: "لعبة الشايب (51 ورقة) بمروحة ورق الخصم للسحب باللمس وتأثيرات التوتر، بالإضافة للبوستة السريعة بتغيير اللون بالـ 7 وتراكم السحب (+2) وتخطي الدور والعكس.",
      g4Title: "🏆 الطرنيب (2 ضد 2)",
      g4Desc: "طلبات من 7 إلى 13، اختيار الحكم (الطرنيب)، وذكاء اصطناعي متعاون مع الشريك في مباريات حتى 31 أو 41 أو 61.",
      g5Title: "🃏 الكونكان المصري (Concan)",
      g5Desc: "كوتشينتين + 2 جوكر، النزول بالمجموعات والترتيب، الفرد وتبديل الجوكر، والتقفيل الذكي لـ 2 إلى 4 لاعبين.",
      g6Title: "📊 الاستيميشن (4 لاعبين)",
      g6Desc: "لعب فردي لـ 4 لاعبين بنظام الكول (Call) والوذ (With) والداش كول (Dash Call) وقيد آخر لاعب (المجموع ≠ 13) بحساب النقاط المصري الأصيل.",
      featHeader: "✨ مميزات قهوة الكومى",
      featSub: "تجربة عربية أصيلة مصممة بعناية لتشتغل بسلاسة في كل مكان سواء معاك نت أو لأ.",
      f1Title: "☕ دور الشاي التفاعلي وموسيقى العود",
      f1Desc: "كوباية الشاي المصرية بالبخار المتحرك على صينية نحاس تنزل أثناء اللعب — اشربها أو اعزم الترابيزة كلها مع موسيقى عود أصلية ومؤثرات صوتية متقنة.",
      f2Title: "🌍 غرف أونلاين عامة وخاصة",
      f2Desc: "ادخل مباراة سريعة أو أنشئ غرفة خاصة بكود من 6 حروف وشاركه بالـ QR أو روابط المشاركة، مع متابعة الاتصال الحية وتبديل ذكي بالذكاء الاصطناعي عند الانقطاع.",
      f3Title: "📡 شبكة محلية Wi-Fi وهوتسبوت بدون نت",
      f3Desc: "العب مع أصحابك على نفس الواي فاي أو الهوتسبوت بدون إنترنت عبر الاكتشاف التلقائي للغرف القريبة أو الدخول بالـ IP أو مسح رمز QR بدون صلاحيات كاميرا.",
      f4Title: "🧠 ذكاء اصطناعي بـ 3 مستويات (المعلم)",
      f4Desc: "تحدّى الذكاء الاصطناعي (مبتدئ، متوسط، معلم) بذاكرة حقيقية تعدّ الورق النازل وتعاون ذكي في 2 ضد 2 مع حفظ واستئناف تلقائي للمباريات الأوفلاين.",
      f5Title: "🌐 12 لغة عالمية (RTL و LTR)",
      f5Desc: "تبديل فوري داخل التطبيق بين العربية والإنجليزية والفرنسية والألمانية والإسبانية والبرتغالية والتركية والروسية والإندونيسية والهندية واليابانية والصينية.",
      f6Title: "🎨 ثيمات الطاولات ودليل القواعد والإحصائيات",
      f6Desc: "خصّص شكل الطاولة وظهر الورق واتجاه الشاشة (طولي/عرضي) وسرعة اللعب، مع شرح مصوّر لكل لعبة وتتبع الفورات وأدوار الشاي.",
      shotsHeader: "لقطات شاشة اللعبة",
      shotsSub: "تعرّف على أجواء قهوة الكومى والغرف الجماعية والثيمات باللغتين العربية والإنجليزية."
    }
  };

  function syncLocalizedImages() {
    const isAr = document.documentElement.lang === "ar";
    document.querySelectorAll("img[data-src-en][data-src-ar]").forEach(img => {
      const target = isAr ? img.getAttribute("data-src-ar") : img.getAttribute("data-src-en");
      if (target && img.getAttribute("src") !== target) {
        img.setAttribute("src", target);
      }
    });
  }

  window.initCodeMahouAppPage({ dict: DICT, defaultLang: "ar" });
  syncLocalizedImages();

  const observer = new MutationObserver(syncLocalizedImages);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
})();
