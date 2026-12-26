(function () {
  "use strict";

  const DICT = {
    en: {
      backPortfolio: "← All Apps",
      badge: "Business & POS",
      title: "Kiosk: Offline POS & Shop Manager",
      lead: "Run your grocery store, kiosk, pharmacy, or retail shop smoothly even without internet. Kiosk combines fast barcode & voice POS checkout, multi-unit inventory, customer & supplier debt ledgers, direct WhatsApp invoices, customizable thermal receipts with QR codes, AI photo-to-invoice scanning, and 10 global languages with local-first privacy.",
      btnPlay: "Get it on Google Play",
      btnPolicy: "Privacy Policy",
      featHeader: "Key Features & Capabilities",
      featSub: "Built for everyday shopkeepers who need speed, accuracy, and full offline control.",
      f1Title: "⚡ Fast Offline POS, Barcode & Voice Search",
      f1Desc: "Complete cash or credit sales in seconds with live camera barcode scanning, voice product search, instant cart discounts/taxes, and smooth return handling.",
      f2Title: "📦 Multi-Unit Inventory & Profit Analytics",
      f2Desc: "Track stock across cartons, packs, and single pieces with automatic unit conversions, low-stock alerts, cash drawer shifts, and clear daily/monthly profit reports & PDF exports.",
      f3Title: "👥 Customer & Supplier Ledgers + Contacts & WhatsApp",
      f3Desc: "Manage credit sales, partial payments, and installment reminders. Pick customers from device Contacts with zero sensitive permissions, call in one tap, or send invoices & statements directly via WhatsApp.",
      f4Title: "🧾 Custom Receipts, QR Code & Thermal Printing",
      f4Desc: "Print 58mm/80mm Bluetooth thermal receipts or share crisp PNG invoices with store branding, custom accent colors, footer notes, auto/manual taxes & discounts, and an interactive live preview.",
      f5Title: "🤖 AI Photo-to-Invoice & Smart Barcode Lookup",
      f5Desc: "Snap a photo of counter items or supplier bills to auto-build invoice lines with Pro BYOK AI Vision (using your own Gemini, OpenAI, or compatible API key), and auto-fill unknown retail barcodes via multi-source online lookup.",
      f6Title: "🔐 Owner Security, 10 Languages & Google Drive Backup",
      f6Desc: "Protect profits and settings with PIN/Biometric Cashier Mode, work in 10 languages with Dark Mode, and keep shop data 100% local on SQLite with optional Google Drive backup for Pro users.",
      shotsHeader: "App Screenshots",
      shotsSub: "Explore Kiosk's clean, lightning-fast POS interface in English and Arabic."
    },
    ar: {
      backPortfolio: "→ جميع التطبيقات",
      badge: "الأعمال ونقاط البيع",
      title: "كشك (Kiosk): كاشير وإدارة المحلات",
      lead: "أدِر محلك أو البقالة أو السوبرماركت بسهولة وسرعة حتى بدون إنترنت. يجمع تطبيق كشك بين نقطة بيع سريعة بالباركود والصوت، ومخزون متعدد الوحدات، ودفاتر مديونية العملاء والموردين، ومشاركة الفواتير عبر واتساب، والطباعة الحرارية المخصصة بكود QR، ومسح الفواتير بالذكاء الاصطناعي، مع دعم 10 لغات وخصوصية محلية 100%.",
      btnPlay: "حمّله من Google Play",
      btnPolicy: "سياسة الخصوصية",
      featHeader: "أهم المميزات والخصائص",
      featSub: "مصمم لأصحاب المحلات والتجار الباحثين عن السرعة والدقة والتحكم الكامل بدون إنترنت.",
      f1Title: "⚡ كاشير سريع بالباركود والبحث الصوتي بدون نت",
      f1Desc: "أتمم المبيعات النقدية والآجلة في ثوانٍ عبر مسح الباركود بالكاميرا، والبحث الصوتي عن المنتجات، وتطبيق الخصومات والضرائب، وإدارة المرتجعات بسهولة.",
      f2Title: "📦 مخزون متعدد الوحدات وتقارير الأرباح",
      f2Desc: "تتبّع الكميات بالكرتونة والعلبة والقطعة مع التحويل التلقائي، وتنبيهات النواقص، وإدارة ورديات الدرج، وتقارير أرباح يومية وشهرية مع تصدير PDF.",
      f3Title: "👥 دفاتر العملاء والموردين وجهات الاتصال والواتساب",
      f3Desc: "نظّم البيع الآجل والأقساط والتذكيرات. اختر العملاء من جهات اتصال هاتفك دون صلاحيات حساسة، واتصل بضغطة زر، وأرسل الفواتير وكشف الحساب عبر واتساب مباشرة.",
      f4Title: "🧾 تخصيص الفواتير وكود QR والطباعة الحرارية",
      f4Desc: "اطبع على طابعات البلوتوث الحرارية (58mm/80mm) أو شارك فواتير PNG احترافية باسم متجرك ولون مميز وملاحظات وضرائب/خصومات تلقائية أو يدوية مع معاينة فورية.",
      f5Title: "🤖 فاتورة بالصور (AI) والبحث الذكي عن الباركود",
      f5Desc: "صوّر المنتجات أو فاتورة المورد لتحويلها تلقائياً إلى بنود فاتورة عبر ميزة AI Vision بنظام مفتاحك الخاص (Pro BYOK) لـ Gemini أو OpenAI أو أي مزود متوافق، وتعرّف على الباركود الجديد من مصادر متعددة على الإنترنت.",
      f6Title: "🔐 حماية المالك و10 لغات ونسخ Google Drive",
      f6Desc: "احمِ الأرباح والإعدادات بوضع الكاشير برقم سري أو البصمة، مع دعم 10 لغات والوضع الداكن، وحفظ بياناتك محلياً في SQLite مع نسخ احتياطي اختياري على Google Drive للنسخة الاحترافية.",
      shotsHeader: "لقطات شاشة التطبيق",
      shotsSub: "تعرّف على واجهة تطبيق كشك (Kiosk) العصرية والسريعة بالعربية والإنجليزية."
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

  window.initCodeMahouAppPage({ dict: DICT, defaultLang: "en" });
  syncLocalizedImages();

  const observer = new MutationObserver(syncLocalizedImages);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
})();
