(() => {
  const items = window.MOTION_WORKS || [];
  const cards = Array.from(document.querySelectorAll('.card'));
  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const countEl = document.querySelector('[data-count]');
  const dialog = document.getElementById('player');
  const lbVideo = document.getElementById('plVideo');
  const plNum = document.getElementById('plNum');
  const plTitle = document.getElementById('plTitle');
  const plTagline = document.getElementById('plTagline');
  const plDesc = document.getElementById('plDesc');
  const plMeta = document.getElementById('plMeta');
  const plPalette = document.getElementById('plPalette');
  const plMp4 = document.getElementById('plMp4');
  const plGif = document.getElementById('plGif');
  const plPoster = document.getElementById('plPoster');
  const plGifLink = document.getElementById('plGifLink');
  const plBoardLink = document.getElementById('plBoard');
  const plBoardImg = document.getElementById('plBoardImg');
  const plCount = document.getElementById('plCount');
  const plPrev = document.getElementById('plPrev');
  const plNext = document.getElementById('plNext');
  const plClose = document.getElementById('plClose');
  let visible = items.map((_, i) => i);
  let current = 0;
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
      else { const v = card.querySelector('video'); if (v) { v.pause(); v.currentTime = 0; } }
    });
    filterButtons.forEach(btn => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (countEl) countEl.textContent = plural(visible.length);
  }
  filterButtons.forEach(btn => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

  // hover previews
  document.querySelectorAll('.reel').forEach(btn => {
    const v = btn.querySelector('video');
    btn.addEventListener('mouseenter', () => { if (v) { v.currentTime = 0; const p = v.play(); if (p && p.catch) p.catch(() => {}); } });
    btn.addEventListener('mouseleave', () => { if (v) { v.pause(); v.currentTime = 0; } });
  });

  function fill(index) {
    const w = items[index];
    if (!w) return;
    current = index;
    const pos = Math.max(0, visible.indexOf(index));
    plNum.textContent = w.n + ' / 10  ·  ' + w.categoryLabel;
    plTitle.textContent = w.title;
    plTagline.textContent = w.subtitle;
    plDesc.textContent = w.description;
    plMeta.innerHTML = [['Длительность', '8 секунд · луп'], ['Формат', '1920 × 1080 · 30 fps'], ['Звук', w.sound], ['Постобработка', w.treatment]]
      .map(([k, v]) => '<div><span>' + k + '</span><b>' + v + '</b></div>').join('');
    plPalette.innerHTML = w.palette.map(h => '<li><i style="background:' + h + '"></i>' + h.toUpperCase() + '</li>').join('');
    plMp4.href = w.fileMp4; plGifLink.href = w.fileGif; plPoster.href = w.filePoster;
    plBoardLink.href = w.fileBoard; plBoardImg.src = w.fileBoard; plBoardImg.alt = 'Раскадровка работы ' + w.title;
    plCount.textContent = String(pos + 1).padStart(2, '0') + ' / ' + String(visible.length).padStart(2, '0');
    const many = visible.length > 1;
    plPrev.disabled = !many; plNext.disabled = !many;
    plPrev.style.opacity = many ? '' : '.35'; plNext.style.opacity = many ? '' : '.35';
    lbVideo.pause();
    lbVideo.src = w.fileMp4; lbVideo.poster = w.filePoster; lbVideo.currentTime = 0; lbVideo.load();
    lbVideo.muted = false;
    const p = lbVideo.play();
    if (p && p.catch) p.catch(() => { lbVideo.muted = true; const q = lbVideo.play(); if (q && q.catch) q.catch(() => {}); });
  }

  function openPlayer(index, trigger) {
    opener = trigger || null;
    fill(index);
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else dialog.setAttribute('open', '');
    document.body.classList.add('modal-open');
  }
  function closePlayer() {
    lbVideo.pause();
    if (dialog.open && typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
  }
  function step(dir) {
    if (visible.length < 2) return;
    const pos = visible.indexOf(current);
    fill(visible[(pos + dir + visible.length) % visible.length]);
  }
  document.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => openPlayer(Number(btn.dataset.open), btn)));
  plClose.addEventListener('click', closePlayer);
  plPrev.addEventListener('click', () => step(-1));
  plNext.addEventListener('click', () => step(1));
  dialog.addEventListener('click', e => { if (e.target === dialog) closePlayer(); });
  dialog.addEventListener('close', () => {
    lbVideo.pause();
    document.body.classList.remove('modal-open');
    if (opener && typeof opener.focus === 'function') opener.focus();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  applyFilter('all');
})();
