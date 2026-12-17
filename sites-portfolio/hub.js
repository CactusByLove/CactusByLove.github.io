(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var count = document.querySelector('[data-count]');
  var empty = document.querySelector('[data-empty]');
  function apply(key) {
    var shown = 0;
    cards.forEach(function (c) {
      var cats = (c.getAttribute('data-cats') || '').split(/\s+/);
      var ok = key === 'all' || cats.indexOf(key) !== -1;
      c.classList.toggle('is-hidden', !ok);
      if (ok) { c.classList.add('is-in'); shown++; }
    });
    filters.forEach(function (f) { var on = f.getAttribute('data-filter') === key; f.classList.toggle('is-active', on); f.setAttribute('aria-pressed', String(on)); });
    if (count) count.textContent = shown + (shown === 1 ? ' работа' : shown < 5 && shown > 1 ? ' работы' : ' работ');
    if (empty) empty.hidden = shown !== 0;
  }
  filters.forEach(function (f) { f.addEventListener('click', function () { apply(f.getAttribute('data-filter')); }); });
  filters.forEach(function (f) { f.setAttribute('aria-pressed', String(f.classList.contains('is-active'))); });

  if ('IntersectionObserver' in window) {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      document.documentElement.classList.add('reveal-ready');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
      }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
      cards.forEach(function (c) { io.observe(c); });
      window.setTimeout(function () { cards.forEach(function (c) { if (c.getBoundingClientRect().top < window.innerHeight) c.classList.add('is-in'); }); }, 80);
    }
  } else {
    cards.forEach(function (c) { c.classList.add('is-in'); });
  }
})();
