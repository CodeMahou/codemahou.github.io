(function () {
  "use strict";

  const APPS_CONFIG = window.APPS_CONFIG || [];
  const I18N = window.I18N || {};

  let currentLang = localStorage.getItem("codemahou_lang") || "en";
  let currentFilter = "all";

  const appsGrid = document.getElementById("appsGrid");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const langToggleLabel = document.getElementById("langToggleLabel");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const copyToast = document.getElementById("copyToast");

  /* Magic Wand Starlight Trail on Logo & Gate Hover */
  let lastTrailTime = 0;
  const trailChars = ["✦", "✧", "⋆"];
  document.querySelectorAll(".magic-wand-zone").forEach(zone => {
    zone.addEventListener("mousemove", e => {
      const now = performance.now();
      if (now - lastTrailTime < 55) return;
      lastTrailTime = now;

      const star = document.createElement("span");
      star.className = "wand-trail-star";
      star.textContent = trailChars[Math.floor(Math.random() * trailChars.length)];
      star.style.left = `${e.clientX}px`;
      star.style.top = `${e.clientY}px`;
      document.body.appendChild(star);

      setTimeout(() => star.remove(), 650);
    });
  });

  function renderApps() {
    const dict = I18N[currentLang];
    const filtered = currentFilter === "all"
      ? APPS_CONFIG
      : APPS_CONFIG.filter(app => app.categoryKey === currentFilter);

    appsGrid.innerHTML = filtered.map(app => {
      const title = currentLang === "ar" ? app.nameAr : app.name;
      const category = app.categoryLabel[currentLang];
      const desc = app.description[currentLang];
      const features = app.features[currentLang];

      const policyBtnHtml = app.privacyPolicyUrl
        ? `<a href="${app.privacyPolicyUrl}" class="btn-policy">
             <span>🛡️</span>
             <span>${dict.policyBtn}</span>
           </a>`
        : "";

      const webPageBtnHtml = app.webPageUrl
        ? `<a href="${app.webPageUrl}" class="btn-policy">
             <span>🚀</span>
             <span>${currentLang === "ar" ? "صفحة التطبيق والشرح" : "App Page & Guide"}</span>
           </a>`
        : "";

      return `
        <article class="app-card" style="--app-accent: ${app.accent}; --app-icon-bg: ${app.iconBg}; --app-glow: ${app.glow};">
          <div>
            <div class="app-card-top">
              <div class="app-icon-box" aria-hidden="true">
                ${app.svgIcon}
              </div>
              <div class="app-meta">
                <span class="app-category-badge">${category}</span>
                <h3 class="app-title">${title}</h3>
              </div>
            </div>

            <div class="package-row" dir="ltr" title="Android Package Name">
              <code class="package-code">${app.packageId}</code>
              <button type="button" class="copy-pkg-btn" onclick="copyPackageId('${app.packageId}')">
                ${dict.copyBtn}
              </button>
            </div>

            <p class="app-description">${desc}</p>

            <div class="app-features">
              ${features.map(f => `<span class="feature-chip">${f}</span>`).join("")}
            </div>
          </div>

          <div class="app-actions">
            <a href="${app.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn-playstore">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a1.76 1.76 0 0 1-.61-1.34V3.154c0-.517.225-.996.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1.47 1.47 0 0 1 0 2.53l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
              </svg>
              <span>${dict.playStoreBtn}</span>
            </a>
            ${webPageBtnHtml}
            ${policyBtnHtml}
          </div>
        </article>
      `;
    }).join("");
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("codemahou_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    langToggleLabel.textContent = lang === "ar" ? "English" : "عربي";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    if (window.CodeMahouSplash && typeof window.CodeMahouSplash.updateMuteUI === "function") {
      window.CodeMahouSplash.updateMuteUI(lang);
    }

    renderApps();
  }

  function copyPackageId(pkg) {
    navigator.clipboard.writeText(pkg).then(() => {
      copyToast.textContent = I18N[currentLang].copiedToast + pkg;
      copyToast.classList.add("show");
      setTimeout(() => copyToast.classList.remove("show"), 2400);
    });
  }
  window.copyPackageId = copyPackageId;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderApps();
    });
  });

  langToggleBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ar" : "en");
  });

  const savedTheme = localStorage.getItem("codemahou_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeToggleIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("codemahou_theme", next);
    themeToggleIcon.textContent = next === "dark" ? "☀️" : "🌙";
  });

  applyLanguage(currentLang);
})();
