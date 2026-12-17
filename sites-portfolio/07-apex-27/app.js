(function () {
  var table = [
    { min: 54, max: 55, size: 'XS', range: '54–55 см', status: 'Минимальный размер', note: 'Самый компактный размер. Проверьте, что подшлемник сидит плотно, но не давит.' },
    { min: 56, max: 56, size: 'S', range: '56 см', status: 'Небольшой размер', note: 'Небольшой размер. Если вы между размерами, лучше примерить оба.' },
    { min: 57, max: 58, size: 'M', range: '57–58 см', status: 'Средний размер', note: 'Средний размер. Если вы между размерами, лучше примерить оба.' },
    { min: 59, max: 60, size: 'L', range: '59–60 см', status: 'Средний+ размер', note: 'Размер L. Проверьте, что шлем не двигается при повороте головы.' },
    { min: 61, max: 62, size: 'XL', range: '61–62 см', status: 'Крупный размер', note: 'Крупный размер. Убедитесь, что визор и подбородочный ремень регулируются удобно.' },
    { min: 63, max: 63, size: 'XXL', range: '63 см', status: 'Максимальный размер', note: 'Максимальный размер в демо-линейке. Примерка обязательна.' }
  ];
  var range = document.querySelector('[data-head-range]');
  function find(cm) { return table.filter(function (r) { return cm >= r.min && cm <= r.max; })[0]; }
  function render() {
    var cm = Number(range.value);
    var row = find(cm);
    document.querySelector('[data-head-cm]').textContent = String(cm);
    document.querySelector('[data-size-letter]').textContent = row.size;
    document.querySelector('[data-size-range]').textContent = row.range;
    document.querySelector('[data-size-note]').textContent = row.note;
    document.querySelector('[data-size-status]').textContent = row.status;
    document.querySelector('[data-size-btn-label]').textContent = row.size;
    document.querySelector('[data-buy-size]').textContent = row.size;
    var addBtn = document.querySelector('.buy-btn');
    if (addBtn) addBtn.setAttribute('data-variant', row.size);
  }
  if (range) { range.addEventListener('input', render); render(); }
})();
