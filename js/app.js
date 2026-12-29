/* ============ Sweet Bottons — app.js ============ */
(() => {
  'use strict';

  const SB = window.SB;
  if (!SB) return;
  const { brl, waLink, PRODUCTS, SCENES, getProduct, pinInner } = SB;
  const STORAGE_KEY = 'sweetbottons-cart-v1';
  const MIN_CUSTOM_QTY = 1;
  const MAX_CUSTOM_QTY = 200;
  const MAX_FILE_MB = 10;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  const ICONS = {
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 6.5"/></svg>',
  };

  /* ---------- Toast ---------- */
  const toast = $('#toast');
  const toastText = $('#toastText');
  let toastTimer;
  const showToast = (text) => {
    if (!toast) return;
    toastText.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  /* ---------- Bottons e cenas ---------- */
  const hydratePins = (root = document) => {
    $$('[data-pin]', root).forEach(el => {
      if (el.dataset.ready === '1') return;
      const id = el.dataset.pin;
      const p = getProduct(id);
      if (!p || !SB.PIN_ART[id]) return;
      el.classList.add(`pin--${p.tone}`);
      el.innerHTML = pinInner(id);
      el.dataset.ready = '1';
      if (!el.hasAttribute('aria-hidden')) el.setAttribute('aria-hidden', 'true');
    });
  };

  const sceneBg = { mochila: '#FFE1EC', jaqueta: '#E3F1FF', bolsa: '#FFF0C2', presente: '#E9E0FF' };
  const hydrateScenes = (root = document) => {
    $$('[data-scene]', root).forEach(el => {
      if (el.dataset.ready === '1') return;
      const s = SCENES[el.dataset.scene];
      if (!s) return;
      el.style.background = sceneBg[el.dataset.scene] || '#FFE1EC';
      el.innerHTML = `<svg class="scene__bg" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${s.svg}</svg>` +
        s.pins.map(p => `<span class="pin pin--${getProduct(p.id).tone} scene__pin" data-pin="${p.id}" style="--x:${p.x}%;--y:${p.y}%;--s:${p.s}%;--r:${p.r || 0}deg"></span>`).join('');
      el.dataset.ready = '1';
      hydratePins(el);
    });
  };

  /* ---------- Sacola ---------- */
  let cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    Object.entries(saved).forEach(([id, qty]) => {
      if (getProduct(id) && Number.isFinite(qty) && qty > 0) cart[id] = Math.min(999, Math.floor(qty));
    });
  } catch (_) { cart = {}; }

  const saveCart = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (_) {}
  };
  const cartEntries = () => Object.entries(cart).filter(([id, qty]) => qty > 0 && getProduct(id));
  const cartCount = () => cartEntries().reduce((sum, [, qty]) => sum + qty, 0);
  const cartTotal = () => cartEntries().reduce((sum, [id, qty]) => sum + getProduct(id).price * qty, 0);

  const cartDrawer = $('#cartDrawer');
  const overlay = $('#overlay');
  const cartItemsEl = $('#cartItems');
  const cartCountEl = $('#cartCount');
  const checkoutBtn = $('#checkoutBtn');
  let lastFocus = null;

  const popBadge = () => {
    if (!cartCountEl) return;
    cartCountEl.classList.remove('pop');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('pop');
  };

  const cartItemRow = (p, qty) => `
    <div class="cart-item" data-id="${p.id}">
      <span class="pin pin--${p.tone} cart-item__pin" data-pin="${p.id}" aria-hidden="true"></span>
      <div class="cart-item__info">
        <strong>${p.name}</strong>
        <small>44 mm · ${brl(p.price)} a unidade</small>
      </div>
      <button class="remove-item" type="button" data-remove="${p.id}" aria-label="Remover ${p.name} da sacola">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13M10 11v5M14 11v5"/></svg>
      </button>
      <div class="stepper" role="group" aria-label="Quantidade de ${p.name}">
        <button type="button" data-dec="${p.id}" aria-label="Diminuir ${p.name}">−</button>
        <output aria-live="polite">${qty}</output>
        <button type="button" data-inc="${p.id}" aria-label="Aumentar ${p.name}">+</button>
      </div>
    </div>`;

  const renderCart = () => {
    if (!cartItemsEl) return;
    const entries = cartEntries();
    const count = cartCount();
    if (cartCountEl) cartCountEl.textContent = count;
    const titleCount = $('#cartTitleCount');
    if (titleCount) titleCount.textContent = count;
    const totalEl = $('#cartTotal');
    if (totalEl) totalEl.textContent = brl(cartTotal());

    if (!entries.length) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <span class="cart-empty__pin pin pin--rose" data-pin="nuvem" aria-hidden="true"></span>
          <strong>Sua sacola tá vazia</strong>
          <p>Escolha uns bottons fofinhos na coleção e eles aparecem aqui.</p>
          <a href="bottons.html" class="btn btn--butter btn--sm">Ver a coleção</a>
        </div>`;
      hydratePins(cartItemsEl);
    } else {
      cartItemsEl.innerHTML = entries.map(([id, qty]) => cartItemRow(getProduct(id), qty)).join('');
      hydratePins(cartItemsEl);
    }
    if (checkoutBtn) disabledBtn(checkoutBtn, !entries.length);
    const clearBtn = $('#clearCart');
    if (clearBtn) clearBtn.hidden = !entries.length;
    saveCart();
  };

  const disabledBtn = (btn, disabled) => {
    btn.disabled = disabled;
    btn.setAttribute('aria-disabled', String(disabled));
  };

  const openCart = () => {
    if (!cartDrawer) return;
    closeMenu();
    lastFocus = document.activeElement;
    cartDrawer.classList.add('is-open');
    overlay.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartDrawer.inert = false;
    document.body.classList.add('no-scroll');
    const closeBtn = $('#closeCart');
    if (closeBtn) closeBtn.focus();
  };

  const closeCart = () => {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartDrawer.inert = true;
    document.body.classList.remove('no-scroll');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  };

  const addToCart = (id, qty = 1, silent = false) => {
    const p = getProduct(id);
    if (!p) return;
    cart[id] = Math.min(999, (cart[id] || 0) + qty);
    renderCart();
    popBadge();
    if (!silent) showToast(`${p.name} foi para a sacola!`);
  };

  if (cartDrawer) {
    $('#cartBtn')?.addEventListener('click', openCart);
    $('#closeCart')?.addEventListener('click', closeCart);
    overlay?.addEventListener('click', closeCart);
  }

  cartItemsEl?.addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    const rem = e.target.closest('[data-remove]');
    if (inc) {
      const id = inc.dataset.inc;
      cart[id] = Math.min(999, (cart[id] || 0) + 1);
      renderCart(); popBadge();
    }
    if (dec) {
      const id = dec.dataset.dec;
      cart[id] = (cart[id] || 0) - 1;
      if (cart[id] <= 0) delete cart[id];
      renderCart(); popBadge();
    }
    if (rem) {
      const id = rem.dataset.remove;
      const p = getProduct(id);
      delete cart[id];
      renderCart(); popBadge();
      if (p) showToast(`${p.name} saiu da sacola`);
    }
  });

  $('#checkoutBtn')?.addEventListener('click', () => {
    const entries = cartEntries();
    if (!entries.length) return;
    const lines = entries.map(([id, qty]) => {
      const p = getProduct(id);
      return `• ${qty}x ${p.name} (44 mm) — ${brl(p.price * qty)}`;
    });
    const msg = [
      'Oi! Quero fazer um pedido na Sweet Bottons 💗',
      '',
      ...lines,
      '',
      `Total dos bottons: ${brl(cartTotal())}`,
      'Frete e pagamento: a gente combina por aqui.',
    ].join('\n');
    window.open(waLink(msg), '_blank', 'noopener');
  });

  $('#clearCart')?.addEventListener('click', () => {
    cart = {};
    renderCart();
    showToast('Sacola esvaziada. Bora escolher de novo?');
  });

  /* ---------- Catálogo ---------- */
  const grid = $('#productGrid');
  let activeFilter = 'todos';

  const productCard = p => `
    <article class="product-card tone-${p.tone}" data-id="${p.id}">
      ${p.tag ? `<span class="tag ${p.hot ? 'tag--hot' : ''}">${p.tag}</span>` : ''}
      <div class="product-card__art">
        <span class="pin pin--${p.tone} product-card__pin" data-pin="${p.id}" aria-hidden="true"></span>
        <a class="product-card__3d" href="visualizador.html?id=${p.id}" aria-label="Ver ${p.name} em 3D">Ver em 3D</a>
      </div>
      <div class="product-card__body">
        <div class="product-card__meta"><span>${p.catLabel}</span><span>44 mm</span></div>
        <h3>${p.name}</h3>
        <p class="product-card__blurb">${p.blurb}</p>
        <div class="product-card__foot">
          <div class="price">${brl(p.price)}<small>a unidade</small></div>
          <button class="add-btn" type="button" data-add="${p.id}" aria-label="Adicionar ${p.name} à sacola">${ICONS.plus}<span>Adicionar</span></button>
        </div>
      </div>
    </article>`;

  const renderProducts = (animate = false) => {
    if (!grid) return;
    const list = activeFilter === 'todos' ? PRODUCTS : PRODUCTS.filter(p => p.cats.includes(activeFilter));
    grid.innerHTML = list.map(productCard).join('');
    hydratePins(grid);
    if (animate && !reduceMotion) {
      $$('.product-card', grid).forEach((card, i) => {
        card.classList.add('is-entering');
        card.style.animationDelay = `${Math.min(i * 35, 280)}ms`;
      });
    }
    const countEl = $('#catalogCount');
    if (countEl) countEl.innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'botton' : 'bottons'} pra escolher`;
  };

  const applyFilter = (id, animate = true) => {
    if (!CATEGORIES_VALID.includes(id)) id = 'todos';
    activeFilter = id;
    $$('.filter-chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
    renderProducts(animate);
    if (grid) {
      try {
        const url = new URL(window.location.href);
        if (id === 'todos') url.searchParams.delete('cat'); else url.searchParams.set('cat', id);
        window.history.replaceState(null, '', url);
      } catch (_) {}
    }
  };
  const CATEGORIES_VALID = ['todos', 'animais', 'doces', 'flores', 'espaco'];

  if (grid) {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('cat') || 'todos';
    activeFilter = CATEGORIES_VALID.includes(initial) ? initial : 'todos';

    $$('.filter-chip').forEach(btn => {
      const cat = btn.dataset.filter;
      const n = cat === 'todos' ? PRODUCTS.length : PRODUCTS.filter(p => p.cats.includes(cat)).length;
      const count = $('.count', btn);
      if (count) count.textContent = n;
      btn.setAttribute('aria-pressed', String(cat === activeFilter));
      btn.addEventListener('click', () => applyFilter(cat));
    });

    const flashAdded = btn => {
      const id = btn.dataset.add;
      const p = getProduct(id);
      btn.classList.add('is-added');
      btn.innerHTML = `${ICONS.check}<span>Na sacola</span>`;
      btn.setAttribute('aria-label', `${p.name} adicionado à sacola`);
      clearTimeout(btn._flash);
      btn._flash = setTimeout(() => {
        if (!btn.isConnected) return;
        btn.classList.remove('is-added');
        btn.innerHTML = `${ICONS.plus}<span>Adicionar</span>`;
        btn.setAttribute('aria-label', `Adicionar ${p.name} à sacola`);
      }, 1500);
    };

    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      addToCart(btn.dataset.add, 1);
      flashAdded(btn);
    });

    renderProducts(false);
  }

  // Botões [data-add] fora da grade (ex.: visualizador 3D) usam a mesma sacola
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-add]');
    if (!btn || btn.closest('#productGrid')) return;
    addToCart(btn.dataset.add, 1);
  });

  /* ---------- Estúdio de criação ---------- */
  const form = $('#configForm');
  if (form) {
    let qty = MIN_CUSTOM_QTY;
    let zoom = 100;
    let finish = 'brilhante';
    let uploadedUrl = null;
    let uploadedName = '';

    const sizeInputs = $$('input[name="size"]', form);
    const previewPin = $('#previewPin');
    const previewWrap = $('#previewPinWrap');
    const previewSize = $('#previewSizeBadge');
    const previewNote = $('#previewNote');
    const zoomInput = $('#artZoom');
    const zoomOut = $('#artZoomOut');
    const dropzone = $('#dropzone');
    const artFile = $('#artFile');
    const dropTitle = $('#dropTitle');
    const dropHint = $('#dropHint');
    const fileError = $('#fileError');
    const removeFileBtn = $('#removeFile');
    const qtyOut = $('#cfgQty');
    const minusBtn = $('#cfgMinus');
    const plusBtn = $('#cfgPlus');
    const qtyChips = $$('.qty-chip', form);
    const estimateEl = $('#cfgEstimate');
    const estimateBreak = $('#estimateBreak');
    const finishChips = $$('.finish-chip');

    const currentSize = () => $('input[name="size"]:checked', form);

    const setError = msg => {
      if (!fileError) return;
      fileError.textContent = msg || '';
      fileError.hidden = !msg;
    };

    const applyMatte = () => {
      if (!previewPin) return;
      previewPin.classList.toggle('pin--matte', finish === 'fosco');
    };

    const applyZoom = () => {
      if (previewPin) previewPin.style.setProperty('--zoom', String(zoom / 100));
      if (zoomInput) zoomInput.value = String(zoom);
      if (zoomOut) zoomOut.textContent = `${zoom}%`;
    };

    const showSample = (note) => {
      if (!previewPin) return;
      previewPin.className = 'pin pin--rose pin--xl';
      previewPin.innerHTML = pinInner('gatinho');
      previewPin.style.removeProperty('--zoom');
      previewNote.textContent = note;
      if (zoomInput) zoomInput.disabled = true;
      if (zoomOut) zoomOut.textContent = '100%';
      applyMatte();
    };

    const showUpload = () => {
      if (!previewPin || !uploadedUrl) return;
      previewPin.className = 'pin pin--cream pin--xl';
      previewPin.innerHTML = `<span class="pin__inner"><img class="pin__upload" src="${uploadedUrl}" alt="Prévia da sua arte no botton"></span>`;
      previewNote.textContent = 'sua arte aqui ♡';
      if (zoomInput) zoomInput.disabled = false;
      applyZoom();
      applyMatte();
    };

    const applyPreview = () => {
      if (uploadedUrl) showUpload(); else showSample('exemplo: Gatinho de laço');
    };

    const updateEstimate = () => {
      const size = currentSize();
      const unit = Number(size.dataset.price);
      if (qtyOut) qtyOut.textContent = qty;
      if (estimateEl) estimateEl.textContent = brl(unit * qty);
      if (estimateBreak) estimateBreak.textContent = `${qty} × ${size.value} mm · ${brl(unit)} cada`;
      qtyChips.forEach(chip => chip.classList.toggle('is-on', Number(chip.dataset.qty) === qty));
      if (minusBtn) minusBtn.disabled = qty <= MIN_CUSTOM_QTY;
      if (plusBtn) plusBtn.disabled = qty >= MAX_CUSTOM_QTY;
      if (previewSize) previewSize.textContent = `${size.value} mm`;
      if (previewWrap) previewWrap.style.setProperty('--pin-scale', size.value === '32' ? '.84' : size.value === '58' ? '1.08' : '.96');
    };

    const setQty = value => {
      qty = Math.max(MIN_CUSTOM_QTY, Math.min(MAX_CUSTOM_QTY, Math.round(value) || MIN_CUSTOM_QTY));
      updateEstimate();
    };

    const clearUpload = () => {
      if (uploadedUrl) URL.revokeObjectURL(uploadedUrl);
      uploadedUrl = null;
      uploadedName = '';
      if (artFile) artFile.value = '';
      if (dropzone) dropzone.classList.remove('has-file');
      if (dropTitle) dropTitle.textContent = 'Clique para escolher seu arquivo';
      if (dropHint) dropHint.textContent = 'PNG, JPG, WEBP ou SVG · até 10 MB';
      if (removeFileBtn) removeFileBtn.hidden = true;
      setError('');
    };

    const handleFile = file => {
      setError('');
      if (!file) return;
      const accepted = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
      if (!accepted.includes(file.type)) {
        setError('Formato não aceito. Envie PNG, JPG, WEBP ou SVG.');
        return;
      }
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setError(`O arquivo passa de ${MAX_FILE_MB} MB. Envie uma versão menor, por favor.`);
        return;
      }
      if (uploadedUrl) URL.revokeObjectURL(uploadedUrl);
      uploadedUrl = URL.createObjectURL(file);
      uploadedName = file.name;
      zoom = 100;
      dropzone?.classList.add('has-file');
      if (dropTitle) dropTitle.textContent = file.name;
      if (dropHint) dropHint.textContent = 'Arte carregada no preview · clique para trocar';
      if (removeFileBtn) removeFileBtn.hidden = false;
      if (artFile) artFile.value = '';
      applyPreview();
    };

    artFile?.addEventListener('change', () => handleFile(artFile.files && artFile.files[0]));

    ['dragenter', 'dragover'].forEach(evt => {
      dropzone?.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.add('is-dragover'); });
    });
    ['dragleave', 'dragend', 'drop'].forEach(evt => {
      dropzone?.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.remove('is-dragover'); });
    });
    dropzone?.addEventListener('drop', e => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });

    removeFileBtn?.addEventListener('click', () => {
      clearUpload();
      applyPreview();
    });

    finishChips.forEach(chip => chip.addEventListener('click', () => {
      finish = chip.dataset.finish;
      finishChips.forEach(c => {
        const on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      applyMatte();
    }));

    sizeInputs.forEach(input => input.addEventListener('change', updateEstimate));

    zoomInput?.addEventListener('input', () => {
      zoom = Number(zoomInput.value) || 100;
      applyZoom();
    });

    minusBtn?.addEventListener('click', () => setQty(qty - 1));
    plusBtn?.addEventListener('click', () => setQty(qty + 1));
    qtyChips.forEach(chip => chip.addEventListener('click', () => setQty(Number(chip.dataset.qty))));

    form.addEventListener('submit', e => {
      e.preventDefault();
      const size = currentSize();
      const unit = Number(size.dataset.price);
      const finishLabel = finish === 'fosco' ? 'Fosco' : 'Brilhante';
      const arteLinha = uploadedName
        ? `Arquivo "${uploadedName}" (vou anexar aqui no chat)`
        : 'vou enviar o arquivo por aqui no chat';
      const msg = [
        'Oi! Montei um pedido personalizado no site da Sweet Bottons 💗',
        '',
        `• Tamanho: ${size.value} mm`,
        `• Acabamento: ${finishLabel}`,
        `• Quantidade: ${qty} ${qty === 1 ? 'botton' : 'bottons'}`,
        `• Arte: ${arteLinha}`,
        `• Estimativa: ${brl(unit * qty)}`,
      ].join('\n');
      window.open(waLink(msg), '_blank', 'noopener');
    });

    applyPreview();
    updateEstimate();
  }

  /* ---------- Lookbook (onde usar) ---------- */
  const lookbook = $('#lookbook');
  if (lookbook) {
    const tabs = $$('.look-tab', lookbook);
    const panels = $$('[data-look-panel]', lookbook);
    const tagsEl = $('#lookTags');
    const titleEl = $('#lookTitle');
    const tipEl = $('#lookTip');
    const captionEl = $('#lookCaptionTitle');

    const selectLook = (key, focus = false) => {
      const scene = SCENES[key];
      if (!scene) return;
      tabs.forEach(tab => {
        const on = tab.dataset.look === key;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focus) tab.focus();
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.lookPanel !== key; });
      if (tagsEl) tagsEl.innerHTML = scene.tags.map(t => `<span>${t}</span>`).join('');
      if (titleEl) titleEl.textContent = scene.title;
      if (tipEl) tipEl.textContent = scene.tip;
      if (captionEl) captionEl.textContent = scene.caption;
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectLook(tab.dataset.look));
      tab.addEventListener('keydown', e => {
        let next = null;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        selectLook(tabs[next].dataset.look, true);
      });
    });

    selectLook(tabs[0]?.dataset.look || 'mochila');
  }

  /* ---------- Dúvidas: busca ---------- */
  const faqSearch = $('#faqSearch');
  if (faqSearch) {
    const items = $$('.faq-item', $('#faqList'));
    const countEl = $('#faqCount');
    const emptyEl = $('#faqEmpty');
    const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

    const filterFaq = () => {
      const q = norm(faqSearch.value);
      let visible = 0;
      items.forEach(item => {
        const show = !q || norm(item.textContent).includes(q);
        item.hidden = !show;
        if (show) visible++;
      });
      if (countEl) countEl.textContent = `${visible} ${visible === 1 ? 'pergunta' : 'perguntas'}`;
      if (emptyEl) emptyEl.hidden = visible !== 0;
    };

    faqSearch.addEventListener('input', filterFaq);
    filterFaq();
  }

  /* ---------- Links de WhatsApp ---------- */
  $$('.js-wa').forEach(a => {
    a.href = waLink(a.dataset.text || 'Oi! Quero saber mais sobre os bottons da Sweet Bottons 💗');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Menu mobile ---------- */
  const menuBtn = $('#menuBtn');
  const mobileNav = $('#mobileNav');
  const closeMenu = () => {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
  };
  const openMenu = () => {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Fechar menu');
  };
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (mobileNav.classList.contains('is-open')) closeMenu(); else openMenu();
    });
    mobileNav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('click', e => {
      if (mobileNav.classList.contains('is-open') && !e.target.closest('#mobileNav') && !e.target.closest('#menuBtn')) closeMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1080) closeMenu(); });
  }

  /* ---------- Header + teclado ---------- */
  const header = $('#siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (cartDrawer && cartDrawer.classList.contains('is-open')) closeCart();
      closeMenu();
    }
    if (e.key === 'Tab' && cartDrawer && cartDrawer.classList.contains('is-open')) {
      const focusables = $$('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])', cartDrawer)
        .filter(el => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Reveal ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Fundo interativo (confete suave) ---------- */
  const initInteractiveBg = () => {
    const canvas = $('#bgCanvas');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COLORS = ['#EE4E86', '#C9B5FF', '#FFD35A', '#8FDDBD', '#8FC9F5', '#C92C66'];
    const SHAPES = ['heart', 'heart', 'star', 'sparkle', 'dot', 'ring', 'confetti'];
    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];

    let W = window.innerWidth, H = window.innerHeight, dpr = 1, last = performance.now();
    const particles = [];
    const bursts = [];
    const trail = [];
    const rings = [];
    const pointer = { x: -9999, y: -9999, active: false };
    const parallax = { x: 0, y: 0 };
    let lastTrail = null;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const makeParticle = () => {
      const depth = rand(0.35, 1); // longe: menor, lento e apagado; perto: maior e vivo
      return {
        x: rand(0, W), y: rand(0, H),
        vx: rand(-0.22, 0.22) * depth, vy: rand(-0.34, -0.06) * depth,
        size: rand(5, 11) + depth * 7, rot: rand(0, Math.PI * 2), vr: rand(-0.01, 0.01) * depth,
        shape: pick(SHAPES), color: pick(COLORS), alpha: (0.14 + depth * 0.3),
        phase: rand(0, Math.PI * 2), sway: rand(0.006, 0.014), depth,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(42, Math.max(14, (W * H) / 38000)));
      while (particles.length < target) particles.push(makeParticle());
      if (particles.length > target) particles.length = target;
    };

    const spawnBurst = (x, y, n = 8) => {
      for (let i = 0; i < n; i++) {
        const ang = rand(0, Math.PI * 2), sp = rand(1.1, 3.8);
        bursts.push({
          x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.4,
          size: rand(6, 12), rot: rand(0, Math.PI * 2), vr: rand(-0.15, 0.15),
          shape: pick(['heart', 'heart', 'star', 'sparkle', 'dot']), color: pick(COLORS),
          life: 0, max: rand(30, 52), alpha: rand(0.65, 0.95),
        });
      }
      if (bursts.length > 180) bursts.splice(0, bursts.length - 180);
    };

    const spawnRing = (x, y, big = false) => {
      rings.push({ x, y, r: 6, vr: big ? 3.4 : 2.1, life: 0, max: big ? 44 : 30, color: pick(COLORS), big });
      if (rings.length > 24) rings.splice(0, rings.length - 24);
    };

    const spawnTrail = (x, y) => {
      trail.push({
        x: x + rand(-7, 7), y: y + rand(-7, 7), life: 0, max: rand(22, 42),
        size: rand(3.5, 9), rot: rand(0, Math.PI * 2), color: pick(COLORS), phase: rand(0, Math.PI * 2),
      });
      if (trail.length > 110) trail.splice(0, trail.length - 110);
    };

    const heartPath = s => {
      const k = s / 16;
      ctx.beginPath();
      ctx.moveTo(0, 5 * k);
      ctx.bezierCurveTo(-9 * k, -3 * k, -5 * k, -11 * k, 0, -5 * k);
      ctx.bezierCurveTo(5 * k, -11 * k, 9 * k, -3 * k, 0, 5 * k);
      ctx.closePath();
    };
    const starPath = (s, points, inner) => {
      ctx.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 ? s * inner : s;
        const a = (i * Math.PI) / points - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
    };
    const drawShape = (shape, size, color, alpha) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = Math.max(1.3, size * 0.16);
      if (shape === 'heart') { heartPath(size); ctx.fill(); }
      else if (shape === 'star') { starPath(size, 5, 0.46); ctx.fill(); }
      else if (shape === 'sparkle') { starPath(size, 4, 0.3); ctx.fill(); }
      else if (shape === 'ring') { ctx.beginPath(); ctx.arc(0, 0, size * 0.68, 0, Math.PI * 2); ctx.stroke(); }
      else if (shape === 'confetti') { ctx.fillRect(-size * 0.55, -size * 0.28, size * 1.1, size * 0.56); }
      else { ctx.beginPath(); ctx.arc(0, 0, size * 0.55, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
    };

    const step = now => {
      const dt = Math.min(2.2, (now - last) / 16.67) || 1;
      last = now;
      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H);
        // parallax suave: camadas distantes se movem menos que as próximas
        const tx = pointer.active ? (pointer.x / Math.max(1, W) - 0.5) * -20 : 0;
        const ty = pointer.active ? (pointer.y / Math.max(1, H) - 0.5) * -14 : 0;
        parallax.x += (tx - parallax.x) * 0.045;
        parallax.y += (ty - parallax.y) * 0.045;
        scrollBoost *= 0.92;

        // constelações: linhas tênues entre partículas próximas (e até o cursor)
        ctx.lineWidth = 1;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy, R = 115;
            if (d2 < R * R) {
              ctx.globalAlpha = (1 - Math.sqrt(d2) / R) * 0.13;
              ctx.strokeStyle = '#C92C66';
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
          if (pointer.active) {
            const dx = a.x - pointer.x, dy = a.y - pointer.y, d2 = dx * dx + dy * dy, R = 150;
            if (d2 < R * R) {
              ctx.globalAlpha = (1 - Math.sqrt(d2) / R) * 0.3;
              ctx.strokeStyle = a.color;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;

        // trilha de brilho deixada pelo cursor/dedo
        for (let i = trail.length - 1; i >= 0; i--) {
          const t = trail[i];
          t.life += dt;
          const k = t.life / t.max;
          if (k >= 1) { trail.splice(i, 1); continue; }
          const tw = 0.55 + 0.45 * Math.sin(t.phase + t.life * 0.35);
          ctx.save();
          ctx.translate(t.x + parallax.x * 0.5, t.y + parallax.y * 0.5);
          ctx.rotate(t.rot);
          drawShape('sparkle', t.size * (1 - k * 0.6) * tw, t.color, (1 - k) * 0.75 * tw);
          ctx.restore();
        }

        for (const p of particles) {
          p.phase += p.sway * dt;
          p.x += (p.vx + Math.sin(p.phase) * 0.18) * dt;
          p.y += (p.vy + scrollBoost * p.depth) * dt;
          p.rot += p.vr * dt;
          let pulse = 1;
          if (pointer.active) {
            const dx = p.x - pointer.x, dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy, R = 120;
            if (d2 < R * R && d2 > 0.01) {
              const d = Math.sqrt(d2), f = (1 - d / R) * 0.8 * p.depth;
              p.x += ((dx / d) * 3.6 + (-dy / d) * 0.9) * f * dt;
              p.y += ((dy / d) * 3.6 + (dx / d) * 0.9) * f * dt;
              pulse = 1 + (1 - d / R) * 0.55 * (0.6 + 0.4 * Math.sin(p.phase * 3));
            }
          }
          p._pulse = pulse;
          const pad = p.size + 12;
          if (p.x < -pad) p.x = W + pad; else if (p.x > W + pad) p.x = -pad;
          if (p.y < -pad) { p.y = H + pad; p.x = rand(0, W); }
          else if (p.y > H + pad) p.y = -pad;
          ctx.save();
          ctx.translate(p.x + parallax.x * p.depth, p.y + parallax.y * p.depth);
          ctx.rotate(p.rot);
          drawShape(p.shape, p.size * (p._pulse || 1), p.color, p.alpha);
          ctx.restore();
        }
        for (let i = bursts.length - 1; i >= 0; i--) {
          const b = bursts[i];
          b.life += dt;
          b.vy += 0.07 * dt;
          b.vx *= 0.985; b.vy *= 0.985;
          b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
          const t = b.life / b.max;
          if (t >= 1) { bursts.splice(i, 1); continue; }
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.rot);
          drawShape(b.shape, b.size * (1 - t * 0.3), b.color, b.alpha * (1 - t * t));
          ctx.restore();
        }
        // anéis expansíveis dos cliques
        for (let i = rings.length - 1; i >= 0; i--) {
          const r = rings[i];
          r.life += dt;
          r.r += r.vr * dt;
          const t = r.life / r.max;
          if (t >= 1) { rings.splice(i, 1); continue; }
          ctx.globalAlpha = (1 - t) * 0.55;
          ctx.strokeStyle = r.color;
          ctx.lineWidth = (r.big ? 3 : 2) * (1 - t) + 0.6;
          ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
          if (r.big) {
            ctx.globalAlpha = (1 - t) * 0.3;
            ctx.beginPath(); ctx.arc(r.x, r.y, r.r * 0.62, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }
      requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', e => {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
      // trilha de brilho (mouse sempre; dedo só enquanto arrasta na tela)
      if (e.pointerType !== 'touch' || e.buttons > 0) {
        if (!lastTrail || Math.hypot(e.clientX - lastTrail.x, e.clientY - lastTrail.y) > 16) {
          spawnTrail(e.clientX, e.clientY);
          lastTrail = { x: e.clientX, y: e.clientY };
        }
      }
    }, { passive: true });
    window.addEventListener('pointerdown', e => {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
      const blocked = e.target.closest?.('.cart-drawer, input, textarea, select');
      if (blocked) return;
      spawnRing(e.clientX, e.clientY);
      spawnBurst(e.clientX, e.clientY, 4);
    }, { passive: true });
    document.addEventListener('dblclick', e => {
      if (e.target.closest?.('.cart-drawer, input, textarea, select')) return;
      spawnRing(e.clientX, e.clientY, true);
      spawnBurst(e.clientX, e.clientY, 22);
    });
    window.addEventListener('scroll', () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      // rolar empurra as partículas na direção contrária, como vento
      scrollBoost = Math.max(-2.4, Math.min(2.4, scrollBoost - dy * 0.012));
    }, { passive: true });
    window.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') pointer.active = false; }, { passive: true });
    document.addEventListener('pointerleave', () => { pointer.active = false; });
    window.addEventListener('pointercancel', () => { pointer.active = false; lastTrail = null; }, { passive: true });
    window.addEventListener('blur', () => { pointer.active = false; });

    document.addEventListener('click', e => {
      const el = e.target.closest('button, a, summary, .shelf__card, .look-card, label');
      if (!el) return;
      if (el.closest('.cart-drawer, .faq-search, .dropzone')) return;
      let x = e.clientX, y = e.clientY;
      if (!x && !y) {
        const r = el.getBoundingClientRect();
        x = r.left + r.width / 2; y = r.top + r.height / 2;
      }
      if (!x && !y) return;
      spawnBurst(x, y, el.matches('.btn, .add-btn, .cart-btn, .filter-chip, .look-tab') ? 10 : 6);
    });

    let resizeTimer;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) last = performance.now(); });

    resize();
    requestAnimationFrame(step);
  };

  /* ---------- Init ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  if (cartDrawer) cartDrawer.inert = true;
  hydrateScenes();
  hydratePins();
  renderCart();
  initInteractiveBg();
})();
