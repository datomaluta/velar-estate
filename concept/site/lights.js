/* ---------- a district lights up ----------
   The mouse comes to a name (or a finger touches it): light runs out of the name along the real streets of the district, like current,
   and goes on beating softly while the mouse is there. Nothing is drawn while no name is lit. */
const lights = (() => {
  const box = $('.lights'), STEP = 6, LEVELS = 14;
  // the streets as lines of points, in hundredths of a kilometre
  const lines = STREETS.flatMap(d => d.split('M').slice(1).map(p => {
    const [a, b = ''] = p.split('l'), n = b.match(/-?\d+/g) || []; let [x, y] = a.match(/-?\d+/g).map(Number);
    const q = [[x, y]]; for (let i = 0; i + 1 < n.length; i += 2) q.push([x += +n[i], y += +n[i + 1]]); return q;
  }));
  let on = null;

  /* every street near the name as points a few pixels apart; t is how far the light has to go to reach each.
     It starts on the streets closest to the name, passes from street to street at the crossings, and keeps to its own bank of the river */
  function near({ r }, m, reach) {
    const far = (x, y) => Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3])), k = m.s / 100, home = m.bank((r[0] + r[2]) / 2, (r[1] + r[3]) / 2);
    const found = [], cross = new Map();
    for (const line of lines) {
      const q = [], knots = []; let along = 0, best = 1e9, at = 0;
      for (let i = 0; i < line.length; i++) {
        const x = m.ox + line[i][0] * k, y = m.oy + line[i][1] * k, a = q.at(-1);
        const d = a ? Math.hypot(x - a[0], y - a[1]) : 0, n = Math.max(1, Math.ceil(d / STEP));
        for (let j = a ? 1 : n; j <= n; j++) {
          const u = j / n, px = a ? a[0] + (x - a[0]) * u : x, py = a ? a[1] + (y - a[1]) * u : y; along += d / n;
          const f = far(px, py), dry = f < reach && m.bank(px, py) === home; if (dry && f < best) { best = f; at = along; }
          q.push([px, py, along, dry]);
        }
        knots.push([line[i].join(), along]);
      }
      if (best < reach) found.push({ q, knots, from: best < reach * .3 ? [[best, at]] : [] });
    }
    const time = (p, l) => p.from.reduce((t, [t0, l0]) => Math.min(t, t0 + Math.abs(l - l0)), 1e9);
    for (let round = 0, news = true; news && round < 12; round++) {
      news = false;
      for (const p of found) for (const [key, l] of p.knots) { const t = time(p, l); if (t < (cross.get(key) ?? 1e9) - .5) cross.set(key, t); }
      for (const p of found) for (const [key, l] of p.knots) { const t = cross.get(key); if (t < reach && t < time(p, l) - .5) { p.from.push([t, l]); news = true; } }
    }
    return found.filter(p => p.from.length).map(p => p.q.map(([x, y, l, dry]) => [x, y, time(p, l), dry ? m.fade(x, y) : 0]));
  }

  function draw(l) {
    const { c, reach } = l, dpr = l.dpr;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, l.el.width, l.el.height);
    c.setTransform(dpr, 0, 0, dpr, -l.x * dpr, -l.y * dpr); c.lineJoin = 'round';
    const paths = Array.from({ length: LEVELS + 1 }, () => new Path2D());
    const bright = ([, , t, f]) => {
      if (t > l.front) return 0;
      const steady = .66 * (1 - t / reach) ** .85, head = l.front < reach ? Math.exp(-(((l.front - t) / 16) ** 2)) * .6 : 0, beat = Math.exp(-(((l.beat - t) / 22) ** 2)) * .45 * (1 - t / reach);
      return Math.round(Math.min(1, steady + head + beat) * f * LEVELS);
    };
    for (const q of l.streets) {
      let was = 0;
      for (let i = 1; i < q.length; i++) {
        const v = bright(q[i][2] > q[i - 1][2] ? q[i] : q[i - 1]);
        if (v) { if (v !== was) paths[v].moveTo(q[i - 1][0], q[i - 1][1]); paths[v].lineTo(q[i][0], q[i][1]); }
        was = v;
      }
    }
    // a green tube with a pale wire in it; the glow around it is the filter in the stylesheet
    for (const [width, colour, a] of [[2.6, l.go, .85], [1.1, l.core, 1]])
      paths.forEach((p, v) => { if (v) { c.globalAlpha = a * v / LEVELS; c.lineWidth = width; c.strokeStyle = colour; c.stroke(p); } });
    c.globalAlpha = 1; for (const { r } of l.names) c.clearRect(r[0] - 6, r[1] - 3, r[2] - r[0] + 12, r[3] - r[1] + 6);
  }

  function light(label, m) {
    if (label === on?.label) return;
    off(); if (!label) return;
    const { r } = label, reach = Math.max(78, Math.min(150, m.s * 1.3)), css = getComputedStyle(box), el = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1);
    const x = Math.floor(r[0] - reach - 12), y = Math.floor(r[1] - reach - 12), w = Math.ceil(r[2] + reach + 12) - x, h = Math.ceil(r[3] + reach + 12) - y;
    el.width = w * dpr; el.height = h * dpr; el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; box.append(el); label.el.classList.add('lit');
    const l = on = { label, el, c: el.getContext('2d'), dpr, x, y, reach, names: m.names, streets: near(label, m, reach), front: 0, beat: -99, go: css.getPropertyValue('--go'), core: css.color };
    if (calm.matches) { l.front = reach; draw(l); return; }
    l.run = gsap.timeline({ onUpdate: draw, onUpdateParams: [l] })
      .to(l, { front: reach, duration: .75, ease: 'power2.out' })
      .fromTo(l, { beat: -40 }, { beat: reach, duration: 1.5, ease: 'sine.out', repeat: -1, repeatDelay: .7, immediateRender: false }, '+=.5');
  }
  function off(now) {
    if (!on) return; const { el, run, label } = on; on = null; label.el.classList.remove('lit');
    if (now || calm.matches) { run?.kill(); el.remove(); } else gsap.to(el, { opacity: 0, duration: .4, ease: 'power1.out', onComplete: () => { run.kill(); el.remove(); } });
  }
  return { light, off };
})();
