/* ============ Sweet Bottons — app.js (compartilhado por todas as abas) ============ */
(() => {
  'use strict';

  /* Troque pelo número real da loja (formato: 55 + DDD + número) */
  const WHATSAPP = '5511999999999';
  const STORAGE_KEY = 'sweetbottons-cart-v1';

  const PRODUCTS = [
    { id: 'gatinho',    name: 'Gatinho de laço', emoji: '🐱', pin: 'pin--pink',  cats: ['animais'], price: 4, catLabel: 'Animais', tag: 'Mais pedido', hot: true },
    { id: 'morango',    name: 'Morango feliz',   emoji: '🍓', pin: 'pin--pink',  cats: ['doces'],   price: 4, catLabel: 'Doces' },
    { id: 'planeta',    name: 'Planetinha',      emoji: '🪐', pin: 'pin--lilac', cats: ['espaco'],  price: 4, catLabel: 'Espaço', tag: 'Novo' },
    { id: 'margarida',  name: 'Margarida',       emoji: '🌸', pin: 'pin--cream', cats: ['flores'],  price: 4, catLabel: 'Flores' },
    { id: 'ursinho',    name: 'Ursinho mel',     emoji: '🧸', pin: 'pin--cream', cats: ['animais'], price: 4, catLabel: 'Animais' },
    { id: 'coelhinho',  name: 'Coelhinho',       emoji: '🐰', pin: 'pin--blue',  cats: ['animais'], price: 4, catLabel: 'Animais', tag: 'Fofo' },
    { id: 'nuvem',      name: 'Nuvem doce',      emoji: '☁️', pin: 'pin--blue',  cats: ['espaco'],  price: 4, catLabel: 'Espaço' },
    { id: 'melancia',   name: 'Melancia',        emoji: '🍉', pin: 'pin--mint',  cats: ['doces'],   price: 4, catLabel: 'Doces' },
  ];

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const getProduct = id => PRODUCTS.find(p => p.id === id);
  const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  /* ============ Estado do carrinho ============ */
  let cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    Object.entries(saved).forEach(([id, qty]) => {
      if (getProduct(id) && Number.isFinite(qty) && qty > 0) cart[id] = Math.floor(qty);
    });
  } catch (_) { cart = {}; }

  const saveCart = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (_) {}
  };
  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = () => Object.entries(cart).reduce((sum, [id, qty]) => sum + getProduct(id).price * qty, 0);

  /* ============ Toast ============ */
  const toast = $('#toast');
  let toastTimer;
  const showToast = (text, emoji = '💗') => {
    if (!toast) return;
    $('#toastEmoji').textContent = emoji;
    $('#toastText').textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };

  const popEl = (el, ms = 520) => {
    if (!el) return;
    el.classList.remove('is-popping');
    void el.offsetWidth;
    el.classList.add('is-popping');
    clearTimeout(el._popTimer);
    el._popTimer = setTimeout(() => el.classList.remove('is-popping'), ms);
  };

  /* ============ Catálogo (somente na aba Bottons) ============ */
  const grid = $('#productGrid');
  const filters = $$('.filter-chip');
  let activeFilter = 'todos';

  const productCard = p => `
    <article class="product-card" data-id="${p.id}">
      ${p.tag ? `<span class="tag ${p.hot ? 'tag--hot' : ''}">${p.tag}</span>` : ''}
      <div class="pin ${p.pin}" aria-hidden="true"><span class="emoji">${p.emoji}</span></div>
      <h3>${p.name}</h3>
      <p class="cat">${p.catLabel}</p>
      <div class="price-row">
        <div class="price">${brl(p.price)}<small>a unidade</small></div>
        <button class="add-btn" type="button" data-add="${p.id}" aria-label="Adicionar ${p.name} à sacola">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          Adicionar
        </button>
      </div>
    </article>`;

  const renderProducts = () => {
    if (!grid) return;
    const list = activeFilter === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter(p => p.cats.includes(activeFilter));
    grid.innerHTML = list.map(productCard).join('');
  };

  if (grid) {
    filters.forEach(btn => {
      btn.addEventListener('click', () => {
        popEl(btn, 480);
        activeFilter = btn.dataset.filter;
        filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        renderProducts();
      });
    });

    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      popEl(btn);
      addToCart(btn.dataset.add, 1);
    });
  }

  /* Pop nos demais botões ao clicar */
  document.addEventListener('click', e => {
    const el = e.target.closest('.btn, .cart-btn, .icon-btn, .stepper button, .menu-btn');
    if (el) popEl(el);
  });

  /* ============ Render do carrinho ============ */
  const cartDrawer = $('#cartDrawer');
  const overlay = $('#overlay');
  const cartItemsEl = $('#cartItems');
  const cartCountEl = $('#cartCount');

  const cartItemRow = (p, qty) => `
    <div class="cart-item" data-id="${p.id}">
      <div class="pin ${p.pin}" aria-hidden="true"><span class="emoji">${p.emoji}</span></div>
      <div class="cart-item-info">
        <strong>${p.name}</strong>
        <small>${brl(p.price)} a unidade</small>
      </div>
      <div class="stepper" role="group" aria-label="Quantidade de ${p.name}">
        <button type="button" data-dec="${p.id}" aria-label="Diminuir ${p.name}">−</button>
        <output aria-live="polite">${qty}</output>
        <button type="button" data-inc="${p.id}" aria-label="Aumentar ${p.name}">+</button>
      </div>
      <button class="remove-item" type="button" data-remove="${p.id}" aria-label="Remover ${p.name} da sacola">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>
      </button>
    </div>`;

  const renderCart = () => {
    if (!cartItemsEl) return;
    const entries = Object.entries(cart).filter(([id, qty]) => qty > 0 && getProduct(id));
    const count = cartCount();

    cartCountEl.textContent = count;
    $('#cartTitleCount').textContent = count;
    $('#cartTotal').textContent = brl(cartTotal());

    const checkoutBtn = $('#checkoutBtn');
    if (entries.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <span class="big-emoji" aria-hidden="true">🧺</span>
          <strong>Sua sacola está vazia</strong>
          <p>Escolha uns bottons fofinhos na aba Bottons e eles aparecem aqui.</p>
        </div>`;
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = '.55';
    } else {
      cartItemsEl.innerHTML = entries.map(([id, qty]) => cartItemRow(getProduct(id), qty)).join('');
      checkoutBtn.disabled = false;
      checkoutBtn.style.opacity = '1';
    }
    saveCart();
  };

  const popBadge = () => {
    if (!cartCountEl) return;
    cartCountEl.classList.remove('pop');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('pop');
  };

  const addToCart = (id, qty = 1, silent = false) => {
    const p = getProduct(id);
    if (!p) return;
    cart[id] = (cart[id] || 0) + qty;
    renderCart();
    popBadge();
    if (!silent) showToast(`${p.name} foi para a sacola!`, p.emoji);
  };

  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', e => {
      const inc = e.target.closest('[data-inc]');
      const dec = e.target.closest('[data-dec]');
      const rem = e.target.closest('[data-remove]');
      if (inc) { cart[inc.dataset.inc] += 1; renderCart(); popBadge(); }
      if (dec) {
        const id = dec.dataset.dec;
        cart[id] -= 1;
        if (cart[id] <= 0) delete cart[id];
        renderCart(); popBadge();
      }
      if (rem) {
        const id = rem.dataset.remove;
        const p = getProduct(id);
        delete cart[id];
        renderCart(); popBadge();
        showToast(`${p.name} saiu da sacola`, '👋');
      }
    });
  }

  /* ============ Abrir / fechar drawer ============ */
  let lastFocus = null;
  const openCart = () => {
    if (!cartDrawer) return;
    lastFocus = document.activeElement;
    cartDrawer.classList.add('is-open');
    overlay.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#closeCart').focus();
  };
  const closeCart = () => {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };

  if ($('#cartBtn')) {
    $('#cartBtn').addEventListener('click', openCart);
    $('#closeCart').addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);
  }

  /* ============ Checkout WhatsApp (sacola) ============ */
  if ($('#checkoutBtn')) {
    $('#checkoutBtn').addEventListener('click', () => {
      const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
      if (!entries.length) return;
      const lines = entries.map(([id, qty]) => {
        const p = getProduct(id);
        return `• ${qty}x ${p.name} — ${brl(p.price * qty)}`;
      });
      const msg = [
        'Oi! Quero fazer um pedido na Sweet Bottons 💗',
        '',
        ...lines,
        '',
        `Total: ${brl(cartTotal())}`,
      ].join('\n');
      window.open(waLink(msg), '_blank', 'noopener');
    });
  }

  /* ============ Configurador de personalizado (somente na aba Personalize) ============ */
  const form = $('#configForm');
  if (form) {
    let cfgQty = 5;
    const cfgSize = () => form.querySelector('input[name="size"]:checked');
    const updateEstimate = () => {
      const price = Number(cfgSize().dataset.price);
      $('#cfgQty').textContent = cfgQty;
      $('#cfgEstimate').textContent = brl(price * cfgQty);
    };

    $('#cfgMinus').addEventListener('click', () => { if (cfgQty > 1) { cfgQty -= 1; updateEstimate(); } });
    $('#cfgPlus').addEventListener('click', () => { if (cfgQty < 200) { cfgQty += 1; updateEstimate(); } });
    form.addEventListener('change', e => { if (e.target.name === 'size') updateEstimate(); });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const size = cfgSize();
      const desc = $('#artDesc').value.trim();
      const msg = [
        'Oi! Montei um pedido personalizado no site da Sweet Bottons 💗',
        '',
        `• Tamanho: ${size.value} mm`,
        `• Quantidade: ${cfgQty} bottons`,
        `• Arte: ${desc || 'Vou te contar a minha ideia pelo chat 😊'}`,
        `• Estimativa: ${brl(Number(size.dataset.price) * cfgQty)}`,
      ].join('\n');
      window.open(waLink(msg), '_blank', 'noopener');
    });

    updateEstimate();
  }

  /* ============ Links gerais de WhatsApp ============ */
  $$('.js-wa').forEach(a => {
    a.href = waLink(a.dataset.text || 'Oi! Quero saber mais sobre os bottons da Sweet Bottons 💗');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ============ Menu mobile ============ */
  const menuBtn = $('#menuBtn');
  const mobileNav = $('#mobileNav');
  const closeMenu = () => {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
  };
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    mobileNav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('click', e => {
      if (mobileNav.classList.contains('is-open') && !e.target.closest('#mobileNav') && !e.target.closest('#menuBtn')) closeMenu();
    });
  }

  /* ============ Header com sombra ao rolar ============ */
  const header = $('#siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ============ Teclado (Esc + foco no drawer) ============ */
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

  /* ============ Reveal on scroll ============ */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ============ Fundo interativo (canvas com corações e estrelinhas) ============ */
  const initInteractiveBg = () => {
    const canvas = $('#bgCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { canvas.style.display = 'none'; return; }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COLORS = ['#F58CB4', '#F9A8C6', '#E75B93', '#C9B4F2', '#A9D8F5', '#FFE08A', '#FFFFFF'];
    const SHAPES = ['heart', 'heart', 'star', 'sparkle', 'dot', 'ring'];
    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];

    let W = window.innerWidth, H = window.innerHeight, dpr = 1, last = performance.now();
    const particles = [];
    const bursts = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const makeParticle = () => ({
      x: rand(0, W), y: rand(0, H),
      vx: rand(-0.32, 0.32), vy: rand(-0.5, -0.08),
      size: rand(7, 20), rot: rand(0, Math.PI * 2), vr: rand(-0.012, 0.012),
      shape: pick(SHAPES), color: pick(COLORS), alpha: rand(0.26, 0.58),
      phase: rand(0, Math.PI * 2), sway: rand(0.006, 0.016),
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(64, Math.max(20, (W * H) / 26000)));
      while (particles.length < target) particles.push(makeParticle());
      if (particles.length > target) particles.length = target;
    };

    const spawnBurst = (x, y, n = 8) => {
      for (let i = 0; i < n; i++) {
        const ang = rand(0, Math.PI * 2), sp = rand(1.2, 4.2);
        bursts.push({
          x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.5,
          size: rand(7, 15), rot: rand(0, Math.PI * 2), vr: rand(-0.16, 0.16),
          shape: pick(['heart', 'heart', 'star', 'sparkle', 'dot']), color: pick(COLORS),
          life: 0, max: rand(32, 56), alpha: rand(0.7, 1),
        });
      }
      if (bursts.length > 240) bursts.splice(0, bursts.length - 240);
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
      ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = Math.max(1.4, size * 0.16);
      if (shape === 'heart') { heartPath(size); ctx.fill(); }
      else if (shape === 'star') { starPath(size, 5, 0.46); ctx.fill(); }
      else if (shape === 'sparkle') { starPath(size, 4, 0.3); ctx.fill(); }
      else if (shape === 'ring') { ctx.beginPath(); ctx.arc(0, 0, size * 0.68, 0, Math.PI * 2); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(0, 0, size * 0.55, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
    };

    const step = now => {
      const dt = Math.min(2.4, (now - last) / 16.67) || 1;
      last = now;
      ctx.clearRect(0, 0, W, H);

      if (pointer.active) {
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 170);
        g.addColorStop(0, 'rgba(245,140,180,.17)');
        g.addColorStop(0.55, 'rgba(201,180,242,.09)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(pointer.x - 175, pointer.y - 175, 350, 350);
      }

      for (const p of particles) {
        p.phase += p.sway * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.22) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;

        if (pointer.active) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy, R = 150;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (1 - d / R) * 0.9;
            p.x += ((dx / d) * 5.2 + (-dy / d) * 1.3) * f * dt;
            p.y += ((dy / d) * 5.2 + (dx / d) * 1.3) * f * dt;
          }
        }

        const pad = p.size + 14;
        if (p.x < -pad) p.x = W + pad; else if (p.x > W + pad) p.x = -pad;
        if (p.y < -pad) { p.y = H + pad; p.x = rand(0, W); }
        else if (p.y > H + pad) { p.y = -pad; p.x = rand(0, W); }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        drawShape(p.shape, p.size, p.color, p.alpha);
        ctx.restore();
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt;
        b.vy += 0.075 * dt;
        b.vx *= 0.985; b.vy *= 0.985;
        b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
        const t = b.life / b.max;
        if (t >= 1) { bursts.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        drawShape(b.shape, b.size * (1 - t * 0.35), b.color, b.alpha * (1 - t * t));
        ctx.restore();
      }

      requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', e => {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    }, { passive: true });
    window.addEventListener('pointerdown', e => {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    }, { passive: true });
    window.addEventListener('pointerup', e => {
      if (e.pointerType !== 'mouse') pointer.active = false;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { pointer.active = false; });
    window.addEventListener('blur', () => { pointer.active = false; });

    document.addEventListener('click', e => {
      const el = e.target.closest('button, a, summary, .tab-card, label');
      if (!el) return;
      let x = e.clientX, y = e.clientY;
      if (!x && !y) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
      if (!x && !y) return;
      spawnBurst(x, y, el.matches('.btn, .add-btn, .cart-btn, .filter-chip') ? 11 : 6);
    });

    let resizeTimer;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) last = performance.now(); });

    resize();
    requestAnimationFrame(step);
  };

  /* ============ Init ============ */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
  initInteractiveBg();
})();
