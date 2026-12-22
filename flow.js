/* ---------- the current of the Mtkvari ----------
   Pale and deep streaks of water carried down the river, quicker in the middle than at the banks.
   Runs only while the map can be seen; with reduced motion the river stands still. */
const flow = (() => {
  const canvas = $('.flow'), c = canvas.getContext('2d'), STEP = 4;
  let line = [], total = 0, half = 3, dpr = 1, streaks = [], foam, deep, shown = 0, seen = true, running = false;

  // one streak: where its head is, how long, which side of the middle (-1 to 1), how fast (px a second)
  const drop = at => { const lane = Math.random() * 1.8 - .9; return { at, long: 18 + Math.random() ** 2 * 72, lane, v: (40 + Math.random() * 20) * (1.35 - .6 * Math.abs(lane)), sway: Math.random() * 6.3, deep: Math.random() < .36, thick: 1.5 + Math.random() * 1.1, a: .75 + Math.random() * .25 }; };

  /* the river as hero.js draws it (soft bends through the middles of pts): a point every few pixels, with the direction across it */
  function set(pts, width, w, h) {
    dpr = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    half = width / 2; line = [pts[0]];
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let from = pts[0], last = from, left = STEP;
    const go = to => { let d = Math.hypot(to[0] - last[0], to[1] - last[1]); while (d >= left) { const t = left / d; last = [last[0] + (to[0] - last[0]) * t, last[1] + (to[1] - last[1]) * t]; line.push(last); d -= left; left = STEP; } left -= d; last = to; };
    for (let i = 1; i < pts.length - 1; i++) {
      const q = pts[i], to = mid(q, pts[i + 1]);
      for (let t = .125; t <= 1; t += .125) { const u = 1 - t; go([u * u * from[0] + 2 * u * t * q[0] + t * t * to[0], u * u * from[1] + 2 * u * t * q[1] + t * t * to[1]]); }
      from = to;
    }
    go(pts.at(-1)); total = (line.length - 1) * STEP;
    line = line.map(([x, y], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [x, y, (a[1] - b[1]) / n, (b[0] - a[0]) / n]; });
    streaks = Array.from({ length: Math.round(total / 17) }, (_, i) => drop((i + Math.random()) * 17)); tint();
  }
  const tint = () => { const css = getComputedStyle(canvas); foam = css.color; deep = css.getPropertyValue('--deep'); draw(); };
  // the ends fall between the points, not on them: a streak that steps from point to point jerks when it is slow
  function stroke(s, from, to) {
    from = Math.max(0, from / STEP); to = Math.min(line.length - 1, to / STEP); if (to <= from) return;
    const put = f => {
      const i = Math.min(line.length - 2, Math.floor(f)), t = f - i, a = line[i], b = line[i + 1], off = (s.lane + .16 * Math.sin(f * .11 + s.sway)) * (half - s.thick / 2 - .4);
      c.lineTo(a[0] + (b[0] - a[0]) * t + (a[2] + (b[2] - a[2]) * t) * off, a[1] + (b[1] - a[1]) * t + (a[3] + (b[3] - a[3]) * t) * off);
    };
    c.beginPath(); put(from); for (let i = Math.floor(from) + 1; i < to; i++) put(i); put(to); c.stroke();
  }
  function draw() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height);
    c.lineCap = c.lineJoin = 'round';
    const end = total * shown - 6;
    for (const s of streaks) { // thinner towards both ends: the middle is drawn twice
      const head = Math.min(s.at, end); if (head <= 0) continue;
      c.strokeStyle = s.deep ? deep : foam; c.lineWidth = s.thick; c.globalAlpha = s.a * .6; stroke(s, s.at - s.long, head); stroke(s, s.at - s.long * .76, Math.min(end, s.at - s.long * .2));
    }
    c.globalAlpha = 1;
  }
  function tick(time, ms) {
    const dt = Math.min(ms, 60) / 1000;
    streaks.forEach((s, i) => { s.at += s.v * dt; if (s.at - s.long > total) streaks[i] = drop(0); });
    draw();
  }
  function update() {
    const go = seen && !calm.matches && shown > 0; if (go === running) return;
    running = go; go ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
  }
  document.addEventListener('velar:mode', () => { if (line.length) tint(); });
  calm.addEventListener('change', update);
  return { set, draw, show: v => { shown = v; update(); if (!running) draw(); }, see: v => { seen = v; update(); } };
})();
