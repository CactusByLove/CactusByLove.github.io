(function () {
  var state = { time: 'morning', concern: 'tone' };
  var goals = { tone: 'Ровный тон', shine: 'Меньше блеска', comfort: 'Комфорт и увлажнение' };
  var concerns = {
    tone: 'Нанесите 3–4 капли на сухую кожу лица и шеи и распределите лёгкими движениями. Ниацинамид 10% помогает выровнять тон.',
    shine: 'Нанесите 3–4 капли на сухую кожу лица и шеи. Цинк PCA помогает контролировать жирный блеск.',
    comfort: 'Нанесите 3–4 капли на сухую кожу лица и шеи. Гиалуроновая кислота увлажняет и даёт ощущение комфорта.'
  };
  function render() {
    var morning = state.time === 'morning';
    document.querySelector('[data-routine-time]').textContent = morning ? 'Утренний ритуал' : 'Вечерний ритуал';
    document.querySelector('[data-routine-goal]').textContent = goals[state.concern];
    document.querySelector('[data-step-1]').textContent = morning ? 'Умойтесь водой или мягким средством, затем нанесите тоник.' : 'Снимите макияж, умойтесь и нанесите тоник — кожа готова к сыворотке.';
    document.querySelector('[data-step-2]').textContent = concerns[state.concern];
    document.querySelector('[data-step-3-title]').textContent = morning ? 'Увлажнение и защита' : 'Увлажнение';
    document.querySelector('[data-step-3]').textContent = morning ? 'Сверху — увлажняющий крем. Утром завершите ритуал солнцезащитным средством.' : 'Сверху — увлажняющий крем. Вечером этого достаточно.';
    document.querySelectorAll('[data-time]').forEach(function (b) { var on = b.getAttribute('data-time') === state.time; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    document.querySelectorAll('[data-concern]').forEach(function (b) { var on = b.getAttribute('data-concern') === state.concern; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
  }
  document.querySelectorAll('[data-time]').forEach(function (b) { b.addEventListener('click', function () { state.time = b.getAttribute('data-time'); render(); }); });
  document.querySelectorAll('[data-concern]').forEach(function (b) { b.addEventListener('click', function () { state.concern = b.getAttribute('data-concern'); render(); }); });
  render();
})();
