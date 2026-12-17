(function () {
  var flavors = {
    chicken: { big: 'КУРИЦА', kicker: 'Вкус 01', title: 'Курица', text: 'Мясо курицы, сушёное до хруста. Нежный вкус, который нравится даже привередливым собакам.', variant: 'курица' },
    turkey: { big: 'ИНДЕЙКА', kicker: 'Вкус 02', title: 'Индейка', text: 'Диетическое мясо индейки с мягким вкусом. Хороший выбор для собак, которым нужен лёгкий рацион.', variant: 'индейка' },
    beef: { big: 'ГОВЯДИНА', kicker: 'Вкус 03', title: 'Говядина', text: 'Насыщенный мясной вкус и плотная хрустящая текстура. Для тех, кто уже знает, чего хочет.', variant: 'говядина' }
  };
  var fbtns = Array.prototype.slice.call(document.querySelectorAll('[data-flavor]'));
  function setFlavor(key) {
    var f = flavors[key]; if (!f) return;
    fbtns.forEach(function (b) { var on = b.getAttribute('data-flavor') === key; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', String(on)); });
    document.querySelector('[data-flavor-big]').textContent = f.big;
    document.querySelector('[data-flavor-kicker]').textContent = f.kicker;
    document.querySelector('[data-flavor-title]').textContent = f.title;
    document.querySelector('[data-flavor-text]').textContent = f.text;
    document.querySelector('[data-buy-flavor]').textContent = f.variant;
    var add = document.querySelector('.buy-btn'); if (add) add.setAttribute('data-variant', f.variant);
  }
  fbtns.forEach(function (b) { b.addEventListener('click', function () { setFlavor(b.getAttribute('data-flavor')); }); });

  var occ = {
    home: { icon: 'ДОМ', kicker: 'Спокойный вечер', title: 'Дома', text: 'Дайте 1–2 палочки как поощрение после прогулки или перед сном. Лакомство не заменяет корм, а дополняет его.', tip: 'Совет: ломайте палочку пополам для небольших порций.' },
    walk: { icon: 'ПРОГУЛКА', kicker: 'На улице', title: 'На прогулке', text: 'Возьмите пару палочек с собой в карман или зип-пакет. Удобно наградить собаку после команды «ко мне» или спокойного прохода мимо раздражителя.', tip: 'Совет: используйте лакомство как награду, а не как замену поводка.' },
    train: { icon: 'ТРЕНИРОВКА', kicker: 'На занятии', title: 'На дрессировке', text: 'Ровные хрустящие палочки легко ломать на кусочки. Так поощрение удобно дозировать и не перекормить питомца.', tip: 'Совет: 1–2 палочки в день — общая ориентировочная норма из демо-описания.' }
  };
  var ob = Array.prototype.slice.call(document.querySelectorAll('[data-occ]'));
  ob.forEach(function (b) {
    b.addEventListener('click', function () {
      var o = occ[b.getAttribute('data-occ')]; if (!o) return;
      ob.forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); });
      document.querySelector('[data-occ-icon]').textContent = o.icon;
      document.querySelector('[data-occ-kicker]').textContent = o.kicker;
      document.querySelector('[data-occ-title]').textContent = o.title;
      document.querySelector('[data-occ-text]').textContent = o.text;
      document.querySelector('[data-occ-tip]').textContent = o.tip;
    });
  });
})();
