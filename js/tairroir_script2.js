document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 0. 3-Mode Bilingual Toggle (both / zh / en)
  // ==========================================
  const STORAGE_KEY = 'timefortaiwan_tairroir_lang';

  function setLanguageMode(mode) {
    const valid = ['both', 'zh', 'en'].includes(mode) ? mode : 'both';
    const body = document.body;

    body.classList.remove('view-bilingual', 'view-zh-only', 'view-en-only');
    if (valid === 'zh') {
      body.classList.add('view-zh-only');
      document.documentElement.lang = 'zh-Hant-TW';
    } else if (valid === 'en') {
      body.classList.add('view-en-only');
      document.documentElement.lang = 'en';
    } else {
      body.classList.add('view-bilingual');
      document.documentElement.lang = 'zh-Hant-TW';
    }

    document.querySelectorAll('.lang-btn[data-lang]').forEach(btn => {
      const isActive = btn.dataset.lang === valid;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const titleEl = document.querySelector('title[data-title-zh]');
    if (titleEl) {
      if (valid === 'en') {
        document.title = titleEl.dataset.titleEn || document.title;
      } else if (valid === 'zh') {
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
    let saved = 'both';
    try {
      saved = localStorage.getItem(STORAGE_KEY) || 'both';
    } catch (_) {
      saved = 'both';
    }
    setLanguageMode(saved);

    document.querySelectorAll('.lang-btn[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        setLanguageMode(btn.dataset.lang);
      });
    });
  }

  initLanguageToggle();

  // ==========================================
  // 1. Header Scroll Behavior & Active Links
  // ==========================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 2. Intersection Observer for Scroll Reveal
  // ==========================================
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  const cards = document.querySelectorAll('.timeline-card, .gallery-item, .drink-display-wrapper, .chef-card');
  cards.forEach(card => {
    revealObserver.observe(card);
  });

  // ==========================================
  // 3. Beverage Menu Explorer Filter
  // ==========================================
  const drinksData = {
    tea: [
      { zh: "最澄氣泡茶香檳三重奏", en: "TRIO SACHO Sparkling Tea (200ml x 3)", price: "1,800" },
      { zh: "焙茶之韻氣泡茶", en: "SACHO Hojicha (200ml)", price: "680" },
      { zh: "大吉嶺之華氣泡茶", en: "SACHO Darjeeling (200ml)", price: "680" },
      { zh: "茉莉花之舞氣泡茶", en: "SACHO Jasmine (200ml)", price: "680" }
    ],
    gin: [
      { zh: "蘋果二葉松琴通寧 (釀蒸餾所)", en: "Apple Pine Gin Tonic (Taiwan Nong Distillery)", price: "480" },
      { zh: "土窯柴焙桂圓琴通寧 (釀蒸餾所)", en: "Dried Smoked Longan Gin Tonic", price: "480" },
      { zh: "鰹魚琴通寧 (釀蒸餾所)", en: "Bonito Gin Tonic (Taiwan Nong Distillery)", price: "480" },
      { zh: "豐濱牛琴通寧 (釀蒸餾所)", en: "Beef Gin Tonic (Taiwan Nong Distillery)", price: "480" }
    ],
    beer: [
      { zh: "吉姆老爹 津津蘆筍汁啤酒", en: "Jim & Dad Asparagus Juice Beer", price: "290" },
      { zh: "吉姆老爹 百香酒花艾爾", en: "Jim & Dad Passionfruit IPA", price: "290" },
      { zh: "吉姆老爹 暗夜行者黑啤酒", en: "Jim & Dad Dark Ale", price: "290" }
    ]
  };

  const drinkFilterBtns = document.querySelectorAll('.drink-filter-btn');
  const drinkContainer = document.getElementById('drink-items-container');

  drinkFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      drinkFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');
      renderDrinks(category);
    });
  });

  function renderDrinks(category) {
    drinkContainer.innerHTML = '';
    const items = drinksData[category] || [];

    items.forEach((item, index) => {
      const drinkElement = document.createElement('div');
      drinkElement.className = 'drink-item';
      drinkElement.style.animationDelay = `${index * 0.1}s`;
      drinkElement.innerHTML = `
        <div class="drink-info">
          <span class="drink-name-zh lang-zh">${item.zh}</span>
          <span class="drink-name-en lang-en">${item.en}</span>
        </div>
        <span class="drink-price">NT$ ${item.price}</span>
      `;
      drinkContainer.appendChild(drinkElement);
    });
  }

  // ==========================================
  // 4. Full-Screen Photo Lightbox Modal
  // ==========================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const galleryItems = [];
  const triggers = document.querySelectorAll('[data-full]');

  triggers.forEach((trigger, index) => {
    galleryItems.push({
      element: trigger,
      fullSrc: trigger.getAttribute('data-full'),
      titleZh: trigger.getAttribute('data-title-zh') || trigger.getAttribute('data-title') || '',
      titleEn: trigger.getAttribute('data-title-en') || '',
      descZh: trigger.getAttribute('data-desc-zh') || trigger.getAttribute('data-desc') || '',
      descEn: trigger.getAttribute('data-desc-en') || ''
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(index);
    });
  });

  let currentGalleryIndex = 0;

  function openLightbox(index) {
    currentGalleryIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function updateLightboxContent() {
    const item = galleryItems[currentGalleryIndex];
    if (item) {
      lightboxImg.style.opacity = '0';

      const tempImg = new Image();
      tempImg.onload = () => {
        lightboxImg.src = item.fullSrc;
        lightboxImg.alt = item.titleZh || item.titleEn;
        lightboxImg.style.opacity = '1';
      };
      tempImg.src = item.fullSrc;

      lightboxTitle.innerHTML = `<span class="lang-zh">${item.titleZh}</span>${
        item.titleEn
          ? `${item.titleZh ? '<span class="bi-sep" aria-hidden="true"> · </span>' : ''}<span class="lang-en">${item.titleEn}</span>`
          : ''
      }`;
      lightboxDesc.innerHTML = `<span class="lang-zh">${item.descZh}</span>${
        item.descEn
          ? `${item.descZh ? '<span class="bi-sep" aria-hidden="true"><br></span>' : ''}<span class="lang-en">${item.descEn}</span>`
          : ''
      }`;
    }
  }

  function showNextImage() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
    updateLightboxContent();
  }

  function showPrevImage() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightboxContent();
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showNextImage();
  });
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showPrevImage();
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNextImage();
    } else if (e.key === 'ArrowLeft') {
      showPrevImage();
    }
  });
});
