(() => {
  const items = window.BRAND_META || [];
  const cards = Array.from(document.querySelectorAll('.card'));
  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const countEl = document.querySelector('[data-count]');
  const emptyEl = document.querySelector('[data-empty]');
  const dialog = document.getElementById('lightbox');
  const lbGrid = document.getElementById('lbGrid');
  const lbMedia = document.getElementById('lbMedia');
  const lbImg = document.getElementById('lbImg');
  const lbNum = document.getElementById('lbNum');
  const lbTitle = document.getElementById('lbTitle');
  const lbStyle = document.getElementById('lbStyle');
  const lbDesc = document.getElementById('lbDesc');
  const lbPalette = document.getElementById('lbPalette');
  const lb2d = document.getElementById('lb2d');
  const lb3d = document.getElementById('lb3d');
  const lbBoard = document.getElementById('lbBoard');
  const lbCount = document.getElementById('lbCount');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');
  const tabButtons = Array.from(document.querySelectorAll('.lb-tab'));

  let visible = items.map((_, i) => i);
  let currentIndex = 0;
  let activeTab = 'board';
  let opener = null;

  const plural = n => {
    const n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return n + ' работа';
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return n + ' работы';
    return n + ' работ';
  };

  function applyFilter(filter) {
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

  filterButtons.forEach(btn => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

  function setTab(tab) {
    const m = items[currentIndex];
    if (!m) return;
    activeTab = tab;
    const src = tab === 'board' ? m.fileBoard : tab === '2d' ? m.file2d : m.file3d;
    lbImg.src = src;
    lbImg.alt = tab === 'board'
      ? 'Бренд-борд ' + m.brand + ': 2D и 3D визуалы'
      : (tab === '2d' ? '2D-визуал бренда ' : '3D-визуал бренда ') + m.brand;
    lbGrid.classList.toggle('mode-board', tab === 'board');
    lbMedia.style.background = tab === 'board' ? '#07080a' : m.bg;
    tabButtons.forEach(btn => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function fill(index) {
    const m = items[index];
    if (!m) return;
    currentIndex = index;
    const pos = Math.max(0, visible.indexOf(index));
    lbNum.textContent = m.n + ' / 20  ·  ' + m.groupLabel;
    lbTitle.textContent = m.brand;
    lbStyle.textContent = m.style;
    lbDesc.textContent = m.idea;
    lbPalette.innerHTML = m.palette.map(hex =>
      '<li><i style="background:' + hex + '"></i><span>' + hex.toUpperCase() + '</span></li>'
    ).join('');
    lb2d.href = m.file2d;
    lb3d.href = m.file3d;
    lbBoard.href = m.fileBoard;
    lbCount.textContent = String(pos + 1).padStart(2, '0') + ' / ' + String(visible.length).padStart(2, '0');
    const many = visible.length > 1;
    lbPrev.disabled = !many;
    lbNext.disabled = !many;
    lbPrev.style.opacity = many ? '' : '.35';
    lbNext.style.opacity = many ? '' : '.35';
    setTab(activeTab);
  }

  function openAt(index, trigger) {
    opener = trigger || null;
    activeTab = 'board';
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
    fill(visible[(pos + dir + visible.length) % visible.length]);
  }

  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => openAt(Number(btn.dataset.open), btn));
  });
  tabButtons.forEach(btn => btn.addEventListener('click', () => setTab(btn.dataset.tab)));

  lbClose.addEventListener('click', closeDialog);
  lbPrev.addEventListener('click', () => step(-1));
  lbNext.addEventListener('click', () => step(1));
  dialog.addEventListener('click', e => { if (e.target === dialog) closeDialog(); });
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
