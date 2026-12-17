(function () {
  var data = {
    pulse: { label: 'ПУЛЬС', value: '64', unit: 'уд/мин', ring: '72', color: '#FF6B3D', sub: 'пульс в покое', icon: '♥', tag: 'Здоровье', title: 'Пульс 24/7', text: 'Следит за пульсом днём и ночью и подсказывает, когда пора замедлиться. На экране — текущий показатель и кольцо активности.', points: ['Измерение в течение дня', 'Кольцо активности', 'Напоминание о разминке'] },
    steps: { label: 'ШАГИ', value: '8 420', unit: 'шагов', ring: '84', color: '#9EF0C0', sub: 'цель 10 000', icon: '↑', tag: 'Активность', title: 'Шаги и активность', text: 'Считает шаги и помогает держать ритм дня. Прогресс к цели виден на экране с первого взгляда.', points: ['Дневная цель по шагам', 'Кольцо прогресса', '20 спортивных режимов'] },
    weather: { label: 'ПОГОДА', value: '+18°', unit: 'ясно', ring: '52', color: '#7FA8FF', sub: 'лёгкий ветер', icon: '☀', tag: 'Прогноз', title: 'Погода на экране', text: 'Короткий прогноз всегда перед глазами — удобно решить, брать ли куртку на пробежку. Данные в демо-виджете вымышлены.', points: ['Текущая температура', 'Краткий прогноз', 'Удобно для пробежки'] },
    sleep: { label: 'СОН', value: '7:40', unit: 'часов', ring: '78', color: '#FFD166', sub: 'глубокий сон 1:50', icon: '☾', tag: 'Восстановление', title: 'Сон и восстановление', text: 'Утром показывает длительность сна и подсказывает, как прошла ночь. Запись ведётся автоматически в режиме часов.', points: ['Длительность сна', 'Фазы и восстановление', 'Утренняя сводка'] }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-watch]'));
  function setWatch(key) {
    var d = data[key]; if (!d) return;
    tabs.forEach(function (t) { var on = t.getAttribute('data-watch') === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    document.querySelector('[data-watch-label]').textContent = d.label;
    document.querySelector('[data-watch-value]').textContent = d.value;
    document.querySelector('[data-watch-unit]').textContent = d.unit;
    document.querySelector('[data-watch-sub]').textContent = d.sub;
    document.querySelector('[data-watch-icon]').textContent = d.icon;
    var ring = document.querySelector('[data-watch-ring]');
    ring.style.setProperty('--p', d.ring); ring.style.setProperty('--ring', d.color);
    document.querySelector('[data-demo-tag]').textContent = d.tag;
    document.querySelector('[data-demo-title]').textContent = d.title;
    document.querySelector('[data-demo-text]').textContent = d.text;
    document.querySelector('[data-demo-points]').innerHTML = d.points.map(function (p) { return '<li>' + p + '</li>'; }).join('');
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { setWatch(t.getAttribute('data-watch')); }); });
})();
