/* ---------- first screen: the Mtkvari ----------
   Opening: the river runs down from the top of the screen, seen through the glass of the header, streets spread from it, each district is named as the river passes.
   Scroll: the map goes slowly pale. On wide screens it stays where it is meanwhile. On phones it lies under the text, leaves with the page and goes pale only when it reaches the header. */
(() => {
  const hero = $('#top'), stage = $('.stage'), text = $('.hero-text'), h1 = $('h1', hero);
  const canvas = $('.streets'), ctx = canvas.getContext('2d'), river = $('.river path'), names = $('.names'), map = $('.map'), wash = $('.wash');
  const NAMES = {
    ka: { vake: 'ვაკე', saburtalo: 'საბურთალო', didube: 'დიდუბე', vera: 'ვერა', chughureti: 'ჩუღურეთი', mtatsminda: 'მთაწმინდა', sololaki: 'სოლოლაკი', avlabari: 'ავლაბარი', ortachala: 'ორთაჭალა', isani: 'ისანი' },
    en: { vake: 'Vake', saburtalo: 'Saburtalo', didube: 'Didube', vera: 'Vera', chughureti: 'Chughureti', mtatsminda: 'Mtatsminda', sololaki: 'Sololaki', avlabari: 'Avlabari', ortachala: 'Ortachala', isani: 'Isani' },
    ru: { vake: 'Ваке', saburtalo: 'Сабуртало', didube: 'Дидубе', vera: 'Вера', chughureti: 'Чугурети', mtatsminda: 'Мтацминда', sololaki: 'Сололаки', avlabari: 'Авлабари', ortachala: 'Ортачала', isani: 'Исани' }
  };
  const net = document.createElement('canvas'), streets = STREETS.map(d => new Path2D(d));
  const intro = { draw: 1, spread: 1 };
  const big = matchMedia('(min-width: 900px)'); // the same line the stylesheet draws
  const clamp = gsap.utils.clamp(0, 1);
  let w, h, top, wide, s, ox, oy, pts = [], labels = [], words = [], shore = 0, dpr = 1, opened = false;

  function layout() {
    w = hero.clientWidth; h = stage.offsetHeight; top = head.offsetHeight; wide = big.matches;
    if (wide) { // the map keeps clear of the headline and fits between the header and the bottom edge
      const edge = w - Math.max(0, text.offsetLeft - 56); // on large screens the map stays with the text, only the streets run on
      s = Math.max(40, Math.min((h - top - 100) / 5.98, (edge - 69 - text.offsetLeft - h1.offsetWidth) / 6.45));
      ox = edge - 3.43 * s;
      const gap = text.offsetLeft + h1.offsetWidth + 40 - (ox - 4.02 * s - 50); // Saburtalo, the name nearest the headline, needs air
      ox += Math.min(Math.max(0, gap), Math.max(0, text.offsetLeft - 56));
      const right = text.offsetLeft + Math.max(...[...text.children].map(e => e.offsetWidth)); // the names stand in the middle of the room between the text and the edge of the screen
      ox = Math.max(ox, Math.min((right + w) / 2 + .589 * s, w - 2.834 * s - 70)); oy = (top + h) / 2 + 6 - .15 * s;
    } else { // the map fills the screen: the river goes from the header, behind the text, to the bottom right corner
      shore = text.offsetTop + text.offsetHeight;
      s = Math.min((h - top) / 14.2, (w - 10) / 6.9);
      ox = w - 3.3 * s; oy = h - 4.4 * s;
    }
    hero.style.setProperty('--shore', shore + 'px');
    const all = RIVER.map(([x, y]) => [ox + x * s, oy + y * s]);
    const a = Math.max(0, all.findIndex(q => q[1] > -40) - 1), b = all.findIndex(q => q[0] > w + 30);
    pts = all.slice(a, b < 0 ? undefined : b + 1);
    placeNames(); drawNet(); drawRiver(); flow.set(pts, wide ? 11 : 9, w, h); paint(); reveal();
  }

  /* names: moved off the river if they touch it, left out if there is no room */
  /* a name stands inside its district, not always in the middle of it: Didube is by Tsereteli avenue, nearer to Chughureti (map.js);
     on phones the names at the sides are kept 12px from the edge of the screen, over the part of the district that is on it */
  const PHONE = { saburtalo: [-4.012, -1.12], vake: [-3.02, .079], avlabari: [1.9, 1.85], ortachala: [2.3, 3.5], isani: [2.834, 2.432] };
  function placeNames() {
    lights.off(true); names.replaceChildren(); labels = [];
    words = [...text.children].map(e => [text.offsetLeft + e.offsetLeft - 10, text.offsetTop + e.offsetTop - 14, text.offsetLeft + e.offsetLeft + e.offsetWidth + 24, text.offsetTop + e.offsetTop + e.offsetHeight + 8]);
    const hit = (r, q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1];
    const wet = r => pts.some(([x, y]) => x > r[0] - 9 && x < r[2] + 9 && y > r[1] - 8 && y < r[3] + 8);
    for (const id of ['vake', 'didube', 'mtatsminda', 'avlabari', 'saburtalo', 'vera', 'chughureti', 'sololaki', 'ortachala', 'isani']) {
      const el = document.createElement('span'), word = NAMES[lang][id];
      el.textContent = lang === 'ka' ? mtav(word) : word; names.append(el);
      const nw = el.offsetWidth, nh = el.offsetHeight;
      const [px, py] = !wide && PHONE[id] || PLACES[id], cy = oy + py * s;
      const cx = !wide && PHONE[id] ? Math.min(Math.max(ox + px * s, 12 + nw / 2), w - 12 - nw / 2) : ox + px * s;
      const box = (dx, dy) => [cx + dx - nw / 2, cy + dy - nh / 2, cx + dx + nw / 2, cy + dy + nh / 2];
      const fits = r => r[0] >= 6 && r[2] <= w - 6 && r[1] >= (wide ? top + 12 : shore + 44) && r[3] <= h - 10 && !words.some(q => hit(r, q)) && !labels.some(l => hit(r, l.r)) && !wet(r);
      let r = null;
      for (const d of [0, 4, 8, 14, 20, 26]) { r = [[0, d], [d, 0], [-d, 0], [0, -d]].map(q => box(...q)).find(fits); if (r) break; }
      if (!r) { el.remove(); continue; }
      el.style.left = r[0] + 'px'; el.style.top = r[1] + 'px';
      let near = 0, best = 1e9; pts.forEach(([x, y], i) => { const q = Math.hypot(x - cx, y - cy); if (q < best) { best = q; near = i; } });
      labels.push({ el, r, at: near / (pts.length - 1) });
    }
  }

  /* streets: drawn once, then uncovered by a widening stroke along the river */
  function drawNet() {
    dpr = Math.min(2, devicePixelRatio || 1);
    for (const c of [canvas, net]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const c = net.getContext('2d'), k = s / 100;
    c.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy);
    c.strokeStyle = getComputedStyle(canvas).color; c.lineJoin = 'round';
    streets.forEach((p, i) => { c.lineWidth = (i ? 1 : 1.8) / k; c.stroke(p); });
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    labels.forEach(({ r }) => c.clearRect(r[0] - 6, r[1] - 3, r[2] - r[0] + 12, r[3] - r[1] + 6));
    // fades out towards the text
    const x0 = text.offsetLeft, cw = w - 2 * x0;
    c.globalCompositeOperation = 'destination-in';
    if (wide) { const g = c.createLinearGradient(x0 + cw * .32, 0, x0 + cw * .55, 0); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h); } // on phones the veil of the stylesheet does it
    { const e = c.createLinearGradient(0, h, 0, h - 70); e.addColorStop(0, '#0000'); e.addColorStop(1, '#000'); c.fillStyle = e; c.fillRect(0, 0, w, h); } // no hard edge when the page scrolls
    c.globalCompositeOperation = 'source-over';
  }
  function paint() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (intro.spread <= 0) return;
    if (intro.spread < 1) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
      const reach = 2 * Math.max(w * .8, h) * intro.spread ** 2, n = pts.length - 1;
      for (let k = 0; k < 6; k++) { // the longer the river has been there, the further the city has spread
        const end = Math.floor(n * (intro.draw - k * .09)); if (end < 1) break;
        ctx.beginPath(); pts.slice(0, end + 1).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
        ctx.lineWidth = 30 + (reach * (k + 1)) / 6; ctx.stroke();
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-in';
    }
    ctx.drawImage(net, 0, 0); ctx.globalCompositeOperation = 'source-over';
  }

  function drawRiver() {
    const q = pts;
    let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
    for (let i = 1; i < q.length - 1; i++) d += `Q${q[i][0].toFixed(1)} ${q[i][1].toFixed(1)} ${((q[i][0] + q[i + 1][0]) / 2).toFixed(1)} ${((q[i][1] + q[i + 1][1]) / 2).toFixed(1)}`;
    river.setAttribute('d', d + `L${q.at(-1).map(v => v.toFixed(1)).join(' ')}`);
  }
  function reveal() {
    river.style.strokeDasharray = intro.draw < 1 ? '1 1' : 'none'; river.style.strokeDashoffset = 1 - intro.draw; flow.show(intro.draw);
    const up = wide && !calm.matches ? scrollY : 0; // the text goes up past the map, and a name steps aside for it
    labels.forEach(({ el, r, at }) => el.classList.toggle('on', (intro.draw >= 1 || intro.draw > at + .02) && !(up && words.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] - up + 24 && r[3] > q[1] - up - 24))));
  }

  /* scroll: the map goes pale while the text leaves; nothing on it moves or changes */
  function scrolled() {
    const t = clamp((scrollY - (wide ? 0 : shore - top)) / (h * .6)), pale = 1 - t * t * (3 - 2 * t);
    map.style.opacity = calm.matches ? 1 : pale; wash.style.opacity = pale; reveal(); flow.see(pale > .02 && scrollY < h); if (pale < .5 || scrollY > h) lights.off();
  }

  /* the mouse at a name lights the streets of the district (lights.js); only for a mouse, a touch screen has none of it */
  function lit(e, pad) {
    const b = map.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let best = pad, found = null;
    if (intro.spread >= 1 && !e.target.closest('.wa, .hero-text p, h1')) for (const l of labels) {
      const [x0, y0, x1, y1] = l.r, q = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
      if (q < best && l.el.classList.contains('on')) { best = q; found = l; }
    }
    lights.light(found, place());
    return found;
  }
  const place = () => ({ s, ox, oy, names: labels, bank, fade: (px, py) => clamp((h - py) / 70) * (wide ? clamp((px - text.offsetLeft - (w - 2 * text.offsetLeft) * .32) / ((w - 2 * text.offsetLeft) * .23)) : 1) });
  const bank = (x, y) => { // which side of the river
    let i = 0, best = 1e9; pts.forEach((q, j) => { const v = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (v < best) { best = v; i = j; } });
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) > 0;
  };
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { lights.point(e.clientX, e.clientY); lit(e, 14); } });
  hero.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') lights.off(); });

  function open() {
    opened = true;
    if (calm.matches || scrollY > 40 || document.hidden) return finish();
    titles.open();
    gsap.to(intro, { draw: 1, duration: 1.9, ease: 'power2.inOut', onUpdate: reveal });
    gsap.to(intro, { spread: 1, duration: 2.5, ease: 'none', onUpdate: paint });
  }
  function finish() { gsap.killTweensOf(intro); intro.draw = intro.spread = 1; paint(); reveal(); titles.finish(); }

  intro.draw = intro.spread = 0;
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => { titles.start(); layout(); scrolled(); if (matchMedia('(hover: hover)').matches) lights.warm(labels[0], place()); open(); }); // nothing is measured before the real letters are here
  addEventListener('scroll', () => { if (opened) scrolled(); }, { passive: true });
  const again = () => { if (!opened) return; layout(); scrolled(); finish(); };
  let size = '';
  new ResizeObserver(() => { const now = stage.offsetWidth + 'x' + stage.offsetHeight, first = !size; if (now === size) return; size = now; if (!first) again(); }).observe(stage);
  big.addEventListener('change', again);
  document.addEventListener('velar:lang', () => { again(); titles.again(); });
  document.addEventListener('velar:mode', () => { if (opened) { drawNet(); paint(); } });
  calm.addEventListener('change', () => { if (opened) { finish(); scrolled(); } });
})();
