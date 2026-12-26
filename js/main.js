(function () {
  "use strict";

  const APPS_CONFIG = window.APPS_CONFIG || [];
  const I18N = window.I18N || {};

  const ICONS = {
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    shield: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    external: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.76 1.76 0 0 1-.61-1.34V3.154c0-.517.225-.996.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1.47 1.47 0 0 1 0 2.53l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/></svg>`
  };

  let currentLang = localStorage.getItem("codemahou_lang") || "en";
  let currentFilter = "all";

  const appsGrid = document.getElementById("appsGrid");
  const legalGrid = document.getElementById("legalGrid");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const langToggleLabel = document.getElementById("langToggleLabel");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const copyToast = document.getElementById("copyToast");

  /* Scroll Reveal Observer (safe fallback if unsupported or reduced motion) */
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealObserver = null;
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal-ready");
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
  }

  function observeReveals(scope) {
    const nodes = (scope || document).querySelectorAll(".reveal-on-scroll:not(.is-visible)");
    nodes.forEach(node => {
      if (revealObserver) {
        revealObserver.observe(node);
      } else {
        node.classList.add("is-visible");
      }
    });
  }

  /* Global Subtle Magic Wand Starlight Trail (skips links, touch, reduced motion) */
  const hasFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  if (!prefersReducedMotion && hasFinePointer) {
    let lastTrailTime = 0;
    let lastTrailX = -999;
    let lastTrailY = -999;
    const trailChars = ["✦", "✧", "⋆"];
    const trailTints = ["", "is-cyan", "is-violet"];

    document.addEventListener("mousemove", e => {
      if (e.target && e.target.closest && e.target.closest("a")) return;

      const inBoostZone = Boolean(e.target && e.target.closest && e.target.closest(".magic-wand-zone"));
      const now = performance.now();
      const minInterval = inBoostZone ? 32 : 48;
      if (now - lastTrailTime < minInterval) return;

      const dx = e.clientX - lastTrailX;
      const dy = e.clientY - lastTrailY;
      if (dx * dx + dy * dy < 256) return; // >= 16px movement

      lastTrailTime = now;
      lastTrailX = e.clientX;
      lastTrailY = e.clientY;

      const star = document.createElement("span");
      const tint = trailTints[Math.floor(Math.random() * trailTints.length)];
      star.className = "wand-trail-star" + (tint ? " " + tint : "") + (inBoostZone ? " is-bright" : "");
      star.textContent = trailChars[Math.floor(Math.random() * trailChars.length)];
      star.style.left = `${e.clientX + (Math.random() * 6 - 3)}px`;
      star.style.top = `${e.clientY + (Math.random() * 6 - 3)}px`;
      document.body.appendChild(star);

      setTimeout(() => star.remove(), 620);
    }, { passive: true });
  }

  /* Spotlight Hover Glow on App Cards */
  if (appsGrid) {
    appsGrid.addEventListener("mousemove", e => {
      const card = e.target.closest(".app-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  function renderApps() {
    if (!appsGrid) return;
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
             ${ICONS.shield}
             <span>${dict.policyBtn}</span>
           </a>`
        : "";

      const webPageBtnHtml = app.webPageUrl
        ? `<a href="${app.webPageUrl}" class="btn-policy">
             ${ICONS.external}
             <span>${dict.appGuideBtn}</span>
           </a>`
        : "";

      return `
        <article class="app-card reveal-on-scroll" style="--app-accent: ${app.accent}; --app-icon-bg: ${app.iconBg}; --app-glow: ${app.glow};">
          <div>
            <div class="app-card-top">
              <a href="${app.webPageUrl}" class="app-icon-box" aria-label="${title}">
                ${app.svgIcon}
              </a>
              <div class="app-meta">
                <span class="app-category-badge">${category}</span>
                <h3 class="app-title"><a href="${app.webPageUrl}" class="app-title-link">${title}</a></h3>
              </div>
            </div>

            <div class="package-row" dir="ltr" title="Android Package Name">
              <code class="package-code">${app.packageId}</code>
              <button type="button" class="copy-pkg-btn" onclick="copyPackageId('${app.packageId}')" aria-label="${dict.copyBtn} ${app.packageId}">
                ${ICONS.copy}
              </button>
            </div>

            <p class="app-description">${desc}</p>

            <div class="app-features">
              ${features.map(f => `<span class="feature-chip">${f}</span>`).join("")}
            </div>
          </div>

          <div class="app-actions">
            <a href="${app.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn-playstore">
              ${ICONS.play}
              <span>${dict.playStoreBtn}</span>
            </a>
            ${webPageBtnHtml}
            ${policyBtnHtml}
          </div>
        </article>
      `;
    }).join("");

    observeReveals(appsGrid);
  }

  function renderLegalHub() {
    if (!legalGrid) return;
    const dict = I18N[currentLang];

    legalGrid.innerHTML = APPS_CONFIG.map(app => {
      const title = currentLang === "ar" ? app.nameAr : app.name;
      const iconHtml = app.iconSrc
        ? `<img src="${app.iconSrc}" alt="" class="legal-app-icon" loading="lazy" />`
        : "";
      return `
        <a href="${app.privacyPolicyUrl}" class="legal-card reveal-on-scroll" style="--app-accent: ${app.accent};">
          <div class="legal-card-left">
            ${iconHtml}
            <div class="legal-info">
              <h3>${title} — ${dict.privacySuffix}</h3>
              <p>${app.packageId} • AR / EN</p>
            </div>
          </div>
          <span class="legal-badge">${ICONS.shield}<span>${dict.viewDoc}</span></span>
        </a>
      `;
    }).join("");

    observeReveals(legalGrid);
  }

  function setThemeIcon(theme) {
    if (!themeToggleIcon) return;
    themeToggleIcon.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("codemahou_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (langToggleLabel) {
      langToggleLabel.textContent = lang === "ar" ? "English" : "عربي";
    }

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    if (backToTopBtn && dict.backToTopLabel) {
      backToTopBtn.setAttribute("aria-label", dict.backToTopLabel);
      backToTopBtn.title = dict.backToTopLabel;
    }

    if (window.CodeMahouSplash && typeof window.CodeMahouSplash.updateMuteUI === "function") {
      window.CodeMahouSplash.updateMuteUI(lang);
    }

    renderApps();
    renderLegalHub();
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

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  const savedTheme = localStorage.getItem("codemahou_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  setThemeIcon(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("codemahou_theme", next);
      setThemeIcon(next);
    });
  }

  /* Mobile Navigation Drawer */
  function closeMobileDrawer() {
    if (!mobileMenuBtn || !mobileNavDrawer) return;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileNavDrawer.classList.remove("is-open");
  }

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileNavDrawer.classList.toggle("is-open", !isOpen);
    });

    mobileNavDrawer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileDrawer);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeMobileDrawer();
    });
  }

  /* Active Navbar Section Highlight */
  if ("IntersectionObserver" in window) {
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
      .map(link => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (sections.length) {
      const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        });
      }, { rootMargin: "-30% 0px -55% 0px" });

      sections.forEach(sec => navObserver.observe(sec));
    }
  }

  /* Back-to-Top Button */
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      backToTopBtn.classList.toggle("is-visible", window.scrollY > 420);
    }, { passive: true });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  observeReveals(document);
  applyLanguage(currentLang);
})();
