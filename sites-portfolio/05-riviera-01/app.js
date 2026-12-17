(function () {
  var spots = {
    lens: { n: '01', kicker: 'Линзы', title: 'UV400<br>+ поляризация', text: 'Линзы блокируют 100% UVA и UVB, а поляризация убирает блики от воды и дороги. Глазам комфортно даже в самый яркий день.', tags: ['100% UVA / UVB', 'антиблик', 'тёмные линзы'] },
    frame: { n: '02', kicker: 'Оправa', title: 'Лёгкий<br>ацетат', text: 'Оправа весит всего 24 грамма и не давит на нос и уши. Ручная полировка делает поверхность гладкой и приятной на ощупь.', tags: ['ацетат', 'ручная полировка', '24 г'] },
    nose: { n: '03', kicker: 'Посадка', title: 'Комфорт<br>на весь день', text: 'Уверенная унисекс-посадка держит очки ровно и не требует поправлять их каждые пять минут — в городе, на пляже и в отпуске.', tags: ['унисекс', 'комфортная посадка', 'антиблик'] }
  };
  var btns = Array.prototype.slice.call(document.querySelectorAll('[data-spot]'));
  var num = document.querySelector('[data-spot-num]');
  var kicker = document.querySelector('[data-spot-kicker]');
  var title = document.querySelector('[data-spot-title]');
  var text = document.querySelector('[data-spot-text]');
  var tags = document.querySelector('[data-spot-tags]');
  function setSpot(key) {
    var s = spots[key]; if (!s) return;
    btns.forEach(function (b) { var on = b.getAttribute('data-spot') === key; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    num.textContent = s.n; kicker.textContent = s.kicker; title.innerHTML = s.title; text.textContent = s.text;
    tags.innerHTML = s.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { setSpot(b.getAttribute('data-spot')); }); b.setAttribute('aria-pressed', String(b.classList.contains('is-active'))); });
})();
