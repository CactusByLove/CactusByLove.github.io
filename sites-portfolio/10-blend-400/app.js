(function () {
  var state = { base: 'banana', liquid: 'milk', boost: 'oats' };
  var B = {
    banana: { label: 'Банан', adj: 'Банановый', short: 'БАНАН', amount: '1 банан' },
    berries: { label: 'Ягоды', adj: 'Ягодный', short: 'ЯГОДЫ', amount: '150 г ягод' },
    mango: { label: 'Манго', adj: 'Манговый', short: 'МАНГО', amount: '200 г манго' }
  };
  var L = {
    milk: { label: 'Молоко', short: 'МОЛОКО', phrase: 'с молоком', amount: '150 мл молока' },
    water: { label: 'Вода', short: 'ВОДА', phrase: 'с водой', amount: '150 мл воды' },
    yogurt: { label: 'Йогурт', short: 'ЙОГУРТ', phrase: 'с йогуртом', amount: '120 г йогурта' }
  };
  var A = {
    oats: { label: 'Овсянка', short: 'ОВСЯНКА', phrase: 'и овсянкой', amount: '2 ст. л. овсянки' },
    nuts: { label: 'Орехи', short: 'ОРЕХИ', phrase: 'и орехами', amount: '1 горсть орехов' },
    honey: { label: 'Мёд', short: 'МЁД', phrase: 'и мёдом', amount: '1 ч. л. мёда' }
  };
  function render() {
    var b = B[state.base], l = L[state.liquid], a = A[state.boost];
    var name = b.adj + ' смузи ' + l.phrase + ' ' + a.phrase;
    if (state.base === 'banana' && state.liquid === 'milk' && state.boost === 'oats') name = 'Банановый завтрак';
    var desc = 'Демо-рецепт для BLEND 400: загрузите всё в бутылку-чашу и пробейте 30 секунд. Добавьте лёд по вкусу.';
    document.querySelector('[data-recipe-name]').textContent = name;
    document.querySelector('[data-recipe-desc]').textContent = desc;
    document.querySelector('[data-recipe-icon]').textContent = b.short + ' + ' + l.short + ' + ' + a.short;
    document.querySelector('[data-recipe-list]').innerHTML = '<li><span>' + b.label + '</span><b>' + b.amount + '</b></li><li><span>' + l.label + '</span><b>' + l.amount + '</b></li><li><span>' + a.label + '</span><b>' + a.amount + '</b></li><li><span>Время</span><b>30 секунд</b></li>';
    document.querySelectorAll('[data-base]').forEach(function (btn) { var on = btn.getAttribute('data-base') === state.base; btn.classList.toggle('is-active', on); btn.setAttribute('aria-pressed', String(on)); });
    document.querySelectorAll('[data-liquid]').forEach(function (btn) { var on = btn.getAttribute('data-liquid') === state.liquid; btn.classList.toggle('is-active', on); btn.setAttribute('aria-pressed', String(on)); });
    document.querySelectorAll('[data-boost]').forEach(function (btn) { var on = btn.getAttribute('data-boost') === state.boost; btn.classList.toggle('is-active', on); btn.setAttribute('aria-pressed', String(on)); });
  }
  document.querySelectorAll('[data-base]').forEach(function (b) { b.addEventListener('click', function () { state.base = b.getAttribute('data-base'); render(); }); });
  document.querySelectorAll('[data-liquid]').forEach(function (b) { b.addEventListener('click', function () { state.liquid = b.getAttribute('data-liquid'); render(); }); });
  document.querySelectorAll('[data-boost]').forEach(function (b) { b.addEventListener('click', function () { state.boost = b.getAttribute('data-boost'); render(); }); });
  render();
})();
