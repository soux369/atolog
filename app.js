/* みらいの時間割 v4 — 画面ラインナップ帯の横スクロール補助のみ */
(() => {
  const strip = document.getElementById('lineup-strip');
  if (!strip) return;

  const prev = document.getElementById('lineup-prev');
  const next = document.getElementById('lineup-next');
  const step = 320;

  if (prev) {
    prev.addEventListener('click', () => {
      strip.scrollBy({ left: -step, behavior: 'smooth' });
    });
  }

  if (next) {
    next.addEventListener('click', () => {
      strip.scrollBy({ left: step, behavior: 'smooth' });
    });
  }
})();

/* 出現ギミック: 視界に入った文章ブロックだけを段階表示する */
(function () {
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) { el.classList.add('on'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('on');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  els.forEach(function (el) { io.observe(el); });
})();

/* あとログ: 誰かが消化している様子の再現 (数字だけが静かに増える) */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const total = document.querySelector('.js-stat-total');
  const min = document.querySelector('.js-stat-min');
  const week = document.querySelector('.js-stat-week');
  if (!total || !min || !week) return;
  const base = { total: 4, min: 16, week: 4 };
  const steps = [7, 5, 12, 2, 17, 9];
  let state = { ...base }, i = 0, visible = true;
  const render = (flash) => {
    total.textContent = state.total;
    min.textContent = state.min;
    week.textContent = state.week;
    if (flash) [total, min, week].forEach(el => {
      const v = el.closest('.hero-stat-value');
      v.classList.remove('tick'); void v.offsetWidth; v.classList.add('tick');
    });
  };
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(total);
  setInterval(() => {
    if (!visible || document.hidden) return;
    if (i < steps.length) {
      state = { total: state.total + 1, week: state.week + 1, min: state.min + steps[i] };
      i++; render(true);
    } else {
      state = { ...base }; i = 0; render(false);
    }
  }, 4200);
})();
