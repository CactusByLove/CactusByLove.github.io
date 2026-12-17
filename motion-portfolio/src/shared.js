/* Shared deterministic helpers for the 10 motion studies. Everything is a function of time. */
(function () {
  const TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const inv = (x, a, b) => clamp((x - a) / (b - a));
  const fract = x => x - Math.floor(x);
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const ease = {
    linear: t => t,
    inQuad: t => t * t,
    outQuad: t => 1 - (1 - t) * (1 - t),
    inOutQuad: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
    inCubic: t => t * t * t,
    outCubic: t => 1 - Math.pow(1 - t, 3),
    inOutCubic: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    outQuart: t => 1 - Math.pow(1 - t, 4),
    outQuint: t => 1 - Math.pow(1 - t, 5),
    inOutQuint: t => t < .5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2,
    outExpo: t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t),
    inOutExpo: t => t <= 0 ? 0 : t >= 1 ? 1 : t < .5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
    outBack: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    outElastic: t => { if (t <= 0) return 0; if (t >= 1) return 1; return Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (TAU / 3)) + 1; },
    inOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  };
  // animate between a and b using time t
  const anim = (t, a, b, e = ease.inOutCubic) => e(inv(t, a, b));
  // appear at a, leave at b (with hold)
  const appear = (t, a, b, inDur = .5, outDur = .5, e = ease.outCubic) => {
    const i = e(inv(t, a, a + inDur));
    const o = 1 - e(inv(t, b - outDur, b));
    return Math.min(i, o);
  };
  // seeded RNG
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hexRgb(h) {
    if (Array.isArray(h)) return h;
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgba(h, a = 1) {
    const c = hexRgb(h);
    return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  }
  function mixHex(a, b, t) {
    const A = hexRgb(a), B = hexRgb(b);
    return `rgb(${Math.round(lerp(A[0], B[0], t))},${Math.round(lerp(A[1], B[1], t))},${Math.round(lerp(A[2], B[2], t))})`;
  }
  function rr(ctx, x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }
  function spacedText(ctx, text, x, y, tracking = 0, align = 'left') {
    // works for any language; uses measureText per char
    const widths = [...text].map(ch => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, text.length - 1);
    let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
    const prev = ctx.textAlign; ctx.textAlign = 'left';
    [...text].forEach((ch, i) => { ctx.fillText(ch, cx, y); cx += widths[i] + tracking; });
    ctx.textAlign = prev;
    return total;
  }
  function circle(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); }
  function line(ctx, x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  // round-alpha polygon clipping helper
  function clipPoly(ctx, pts) {
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
  }
  window.M = { TAU, clamp, lerp, inv, fract, mix, smooth, ease, anim, appear, rng, hexRgb, rgba, mixHex, rr, spacedText, circle, line, clipPoly };
  window.initScene = function (render, opts = {}) {
    const duration = opts.duration || 8;
    const fonts = opts.fonts || [];
    window.DURATION = duration;
    window.seek = t => { t = clamp(t, 0, duration); try { render(t); } catch (e) { console.error(e); } };
    Promise.all(fonts.map(f => document.fonts.load(f, 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯabcdefghijklmnopqrstuvwxyz0123456789'))).then(() => document.fonts.ready).then(() => {
      window.seek(0);
      window.__ready = true;
      if (!location.search.includes('render')) {
        const start = performance.now();
        const loop = now => { window.seek(((now - start) / 1000) % duration); requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    });
  };
})();
