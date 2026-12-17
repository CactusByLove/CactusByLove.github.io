(function () {
  var area = document.getElementById('note-area');
  var modes = {
    plan: { no: '01', date: 'План на день · без даты', title: 'Что важно сделать сегодня?', ph: 'Например: 09:00 — позвонить. 12:00 — обед без телефона. Вечером — 20 минут книги.', hint: 'Совет: 3 главные задачи на день.' },
    ideas: { no: '02', date: 'Идеи и мысли · без даты', title: 'Запиши идею, пока не улетела.', ph: 'Например: сделать серию карточек для соцсетей. Или придумать название для нового проекта…', hint: 'Совет: одна идея — одна страница.' },
    list: { no: '03', date: 'Список · без даты', title: 'Собери список без лишнего.', ph: 'Например: купить кофе, записаться к врачу, позвонить родителям, дочитать книгу.', hint: 'Совет: отмечайте выполненное точкой.' }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-mode]'));
  function setMode(key) {
    var m = modes[key]; if (!m) return;
    tabs.forEach(function (t) { var on = t.getAttribute('data-mode') === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    document.querySelector('[data-page-no]').textContent = m.no;
    document.querySelector('[data-page-date]').textContent = m.date;
    document.querySelector('[data-page-title]').textContent = m.title;
    document.querySelector('[data-page-hint]').textContent = m.hint;
    area.setAttribute('placeholder', m.ph);
  }
  function count() {
    var v = area.value;
    var lines = v.trim() ? v.split(/\r?\n/).length : 0;
    document.querySelector('[data-count-lines]').textContent = String(lines);
    document.querySelector('[data-count-chars]').textContent = String(v.length);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { setMode(t.getAttribute('data-mode')); }); });
  area.addEventListener('input', count);
  var clear = document.querySelector('[data-clear-note]');
  clear.addEventListener('click', function () { area.value = ''; count(); area.focus(); });
  count();
})();
