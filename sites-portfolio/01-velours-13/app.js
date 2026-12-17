(function () {
  var notes = {
    top: {
      number: '01', stage: 'Верхние ноты', title: 'Бергамот<br>и шафран',
      text: 'Свежий цитрусовый всполох и пряная теплота шафрана. Первые минуты — самые яркие, они задают настроение всему аромату.',
      bars: [['Свежесть', '78%'], ['Пряность', '64%'], ['Тепло', '38%']]
    },
    heart: {
      number: '02', stage: 'Ноты сердца', title: 'Ирис<br>и кожа',
      text: 'Центр пирамиды звучит мягко и чувственно: пудровый ирис и тёплая кожа создают ощущение дорогой ткани и близости.',
      bars: [['Пудровость', '72%'], ['Чувственность', '86%'], ['Глубина', '66%']]
    },
    base: {
      number: '03', stage: 'Базовые ноты', title: 'Амбра<br>и ваниль',
      text: 'Шлейф остаётся с вами до утра: амбра добавляет объём, ваниль — мягкую сладость, а кожа сохраняет интимный характер.',
      bars: [['Тепло', '94%'], ['Сладость', '58%'], ['Стойкость', '92%']]
    }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-note]'));
  var numberEl = document.querySelector('[data-note-number]');
  var stageEl = document.querySelector('[data-note-stage]');
  var titleEl = document.querySelector('[data-note-title]');
  var textEl = document.querySelector('[data-note-text]');
  var listEl = document.querySelector('[data-note-list]');
  function render(key) {
    var n = notes[key]; if (!n) return;
    tabs.forEach(function (t) {
      var active = t.getAttribute('data-note') === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    numberEl.textContent = n.number;
    stageEl.textContent = n.stage;
    titleEl.innerHTML = n.title;
    textEl.textContent = n.text;
    listEl.innerHTML = n.bars.map(function (b) { return '<li><span>' + b[0] + '</span><i style="--v:' + b[1] + '"></i></li>'; }).join('');
  }
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { render(tab.getAttribute('data-note')); });
  });
})();
