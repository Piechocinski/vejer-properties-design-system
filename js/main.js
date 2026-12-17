/* Vejer Properties — mockup interactions (vanilla JS, no dependencies) */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PROPERTIES = Array.isArray(window.VEJER_PROPERTIES) ? window.VEJER_PROPERTIES : [];

  /* ---------- Utilities ---------- */
  const escapeHtml = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const badgeClassForStatus = (status) => {
    if (status === 'for-rent') return 'badge--rent';
    if (status === 'sold') return 'badge--sold';
    return 'badge--sale';
  };

  const getFocusable = (container) => [
    ...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ].filter((el) => el.offsetParent !== null);

  /* ---------- Header: Transparent over hero -> Scrolled (white + hairline) ---------- */
  const header = document.querySelector('[data-header]');
  const hero = document.querySelector('[data-hero]');
  if (header && hero) {
    const setState = () => {
      const scrolled = window.scrollY > 0 || document.body.classList.contains('is-nav-open');
      header.classList.toggle('site-header--scrolled', scrolled);
      header.classList.toggle('site-header--transparent', !scrolled);
    };
    setState();
    window.addEventListener('scroll', setState, { passive: true });
    window.addEventListener('pageshow', setState);
  }

  /* ---------- Mobile navigation drawer ---------- */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navDrawer = document.querySelector('[data-nav-drawer]');
  if (navToggle && navDrawer) {
    const closeNav = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navDrawer.setAttribute('data-open', 'false');
      navDrawer.hidden = true;
      document.body.classList.remove('is-modal-open', 'is-nav-open');
      if (header && hero && window.scrollY === 0) {
        header.classList.remove('site-header--scrolled');
        header.classList.add('site-header--transparent');
      }
    };
    const openNav = () => {
      navToggle.setAttribute('aria-expanded', 'true');
      navDrawer.hidden = false;
      navDrawer.setAttribute('data-open', 'true');
      document.body.classList.add('is-modal-open', 'is-nav-open');
      if (header && hero) {
        header.classList.add('site-header--scrolled');
        header.classList.remove('site-header--transparent');
      }
    };
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeNav(); else openNav();
    });
    navDrawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeNav();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        navToggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && navToggle.getAttribute('aria-expanded') === 'true') closeNav();
    });
  }

  /* ---------- Language switch (visual state only in Stage 1 mockups) ---------- */
  document.querySelectorAll('[data-lang-switch]').forEach((group) => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const lang = btn.getAttribute('lang');
      document.querySelectorAll('[data-lang-switch] button').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.getAttribute('lang') === lang));
      });
    });
  });

  /* ---------- Testimonials carousel ---------- */
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const viewport = root.querySelector('[data-viewport]');
    if (!viewport) return;
    const slides = [...viewport.querySelectorAll('.carousel__track > *')];
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const count = root.querySelector('[data-count]');
    const dots = [...root.querySelectorAll('.carousel__dot')];
    const pad = (n) => String(n).padStart(2, '0');
    let index = 0;

    const update = (i) => {
      index = i;
      if (count) count.textContent = `${pad(i + 1)} / ${pad(slides.length)}`;
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === slides.length - 1;
    };
    const go = (i) => {
      const target = Math.max(0, Math.min(slides.length - 1, i));
      const offset = slides[target].offsetLeft - slides[0].offsetLeft;
      viewport.scrollTo({ left: offset, behavior: reduceMotion ? 'auto' : 'smooth' });
      update(target);
    };
    if (prev) prev.addEventListener('click', () => go(index - 1));
    if (next) next.addEventListener('click', () => go(index + 1));
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });
    let t;
    viewport.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const x = viewport.scrollLeft;
        let best = 0;
        slides.forEach((s, k) => {
          if (Math.abs(s.offsetLeft - slides[0].offsetLeft - x) < Math.abs(slides[best].offsetLeft - slides[0].offsetLeft - x)) best = k;
        });
        if (x + viewport.clientWidth >= viewport.scrollWidth - 4) best = slides.length - 1;
        update(best);
      }, 80);
    }, { passive: true });
    update(0);
  });

  /* ---------- Search forms (Homepage -> properties.html, DS demo stays inline) ---------- */
  document.querySelectorAll('[data-search]').forEach((form) => {
    if (form.hasAttribute('data-search-demo')) {
      const btn = form.querySelector('[type="submit"]');
      if (!btn) return;
      const label = btn.firstChild.textContent;
      let timer;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearTimeout(timer);
        btn.firstChild.textContent = 'Search demo only ';
        timer = setTimeout(() => { btn.firstChild.textContent = label; }, 1200);
      });
      return;
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const target = form.getAttribute('action') || 'properties.html';
      const fd = new FormData(form);
      const params = new URLSearchParams();
      for (const [key, val] of fd.entries()) {
        if (val && val !== 'all' && val !== '0') params.set(key, String(val));
      }
      const qs = params.toString();
      window.location.href = qs ? `${target}?${qs}` : target;
    });
  });

  /* ---------- Enquiry forms: HTML5 validation + confirmation ---------- */
  document.querySelectorAll('[data-enquiry]').forEach((enquiry) => {
    enquiry.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = enquiry.querySelector('[data-enquiry-status]');
      const ref = enquiry.querySelector('input[name="property_ref"]')?.value;
      const title = enquiry.querySelector('input[name="property_title"]')?.value;
      if (status) {
        if (enquiry.hasAttribute('data-enquiry-demo')) {
          status.textContent = 'Demo form — no enquiry sent.';
        } else {
          status.textContent = ref && title
            ? `Thank you — your enquiry regarding ${title} (${ref}) has been sent.`
            : 'Thank you — your enquiry has been sent to our Vejer office.';
        }
        status.style.color = 'var(--text-accent)';
      }
      enquiry.reset();
    });
  });

  /* ---------- Floating Back-to-top button ---------- */
  const backToTop = document.querySelector('[data-back-to-top]');
  if (backToTop) {
    const toggleBtn = () => {
      backToTop.setAttribute('data-visible', String(window.scrollY > 560));
    };
    toggleBtn();
    window.addEventListener('scroll', toggleBtn, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Accessible Modal Controller (Focus trap + Esc + Backdrop) ---------- */
  let activeModal = null;
  let lastFocusedEl = null;

  const closeActiveModal = () => {
    if (!activeModal) return;
    const modal = activeModal;
    modal.setAttribute('data-open', 'false');
    modal.hidden = true;
    document.body.classList.remove('is-modal-open');
    // Pause any playing video inside modal
    modal.querySelectorAll('video').forEach((v) => { v.pause(); });
    activeModal = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  };

  const openModal = (modal, trigger) => {
    if (!modal) return;
    if (activeModal && activeModal !== modal) closeActiveModal();
    lastFocusedEl = trigger || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    modal.setAttribute('data-open', 'true');
    document.body.classList.add('is-modal-open');
    const closeBtn = modal.querySelector('[data-modal-close]') || getFocusable(modal)[0];
    if (closeBtn) closeBtn.focus();
  };

  document.addEventListener('click', (e) => {
    if (!activeModal) return;
    if (e.target.closest('[data-modal-close]') || e.target.classList.contains('modal__backdrop')) {
      closeActiveModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!activeModal) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeActiveModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = getFocusable(activeModal);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Lazy Google Maps Modal (0 KB initial load) ---------- */
  const mapModal = document.querySelector('[data-map-modal]');
  if (mapModal) {
    const mapContainer = mapModal.querySelector('[data-map-container]');
    const mapTitle = mapModal.querySelector('[data-map-title]');
    const mapSubtitle = mapModal.querySelector('[data-map-subtitle]');
    const mapExternal = mapModal.querySelector('[data-map-external]');

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-map-open]');
      if (!trigger) return;
      const query = trigger.getAttribute('data-map-query') || 'Plaza de Espana 23a, 11150 Vejer de la Frontera, Cadiz, Spain';
      const title = trigger.getAttribute('data-map-label') || 'Location map';
      const subtitle = trigger.getAttribute('data-map-address') || query;

      if (mapTitle) mapTitle.textContent = title;
      if (mapSubtitle) mapSubtitle.textContent = subtitle;
      if (mapExternal) mapExternal.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

      if (mapContainer) {
        const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
        mapContainer.innerHTML = '';
        const iframe = document.createElement('iframe');
        iframe.className = 'modal__map-frame';
        iframe.title = `Google Map for ${title}`;
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        iframe.src = embedUrl;
        mapContainer.appendChild(iframe);
      }
      openModal(mapModal, trigger);
    });
  }

  /* ---------- Gallery Lightbox Modal (photos + 9:16 vertical video) ---------- */
  const lightboxModal = document.querySelector('[data-lightbox-modal]');
  let lightboxItems = [];
  let lightboxIndex = 0;

  const renderLightboxSlide = () => {
    if (!lightboxModal || !lightboxItems.length) return;
    const item = lightboxItems[lightboxIndex];
    const stage = lightboxModal.querySelector('[data-lightbox-stage]');
    const caption = lightboxModal.querySelector('[data-lightbox-caption]');
    const count = lightboxModal.querySelector('[data-lightbox-count]');
    const prev = lightboxModal.querySelector('[data-lightbox-prev]');
    const next = lightboxModal.querySelector('[data-lightbox-next]');
    const pad = (n) => String(n).padStart(2, '0');

    if (stage) {
      stage.innerHTML = '';
      if (item.type === 'video') {
        const video = document.createElement('video');
        video.className = 'lightbox__video';
        video.src = item.src;
        video.poster = item.poster || '';
        video.controls = true;
        video.playsInline = true;
        video.autoplay = !reduceMotion;
        video.loop = true;
        stage.appendChild(video);
      } else {
        const img = document.createElement('img');
        img.className = 'lightbox__media';
        img.src = item.src;
        img.alt = item.alt || '';
        if (item.width) img.width = item.width;
        if (item.height) img.height = item.height;
        stage.appendChild(img);
      }
    }
    if (caption) caption.textContent = item.alt || item.label || '';
    if (count) count.textContent = `${pad(lightboxIndex + 1)} / ${pad(lightboxItems.length)}`;
    if (prev) prev.disabled = lightboxIndex === 0;
    if (next) next.disabled = lightboxIndex === lightboxItems.length - 1;
  };

  const openLightbox = (items, startIndex, trigger) => {
    if (!lightboxModal || !items.length) return;
    lightboxItems = items;
    lightboxIndex = Math.max(0, Math.min(items.length - 1, startIndex));
    renderLightboxSlide();
    openModal(lightboxModal, trigger);
  };

  if (lightboxModal) {
    const prev = lightboxModal.querySelector('[data-lightbox-prev]');
    const next = lightboxModal.querySelector('[data-lightbox-next]');
    const stage = lightboxModal.querySelector('[data-lightbox-stage]');
    if (prev) prev.addEventListener('click', () => {
      if (lightboxIndex > 0) { lightboxIndex -= 1; renderLightboxSlide(); }
    });
    if (next) next.addEventListener('click', () => {
      if (lightboxIndex < lightboxItems.length - 1) { lightboxIndex += 1; renderLightboxSlide(); }
    });
    document.addEventListener('keydown', (e) => {
      if (activeModal !== lightboxModal) return;
      if (e.key === 'ArrowRight' && lightboxIndex < lightboxItems.length - 1) {
        e.preventDefault(); lightboxIndex += 1; renderLightboxSlide();
      }
      if (e.key === 'ArrowLeft' && lightboxIndex > 0) {
        e.preventDefault(); lightboxIndex -= 1; renderLightboxSlide();
      }
    });
    if (stage) {
      let startX = null;
      stage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
      stage.addEventListener('pointerup', (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) < 40) return;
        if (dx < 0 && lightboxIndex < lightboxItems.length - 1) { lightboxIndex += 1; renderLightboxSlide(); }
        if (dx > 0 && lightboxIndex > 0) { lightboxIndex -= 1; renderLightboxSlide(); }
      });
    }
  }

  /* ---------- Shared Property Card renderer ---------- */
  const renderPropertyCardHtml = (prop) => {
    const img = prop.images[0];
    const url = `property.html?ref=${encodeURIComponent(prop.ref)}`;
    const tags = [];
    if (prop.terraceShort) tags.push(`<li class="property-tag">${escapeHtml(prop.terraceShort)}</li>`);
    if (prop.landShort) tags.push(`<li class="property-tag">${escapeHtml(prop.landShort)}</li>`);
    const specs = [
      `<div><dt class="visually-hidden">Area</dt><dd><strong>${prop.areaM2.toLocaleString('en-US')}</strong> m²</dd></div>`
    ];
    if (prop.bedrooms > 0) {
      specs.push(`<div><dt class="visually-hidden">Bedrooms</dt><dd><strong>${prop.bedrooms}</strong> ${prop.bedrooms === 1 ? 'bedroom' : 'bedrooms'}</dd></div>`);
    }
    if (prop.bathrooms > 0) {
      specs.push(`<div><dt class="visually-hidden">Bathrooms</dt><dd><strong>${prop.bathrooms}</strong> ${prop.bathrooms === 1 ? 'bathroom' : 'bathrooms'}</dd></div>`);
    }
    return `
      <article class="card-property" data-featured="${prop.isFeatured ? 'true' : 'false'}">
        <a class="card-property__media" href="${url}" aria-label="View ${escapeHtml(prop.title)}">
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy">
          <div class="card-property__badges">
            <span class="badge ${badgeClassForStatus(prop.status)}">${escapeHtml(prop.statusLabel)}</span>
            ${prop.isFeatured ? '<span class="badge badge--featured">Featured</span>' : ''}
          </div>
        </a>
        <div class="card-property__body">
          <div class="card-property__head">
            <h3 class="card-property__title"><a href="${url}">${escapeHtml(prop.title)}</a></h3>
            <p class="card-property__location">${escapeHtml(prop.locationLabel)} &middot; Ref. ${escapeHtml(prop.ref)}</p>
            <p class="card-property__price ${prop.status === 'sold' ? 'card-property__price--sold' : ''}">${escapeHtml(prop.priceDisplay)}</p>
          </div>
          <dl class="card-property__specs">${specs.join('')}</dl>
          ${tags.length ? `<ul class="card-property__tags" role="list" aria-label="Outdoor features">${tags.join('')}</ul>` : ''}
        </div>
      </article>
    `;
  };

  /* ---------- Properties Listing Page (properties.html) ---------- */
  const listingApp = document.querySelector('[data-listing-app]');
  if (listingApp && PROPERTIES.length) {
    const filterForm = listingApp.querySelector('[data-filter-form]');
    const sortSelect = listingApp.querySelector('[data-sort-select]');
    const grid = listingApp.querySelector('[data-property-grid]');
    const countEl = listingApp.querySelector('[data-results-count]');
    const resetBtn = listingApp.querySelector('[data-filter-reset]');
    const sentinel = listingApp.querySelector('[data-infinite-sentinel]');
    const emptyEl = listingApp.querySelector('[data-empty-state]');
    const headingEl = document.querySelector('[data-listing-title]');
    const bcCurrentEl = document.querySelector('[data-listing-bc]');

    const BATCH_SIZE = 6;
    let filtered = [];
    let renderedCount = 0;

    // Hydrate controls from URL params
    const initialParams = new URLSearchParams(window.location.search);
    if (filterForm) {
      ['status', 'location', 'type', 'maxPrice', 'beds', 'area'].forEach((name) => {
        const field = filterForm.elements.namedItem(name);
        if (field && initialParams.has(name)) field.value = initialParams.get(name);
      });
      ['roofTerrace', 'land'].forEach((name) => {
        const field = filterForm.elements.namedItem(name);
        if (field && initialParams.get(name) === '1') field.checked = true;
      });
    }
    if (sortSelect && initialParams.has('sort')) {
      sortSelect.value = initialParams.get('sort');
    }

    const updateHeaderNavActive = (status) => {
      document.querySelectorAll('.site-header__nav a, .site-header__drawer-nav a').forEach((link) => {
        const href = link.getAttribute('href') || '';
        const match = (status === 'for-sale' && href.includes('status=for-sale'))
          || (status === 'for-rent' && href.includes('status=for-rent'))
          || (status === 'sold' && href.includes('status=sold'));
        if (match) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    };

    const updatePageHeading = (status) => {
      if (!headingEl) return;
      const copy = {
        'for-sale': { bc: 'For Sale', title: 'Properties for Sale' },
        'for-rent': { bc: 'For Rent', title: 'Properties for Rent' },
        'sold': { bc: 'Sold', title: 'Sold Properties' },
        'all': { bc: 'Properties', title: 'Properties in Vejer & Costa de la Luz' }
      };
      const entry = copy[status] || copy.all;
      headingEl.textContent = entry.title;
      if (bcCurrentEl) bcCurrentEl.textContent = entry.bc;
      updateHeaderNavActive(status);
    };

    const readFilters = () => ({
      status: filterForm?.elements.namedItem('status')?.value || 'all',
      location: filterForm?.elements.namedItem('location')?.value || 'all',
      type: filterForm?.elements.namedItem('type')?.value || 'all',
      maxPrice: Number(filterForm?.elements.namedItem('maxPrice')?.value || 0),
      beds: Number(filterForm?.elements.namedItem('beds')?.value || 0),
      area: Number(filterForm?.elements.namedItem('area')?.value || 0),
      roofTerrace: Boolean(filterForm?.elements.namedItem('roofTerrace')?.checked),
      land: Boolean(filterForm?.elements.namedItem('land')?.checked),
      sort: sortSelect?.value || 'featured'
    });

    const syncUrl = (state) => {
      const params = new URLSearchParams();
      if (state.status !== 'all') params.set('status', state.status);
      if (state.location !== 'all') params.set('location', state.location);
      if (state.type !== 'all') params.set('type', state.type);
      if (state.maxPrice > 0) params.set('maxPrice', String(state.maxPrice));
      if (state.beds > 0) params.set('beds', String(state.beds));
      if (state.area > 0) params.set('area', String(state.area));
      if (state.roofTerrace) params.set('roofTerrace', '1');
      if (state.land) params.set('land', '1');
      if (state.sort !== 'featured') params.set('sort', state.sort);
      const qs = params.toString();
      const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, '', nextUrl);
    };

    const hasActiveFilters = (s) => (
      s.status !== 'all' || s.location !== 'all' || s.type !== 'all' || s.maxPrice > 0
      || s.beds > 0 || s.area > 0 || s.roofTerrace || s.land
    );

    const renderNextBatch = () => {
      if (!grid || !sentinel) return;
      if (renderedCount >= filtered.length) {
        sentinel.innerHTML = '';
        return;
      }
      const slice = filtered.slice(renderedCount, renderedCount + BATCH_SIZE);
      grid.insertAdjacentHTML('beforeend', slice.map(renderPropertyCardHtml).join(''));
      renderedCount += slice.length;
      if (renderedCount < filtered.length) {
        sentinel.innerHTML = '<button class="btn btn--secondary btn--sm" type="button" data-load-more>Load more properties</button>';
      } else {
        sentinel.innerHTML = '';
      }
    };

    const applyFilters = () => {
      const state = readFilters();
      syncUrl(state);
      updatePageHeading(state.status);
      if (resetBtn) resetBtn.hidden = !hasActiveFilters(state);

      filtered = PROPERTIES.filter((p) => {
        if (state.status !== 'all' && p.status !== state.status) return false;
        if (state.location !== 'all' && p.location !== state.location) return false;
        if (state.type !== 'all' && p.propertyType !== state.type) return false;
        if (state.maxPrice > 0 && p.status === 'for-sale' && p.price > state.maxPrice) return false;
        if (state.beds > 0 && p.bedrooms < state.beds) return false;
        if (state.area > 0 && p.areaM2 < state.area) return false;
        if (state.roofTerrace && !p.hasRoofTerrace) return false;
        if (state.land && !p.hasLandOrPatio) return false;
        return true;
      });

      // Featured properties always prioritized first, then sort criterion
      filtered.sort((a, b) => {
        if (state.sort === 'featured') {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return 0;
        }
        if (state.sort === 'price-asc') {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return (a.price || Number.MAX_SAFE_INTEGER) - (b.price || Number.MAX_SAFE_INTEGER);
        }
        if (state.sort === 'price-desc') {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return (b.price || 0) - (a.price || 0);
        }
        if (state.sort === 'area-desc') {
          if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
          return b.areaM2 - a.areaM2;
        }
        return 0;
      });

      if (countEl) {
        const noun = filtered.length === 1 ? 'property' : 'properties';
        countEl.innerHTML = `<strong>${filtered.length}</strong> ${noun}`;
      }

      if (grid) grid.innerHTML = '';
      renderedCount = 0;
      if (emptyEl) emptyEl.hidden = filtered.length > 0;
      renderNextBatch();
    };

    const resetAllFilters = () => {
      if (filterForm) {
        filterForm.reset();
        ['status', 'location', 'type', 'maxPrice', 'beds', 'area'].forEach((name) => {
          const field = filterForm.elements.namedItem(name);
          if (field) field.value = name === 'maxPrice' || name === 'beds' || name === 'area' ? '0' : 'all';
        });
        ['roofTerrace', 'land'].forEach((name) => {
          const field = filterForm.elements.namedItem(name);
          if (field) field.checked = false;
        });
      }
      if (sortSelect) sortSelect.value = 'featured';
      applyFilters();
    };

    if (filterForm) {
      filterForm.addEventListener('change', applyFilters);
      filterForm.addEventListener('submit', (e) => { e.preventDefault(); applyFilters(); });
    }
    if (sortSelect) sortSelect.addEventListener('change', applyFilters);
    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    listingApp.addEventListener('click', (e) => {
      if (e.target.closest('[data-empty-reset]')) resetAllFilters();
      if (e.target.closest('[data-load-more]')) renderNextBatch();
    });

    if (sentinel && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting) && renderedCount < filtered.length) {
          renderNextBatch();
        }
      }, { rootMargin: '200px 0px' });
      io.observe(sentinel);
    }

    applyFilters();
  }

  /* ---------- Single Property Page (property.html) ---------- */
  const propertyDetail = document.querySelector('[data-property-detail]');
  if (propertyDetail && PROPERTIES.length) {
    const params = new URLSearchParams(window.location.search);
    const refParam = (params.get('ref') || 'DLZ33').toUpperCase();
    const prop = PROPERTIES.find((p) => p.ref.toUpperCase() === refParam) || PROPERTIES[0];

    document.title = `${prop.title} (${prop.ref}) · Vejer Properties`;

    // Highlight active category in header navigation
    document.querySelectorAll('.site-header__nav a, .site-header__drawer-nav a').forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.includes(`status=${prop.status}`)) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    // Breadcrumb
    const bcStatus = propertyDetail.querySelector('[data-bc-status]');
    const bcTitle = propertyDetail.querySelector('[data-bc-title]');
    if (bcStatus) {
      bcStatus.textContent = prop.statusLabel;
      bcStatus.href = `properties.html?status=${prop.status}`;
    }
    if (bcTitle) bcTitle.textContent = prop.title;

    // Header
    const badgeWrap = propertyDetail.querySelector('[data-prop-badges]');
    const refEl = propertyDetail.querySelector('[data-prop-ref]');
    const titleEl = propertyDetail.querySelector('[data-prop-title]');
    const locEl = propertyDetail.querySelector('[data-prop-location]');
    const priceEl = propertyDetail.querySelector('[data-prop-price]');
    if (badgeWrap) {
      badgeWrap.innerHTML = `<span class="badge ${badgeClassForStatus(prop.status)}">${escapeHtml(prop.statusLabel)}</span>${prop.isFeatured ? '<span class="badge badge--featured">Featured</span>' : ''}`;
    }
    if (refEl) refEl.textContent = `Ref. ${prop.ref}`;
    if (titleEl) titleEl.textContent = prop.title;
    if (locEl) locEl.textContent = prop.locationLabel;
    if (priceEl) priceEl.textContent = prop.priceDisplay;

    // Gallery + optional 9:16 vertical video
    const galleryEl = propertyDetail.querySelector('[data-prop-gallery]');
    const lightboxMediaList = prop.images.map((img) => ({ type: 'image', ...img }));
    if (prop.verticalVideo) {
      lightboxMediaList.push({
        type: 'video',
        src: prop.verticalVideo.src,
        poster: prop.verticalVideo.poster,
        alt: `${prop.title} — vertical walkthrough video (9:16)`
      });
    }

    if (galleryEl) {
      galleryEl.classList.toggle('property-gallery--with-video', Boolean(prop.verticalVideo));
      const lead = prop.images[0];
      const sub1 = prop.images[1] || prop.images[0];
      const sub2 = prop.images[2] || prop.images[0];
      const totalCount = lightboxMediaList.length;

      galleryEl.innerHTML = `
        <button class="gallery-tile gallery-tile--lead" type="button" data-open-lightbox="0" aria-label="Open photo 1 of ${totalCount} in fullscreen">
          <img src="${escapeHtml(lead.src)}" alt="${escapeHtml(lead.alt)}" width="${lead.width}" height="${lead.height}" fetchpriority="high">
          <span class="gallery-tile__pill"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-expand"/></svg>View gallery (${totalCount})</span>
        </button>
        <div class="property-gallery__stack">
          <button class="gallery-tile gallery-tile--sub" type="button" data-open-lightbox="1" aria-label="Open photo 2 in fullscreen">
            <img src="${escapeHtml(sub1.src)}" alt="${escapeHtml(sub1.alt)}" width="${sub1.width}" height="${sub1.height}" loading="lazy">
          </button>
          <button class="gallery-tile gallery-tile--sub" type="button" data-open-lightbox="2" aria-label="Open photo 3 in fullscreen">
            <img src="${escapeHtml(sub2.src)}" alt="${escapeHtml(sub2.alt)}" width="${sub2.width}" height="${sub2.height}" loading="lazy">
          </button>
        </div>
        ${prop.verticalVideo ? `
          <div class="gallery-video">
            <span class="gallery-video__badge">${escapeHtml(prop.verticalVideo.label)}</span>
            <video class="gallery-video__media" src="${escapeHtml(prop.verticalVideo.src)}" poster="${escapeHtml(prop.verticalVideo.poster)}" playsinline muted loop preload="metadata" data-inline-video></video>
            <div class="gallery-video__overlay">
              <button class="gallery-video__btn" type="button" data-video-toggle aria-pressed="false">
                <svg class="icon icon--xs" aria-hidden="true"><use href="#i-play"/></svg>
                <span>Play tour</span>
              </button>
              <button class="gallery-video__btn" type="button" data-open-lightbox="${lightboxMediaList.length - 1}" aria-label="Open vertical video in fullscreen">
                <svg class="icon icon--xs" aria-hidden="true"><use href="#i-expand"/></svg>
              </button>
            </div>
          </div>
        ` : ''}
      `;

      galleryEl.addEventListener('click', (e) => {
        const lbBtn = e.target.closest('[data-open-lightbox]');
        if (lbBtn) {
          openLightbox(lightboxMediaList, Number(lbBtn.getAttribute('data-open-lightbox')), lbBtn);
          return;
        }
        const vidToggle = e.target.closest('[data-video-toggle]');
        if (vidToggle) {
          const vid = galleryEl.querySelector('[data-inline-video]');
          if (!vid) return;
          if (vid.paused) {
            vid.play().catch(() => {});
            vidToggle.setAttribute('aria-pressed', 'true');
            vidToggle.querySelector('span').textContent = 'Pause';
          } else {
            vid.pause();
            vidToggle.setAttribute('aria-pressed', 'false');
            vidToggle.querySelector('span').textContent = 'Play tour';
          }
        }
      });
    }

    // Description
    const descEl = propertyDetail.querySelector('[data-prop-description]');
    if (descEl) {
      descEl.innerHTML = `<p class="t-lead">${escapeHtml(prop.lead)}</p>${prop.description.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`;
    }

    // Location + lazy map button
    const addrEl = propertyDetail.querySelector('[data-prop-address]');
    const mapBtns = propertyDetail.querySelectorAll('[data-prop-map-trigger]');
    if (addrEl) addrEl.textContent = prop.addressLabel;
    mapBtns.forEach((btn) => {
      btn.setAttribute('data-map-query', prop.mapQuery);
      btn.setAttribute('data-map-label', `${prop.title} (${prop.ref})`);
      btn.setAttribute('data-map-address', prop.addressLabel);
    });

    // Cleaned Technical Specifications (AGENTS.md §3.3.4)
    const specsEl = propertyDetail.querySelector('[data-prop-specs]');
    const legalEl = propertyDetail.querySelector('[data-prop-legal-note]');
    if (specsEl) {
      const rows = [
        ['Reference', prop.ref],
        ['Property type', prop.typeLabel],
        ['Location', prop.locationLabel],
        ['Built area', `${prop.areaM2.toLocaleString('en-US')} m²`],
        ['Bedrooms', prop.bedrooms > 0 ? String(prop.bedrooms) : '—'],
        ['Bathrooms', prop.bathrooms > 0 ? String(prop.bathrooms) : '—'],
        ['Terrace', prop.terrace],
        ['Patio / Land', prop.landOrPatio]
      ];
      if (prop.status === 'for-rent' && prop.maxGuests) {
        rows.push(['Max. guests', `Up to ${prop.maxGuests} guests`]);
      }
      if (prop.status === 'for-sale' && prop.ceeRating) {
        rows.push(['Energy rating (CEE)', prop.ceeRating]);
      }
      if (prop.vftLicense) {
        rows.push(['Tourist licence (VFT)', prop.vftLicense]);
      }
      specsEl.innerHTML = rows.map(([dt, dd]) => `<div class="spec-list__row"><dt>${escapeHtml(dt)}</dt><dd>${escapeHtml(dd)}</dd></div>`).join('');
    }
    if (legalEl) {
      legalEl.hidden = prop.status !== 'for-sale';
    }

    // Agent Enquiry Card (status-aware)
    const enqTitle = propertyDetail.querySelector('[data-enquiry-heading]');
    const enqIntro = propertyDetail.querySelector('[data-enquiry-intro]');
    const enqRefBadge = propertyDetail.querySelector('[data-enquiry-ref-badge]');
    const enqRefInput = propertyDetail.querySelector('input[name="property_ref"]');
    const enqTitleInput = propertyDetail.querySelector('input[name="property_title"]');
    const enqMsg = propertyDetail.querySelector('textarea[name="message"]');
    if (enqRefBadge) enqRefBadge.textContent = `Ref. ${prop.ref}`;
    if (enqRefInput) enqRefInput.value = prop.ref;
    if (enqTitleInput) enqTitleInput.value = prop.title;

    if (prop.status === 'sold') {
      if (enqTitle) enqTitle.textContent = 'Enquire about similar properties';
      if (enqIntro) enqIntro.textContent = `${prop.title} has been sold. Contact our office regarding similar properties in Vejer.`;
      if (enqMsg) enqMsg.placeholder = `Tell us what kind of property you are looking for…`;
    } else {
      if (enqTitle) enqTitle.textContent = `Enquire about ${prop.title}`;
      if (enqIntro) enqIntro.textContent = '';
      if (enqMsg) enqMsg.placeholder = `Your message regarding ${prop.title} (${prop.ref})…`;
    }

    // Related properties (3 cards)
    const relatedGrid = propertyDetail.querySelector('[data-related-grid]');
    if (relatedGrid) {
      const related = PROPERTIES
        .filter((p) => p.ref !== prop.ref)
        .sort((a, b) => (a.status === prop.status ? -1 : 1) - (b.status === prop.status ? -1 : 1))
        .slice(0, 3);
      relatedGrid.innerHTML = related.map(renderPropertyCardHtml).join('');
    }
  }

  /* ---------- Design System standalone lightbox & inline video demo triggers ---------- */
  document.querySelectorAll('[data-ds-lightbox-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox([
        { type: 'image', src: 'assets/img/casa-juderia.jpg', width: 1600, height: 799, alt: 'Casa Judería 5 sunlit courtyard patio' },
        { type: 'video', src: 'assets/video/casa-juderia-walkthrough.mp4', poster: 'assets/img/casa-juderia.jpg', alt: 'Casa Judería 5 — 9:16 vertical walkthrough video' },
        { type: 'image', src: 'assets/img/casa-basilea.jpg', width: 1400, height: 1050, alt: 'Vejer Old Town roof terrace' }
      ], Number(btn.getAttribute('data-ds-lightbox-demo')) || 0, btn);
    });
  });

  document.querySelectorAll('[data-ds-video-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.gallery-video');
      const vid = container?.querySelector('video');
      if (!vid) return;
      if (vid.paused) {
        vid.play().catch(() => {});
        btn.setAttribute('aria-pressed', 'true');
        btn.querySelector('span').textContent = 'Pause';
      } else {
        vid.pause();
        btn.setAttribute('aria-pressed', 'false');
        btn.querySelector('span').textContent = 'Play tour';
      }
    });
  });

  /* ---------- Design system page: copy swatch HEX + TOC scrollspy ---------- */
  document.querySelectorAll('.swatch[data-hex]').forEach((sw) => {
    const hex = getComputedStyle(sw).getPropertyValue(sw.dataset.hex).trim();
    const value = sw.querySelector('.swatch__hex');
    if (!hex || !value) return;
    value.textContent = hex;
    let timer;
    sw.addEventListener('click', async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(hex);
        copied = true;
      } catch (_) { /* Value remains visible when clipboard access is blocked. */ }
      clearTimeout(timer);
      value.textContent = copied ? `${hex} · Copied` : `${hex} · Copy unavailable`;
      timer = setTimeout(() => { value.textContent = hex; }, 2500);
    });
  });

  const tocLinks = [...document.querySelectorAll('.ds-toc a[href^="#"]')];
  if (tocLinks.length) {
    const entries = tocLinks.map((a) => [a, document.getElementById(a.hash.slice(1))]).filter(([, section]) => section);
    if (entries.length) {
      const updateToc = () => {
        const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
        const current = atEnd ? entries[entries.length - 1] : [...entries].reverse().find(([, section]) =>
          section.getBoundingClientRect().top <= parseFloat(getComputedStyle(section).scrollMarginTop) + 1);
        entries.forEach(([a]) => {
          if (a === current?.[0]) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      };
      updateToc();
      window.addEventListener('scroll', updateToc, { passive: true });
      window.addEventListener('resize', updateToc);
    }
  }
})();
