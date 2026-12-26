(function () {
  "use strict";

  const DICT = {
  ar: {
    brandName: "Code Mahou • كروت الذاكرة الملكية",
    navPrivacy: "🛡️ سياسة الخصوصية",
    navHome: "🏠 كل تطبيقات الاستوديو",
    openRoomNow: "فتح الغرفة داخل اللعبة الآن",
    downloadAppShort: "تحميل من Google Play",
    heroBadge: "لعبة الذكاء والكوتشينة الملكية • أونلاين وبدون إنترنت",
    heroTitle: 'كروت الذاكرة الملكية — <span class="gradient-text">تحدي الكوتشينة</span> والأنمي مع أصدقائك!',
    heroLead: "اختبر قوة ذاكرتك وسرعة بديهتك في تجربة كوتشينة ملكية فاخرة برسومات أنمي أصلية! العب أونلاين بكود الغرفة ومسح QR، أو على نفس شبكة الـ Wi-Fi والهوتسبوت بدون نت، أو على نفس الهاتف (Pass & Play)، أو تحدَّ الذكاء الاصطناعي واجمع 28 بطلاً و6 طاولات ملكية.",
    btnPlayStore: "حمّل اللعبة مجاناً من Google Play",
    btnPolicy: "سياسة الخصوصية الرسمية",
    cardTitle: "👑 كروت الذاكرة الملكية (Royal Memory Cards)",
    specModes: "أوضاع اللعب",
    specModesVal: "أونلاين • Wi-Fi محلي • Pass & Play • AI",
    specDecks: "أحجام الطاولة",
    specDecksVal: "12 • 16 • 20 • 24 • 36 • 52 كارت",
    specShop: "التخصيص الملكي",
    specShopVal: "28 بطل أنمي • 6 طاولات • 12 ظهر كارت",
    specLangs: "اللغات والإنجازات",
    specLangsVal: "العربية (RTL) والإنجليزية • 16 إنجاز Play Games",
    statHeroes: "بطل أنمي أصلي",
    statTables: "طاولات ملكية فاخرة",
    statCards: "ورقة كوتشينة بدون تمرير",
    statAchieve: "إنجاز Google Play Games",
    featTitle: "✨ أهم مميزات كروت الذاكرة الملكية",
    featSub: "تجربة كوتشينة وذكاء سلسة مصممة للعب الفردي والعائلي والتنافسي أونلاين وبدون إنترنت.",
    f1Title: "🌍 5 أوضاع لعب (أونلاين وبدون نت)",
    f1_1: "<strong>تحديات أونلاين مباشرة (Online PvP):</strong> أنشئ غرفة عامة أو خاصة محمية بكلمة مرور وادعُ أصدقاءك فوراً عبر <strong>رمز QR</strong> أو <strong>واتساب</strong> أو رابط مباشر.",
    f1_2: "<strong>لعب محلي بدون إنترنت (Wi-Fi / Hotspot):</strong> اكتشاف تلقائي للغرف القريبة على نفس الشبكة للعب الجماعي بدون استهلاك بيانات.",
    f1_3: "<strong>ذكاء اصطناعي + Pass &amp; Play + التحدي اليومي:</strong> تحدَّ 3 مستويات صعوبة للبوتات، أو حتى 4 لاعبين على جهاز واحد، أو لوحة التحدي اليومي العالمية كل 24 ساعة.",
    f2Title: "♠️ أوراق كوتشينة أصيلة وقواعد مرنة",
    f2_1: "<strong>3 قواعد تطابق تناسب الجميع:</strong> الرقم والنوع (تطابق تام)، الرقم واللون (كوتشينة واحدة حقيقية 52 ورقة)، أو الرقم فقط للعب السريع.",
    f2_2: "<strong>6 أحجام طاولات كاملة بدون تمرير:</strong> اختر بين 12، 16، 20، 24، 36، أو 52 كارت كاملة بتصميم كلاسيكي واضح وسلس.",
    f2_3: "<strong>مؤقت دور اختياري وتلميحات ذهبية:</strong> يختار المضيف وقت الدور (بدون مؤقت، 10، 15، 20، أو 30 ثانية) مع إضاءة ذهبية واضحة عند استخدام التلميح.",
    f3Title: "👑 متجر ملكي ضخم ومكافآت وإنجازات",
    f3_1: "<strong>28 بطل أنمي ومغامرو البحار:</strong> اجمع شخصيات نادرة وملحمية وأسطورية أصلية 100% مع 6 خلفيات طاولات (الزمرد الملكي، سفينة المحيط، الساكورا، الفراعنة، النجوم، ومخمل VIP).",
    f3_2: "<strong>تخصيص شامل:</strong> 12 تصميماً فاخراً لظهر الكوتشينة، 8 أشكال لورق اللعب، 10 إطارات ملكية للبروفايل، وتصدير بطاقة الفوز للمشاركة.",
    f3_3: "<strong>مهام ومكافآت وPlay Games:</strong> دخول يومي 7 أيام، عجلة الحظ المجانية، 5 مهام يومية + 3 أسبوعية، و16 إنجازاً ولوحتا صدارة عالميتان عبر Google Play Games."
  },
  en: {
    brandName: "Code Mahou • Royal Memory Cards",
    navPrivacy: "🛡️ Privacy Policy",
    navHome: "🏠 All Studio Apps",
    openRoomNow: "Open Room in Game Now",
    downloadAppShort: "Download on Google Play",
    heroBadge: "ONLINE & OFFLINE ANIME PLAYING-CARD MEMORY GAME",
    heroTitle: 'Royal Memory Cards — <span class="gradient-text">Classic Deck PvP</span> &amp; Anime Heroes!',
    heroLead: "Sharpen your mind at a royal emerald card table! Battle friends live in Online PvP with instant QR & WhatsApp invites, play offline over Local Wi-Fi / Hotspot or Pass & Play (2–4 players), challenge smart AI bots, and collect 28 original anime heroes across 6 royal tables.",
    btnPlayStore: "Get It Free on Google Play",
    btnPolicy: "Official Privacy Policy",
    cardTitle: "👑 Royal Memory Cards: PvP Match",
    specModes: "Game Modes",
    specModesVal: "Online PvP • Local Wi-Fi • Pass & Play • AI",
    specDecks: "Deck Sizes",
    specDecksVal: "12 • 16 • 20 • 24 • 36 • 52 Cards",
    specShop: "Royal Cosmetics",
    specShopVal: "28 Anime Heroes • 6 Tables • 12 Card Backs",
    specLangs: "Languages & Play Games",
    specLangsVal: "Arabic (RTL) & English (LTR) • 16 Achievements",
    statHeroes: "Original Anime Heroes",
    statTables: "Royal Table Themes",
    statCards: "Zero-Scroll Card Layouts",
    statAchieve: "Play Games Achievements",
    featTitle: "✨ Complete Feature Highlights",
    featSub: "Crafted for crisp 60fps card flipping, exciting PvP duels, and rich daily progression.",
    f1Title: "🌍 5 Ways to Play (Online & Offline)",
    f1_1: "<strong>Real-Time Online Multiplayer (PvP):</strong> Host open public or password-protected private rooms and invite friends in one tap via <strong>QR Code</strong>, <strong>WhatsApp</strong>, or direct join link.",
    f1_2: "<strong>Offline Local Wi-Fi / Hotspot:</strong> Auto-discover nearby rooms on the same Wi-Fi or mobile hotspot with zero internet data required.",
    f1_3: "<strong>Smart AI Bots, Pass &amp; Play &amp; Daily Challenge:</strong> Play against Easy, Medium, or Hard bots, share one device with 2–4 players, or compete on a fresh worldwide seeded Daily Challenge every 24 hours.",
    f2Title: "♠️ Authentic Playing Cards & Flexible Rules",
    f2_1: "<strong>3 Matching Rules:</strong> Exact Rank &amp; Suit (hardest), Rank &amp; Color (true single 52-card deck), or Rank Only for fast casual matches.",
    f2_2: "<strong>6 Full-Table Deck Sizes (Zero Scrolling):</strong> Choose from quick 12-card sprints up to 16, 20, 24, 36, or full 52-card master boards.",
    f2_3: "<strong>Host-Configurable Turn Timer &amp; Golden Hints:</strong> Set Off, 10s, 15s, 20s, or 30s per turn to keep duels fast and fair, plus golden spotlight hints when you need a clutch assist.",
    f3Title: "👑 Royal Shop, Daily Rewards & Play Games",
    f3_1: "<strong>28 Original Anime &amp; Sea-Adventure Heroes:</strong> Collect Common, Rare, Epic, and Legendary characters alongside 6 table themes (Royal Emerald, Midnight Ocean, Sakura Shrine, Pharaoh Oasis, Amethyst Starlight &amp; VIP Crimson).",
    f3_2: "<strong>Deep Personalization:</strong> Equip 12 luxury card backs, 8 playing-card face styles, and 10 ornate avatar frames, plus export crisp shareable victory cards.",
    f3_3: "<strong>Quests, Lucky Spin &amp; Google Play Games:</strong> 7-Day Daily Login Chest, daily free Lucky Spin wheel, 5 Daily + 3 Weekly Quests, and 16 Achievements + 2 Global Leaderboards synced with Google Play Games."
  }
};

  window.initCodeMahouAppPage({ dict: DICT, defaultLang: "ar" });

// Optional smart room deep-link handler if opened via ?code= or ?ip=
(function () {
  const qs = window.location.search || "";
  const params = new URLSearchParams(qs);
  const code = (params.get("code") || "").toUpperCase();
  const ip = params.get("ip") || "";
  if (code || ip) {
    const banner = document.getElementById("roomJoinBanner");
    const sub = document.getElementById("roomJoinSub");
    const openBtn = document.getElementById("openInAppBtn");
    const deepLink = "memorycards://join" + qs;
    sub.textContent = code
      ? `Room Code: ${code}`
      : `Local Wi-Fi Room: ${ip}`;
    openBtn.setAttribute("href", deepLink);
    banner.style.display = "block";
  }
})();
})();
