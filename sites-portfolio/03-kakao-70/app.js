(function () {
  var notes = {
    cocoa: { n: '01', kicker: 'Основа', title: 'Какао-бобы', text: 'Насыщенный тёмный шоколад с благородной горечью. Именно 70% какао дают тот самый взрослый, смелый вкус.', val: '92%', bar: '92%' },
    pistachio: { n: '02', kicker: 'Хруст', title: 'Фисташка', text: 'Целая солёная фисташка добавляет плитке контраст: мягкий шоколад встречается с хрустящим орехом.', val: '76%', bar: '76%' },
    raspberry: { n: '03', kicker: 'Яркость', title: 'Малина', text: 'Кусочки малины дают кислинку и яркий аромат. Они освежают горечь какао и делают вкус многослойным.', val: '68%', bar: '68%' },
    butter: { n: '04', kicker: 'Гладкость', title: 'Какао-масло', text: 'Отвечает за шелковистую текстуру и красивый излом. В составе только какао-масло — без пальмового.', val: '100%', bar: '100%' }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-taste]'));
  function renderTaste(key) {
    var n = notes[key]; if (!n) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-taste') === key;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    document.querySelector('[data-taste-num]').textContent = n.n;
    document.querySelector('[data-taste-kicker]').textContent = n.kicker;
    document.querySelector('[data-taste-title]').textContent = n.title;
    document.querySelector('[data-taste-text]').textContent = n.text;
    document.querySelector('[data-taste-val]').textContent = n.val;
    document.querySelector('[data-taste-bar]').style.setProperty('--w', n.bar);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { renderTaste(t.getAttribute('data-taste')); }); });

  var bundles = Array.prototype.slice.call(document.querySelectorAll('[data-bundle]'));
  var addBtn = document.querySelector('.buy-add');
  var priceEl = document.querySelector('[data-buy-price]');
  function renderBundle(btn) {
    bundles.forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    var price = btn.getAttribute('data-price');
    var name = btn.getAttribute('data-name');
    var count = btn.getAttribute('data-bundle');
    priceEl.textContent = new Intl.NumberFormat('ru-RU').format(Number(price)) + ' ₽';
    addBtn.setAttribute('data-price', price);
    addBtn.setAttribute('data-name', name);
    addBtn.setAttribute('data-variant', count + ' шт.');
  }
  bundles.forEach(function (b) { b.addEventListener('click', function () { renderBundle(b); }); });
  bundles.forEach(function (b) { b.setAttribute('aria-pressed', String(b.classList.contains('is-active'))); });
})();
