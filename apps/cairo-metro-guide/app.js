(function () {
  "use strict";

  const DICT = {
  en: {
    backPortfolio: "← All Apps",
    badge: "Transit & Navigation",
    title: "Cairo Metro Guide: Map & Fare",
    lead: "Your ultimate offline companion for navigating Greater Cairo's entire metro network. Features an interactive schematic map across all 3 lines (84 stations), smart multi-route transfer planning, official EGP ticket & subscription calculators, GPS nearest-station finder, and full support for 9 global languages.",
    btnPlay: "Get it on Google Play",
    btnPolicy: "Privacy Policy",
    featHeader: "Key Features & Capabilities",
    featSub: "Built for daily commuters, students, and tourists exploring Cairo.",
    f1Title: "🗺️ Interactive 84-Station Offline Map",
    f1Desc: "High-precision schematic map covering Line 1, Line 2, and Line 3 (including Rod El-Farag Axis & Cairo University branches) with Pinch-to-Zoom and station facilities.",
    f2Title: "🧭 Smart Route & Transfer Planner",
    f2Desc: "Compares Shortest Route vs. Less-Crowded Transfer alternatives with station counts, travel time estimates, and Live Trip Tracker alerts.",
    f3Title: "🎫 Official 2026 Ticket Fare Calculator",
    f3Desc: "Automatically calculates ticket color (Yellow, Green, Pink, Purple) and EGP prices for Public, Seniors (60+/70+), Military/Police, and Special Needs.",
    f4Title: "📍 On-Device GPS Nearest Station",
    f4Desc: "Instantly locates the 3 closest Cairo Metro stations to your current GPS position with exact distance in kilometers—processed 100% locally on your device.",
    f5Title: "💳 Subscription Savings & Smart Wallet",
    f5Desc: "Calculate monthly/quarterly pass savings, locate subscription offices, and simulate Contactless Smart Card Wallet balance deductions.",
    f6Title: "🌍 Landmarks Guide & 9 Languages",
    f6Desc: "Explore Cairo's top tourist attractions with nearest metro stations, fully translated into Arabic, English, Russian, Chinese, Japanese, German, French, Spanish, and Italian.",
    shotsHeader: "App Screenshots",
    shotsSub: "Fast, modern, and works 100% offline anywhere underground."
  },
  ar: {
    backPortfolio: "→ جميع التطبيقات",
    badge: "المواصلات والملاحة",
    title: "دليل مترو القاهرة: خريطة ومسار",
    lead: "رفيقك الذكي الشامل للتنقل في جميع خطوط مترو أنفاق القاهرة الثلاثة (84 محطة) بدون إنترنت. خريطة تفاعلية عالية الوضوح، حساب أسرع المسارات والبدائل الأقل ازدحاماً، أسعار التذاكر والاشتراكات الرسمية، وتحديد أقرب محطة لموقعك عبر الـ GPS مع دعم 9 لغات عالمية.",
    btnPlay: "حمّله من Google Play",
    btnPolicy: "سياسة الخصوصية",
    featHeader: "أهم المميزات والخصائص",
    featSub: "مصمم لركاب المترو اليوميين والطلاب والسياح في القاهرة الكبرى.",
    f1Title: "🗺️ خريطة تفاعلية لـ 84 محطة بدون إنترنت",
    f1Desc: "خريطة شاملة للخطوط الثلاثة وتفرعات محور روض الفرج وجامعة القاهرة مع التكبير السلس وعرض خدمات المحطات (المصاعد، السلالم، الصراف الآلي).",
    f2Title: "🧭 مخطط المسارات الذكي والتتبع الحي",
    f2Desc: "مقارنة فورية بين المسار الأقصر والمسار الأقل ازدحاماً مع حساب الوقت التقديري وعدد المحطات وميزة التتبع الحي للرحلة.",
    f3Title: "🎫 حاسبة أسعار التذاكر الرسمية (2026)",
    f3Desc: "حساب تلقائي لسعر ولون التذكرة للجمهور العادي وتخفيضات كبار السن وذوي الهمم والإعفاء الكامل فوق 70 عاماً.",
    f4Title: "📍 أقرب محطة مترو لموقعك (GPS)",
    f4Desc: "تحديد أقرب 3 محطات مترو لموقعك الحالي مع المسافة الدقيقة بالكيلومتر بمعالجة محلية 100% على جهازك.",
    f5Title: "💳 حاسبة توفير الاشتراكات والكارت الذكي",
    f5Desc: "احسب التوفير الشهري والربع سنوي لاشتراكات المترو، وتعرّف على أماكن المكاتب ومحاكي رصيد المحفظة الذكية.",
    f6Title: "🌍 دليل المعالم السياحية و9 لغات",
    f6Desc: "اكتشف أشهر معالم ومتاحف القاهرة وأقرب محطة مترو لكل منها، مع ترجمة كاملة لجميع المحطات إلى 9 لغات عالمية.",
    shotsHeader: "لقطات شاشة التطبيق",
    shotsSub: "واجهة سريعة وعصرية تعمل بالكامل بدون الحاجة للاتصال بالإنترنت."
  }
};

  window.initCodeMahouAppPage({ dict: DICT, defaultLang: "en" });
})();
