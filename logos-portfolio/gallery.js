(() => {
  const items = window.LOGO_META || [];
  const cards = Array.from(document.querySelectorAll('.card'));
  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const countEl = document.querySelector('[data-count]');
  const emptyEl = document.querySelector('[data-empty]');
  const dialog = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lbMedia');
  const lbImg = document.getElementById('lbImg');
  const lbNum = document.getElementById('lbNum');
  const lbTitle = document.getElementById('lbTitle');
  const lbStyle = document.getElementById('lbStyle');
  const lbDesc = document.getElementById('lbDesc');
  const lbPalette = document.getElementById('lbPalette');
  const lbPng = document.getElementById('lbPng');
  const lbSvg = document.getElementById('lbSvg');
  const lbCount = document.getElementById('lbCount');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');

  let currentFilter = 'all';
  let visible = items.map((_, i) => i);
  let currentIndex = 0;
  let opener = null;

  const plural = n => {
    const n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return n + ' работа';
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return n + ' работы';
    return n + ' работ';
  };

  function applyFilter(filter) {
    currentFilter = filter;
    visible = [];
    cards.forEach(card => {
      const cats = (card.dataset.cats || '').split(' ');
      const show = filter === 'all' || cats.includes(filter);
      card.hidden = !show;
      if (show) visible.push(Number(card.dataset.index));
    });
    filterButtons.forEach(btn => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (countEl) countEl.textContent = plural(visible.length);
    if (emptyEl) emptyEl.hidden = visible.length > 0;
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  function fill(index) {
    const m = items[index];
    if (!m) return;
    currentIndex = index;
    const pos = Math.max(0, visible.indexOf(index));
    lbMedia.style.background = m.bg;
    lbImg.src = 'png/' + m.file + '.png';
    lbImg.alt = 'Логотип ' + m.brand + ' на фирменном фоне';
    lbNum.textContent = m.n + ' / 20  ·  ' + m.groupLabel;
    lbTitle.textContent = m.brand;
    lbStyle.textContent = m.style;
    lbDesc.textContent = m.desc;
    lbPalette.innerHTML = m.palette.map(hex =>
      '<li><i style="background:' + hex + '"></i><span>' + hex.toUpperCase() + '</span></li>'
    ).join('');
    lbPng.href = 'png/' + m.file + '.png';
    lbSvg.href = 'svg/' + m.file + '.svg';
    lbCount.textContent = String(pos + 1).padStart(2, '0') + ' / ' + String(visible.length).padStart(2, '0');
    const many = visible.length > 1;
    lbPrev.disabled = !many;
    lbNext.disabled = !many;
    lbPrev.style.opacity = many ? '' : '.35';
    lbNext.style.opacity = many ? '' : '.35';
  }

  function openAt(index, trigger) {
    opener = trigger || null;
    fill(index);
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('modal-open');
  }

  function closeDialog() {
    if (dialog.open && typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  function step(dir) {
    if (visible.length < 2) return;
    const pos = visible.indexOf(currentIndex);
    const nextPos = (pos + dir + visible.length) % visible.length;
    fill(visible[nextPos]);
  }

  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => openAt(Number(btn.dataset.open), btn));
  });

  lbClose.addEventListener('click', closeDialog);
  lbPrev.addEventListener('click', () => step(-1));
  lbNext.addEventListener('click', () => step(1));
  dialog.addEventListener('click', e => {
    if (e.target === dialog) closeDialog();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (opener && typeof opener.focus === 'function') opener.focus();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  applyFilter('all');
})();
