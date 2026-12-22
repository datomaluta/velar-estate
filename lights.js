/* ---------- a district lights up ----------
   The mouse comes to a name: light runs out of the name along the real streets of the district, like current,
   and then burns steadily while the mouse is there: no beating, no flicker (the user turned that down). Once it has spread, nothing is redrawn. */
const lights = (() => {
  const box = $('.lights'), spark = $('.spark'), root = document.documentElement, STEP = 6, LEVELS = 14, CELL = 5;
  // the streets as lines of points, in hundredths of a kilometre
  const lines = STREETS.flatMap(d => d.split('M').slice(1).map(p => {
    const [a, b = ''] = p.split('l'), n = b.match(/-?\d+/g) || []; let [x, y] = a.match(/-?\d+/g).map(Number);
    const q = [[x, y]]; for (let i = 0; i + 1 < n.length; i += 2) q.push([x += +n[i], y += +n[i + 1]]); return q;
  }));
  const boxes = lines.map(q => [Math.min(...q.map(v => v[0])), Math.min(...q.map(v => v[1])), Math.max(...q.map(v => v[0])), Math.max(...q.map(v => v[1]))]);
  const away = (r, x, y) => Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3])); // how far a point is from a name
  let on = null;

  /* every street near the name as points a few pixels apart; t is how far the light has to go to reach each.
     It starts on the streets closest to the name, passes from street to street at the crossings, and keeps to its own bank of the river */
  function near({ r }, m, reach) {
    const far = (x, y) => away(r, x, y), k = m.s / 100, home = m.bank((r[0] + r[2]) / 2, (r[1] + r[3]) / 2);
    const found = [], cross = new Map();
    const lim = reach * 1.2, L = (r[0] - lim - m.ox) / k, T = (r[1] - lim - m.oy) / k, R = (r[2] + lim - m.ox) / k, B = (r[3] + lim - m.oy) / k;
    for (const [i0, line] of lines.entries()) {
      const b = boxes[i0]; if (b[0] > R || b[2] < L || b[1] > B || b[3] < T) continue;
      const q = [], knots = []; let along = 0, best = 1e9, at = 0;
      for (let i = 0; i < line.length; i++) {
        const x = m.ox + line[i][0] * k, y = m.oy + line[i][1] * k, a = q.at(-1);
        const d = a ? Math.hypot(x - a[0], y - a[1]) : 0, n = Math.max(1, Math.ceil(d / STEP));
        for (let j = a ? 1 : n; j <= n; j++) {
          const u = j / n, px = a ? a[0] + (x - a[0]) * u : x, py = a ? a[1] + (y - a[1]) * u : y; along += d / n;
          const f = far(px, py), dry = f < reach * 1.2 && m.bank(px, py) === home; if (dry && f < best) { best = f; at = along; }
          q.push([px, py, along, dry, f]);
        }
        knots.push([line[i].join(), along]);
      }
      if (best < reach) found.push({ q, knots, from: best < reach * .3 ? [[best, at]] : [], own: [best * 1.4, at] });
    }
    const time = (p, l) => p.from.reduce((t, [t0, l0]) => Math.min(t, t0 + Math.abs(l - l0)), 1e9);
    for (let round = 0, news = true; news && round < 12; round++) {
      news = false;
      for (const p of found) for (const [key, l] of p.knots) { const t = time(p, l); if (t < (cross.get(key) ?? 1e9) - .5) cross.set(key, t); }
      for (const p of found) for (const [key, l] of p.knots) { const t = cross.get(key); if (t < reach * 2.4 && t < time(p, l) - .5) { p.from.push([t, l]); news = true; } }
    }
    for (const p of found) if (!p.from.length) p.from.push(p.own); // a street that meets none of the others lights by itself
    return found.map(p => p.q.map(([x, y, l, dry, f]) => [x, y, Math.min(time(p, l), f * 2), dry])); // a long way round does not keep a near street waiting
  }

  /* how much of the light each place keeps, one value for every few pixels. It dies away evenly with the distance from the name, towards the headline and the bottom edge,
     and towards the next district: a street belongs to the name it is nearest to, so Mtatsminda does not run into Sololaki */
  function veil(label, m, reach, x, y, w, h) {
    const el = document.createElement('canvas'), W = el.width = Math.ceil(w / CELL), H = el.height = Math.ceil(h / CELL), c = el.getContext('2d'), img = c.createImageData(W, H);
    const side = r => m.bank((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), home = side(label.r), next = m.names.filter(n => n !== label && side(n.r) === home).map(n => n.r);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const px = x + (i + .5) * CELL, py = y + (j + .5) * CELL, own = away(label.r, px, py); if (own >= reach) continue;
      let other = 1e9; for (const r of next) { const d = away(r, px, py); if (d < other) other = d; }
      const room = Math.min(1, Math.max(0, (other - own) / (reach * .36))); if (!room) continue;
      img.data[(j * W + i) * 4 + 3] = 255 * (1 - (own / reach) ** 2) ** 1.5 * room * room * (3 - 2 * room) * m.fade(px, py);
    }
    c.putImageData(img, 0, 0); return el;
  }

  function draw(l) {
    const { c, dpr } = l;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, l.el.width, l.el.height);
    c.setTransform(dpr, 0, 0, dpr, -l.x * dpr, -l.y * dpr); c.lineJoin = 'round';
    const paths = Array.from({ length: LEVELS + 1 }, () => new Path2D());
    // the head of the light comes up softly and a little brighter; behind it everything burns the same
    const bright = ([, , t, dry]) => { const d = l.front - t; return dry && d > 0 ? Math.round(Math.min(1, d / 48) * (.8 + .2 * Math.exp(-(((d - 48) / 34) ** 2))) * LEVELS) : 0; };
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
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-in'; c.imageSmoothingQuality = 'high'; c.drawImage(l.mask, l.x, l.y, l.mask.width * CELL, l.mask.height * CELL);
    c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.globalAlpha = .34; // a soft edge out of seven rectangles
    for (const { r } of l.names) for (let g = 0; g < 7; g++) c.fillRect(r[0] - 1 - g * 1.6, r[1] + 3 - g * 1.3, r[2] - r[0] + 2 + g * 3.2, r[3] - r[1] - 6 + g * 2.6);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }

  function light(label, m, unseen) {
    if (label === on?.label) return;
    off(); if (!label) return;
    const { r } = label, reach = Math.max(60, Math.min(160, m.s * 1.42)), css = getComputedStyle(box), el = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1);
    const x = Math.floor(r[0] - reach - 12), y = Math.floor(r[1] - reach - 12), w = Math.ceil(r[2] + reach + 12) - x, h = Math.ceil(r[3] + reach + 12) - y;
    el.width = w * dpr; el.height = h * dpr; el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; box.append(el); if (unseen) el.style.opacity = .01; else { label.el.classList.add('lit'); root.classList.add('sparked'); }
    const l = on = { label, el, c: el.getContext('2d'), dpr, x, y, reach, names: m.names, streets: label.streets ??= near(label, m, reach), // worked out once for each name; a new layout makes new names
      mask: label.mask ??= veil(label, m, reach, x, y, w, h), front: 0, go: css.getPropertyValue('--go'), core: css.color };
    const full = 160 + l.streets.reduce((t, q) => q.reduce((u, v) => v[3] && Math.hypot(v[0] - (r[0] + r[2]) / 2, v[1] - (r[1] + r[3]) / 2) < reach * 1.3 ? Math.max(u, v[2]) : u, t), 0);
    if (calm.matches || unseen) { l.front = full; draw(l); return; }
    l.run = gsap.to(l, { front: full, duration: 1.3, ease: 'power1.out', onUpdate: draw, onUpdateParams: [l] });
  }
  /* a browser is slow the first time it draws a light: one is drawn unseen while the page opens, so the first name answers at once */
  function warm(label, m) { if (!label || calm.matches) return; light(label, m, true); const { el } = on; on = null; setTimeout(() => el.remove(), 200); }
  function off(now) {
    if (!on) return; const { el, run, label } = on; on = null; label.el.classList.remove('lit'); root.classList.remove('sparked');
    if (now || calm.matches) { run?.kill(); el.remove(); } else gsap.to(el, { opacity: 0, duration: .5, ease: 'power1.inOut', onComplete: () => { run.kill(); el.remove(); } });
  }
  return { light, off, warm, point: (x, y) => { spark.style.transform = `translate(${x}px, ${y}px)`; } };
})();
