(function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-pack]'));
  var totalEl = document.querySelector('[data-pack-total]');
  var barEl = document.querySelector('[data-pack-bar]');
  var barWrap = barEl ? barEl.parentElement : null;
  var statusEl = document.querySelector('[data-pack-status]');
  var adviceEl = document.querySelector('[data-pack-advice]');
  var resetBtn = document.querySelector('[data-pack-reset]');
  var CAP = 40;
  function fmt(n) { return Number.isInteger(n) ? String(n) : String(n).replace('.', ','); }
  function render() {
    var total = 0;
    boxes.forEach(function (b) { if (b.checked) total += Number(b.value); });
    var over = Math.max(0, total - CAP);
    var left = Math.max(0, CAP - total);
    totalEl.textContent = fmt(total);
    var pct = Math.min(100, (total / CAP) * 100);
    barEl.style.setProperty('--w', pct.toFixed(1) + '%');
    if (barWrap) barWrap.classList.toggle('is-over', over > 0);
    if (over > 0) {
      statusEl.textContent = 'Перебор ' + fmt(over) + ' л';
      adviceEl.textContent = 'Не хватает места. Уберите что-то из списка или часть вещей положите в отдельный карман.';
    } else if (left === 0) {
      statusEl.textContent = 'Ровно 40 л';
      adviceEl.textContent = 'Идеально: рюкзак заполнен полностью. Проверьте, что дождевик лежит в верхнем кармане.';
    } else {
      statusEl.textContent = 'Осталось ' + fmt(left) + ' л';
      if (left >= 8) adviceEl.textContent = 'Есть место для фотоаппарата и пледа — или для запаса еды.';
      else if (left >= 4) adviceEl.textContent = 'Осталось немного места для мелочей и дождевика.';
      else adviceEl.textContent = 'Почти полный рюкзак — возьмите только самое необходимое.';
    }
  }
  boxes.forEach(function (b) { b.addEventListener('change', render); });
  if (resetBtn) resetBtn.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); render(); });
  render();
})();
