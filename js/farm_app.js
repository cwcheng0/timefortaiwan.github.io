/* ==========================================================================
   TIME FOR TAIWAN · 台灣休閒農場慢旅手帖
   Shared Bilingual & Interactive Controller
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "timefortaiwan_farm_lang";
  const FALLBACK_ORIGIN = "https://timefortaiwan.com.tw/";

  /* ---------- Image Fallback for Standalone Local Preview ---------- */
  function attachImageFallbacks() {
    document.querySelectorAll("img[data-src-rel]").forEach((img) => {
      const rel = img.getAttribute("data-src-rel");
      if (!rel) return;
      img.addEventListener(
        "error",
        function onErr() {
          if (img.dataset.fallbackApplied) return;
          img.dataset.fallbackApplied = "1";
          img.src = FALLBACK_ORIGIN + rel.replace(/^\/+/, "");
        },
        { once: true }
      );
      if (!img.getAttribute("src")) {
        img.src = rel;
      }
    });
  }

  /* ---------- 3-Mode Bilingual Toggle (both / zh / en) ---------- */
  function setLanguageMode(mode) {
    const valid = ["both", "zh", "en"].includes(mode) ? mode : "both";
    const body = document.body;

    body.classList.remove("view-bilingual", "view-zh-only", "view-en-only");
    if (valid === "zh") {
      body.classList.add("view-zh-only");
      document.documentElement.lang = "zh-Hant";
    } else if (valid === "en") {
      body.classList.add("view-en-only");
      document.documentElement.lang = "en";
    } else {
      body.classList.add("view-bilingual");
      document.documentElement.lang = "zh-Hant";
    }

    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      const isActive = btn.dataset.lang === valid;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const titleEl = document.querySelector("title[data-title-zh]");
    if (titleEl) {
      if (valid === "en") {
        document.title = titleEl.dataset.titleEn || document.title;
      } else if (valid === "zh") {
        document.title = titleEl.dataset.titleZh || document.title;
      } else {
        document.title =
          titleEl.dataset.titleBoth ||
          `${titleEl.dataset.titleZh}｜${titleEl.dataset.titleEn}`;
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch (_) {
      /* ignore storage errors in restricted contexts */
    }
  }

  function initLanguageToggle() {
    let saved = "both";
    try {
      saved = localStorage.getItem(STORAGE_KEY) || "both";
    } catch (_) {
      saved = "both";
    }
    setLanguageMode(saved);

    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguageMode(btn.dataset.lang);
      });
    });
  }

  /* ---------- Header Scroll, Mobile Menu & Back-to-Top ---------- */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const backToTop = document.getElementById("backToTop");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("scrolled", y > 48);
      }
      if (backToTop) {
        backToTop.classList.toggle("show", y > 420);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ---------- Filter Pills (Tours & Gallery) ---------- */
  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const targetSelector = group.dataset.filterGroup;
      const buttons = group.querySelectorAll(".filter-pill[data-filter]");
      const items = document.querySelectorAll(targetSelector);

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const filter = btn.dataset.filter;
          buttons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          items.forEach((item) => {
            const cats = (item.dataset.category || "").split(/\s+/);
            const match = filter === "all" || cats.includes(filter);
            item.style.display = match ? "" : "none";
          });
        });
      });
    });
  }

  /* ---------- Lightbox Modal ---------- */
  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    const imgEl = document.getElementById("lightboxImg");
    const titleEl = document.getElementById("lightboxTitle");
    const descEl = document.getElementById("lightboxDesc");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    let activeIndex = 0;

    function getVisibleTriggers() {
      return triggers.filter((el) => {
        const card = el.closest("[data-category]");
        return !card || card.style.display !== "none";
      });
    }

    function renderAt(index) {
      const visible = getVisibleTriggers();
      if (!visible.length) return;
      activeIndex = (index + visible.length) % visible.length;
      const el = visible[activeIndex];
      const relSrc = el.getAttribute("data-lightbox-src");
      const thumbImg = el.querySelector("img");
      imgEl.src = (thumbImg && thumbImg.currentSrc) || relSrc;
      imgEl.alt = el.dataset.titleZh || el.dataset.titleEn || "";

      if (el.dataset.lightboxFallback !== "1") {
        imgEl.onerror = () => {
          imgEl.onerror = null;
          imgEl.src = FALLBACK_ORIGIN + relSrc.replace(/^\/+/, "");
        };
      }

      const tZh = el.dataset.titleZh || "";
      const tEn = el.dataset.titleEn || "";
      const dZh = el.dataset.descZh || "";
      const dEn = el.dataset.descEn || "";

      titleEl.innerHTML = `<span class="lang-zh">${tZh}</span>${
        tEn ? `${tZh ? '<span class="bi-sep" aria-hidden="true"> · </span>' : ""}<span class="lang-en">${tEn}</span>` : ""
      }`;
      descEl.innerHTML = `<span class="lang-zh">${dZh}</span>${
        dEn ? `${dZh ? '<span class="bi-sep" aria-hidden="true"><br></span>' : ""}<span class="lang-en">${dEn}</span>` : ""
      }`;
    }

    function openFor(triggerEl) {
      const visible = getVisibleTriggers();
      const idx = visible.indexOf(triggerEl);
      renderAt(idx >= 0 ? idx : 0);
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }

    triggers.forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        openFor(el);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => renderAt(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderAt(activeIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") renderAt(activeIndex - 1);
      if (e.key === "ArrowRight") renderAt(activeIndex + 1);
    });
  }

  /* ---------- Print Button ---------- */
  function initPrint() {
    const printBtn = document.getElementById("printBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    attachImageFallbacks();
    initLanguageToggle();
    initNavigation();
    initFilters();
    initLightbox();
    initPrint();
  });
})();
