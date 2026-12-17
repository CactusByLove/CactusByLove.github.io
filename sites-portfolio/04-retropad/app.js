(function () {
  var out = document.querySelector('[data-terminal]');
  var btns = Array.prototype.slice.call(document.querySelectorAll('[data-padbtn]'));
  if (out && btns.length) {
    var lines = ['> SYSTEM READY', '> WAITING FOR INPUT...'];
    function press(btn) {
      var name = btn.getAttribute('data-padbtn');
      var act = btn.getAttribute('data-action');
      lines.push('> PRESS ' + name + ' → ' + act.toUpperCase());
      if (lines.length > 5) lines.shift();
      out.innerHTML = lines.map(function (l) { return '<p>' + l + '</p>'; }).join('');
      btn.classList.add('is-down');
      setTimeout(function () { btn.classList.remove('is-down'); }, 160);
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { press(b); }); });
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var map = { KeyA: 'A', KeyB: 'B', KeyX: 'X', KeyY: 'Y' };
      var key = map[e.code];
      if (!key) return;
      var btn = btns.filter(function (b) { return b.getAttribute('data-padbtn') === key; })[0];
      if (btn) press(btn);
    });
  }

  var devices = {
    pc: 'Подключение к ПК: зажмите кнопку pairing и выберите RETRO PAD в списке Bluetooth-устройств.',
    phone: 'Телефон: включите Bluetooth, найдите RETRO PAD и подтвердите сопряжение. Задержка отклика в демо-режиме — 1 мс*.',
    tablet: 'Планшет: подключите геймпад как Bluetooth-контроллер и назначьте кнопки в любимой игре. *Значение задержки — часть демо-интерфейса.'
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-device]'));
  var text = document.querySelector('[data-device-text]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.getAttribute('data-device');
      tabs.forEach(function (t) { var on = t === tab; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
      if (text) text.textContent = devices[key];
    });
  });
})();
