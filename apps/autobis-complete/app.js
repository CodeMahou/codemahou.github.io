(function () {
  "use strict";

  const DICT = {
  ar: {
    navPrivacy: "🛡️ سياسة الخصوصية",
    navHome: "🏠 كل تطبيقات الاستوديو",
    heroBadge: "لعبة الشلة واللمة رقم #1 بالعربي والإنجليزي",
    heroTitle: 'أوتوبيس كومبليت — <span class="gradient-text">كشكول الذكريات</span> مع شلتك في أي مكان!',
    heroLead: "استرجع ذكريات الكشكول المسطر والقلم الجاف الأزرق وختم الدرجة النهائية 10/10! العب (ولد، بنت، حيوان، نبات، جماد، بلد + 36 فئة مبتكرة) مع أصحابك على نفس شبكة الـ Wi-Fi أو الـ Hotspot بدون إنترنت، أو أونلاين بكود الغرفة ومسح الـ QR السريع، أو ضد لاعبين افتراضيين أذكياء (Bots).",
    btnPlayStore: "حمّل اللعبة مجاناً من Google Play",
    btnPolicy: "سياسة الخصوصية الرسمية",
    cardTitle: "🚌 أوتوبيس كومبليت (الإصدار الكامل)",
    specPkg: "معرّف الحزمة",
    specModes: "أطوار اللعب",
    specModesVal: "Wi-Fi / Hotspot محلي • أونلاين • Bots",
    specLangs: "اللغات المدعومة",
    specLangsVal: "العربية (أ-ي) والإنجليزية (A-Z)",
    specTemplates: "القوالب والأفكار",
    specTemplatesVal: "4 قوالب جاهزة + 36 فكرة + تصميم حر",
    featTitle: "✨ أهم مميزات لعبة أوتوبيس كومبليت",
    featSub: "تجربة كشكول تفاعلية مصممة لأقصى حماس وسرعة على جميع الهواتف.",
    f1Title: "📡 ٣ طرق لعب جماعية وفردية",
    f1_1: "شبكة محلية / Hotspot بدون إنترنت: اكتشاف تلقائي للغرف القريبة أو انضمام فوري بمسح كود الـ QR بالكاميرا.",
    f1_2: "غرف أونلاين سريعة: أنشئ غرفة بكود قصير وشارك رابط الدعوة المباشر على واتساب ليفتح اللعبة على الغرفة فوراً.",
    f1_3: "تحدي الكمبيوتر (Smart Bots): العب في أي وقت ضد شخصيات ذكية (سارة الدحيحة، كريم السريع، عمر الفنان).",
    f2Title: "🖍️ تصحيح جماعي عادل بالقلم الأحمر",
    f2_1: "منع تصحيح اللاعب لنفسه: يصحح كل لاعب إجابات المنافسين فقط (10 صح فريد، 5 مكرر، 0 خطأ) والأغلبية تحسم الدرجة والهوست يكسر التعادل.",
    f2_2: "مدقق لغوي ذكي (عربي/إنجليزي): يقبل الكلمات مع أو بدون (ال التعريف / The) ويوحد الهمزات تلقائياً ويكتشف الإجابات المكررة.",
    f2_3: "وقت الجولة والتصحيح قابل للتخصيص: شريط أوتوبيس علوي ثابت يعرض العد التنازلي طوال الوقت دون أن يختفي أثناء التمرير.",
    f3Title: "💡 وسائل مساعدة، تراكات موسيقية، وأرشيف",
    f3_1: "٣ وسائل مساعدة تكتيكية: برشامة التلميح 💡، الحبر السري 🖋️ (يحمي إجابتك بـ 10 درجات حتى لو تكررت!)، ووقت إضافي +15 ثانية ⏳.",
    f3_2: "صندوق موسيقى بـ ٥ تراكات + وضع عشوائي: ألحان حماسية متنوعة لتكسر الملل مع مؤثرات كلاكس الأوتوبيس والأختام.",
    f3_3: "كشكول الذكريات ودرع VIP للهوست: احفظ نتائج سهراتك في الأرشيف، وإذا كان الهوست مشتركاً في VIP تُعفى الغرفة بالكامل من الإعلانات!"
  },
  en: {
    navPrivacy: "🛡️ Privacy Policy",
    navHome: "🏠 All Studio Apps",
    heroBadge: "THE #1 BILINGUAL SCATTERGORIES PARTY NOTEBOOK GAME",
    heroTitle: 'Autobis Complete — <span class="gradient-text">Scattergories Notebook</span> Party Game!',
    heroLead: "Relive the classic paper-and-pen 'Stop the Bus' challenge! Play in Arabic (أ-ي) or English (A-Z) with friends over Local Wi-Fi / Mobile Hotspot offline, join online rooms via instant QR scan or direct invite links, or challenge clever AI Bots.",
    btnPlayStore: "Get It Free on Google Play",
    btnPolicy: "Official Privacy Policy",
    cardTitle: "🚌 Autobis Complete (Party Edition)",
    specPkg: "Package ID",
    specModes: "Game Modes",
    specModesVal: "Local Wi-Fi/Hotspot • Online • Smart Bots",
    specLangs: "Supported Languages",
    specLangsVal: "Arabic (أ-ي) & English (A-Z)",
    specTemplates: "Templates & Categories",
    specTemplatesVal: "4 Presets + 36 Ideas + Custom Builder",
    featTitle: "✨ Complete Feature Highlights",
    featSub: "A nostalgic ruled-notebook party experience engineered for 60fps performance.",
    f1Title: "📡 3 Multiplayer & Solo Modes",
    f1_1: "Offline Local Wi-Fi / Hotspot: Auto-discover nearby rooms on the same network or scan the Host's QR code with the built-in camera scanner.",
    f1_2: "Online Room Codes & Deep Links: Share a QR card image or a direct join link on WhatsApp that opens the game straight inside your room.",
    f1_3: "Smart AI Classmate Bots: Practice or play solo anytime against Sarah Genius, Leo Speedy, and Maya Creative.",
    f2Title: "🖍️ Fair Peer-Only Red-Pen Grading",
    f2_1: "Peer-Only Voting: Players see their own answer for comparison only and grade opponents (10 Unique, 5 Duplicate, 0 Wrong). Majority rules & Host breaks ties!",
    f2_2: "Smart Bilingual Validator: Automatically normalizes Arabic Hamzas, ignores leading 'ال' / 'The', and highlights duplicate answers.",
    f2_3: "Pinned Bus Countdown & Custom Timers: Non-scrolling top bus timer bar plus customizable round and grading durations (1–10 minutes).",
    f3Title: "💡 Tactical Power-ups & 5-Track Jukebox",
    f3_1: "3 Tactical Tools (Max 3/Game): Hint Note 💡, Secret Ink Stamp 🖋️ (protects your answer for a full 10 pts even if duplicated!), and +15s Extra Time ⏳.",
    f3_2: "5-Track Music Jukebox + Auto-Shuffle: Switch between 5 upbeat polyphonic background tracks with authentic bus horn and stamp SFX.",
    f3_3: "Memory Notebook & Host VIP Shield: Save match standings forever, and if the Host is a VIP subscriber, the entire room plays 100% ad-free!"
  }
};

  window.initCodeMahouAppPage({ dict: DICT, defaultLang: "ar" });

// Smart Deep-Link Redirector for WhatsApp / Telegram Room Invites
(function handleRoomInviteQuery() {
  const params = new URLSearchParams(window.location.search);
  const target = params.get("target") || params.get("code");
  const mode = params.get("mode") || "online";
  const code = params.get("code") || target;
  if (!target) return;

  const banner = document.getElementById("roomJoinBanner");
  const sub = document.getElementById("roomJoinSub");
  const btn = document.getElementById("openInAppBtn");
  if (banner && sub && btn) {
    banner.style.display = "block";
    sub.textContent = `كود الغرفة: ${code} (${mode === "local" ? "شبكة محلية Wi-Fi / Hotspot: " + target : "غرفة أونلاين"})`;
    const qs = `mode=${encodeURIComponent(mode)}&target=${encodeURIComponent(target)}&code=${encodeURIComponent(code)}`;
    const customSchemeUrl = `autobis://join?${qs}`;
    const androidIntentUrl = `intent://join?${qs}#Intent;scheme=autobis;package=com.codemahou.autobis_complete;S.browser_fallback_url=${encodeURIComponent("https://play.google.com/store/apps/details?id=com.codemahou.autobis_complete")};end`;

    const isAndroid = /Android/i.test(navigator.userAgent);
    btn.href = isAndroid ? androidIntentUrl : customSchemeUrl;

    // Automatically trigger the app open intent immediately upon page load!
    setTimeout(() => {
      window.location.href = customSchemeUrl;
    }, 120);
    if (isAndroid) {
      setTimeout(() => {
        window.location.href = androidIntentUrl;
      }, 650);
    }
  }
})();
})();
