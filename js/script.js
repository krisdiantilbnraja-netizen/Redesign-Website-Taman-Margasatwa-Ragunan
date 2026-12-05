document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  function openDrawer() {
    if (!mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    document.body.classList.add('drawer-open');
    if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (!mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    document.body.classList.remove('drawer-open');
    if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeAnimalModal();
      closeAllDropdowns();
    }
  });

  // 2. Global Search Index & Live Suggestions
  const searchIndex = [
    { title: 'Orangutan Kalimantan', meta: 'Flora & Fauna · Mamalia Primata', url: 'flora-fauna.html?q=Orangutan' },
    { title: 'Harimau Sumatera', meta: 'Flora & Fauna · Mamalia Karnivora', url: 'flora-fauna.html?q=Harimau' },
    { title: 'Gajah Sumatera', meta: 'Flora & Fauna · Mamalia Herbivora', url: 'flora-fauna.html?q=Gajah' },
    { title: 'Komodo', meta: 'Flora & Fauna · Reptil Endemik', url: 'flora-fauna.html?q=Komodo' },
    { title: 'Merak Hijau Jawa', meta: 'Flora & Fauna · Aves / Burung', url: 'flora-fauna.html?q=Merak' },
    { title: 'Kanopi & Flora Tropis', meta: 'Flora & Fauna · Hutan Kota', url: 'flora-fauna.html?q=Flora' },
    { title: 'Tiket Masuk & Parkir', meta: 'Informasi Pengunjung', url: 'informasi-pengunjung.html#tiket' },
    { title: 'Jam Operasional Taman', meta: 'Informasi Pengunjung', url: 'informasi-pengunjung.html#jam' },
    { title: 'Jadwal Pemberian Pakan Satwa', meta: 'Informasi Pengunjung', url: 'informasi-pengunjung.html#jadwal' },
    { title: 'Lokasi & Peraturan Pengunjung', meta: 'Informasi Pengunjung', url: 'informasi-pengunjung.html#lokasi' },
    { title: 'Sejarah & Konservasi Ragunan', meta: 'Tentang Ragunan', url: 'tentang.html' },
    { title: 'Area Istirahat, Toilet, Parkir & Kuliner', meta: 'Fasilitas Pengunjung', url: 'fasilitas.html' },
  ];

  const desktopSearchInput = document.getElementById('desktopSearchInput');
  const desktopSearchDropdown = document.getElementById('desktopSearchDropdown');
  const desktopSearchForm = document.getElementById('desktopSearchForm');
  const drawerSearchForm = document.getElementById('drawerSearchForm');
  const drawerSearchInput = document.getElementById('drawerSearchInput');

  function renderSearchDropdown(query) {
    if (!desktopSearchDropdown) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      desktopSearchDropdown.classList.remove('open');
      desktopSearchDropdown.innerHTML = '';
      return;
    }
    const matches = searchIndex.filter(item =>
      item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      desktopSearchDropdown.innerHTML = `<div class="search-result-item"><span class="search-result-title">Tidak ditemukan</span><span class="search-result-meta">Coba kata kunci: Orangutan, Tiket, Parkir</span></div>`;
    } else {
      desktopSearchDropdown.innerHTML = matches.map(m => `
        <a class="search-result-item" href="${m.url}">
          <span class="search-result-title">${m.title}</span>
          <span class="search-result-meta">${m.meta}</span>
        </a>
      `).join('');
    }
    desktopSearchDropdown.classList.add('open');
  }

  if (desktopSearchInput) {
    desktopSearchInput.addEventListener('input', (e) => renderSearchDropdown(e.target.value));
    desktopSearchInput.addEventListener('focus', (e) => {
      if (e.target.value.trim()) renderSearchDropdown(e.target.value);
    });
  }

  function handleSearchSubmit(e, inputEl) {
    e.preventDefault();
    const q = (inputEl?.value || '').trim();
    if (!q) return;
    const isFloraPage = window.location.pathname.endsWith('flora-fauna.html');
    const floraInput = document.getElementById('floraSearchInput');
    if (isFloraPage && floraInput) {
      floraInput.value = q;
      filterFloraGallery();
      if (desktopSearchDropdown) desktopSearchDropdown.classList.remove('open');
      closeDrawer();
    } else {
      window.location.href = `flora-fauna.html?q=${encodeURIComponent(q)}`;
    }
  }

  if (desktopSearchForm) desktopSearchForm.addEventListener('submit', (e) => handleSearchSubmit(e, desktopSearchInput));
  if (drawerSearchForm) drawerSearchForm.addEventListener('submit', (e) => handleSearchSubmit(e, drawerSearchInput));

  // 3. Language Switcher (ID / EN)
  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  const langLabel = document.getElementById('langLabel');
  const langOptions = document.querySelectorAll('.lang-option');
  const drawerLangBtn = document.getElementById('drawerLangBtn');

  const i18n = {
    id: {
      navHome: 'Beranda',
      navAbout: 'Tentang Ragunan',
      navFlora: 'Flora & Fauna',
      navInfo: 'Info Pengunjung',
      navFacility: 'Fasilitas',
      searchPh: 'Cari satwa / info...',
      ctaPlanTitle: 'Siap Merencanakan Kunjungan ke Ragunan?',
      ctaPlanSub: 'Periksa informasi tiket, jam operasional, peta area, dan peraturan pengunjung sebelum berangkat.',
      ctaInfoBtn: 'Informasi Pengunjung',
      ctaFloraBtn: 'Jelajahi Satwa',
      heroBadge: 'Konservasi · Edukasi · Wisata Alam',
      heroTitle: 'Jelajahi Alam & Satwa Nusantara di Taman Margasatwa Ragunan',
      heroDesc: 'Ruang hijau konservasi di Jakarta Selatan untuk mengenal keanekaragaman satwa, flora tropis, serta kegiatan edukasi keluarga yang nyaman dan informatif.',
      aboutTitle: 'Mengenal Taman Margasatwa Ragunan',
      floraTitle: 'Galeri Flora & Fauna Nusantara',
      infoTitle: 'Panduan & Informasi Pengunjung',
      facilityTitle: 'Fasilitas & Layanan Pengunjung',
      drawerLang: 'Bahasa: Indonesia (ID) / EN',
    },
    en: {
      navHome: 'Home',
      navAbout: 'About Ragunan',
      navFlora: 'Flora & Fauna',
      navInfo: 'Visitor Info',
      navFacility: 'Facilities',
      searchPh: 'Search wildlife / info...',
      ctaPlanTitle: 'Ready to Plan Your Visit to Ragunan?',
      ctaPlanSub: 'Check ticket details, opening hours, park map, and visitor guidelines before you arrive.',
      ctaInfoBtn: 'Visitor Information',
      ctaFloraBtn: 'Explore Wildlife',
      heroBadge: 'Conservation · Education · Nature Park',
      heroTitle: 'Explore Indonesian Nature & Wildlife at Ragunan Zoo',
      heroDesc: 'A green conservation sanctuary in South Jakarta to discover diverse wildlife, tropical flora, and welcoming family education programs.',
      aboutTitle: 'About Ragunan Zoological Park',
      floraTitle: 'Indonesian Flora & Fauna Gallery',
      infoTitle: 'Visitor Guide & Information',
      facilityTitle: 'Visitor Facilities & Services',
      drawerLang: 'Language: English (EN) / ID',
    }
  };

  function applyLanguage(lang) {
    const dict = i18n[lang] || i18n.id;
    localStorage.setItem('ragunan_lang', lang);
    document.documentElement.lang = lang;
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    if (desktopSearchInput) desktopSearchInput.placeholder = dict.searchPh;
    if (drawerSearchInput) drawerSearchInput.placeholder = dict.searchPh;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    langOptions.forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });
  }

  const savedLang = localStorage.getItem('ragunan_lang') || 'id';
  applyLanguage(savedLang);

  if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langMenu.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', String(open));
    });
  }

  langOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      applyLanguage(opt.dataset.lang);
      if (langMenu) langMenu.classList.remove('open');
      if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
    });
  });

  if (drawerLangBtn) {
    drawerLangBtn.addEventListener('click', () => {
      const next = (localStorage.getItem('ragunan_lang') || 'id') === 'id' ? 'en' : 'id';
      applyLanguage(next);
    });
  }

  function closeAllDropdowns() {
    if (langMenu) langMenu.classList.remove('open');
    if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
    if (desktopSearchDropdown) desktopSearchDropdown.classList.remove('open');
  }

  document.addEventListener('click', (e) => {
    if (langBtn && !langBtn.contains(e.target) && langMenu && !langMenu.contains(e.target)) {
      langMenu.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    }
    if (desktopSearchInput && !desktopSearchInput.contains(e.target) && desktopSearchDropdown && !desktopSearchDropdown.contains(e.target)) {
      desktopSearchDropdown.classList.remove('open');
    }
  });

  // 4. Flora & Fauna Gallery Filter + Modal Detail
  const floraSearchInput = document.getElementById('floraSearchInput');
  const floraCategorySelect = document.getElementById('floraCategorySelect');
  const floraChipBtns = document.querySelectorAll('.chip-btn[data-category]');
  const animalCards = document.querySelectorAll('.animal-card[data-category]');
  const floraEmptyState = document.getElementById('floraEmptyState');
  const floraResetBtn = document.getElementById('floraResetBtn');

  let activeCategory = 'all';

  function filterFloraGallery() {
    if (!animalCards.length) return;
    const query = (floraSearchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    animalCards.forEach(card => {
      const cat = card.dataset.category || '';
      const text = card.textContent.toLowerCase();
      const catMatch = activeCategory === 'all' || cat === activeCategory;
      const textMatch = !query || text.includes(query);
      const show = catMatch && textMatch;
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount++;
    });

    if (floraEmptyState) {
      floraEmptyState.classList.toggle('visible', visibleCount === 0);
    }
  }

  if (floraChipBtns.length) {
    floraChipBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        floraChipBtns.forEach(b => b.classList.toggle('active', b === btn));
        if (floraCategorySelect) floraCategorySelect.value = activeCategory;
        filterFloraGallery();
      });
    });
  }

  if (floraCategorySelect) {
    floraCategorySelect.addEventListener('change', (e) => {
      activeCategory = e.target.value;
      floraChipBtns.forEach(b => b.classList.toggle('active', b.dataset.category === activeCategory));
      filterFloraGallery();
    });
  }

  if (floraSearchInput) {
    floraSearchInput.addEventListener('input', filterFloraGallery);
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    if (initialQ) {
      floraSearchInput.value = initialQ;
      filterFloraGallery();
    }
  }

  if (floraResetBtn) {
    floraResetBtn.addEventListener('click', () => {
      activeCategory = 'all';
      if (floraSearchInput) floraSearchInput.value = '';
      if (floraCategorySelect) floraCategorySelect.value = 'all';
      floraChipBtns.forEach(b => b.classList.toggle('active', b.dataset.category === 'all'));
      filterFloraGallery();
    });
  }

  // Animal Detail Modal
  const animalModal = document.getElementById('animalModal');
  const modalImg = document.getElementById('modalImg');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalSci = document.getElementById('modalSci');
  const modalDesc = document.getElementById('modalDesc');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function closeAnimalModal() {
    if (animalModal) animalModal.classList.remove('open');
  }

  document.querySelectorAll('.animal-detail-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!animalModal) return;
      const card = btn.closest('.animal-card');
      if (!card) return;
      modalImg.src = card.querySelector('.animal-card-img')?.src || '';
      modalImg.alt = card.querySelector('h3')?.textContent || 'Satwa Ragunan';
      modalBadge.textContent = card.querySelector('.badge')?.textContent || '';
      modalTitle.textContent = card.querySelector('h3')?.textContent || '';
      modalSci.textContent = card.querySelector('.animal-sci')?.textContent || '';
      modalDesc.textContent = card.dataset.fullDesc || card.querySelector('.card-desc')?.textContent || '';
      animalModal.classList.add('open');
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeAnimalModal);
  if (animalModal) {
    animalModal.addEventListener('click', (e) => {
      if (e.target === animalModal) closeAnimalModal();
    });
  }

  // 5. Visitor Inquiry Form Validation (informasi-pengunjung.html)
  const visitorForm = document.getElementById('visitorForm');
  if (visitorForm) {
    const msgInput = document.getElementById('visitorMessage');
    const consentCheck = document.getElementById('visitorConsent');
    const msgError = document.getElementById('visitorMessageError');
    const consentError = document.getElementById('visitorConsentError');
    const successBanner = document.getElementById('visitorFormSuccess');

    visitorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const msgVal = (msgInput?.value || '').trim();

      if (msgVal.length < 10) {
        msgInput?.classList.add('error');
        msgError?.classList.add('visible');
        valid = false;
      } else {
        msgInput?.classList.remove('error');
        msgError?.classList.remove('visible');
      }

      if (!consentCheck?.checked) {
        consentError?.classList.add('visible');
        valid = false;
      } else {
        consentError?.classList.remove('visible');
      }

      if (valid) {
        if (successBanner) successBanner.classList.add('visible');
        visitorForm.reset();
      } else {
        if (successBanner) successBanner.classList.remove('visible');
      }
    });
  }
});
