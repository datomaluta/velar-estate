/* ---------- first screen: the Mtkvari ----------
   Opening: the river runs down from the top of the screen, under the header, streets spread from it, each district is named as the river passes.
   Scroll, wide screens: the map stays and comes closer, down into the old centre; the text leaves, the city fills the screen, then clears for the services.
   Scroll, phones: the map comes a little closer while it leaves with the page. */
(() => {
  const hero = $('#top'), stage = $('.stage'), text = $('.hero-text'), h1 = $('h1', hero);
  const canvas = $('.streets'), ctx = canvas.getContext('2d'), river = $('.river path'), names = $('.names'), map = $('.map'), wash = $('.wash'), plate = $('.plate'), credit = $('.credit');
  const NAMES = {
    ka: { vake: 'ვაკე', saburtalo: 'საბურთალო', didube: 'დიდუბე', vera: 'ვერა', chughureti: 'ჩუღურეთი', mtatsminda: 'მთაწმინდა', sololaki: 'სოლოლაკი', avlabari: 'ავლაბარი', ortachala: 'ორთაჭალა', isani: 'ისანი' },
    en: { vake: 'Vake', saburtalo: 'Saburtalo', didube: 'Didube', vera: 'Vera', chughureti: 'Chughureti', mtatsminda: 'Mtatsminda', sololaki: 'Sololaki', avlabari: 'Avlabari', ortachala: 'Ortachala', isani: 'Isani' },
    ru: { vake: 'Ваке', saburtalo: 'Сабуртало', didube: 'Дидубе', vera: 'Вера', chughureti: 'Чугурети', mtatsminda: 'Мтацминда', sololaki: 'Сололаки', avlabari: 'Авлабари', ortachala: 'Ортачала', isani: 'Исани' }
  };
  const net = document.createElement('canvas'), streets = STREETS.map(d => new Path2D(d));
  const intro = { draw: 1, spread: 1 }, near = { p: 0 };
  const GOAL = [-.1, 1.25]; // the old centre between Vera and Avlabari: the place the map comes down to, km
  const big = matchMedia('(min-width: 900px)'); // the same line the stylesheet draws
  const clamp = gsap.utils.clamp(0, 1), mix = gsap.utils.interpolate;
  let w, h, top, wide, s, ox, oy, pts = [], share = 1, labels = [], words = [], dpr = 1, opened = false, through = false, signs = [];
  let zoom, fx, fy, k = 1; // how close the map comes, the point it grows from, and how close it is now

  function layout() {
    w = hero.clientWidth; h = stage.offsetHeight; top = head.offsetHeight; wide = big.matches;
    if (wide) { // the map keeps clear of the headline and fits between the header and the bottom edge
      const edge = w - Math.max(0, text.offsetLeft - 56); // on large screens the map stays with the text, only the streets run on
      s = Math.max(40, Math.min((h - top - 100) / 5.98, (edge - 69 - text.offsetLeft - h1.offsetWidth) / 6.45));
      ox = edge - 3.43 * s;
      const gap = text.offsetLeft + h1.offsetWidth + 40 - (ox - 4.02 * s - 50); // Saburtalo, the name nearest the headline, needs air
      ox += Math.min(Math.max(0, gap), Math.max(0, text.offsetLeft - 56)); oy = (top + h) / 2 + 6 - .15 * s;
    } else { // the map stands above the text
      const room = text.offsetTop - top - 88;
      s = Math.max(38, Math.min((w - 83) / 4.42, room / 5.47));
      ox = Math.max(28 + 3.02 * s, w / 2 + .6 * s); oy = top + 48 + 2.82 * s + Math.max(0, room - 5.47 * s) / 2;
      const low = (text.offsetTop - 30 - oy) / s; // the river has to leave the screen before it reaches the text
      ox = Math.max(ox, w + 4 - RIVER.find(q => q[1] > low)[0] * s);
    }
    // the words of the header: streets are cut out behind them, and the river has to pass between them
    signs = $$('.cell', strip).filter(c => c.offsetWidth).map(c => [...span(c), top / 2]);
    const from = signs[0][1] + 24, to = signs[1][0] - 24, bed = () => RIVER.filter(q => oy + q[1] * s > -4 && oy + q[1] * s < top + 6).map(q => ox + q[0] * s);
    if (wide) { const over = Math.max(...bed()) - to, room = ox - 4.02 * s - 50 - text.offsetLeft - h1.offsetWidth - 8; if (over > 0 && over < Math.max(100, room)) ox -= over; }
    through = wide && Math.max(...bed()) <= to + 1 && Math.min(...bed()) >= from;
    river.parentNode.classList.toggle('below', !through); // no way between the words: it comes out from under the header instead
    const all = RIVER.map(([x, y]) => [ox + x * s, oy + y * s]);
    const a = Math.max(0, all.findIndex(q => q[1] > (through ? -6 : top * .55)) - 1), b = all.findIndex(q => q[0] > w + 30);
    pts = all.slice(a, b < 0 ? undefined : b + 1);
    const far = all.slice(a), long = q => q.reduce((n, v, i) => i ? n + Math.hypot(v[0] - q[i - 1][0], v[1] - q[i - 1][1]) : 0, 0);
    share = long(pts) / long(far); drawRiver(far); // the part of the river that is on the screen
    placeNames();
    if (wide) { // grows from the point that brings the old centre to the middle of the screen, or right of it, or not as close, if the river would run into the text
      const steps = [...Array(24)].map((_, i) => i / 24), wet = () => steps.some(p => { const c = zoom ** p, up = p * run(); return far.some(([x, y]) => { const X = fx + c * (x - fx), Y = fy + c * (y - fy) + up; return words.some(q => X > q[0] && X < q[2] + 10 && Y > q[1] && Y < q[3] && Y - up > top); }); });
      search: for (zoom of [2.7, 2.2, 1.8, 1.4, 1.2]) for (let at = .5; at < .85; at += .05) {
        fx = (w * at - zoom * (ox + GOAL[0] * s)) / (1 - zoom); fy = ((top + h) / 2 - zoom * (oy + GOAL[1] * s)) / (1 - zoom);
        if (!wet()) break search;
      }
    } else { zoom = 1.8; fx = w * .6; fy = text.offsetTop - 40; } // everything grows up and away from the text
    canvas.width = Math.round(w * (dpr = Math.min(2, devicePixelRatio || 1))); canvas.height = Math.round(h * dpr);
    view();
  }

  const run = () => wide ? hero.offsetHeight - h * .78 : h * .8; // the scroll it takes to come all the way

  /* names: moved off the river if they touch it, left out if there is no room */
  function placeNames() {
    names.replaceChildren(); labels = [];
    words = [...text.children].map(e => [text.offsetLeft + e.offsetLeft - 10, text.offsetTop + e.offsetTop - 14, text.offsetLeft + e.offsetLeft + e.offsetWidth + 24, text.offsetTop + e.offsetTop + e.offsetHeight + 8]);
    const hit = (r, q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1];
    const wet = r => pts.some(([x, y]) => x > r[0] - 5 && x < r[2] + 5 && y > r[1] - 5 && y < r[3] + 5);
    for (const id of ['vake', 'didube', 'mtatsminda', 'avlabari', 'saburtalo', 'vera', 'chughureti', 'sololaki', 'ortachala', 'isani']) {
      const el = document.createElement('span'), word = NAMES[lang][id];
      el.textContent = lang === 'ka' ? mtav(word) : word; names.append(el);
      const nw = el.offsetWidth, nh = el.offsetHeight, cx = ox + PLACES[id][0] * s, cy = oy + PLACES[id][1] * s;
      const box = (dx, dy) => [cx + dx - nw / 2, cy + dy - nh / 2, cx + dx + nw / 2, cy + dy + nh / 2];
      const fits = r => r[0] >= 6 && r[2] <= w - 6 && r[1] >= top + 12 && r[3] <= h - 10 && !words.some(q => hit(r, q)) && !labels.some(l => hit(r, l.r)) && !wet(r);
      let r = null;
      for (const d of [0, 4, 8, 14, 20, 26]) { r = [[0, d], [d, 0], [-d, 0], [0, -d]].map(q => box(...q)).find(fits); if (r) break; }
      if (!r) { el.remove(); continue; }
      let bend = 0, best = 1e9; pts.forEach(([x, y], i) => { const q = Math.hypot(x - cx, y - cy); if (q < best) { best = q; bend = i; } });
      labels.push({ el, r, cx, cy, off: [r[0] - cx, r[1] - cy], size: [nw, nh], at: bend / (pts.length - 1) });
    }
  }

  // where the streets begin to show, and where they are full: beside the text, then past the left edge once the text has gone
  const dim = (from, to) => { const x0 = text.offsetLeft, cw = w - 2 * x0; return mix(x0 + cw * from, cw * to - 1, clamp((near.p - .52) / .22)); };

  /* streets, as close as the map is now */
  function drawStreets(c) {
    const m = k * s / 1000;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height);
    c.setTransform(dpr * m, 0, 0, dpr * m, dpr * (fx + k * (ox - fx)), dpr * (fy + k * (oy - fy)));
    c.strokeStyle = getComputedStyle(canvas).color; c.lineJoin = 'round';
    streets.forEach((d, i) => { c.lineWidth = (i ? 1 + (k - 1) * .2 : 1.8 + (k - 1) * .45) / m; c.stroke(d); });
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    labels.forEach(({ r, hid }) => hid || c.clearRect(r[0] - 6, r[1] - 3, r[2] - r[0] + 12, r[3] - r[1] + 6));
    if (scrollY < 64) signs.forEach(([l, r, y]) => c.clearRect(l - 8, y - 13, r - l + 16, 26)); // later the header has its own ground
    // fades out towards the text; once the text has gone the city takes the whole width
    const x0 = text.offsetLeft;
    const g = wide ? c.createLinearGradient(dim(.32, -.4), 0, dim(.55, 0), 0) : c.createLinearGradient(0, text.offsetTop - 12, 0, text.offsetTop - 90);
    g.addColorStop(0, '#0000'); g.addColorStop(1, '#000');
    c.globalCompositeOperation = 'destination-in'; c.fillStyle = g; c.fillRect(0, 0, w, h);
    if (wide) { const e = c.createLinearGradient(0, h, 0, h - 90); e.addColorStop(0, '#0000'); e.addColorStop(1, '#000'); c.fillStyle = e; c.fillRect(0, 0, w, h); } // no hard edge at the bottom
    c.globalCompositeOperation = 'source-over';
  }
  /* opening: the streets are uncovered by a widening stroke along the river */
  function paint() {
    if (intro.spread >= 1) { net.width = net.height = 0; return drawStreets(ctx); }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (intro.spread <= 0) return;
    if (net.width !== canvas.width || net.height !== canvas.height || net.k !== k) { net.width = canvas.width; net.height = canvas.height; net.k = k; drawStreets(net.getContext('2d')); }
    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * fx * (1 - k), dpr * fy * (1 - k)); ctx.lineCap = ctx.lineJoin = 'round';
    const reach = 2 * Math.max(w * .8, h) * intro.spread ** 2, n = pts.length - 1;
    for (let j = 0; j < 6; j++) { // the longer the river has been there, the further the city has spread
      const end = Math.floor(n * (intro.draw - j * .09)); if (end < 1) break;
      ctx.beginPath(); pts.slice(0, end + 1).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.lineWidth = 30 + (reach * (j + 1)) / 6; ctx.stroke();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-in'; ctx.drawImage(net, 0, 0); ctx.globalCompositeOperation = 'source-over';
  }

  function drawRiver(q) {
    let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
    for (let i = 1; i < q.length - 1; i++) d += `Q${q[i][0].toFixed(1)} ${q[i][1].toFixed(1)} ${((q[i][0] + q[i + 1][0]) / 2).toFixed(1)} ${((q[i][1] + q[i + 1][1]) / 2).toFixed(1)}`;
    river.setAttribute('d', d + `L${q.at(-1).map(v => v.toFixed(1)).join(' ')}`);
  }
  function reveal() {
    river.style.strokeDasharray = intro.draw < 1 ? '1 1' : 'none'; river.style.strokeDashoffset = 1 - intro.draw * share;
    labels.forEach(l => l.el.classList.toggle('on', !l.hid && (intro.draw >= 1 || intro.draw > l.at + .02)));
  }

  /* everything on the map at the distance near.p: 0 the whole city, 1 the old centre */
  function view() {
    k = zoom ** near.p;
    river.setAttribute('transform', `matrix(${k} 0 0 ${k} ${fx * (1 - k)} ${fy * (1 - k)})`); river.style.strokeWidth = 4 + (k - 1) * .9;
    const up = wide ? Math.min(scrollY, hero.offsetHeight - h) : 0; // the text moves over the map only where the map stays
    for (const l of labels) { // names keep their size and go where their district goes
      const x = fx + k * (l.cx - fx) + l.off[0], y = fy + k * (l.cy - fy) + l.off[1];
      l.r = [x, y, x + l.size[0], y + l.size[1]]; l.el.style.transform = `translate(${x}px, ${y}px)`;
      l.hid = near.p > 0 && (x < Math.max(6, wide ? dim(.32, -.4) + 24 : 0) || l.r[2] > w - 6 || words.some(q => x < q[2] + 20 && l.r[2] > q[0] && y < q[3] - up + 10 && l.r[3] > q[1] - up - 10));
    }
    paint(); reveal();
    map.style.opacity = wide ? clamp((1 - near.p) / .24) : 1;
    if (wide && !calm.matches) wash.style.opacity = map.style.opacity;
  }

  /* scroll */
  function scrolled(instant) {
    const y = scrollY, still = calm.matches;
    cover();
    if (!wide || still) wash.style.opacity = clamp(1 - y / (h * .8)); // the ground leaves with the page
    const p = still ? 0 : clamp(y / run());
    if (instant === true || still) { gsap.killTweensOf(near); near.p = p; view(); }
    else if (p !== near.p) gsap.to(near, { p, duration: wide ? .35 : .15, ease: 'power2.out', overwrite: true, onUpdate: view });
  }
  function cover() { plate.style.opacity = clamp((scrollY - 4) / 60); }

  function open() {
    opened = true; setTimeout(() => credit.classList.add('gone'), 6000);
    if (calm.matches || scrollY > 40 || document.hidden) return finish();
    titles.open();
    gsap.to(intro, { draw: 1, duration: 1.9, ease: 'power2.inOut', onUpdate: reveal });
    gsap.to(intro, { spread: 1, duration: 2.5, ease: 'none', onUpdate: paint });
  }
  function finish() { gsap.killTweensOf(intro); intro.draw = intro.spread = 1; paint(); reveal(); titles.finish(); }

  intro.draw = intro.spread = 0; cover();
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => { titles.start(); layout(); scrolled(true); open(); }); // nothing is measured before the real letters are here
  addEventListener('scroll', () => { opened ? scrolled() : cover(); }, { passive: true });
  const again = () => { if (!opened) return; layout(); scrolled(true); finish(); };
  let size = '';
  new ResizeObserver(() => { const now = stage.offsetWidth + 'x' + stage.offsetHeight, first = !size; if (now === size) return; size = now; if (!first) again(); }).observe(stage);
  big.addEventListener('change', again);
  document.addEventListener('velar:lang', () => { again(); titles.again(); });
  document.addEventListener('velar:mode', () => { if (opened) { net.k = 0; paint(); } });
  calm.addEventListener('change', () => { if (opened) { finish(); scrolled(true); } });
})();
