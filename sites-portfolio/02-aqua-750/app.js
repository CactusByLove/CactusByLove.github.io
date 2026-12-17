(function () {
  var modes = {
    cold: { hours: '24', tag: 'Лёд и холодные напитки', text: 'Лёд не тает даже в жаркий день. Вода, смузи или спортивный напиток остаются холодными до 24 часов.', bar: '100%', points: ['Двойные стенки', 'Не потеет снаружи', 'Герметичная крышка'], index: '01 / 02' },
    hot: { hours: '12', tag: 'Чай и горячие напитки', text: 'Чай или кофе остаются горячими до 12 часов. Удобно взять в дорогу, на смену или на долгую прогулку.', bar: '50%', points: ['Держит тепло', 'Удобно пить', 'Крышка с уплотнителем'], index: '02 / 02' }
  };
  var btns = Array.prototype.slice.call(document.querySelectorAll('[data-temp]'));
  function setMode(key) {
    var m = modes[key]; if (!m) return;
    btns.forEach(function (b) {
      var on = b.getAttribute('data-temp') === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    document.querySelector('[data-temp-hours]').textContent = m.hours;
    document.querySelector('[data-temp-tag]').textContent = m.tag;
    document.querySelector('[data-temp-text]').textContent = m.text;
    document.querySelector('[data-temp-bar]').style.setProperty('--w', m.bar);
    document.querySelector('.temp-index').textContent = m.index;
    document.querySelector('[data-temp-points]').innerHTML = m.points.map(function (p) { return '<li>' + p + '</li>'; }).join('');
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-temp')); }); });
})();
