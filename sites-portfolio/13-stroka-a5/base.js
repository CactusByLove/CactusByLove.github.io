(function () {
  'use strict';
  var doc = document;
  var html = doc.documentElement;
  var money = new Intl.NumberFormat('ru-RU');

  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function fmt(n) { return money.format(Math.round(n)) + ' ₽'; }

  // Header elevation
  $all('[data-header]').forEach(function (h) {
    var onScroll = function () { h.classList.toggle('is-scrolled', window.scrollY > 18); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  });

  // Mobile menus
  function closeMenus(except) {
    $all('[data-menu]').forEach(function (m) {
      if (m === except) return;
      m.classList.remove('is-open');
    });
    $all('[data-menu-toggle]').forEach(function (b) {
      var sel = b.getAttribute('data-menu-toggle');
      var target = sel && sel !== 'true' ? $(sel) : $('[data-menu]');
      if (target !== except) { b.classList.remove('is-active'); b.setAttribute('aria-expanded', 'false'); }
    });
    if (!except) html.classList.remove('menu-open');
  }
  $all('[data-menu-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sel = btn.getAttribute('data-menu-toggle');
      var menu = sel && sel !== 'true' ? $(sel) : $('[data-menu]');
      if (!menu) return;
      var willOpen = !menu.classList.contains('is-open');
      closeMenus(willOpen ? menu : null);
      menu.classList.toggle('is-open', willOpen);
      btn.classList.toggle('is-active', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      html.classList.toggle('menu-open', willOpen);
    });
  });
  $all('[data-menu-close]').forEach(function (b) { b.addEventListener('click', function () { closeMenus(); }); });
  $all('[data-menu] a').forEach(function (a) {
    a.addEventListener('click', function () { closeMenus(); });
  });

  // Toasts
  var toastEl = $('[data-toast]');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = doc.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite'); toastEl.setAttribute('data-toast', ''); doc.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2300);
  }

  // Cart
  var cart = [];
  var drawer = $('[data-drawer]');
  function openDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    html.classList.toggle('drawer-open', open);
    if (open) { var c = $('.drawer-close', drawer); if (c) c.focus({ preventScroll: true }); }
  }
  function renderCart() {
    var list = $('[data-cart-items]');
    var totalEl = $('[data-cart-total]');
    var countEls = $all('[data-cart-count]');
    var total = cart.reduce(function (s, it) { return s + it.price * it.qty; }, 0);
    var count = cart.reduce(function (s, it) { return s + it.qty; }, 0);
    if (totalEl) totalEl.textContent = fmt(total);
    countEls.forEach(function (el) { el.textContent = String(count); el.classList.toggle('is-zero', count === 0); });
    if (!list) return;
    if (!cart.length) {
      list.innerHTML = '<p class="cart-empty">Пока пусто. Добавьте товар из коллекции — он появится здесь.</p>';
      return;
    }
    list.innerHTML = '';
    cart.forEach(function (it, i) {
      var row = doc.createElement('div'); row.className = 'cart-item';
      var name = doc.createElement('div'); name.className = 'cart-item-name'; name.textContent = it.name + (it.variant ? ' · ' + it.variant : '');
      var price = doc.createElement('div'); price.className = 'cart-item-price'; price.textContent = fmt(it.price * it.qty);
      var meta = doc.createElement('div'); meta.className = 'cart-item-meta';
      var qty = doc.createElement('div'); qty.className = 'qty';
      var minus = doc.createElement('button'); minus.type = 'button'; minus.setAttribute('data-qty', 'dec'); minus.setAttribute('data-idx', String(i)); minus.setAttribute('aria-label', 'Уменьшить количество'); minus.textContent = '−';
      var num = doc.createElement('span'); num.textContent = String(it.qty);
      var plus = doc.createElement('button'); plus.type = 'button'; plus.setAttribute('data-qty', 'inc'); plus.setAttribute('data-idx', String(i)); plus.setAttribute('aria-label', 'Увеличить количество'); plus.textContent = '+';
      qty.appendChild(minus); qty.appendChild(num); qty.appendChild(plus);
      var rm = doc.createElement('button'); rm.type = 'button'; rm.className = 'cart-item-remove'; rm.setAttribute('data-remove', String(i)); rm.textContent = 'Удалить';
      meta.appendChild(qty); meta.appendChild(rm);
      row.appendChild(name); row.appendChild(price); row.appendChild(meta);
      list.appendChild(row);
    });
  }
  function addToCart(name, price, variant, silent) {
    var key = name + '|' + (variant || '');
    var found = cart.filter(function (it) { return it.key === key; })[0];
    if (found) found.qty += 1; else cart.push({ key: key, name: name, price: price, variant: variant || '', qty: 1 });
    renderCart();
    if (!silent) { openDrawer(true); toast('Добавлено в корзину'); }
  }
  renderCart();
  doc.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      var price = Number(String(add.getAttribute('data-price') || '0').replace(',', '.'));
      addToCart(add.getAttribute('data-name') || 'Товар', price, add.getAttribute('data-variant') || '');
      return;
    }
    var openBtn = e.target.closest('[data-open-drawer]');
    if (openBtn) { e.preventDefault(); openDrawer(true); return; }
    var closeBtn = e.target.closest('[data-drawer-close]');
    if (closeBtn) { openDrawer(false); return; }
    var qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) {
      var idx = Number(qtyBtn.getAttribute('data-idx'));
      if (cart[idx]) { cart[idx].qty += qtyBtn.getAttribute('data-qty') === 'inc' ? 1 : -1; if (cart[idx].qty < 1) cart.splice(idx, 1); renderCart(); }
      return;
    }
    var rm = e.target.closest('[data-remove]');
    if (rm) { cart.splice(Number(rm.getAttribute('data-remove')), 1); renderCart(); return; }
    var checkout = e.target.closest('[data-checkout]');
    if (checkout) {
      if (!cart.length) { toast('Корзина пуста'); return; }
      var note = $('.cart-note', drawer);
      if (note) note.textContent = 'Демо-заказ собран. Это портфолио-концепт: оплата и доставка не подключены.';
      checkout.textContent = 'Демо-заказ собран ✓';
      toast('Демо-заказ собран');
      return;
    }
  });

  // Modals
  function openModal(m, open) {
    if (!m) return;
    m.classList.toggle('is-open', open);
    m.setAttribute('aria-hidden', String(!open));
    html.classList.toggle('modal-open', open);
    if (open) { var f = m.querySelector('button, a, input, select, textarea'); if (f) f.focus({ preventScroll: true }); }
  }
  $all('[data-modal-open]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var m = $(b.getAttribute('data-modal-open'));
      openModal(m, true);
    });
  });
  doc.addEventListener('click', function (e) {
    var c = e.target.closest('[data-modal-close]');
    if (c) { openModal(c.closest('.modal'), false); return; }
    if (e.target.classList && e.target.classList.contains('modal-backdrop')) openModal(e.target.closest('.modal'), false);
  });

  // Accordions
  doc.addEventListener('click', function (e) {
    var head = e.target.closest('.acc-head');
    if (!head) return;
    var item = head.closest('.acc-item');
    if (!item) return;
    var open = item.classList.toggle('is-open');
    head.setAttribute('aria-expanded', String(open));
  });

  // Global keys
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeMenus();
    if (drawer && drawer.classList.contains('is-open')) { openDrawer(false); return; }
    var openM = $('.modal.is-open'); if (openM) openModal(openM, false);
  });

  // Reveal
  if ('IntersectionObserver' in window) {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      var els = $all('.reveal');
      if (els.length) {
        html.classList.add('reveal-ready');
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        els.forEach(function (el) { io.observe(el); });
        window.setTimeout(function () { els.forEach(function (el) { if (!el.classList.contains('is-in')) { var r = el.getBoundingClientRect(); if (r.top < window.innerHeight) el.classList.add('is-in'); } }); }, 60);
      }
    }
  }

  window.SiteUI = { toast: toast, openDrawer: openDrawer, openModal: openModal, addToCart: addToCart, $: $, $all: $all };
})();
