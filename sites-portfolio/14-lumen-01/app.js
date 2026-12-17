(function () {
  var stage = document.querySelector('[data-lamp-stage]');
  if (!stage) return;
  var temp = document.querySelector('[data-temp-range]');
  var bright = document.querySelector('[data-bright-range]');
  var presets = Array.prototype.slice.call(document.querySelectorAll('[data-preset]'));
  var P = {
    morning: { k: 6500, b: 100, label: 'Дневной свет', title: 'Собранный старт', text: 'Дневной свет 6500 K помогает проснуться и настроиться на работу.' },
    evening: { k: 2700, b: 85, label: 'Вечерний свет', title: 'Мягкий уют', text: 'Тёплые 2700 K для книги, ужина и разговоров без резкого света.' },
    night: { k: 2700, b: 5, label: 'Ночной свет', title: 'Тихий свет', text: 'Приглушённые 5% освещают путь, но не будят глаза.' }
  };
  function mix(a, b, t) {
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }
  function parse(v) { return [v[0] + (v[1] - v[0]) * 0, v[1], v[2]]; }
  function describe(k, b) {
    if (k >= 5000) return b < 35
      ? { label: 'Приглушённый свет', title: 'Мягкий рабочий свет', text: 'Температура ближе к дневной, но яркость снижена — комфортно для вечерней работы.' }
      : { label: 'Дневной свет', title: 'Собранный старт', text: 'Дневной свет ' + k + ' K помогает проснуться и настроиться на работу.' };
    if (k >= 3800) return { label: 'Нейтральный свет', title: 'Ровный баланс', text: 'Нейтральные ' + k + ' K — компромисс между уютом и продуктивностью.' };
    if (b <= 20) return { label: 'Ночной свет', title: 'Тихий свет', text: 'Приглушённые ' + b + '% освещают путь, но не будят глаза.' };
    return { label: 'Вечерний свет', title: 'Мягкий уют', text: 'Тёплые ' + k + ' K для книги, ужина и разговоров без резкого света.' };
  }
  function apply(activePreset) {
    var k = Number(temp.value), b = Number(bright.value);
    var t = (k - 2700) / 3800;
    var color = mix([255, 180, 94], [207, 229, 255], t);
    stage.style.setProperty('--lamp-color', color);
    stage.style.setProperty('--lamp-brightness', (0.12 + (b / 100) * 0.88).toFixed(2));
    document.querySelector('[data-temp-out]').textContent = String(k);
    document.querySelector('[data-bright-out]').textContent = String(b);
    document.querySelector('[data-lamp-k]').textContent = String(k);
    document.querySelector('[data-lamp-pct]').textContent = String(b);
    var d = activePreset && P[activePreset] ? P[activePreset] : describe(k, b);
    document.querySelector('[data-lamp-label]').textContent = d.label;
    document.querySelector('[data-control-title]').textContent = d.title;
    document.querySelector('[data-control-text]').textContent = d.text;
    presets.forEach(function (btn) { btn.classList.toggle('is-active', btn.getAttribute('data-preset') === activePreset); });
  }
  function pick(key) {
    var p = P[key]; if (!p) return;
    temp.value = String(p.k); bright.value = String(p.b);
    apply(key);
  }
  presets.forEach(function (btn) { btn.addEventListener('click', function () { pick(btn.getAttribute('data-preset')); }); });
  [temp, bright].forEach(function (input) { input.addEventListener('input', function () { apply(null); }); });
  apply('evening');
})();
