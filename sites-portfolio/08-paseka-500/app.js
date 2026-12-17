(function () {
  var pair = {
    tea: { glyph: 'ЧАЙ', kicker: 'Вечерний ритуал', title: 'Ложка в чай', text: 'Добавьте мёд в тёплый, но не кипящий чай — так цветочный аромат раскроется мягче. Отлично с чёрным чаем и чабрецом.', temp: 'Тёплый чай · 60–70 °C', dose: '1–2 ч. л.' },
    syrniki: { glyph: 'СЫРНИКИ', kicker: 'Воскресный завтрак', title: 'Сырники с мёдом', text: 'Полейте тёплые сырники тонкой струйкой мёда — густая текстура не растечётся и добавит цветочную ноту к творогу.', temp: 'Тёплые сырники', dose: '1–2 ст. л.' },
    toast: { glyph: 'ТОСТЫ', kicker: 'Быстрый перекус', title: 'Тосты с мёдом', text: 'Намажьте мёд на подсушенный хлеб или тост. Если хочется контраста — добавьте щепотку соли или дольку груши.', temp: 'Хрустящий тост', dose: '1 ст. л.' },
    porridge: { glyph: 'КАША', kicker: 'Утренняя пауза', title: 'Мёд в кашу', text: 'Добавьте мёд в овсянку или пшённую кашу уже после варки, когда она немного остынет. Аромат полевых трав раскроется ярче.', temp: 'Тёплая каша', dose: '1–2 ч. л.' }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-pair]'));
  function setPair(key) {
    var p = pair[key]; if (!p) return;
    tabs.forEach(function (t) { var on = t.getAttribute('data-pair') === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    document.querySelector('[data-pair-glyph]').textContent = p.glyph;
    document.querySelector('[data-pair-kicker]').textContent = p.kicker;
    document.querySelector('[data-pair-title]').textContent = p.title;
    document.querySelector('[data-pair-text]').textContent = p.text;
    document.querySelector('[data-pair-temp]').textContent = p.temp;
    document.querySelector('[data-pair-dose]').textContent = p.dose;
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { setPair(t.getAttribute('data-pair')); }); });
})();
