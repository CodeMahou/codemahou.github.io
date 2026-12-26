(function () {
  "use strict";

  window.initCodeMahouAppPage = function (options) {
    const opts = options || {};
    const dict = opts.dict || {};
    const defaultLang = opts.defaultLang || "en";

    let lang = localStorage.getItem("codemahou_lang") || defaultLang;
    if (!dict[lang]) {
      lang = dict[defaultLang] ? defaultLang : Object.keys(dict)[0];
    }

    const langBtn = document.getElementById("langBtn");
    const langLabel = document.getElementById("langLabel");

    function setLang(nextLang) {
      if (!dict[nextLang]) return;
      lang = nextLang;
      localStorage.setItem("codemahou_lang", nextLang);
      document.documentElement.lang = nextLang;
      document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
      if (langLabel) {
        langLabel.textContent = nextLang === "ar" ? "English" : "عربي";
      }

      const activeDict = dict[nextLang];
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (activeDict[key] !== undefined) {
          el.textContent = activeDict[key];
        }
      });
      document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const key = el.getAttribute("data-i18n-html");
        if (activeDict[key] !== undefined) {
          el.innerHTML = activeDict[key];
        }
      });
    }

    if (langBtn) {
      langBtn.addEventListener("click", () => {
        setLang(lang === "ar" ? "en" : "ar");
      });
    }

    const themeBtn = document.getElementById("themeBtn");
    const themeIcon = document.getElementById("themeIcon");
    if (themeBtn && themeIcon) {
      const savedTheme = localStorage.getItem("codemahou_theme") || "dark";
      document.documentElement.setAttribute("data-theme", savedTheme);
      themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("codemahou_theme", next);
        themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
      });
    }

    setLang(lang);
    initShotLightbox();
    initScrollReveal();
    initWandTrail();

    return {
      getLang: function () { return lang; },
      setLang: setLang
    };
  };

  function initWandTrail() {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    let lastTime = 0;
    let lastX = -999;
    let lastY = -999;
    const chars = ["✦", "✧", "⋆"];
    const tints = ["", "is-cyan", "is-violet"];

    document.addEventListener("mousemove", e => {
      if (e.target && e.target.closest && e.target.closest("a")) return;
      const now = performance.now();
      if (now - lastTime < 48) return;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dx * dx + dy * dy < 256) return;

      lastTime = now;
      lastX = e.clientX;
      lastY = e.clientY;

      const star = document.createElement("span");
      const tint = tints[Math.floor(Math.random() * tints.length)];
      star.className = "wand-trail-star" + (tint ? " " + tint : "");
      star.textContent = chars[Math.floor(Math.random() * chars.length)];
      star.style.left = `${e.clientX + (Math.random() * 6 - 3)}px`;
      star.style.top = `${e.clientY + (Math.random() * 6 - 3)}px`;
      document.body.appendChild(star);

      setTimeout(() => star.remove(), 620);
    }, { passive: true });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(".card, .feat-card, .shot-card, .stat-tile");
    if (!targets.length) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("js-reveal-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    targets.forEach(el => {
      el.classList.add("reveal-on-scroll");
      observer.observe(el);
    });
  }

  function initShotLightbox() {
    const imgs = Array.from(document.querySelectorAll(".shot-card img"));
    if (!imgs.length) return;

    let currentIndex = 0;
    const modal = document.createElement("div");
    modal.className = "shot-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Screenshot Preview");
    modal.innerHTML = [
      '<button type="button" class="shot-lightbox-btn shot-lightbox-close" aria-label="Close">&times;</button>',
      '<button type="button" class="shot-lightbox-btn shot-lightbox-prev" aria-label="Previous">&#8249;</button>',
      '<img class="shot-lightbox-img" src="" alt="" />',
      '<button type="button" class="shot-lightbox-btn shot-lightbox-next" aria-label="Next">&#8250;</button>',
      '<div class="shot-lightbox-counter" aria-live="polite"></div>'
    ].join("");
    document.body.appendChild(modal);

    const viewImg = modal.querySelector(".shot-lightbox-img");
    const counter = modal.querySelector(".shot-lightbox-counter");
    const closeBtn = modal.querySelector(".shot-lightbox-close");
    const prevBtn = modal.querySelector(".shot-lightbox-prev");
    const nextBtn = modal.querySelector(".shot-lightbox-next");

    function render(index) {
      currentIndex = (index + imgs.length) % imgs.length;
      const target = imgs[currentIndex];
      viewImg.src = target.currentSrc || target.src;
      viewImg.alt = target.alt || "App Screenshot";
      counter.textContent = (currentIndex + 1) + " / " + imgs.length;
    }

    function open(index) {
      render(index);
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    imgs.forEach((img, idx) => {
      img.addEventListener("click", () => open(idx));
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => render(currentIndex - 1));
    nextBtn.addEventListener("click", () => render(currentIndex + 1));
    modal.addEventListener("click", e => {
      if (e.target === modal) close();
    });

    document.addEventListener("keydown", e => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        render(currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        render(currentIndex + 1);
      }
    });
  }
})();
