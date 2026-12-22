/* ---------- first screen: the Mtkvari ----------
   Opening: the river runs down from the top of the screen, between the words of the header, streets spread from it, each district is named as the river passes.
   Scroll: the map goes slowly pale. On wide screens it stays where it is meanwhile, on phones it leaves with the page. */
(() => {
  const hero = $('#top'), stage = $('.stage'), text = $('.hero-text'), h1 = $('h1', hero);
  const canvas = $('.streets'), ctx = canvas.getContext('2d'), river = $('.river path'), names = $('.names'), map = $('.map'), wash = $('.wash'), plate = $('.plate');
  const NAMES = {
    ka: { vake: 'ვაკე', saburtalo: 'საბურთალო', didube: 'დიდუბე', vera: 'ვერა', chughureti: 'ჩუღურეთი', mtatsminda: 'მთაწმინდა', sololaki: 'სოლოლაკი', avlabari: 'ავლაბარი', ortachala: 'ორთაჭალა', isani: 'ისანი' },
    en: { vake: 'Vake', saburtalo: 'Saburtalo', didube: 'Didube', vera: 'Vera', chughureti: 'Chughureti', mtatsminda: 'Mtatsminda', sololaki: 'Sololaki', avlabari: 'Avlabari', ortachala: 'Ortachala', isani: 'Isani' },
    ru: { vake: 'Ваке', saburtalo: 'Сабуртало', didube: 'Дидубе', vera: 'Вера', chughureti: 'Чугурети', mtatsminda: 'Мтацминда', sololaki: 'Сололаки', avlabari: 'Авлабари', ortachala: 'Ортачала', isani: 'Исани' }
  };
  const net = document.createElement('canvas'), streets = STREETS.map(d => new Path2D(d));
  const intro = { draw: 1, spread: 1 };
  const big = matchMedia('(min-width: 900px)'); // the same line the stylesheet draws
  const clamp = gsap.utils.clamp(0, 1);
  let w, h, top, wide, s, ox, oy, pts = [], labels = [], words = [], dpr = 1, opened = false, menu = 0;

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
    // the river passes between the logo and the menu; where there is no way it comes out softly from under the header
    const signs = $$('.cell', strip).filter(c => c.offsetWidth).map(span), from = signs[0][1] + 24, to = signs[1][0] - 40;
    const bed = () => RIVER.filter(q => oy + q[1] * s > -4 && oy + q[1] * s < top + 6).map(q => ox + q[0] * s);
    if (wide) { const over = Math.max(...bed()) - to, room = ox - 4.02 * s - 50 - text.offsetLeft - h1.offsetWidth - 8; if (over > 0 && over < Math.max(100, room)) ox -= over; }
    const through = wide && Math.max(...bed()) <= to + 1 && Math.min(...bed()) >= from;
    river.closest('.river').classList.toggle('below', !through); menu = signs[1][0];
    const all = RIVER.map(([x, y]) => [ox + x * s, oy + y * s]);
    const a = Math.max(0, all.findIndex(q => q[1] > (through ? -6 : top * .55)) - 1), b = all.findIndex(q => q[0] > w + 30);
    pts = all.slice(a, b < 0 ? undefined : b + 1);
    placeNames(); drawNet(); drawRiver(); flow.set(pts, wide ? 11 : 9, w, h); paint(); reveal();
  }

  /* names: moved off the river if they touch it, left out if there is no room */
  function placeNames() {
    names.replaceChildren(); labels = [];
    words = [...text.children].map(e => [text.offsetLeft + e.offsetLeft - 10, text.offsetTop + e.offsetTop - 14, text.offsetLeft + e.offsetLeft + e.offsetWidth + 24, text.offsetTop + e.offsetTop + e.offsetHeight + 8]);
    const hit = (r, q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1];
    const wet = r => pts.some(([x, y]) => x > r[0] - 9 && x < r[2] + 9 && y > r[1] - 8 && y < r[3] + 8);
    for (const id of ['vake', 'didube', 'mtatsminda', 'avlabari', 'saburtalo', 'vera', 'chughureti', 'sololaki', 'ortachala', 'isani']) {
      const el = document.createElement('span'), word = NAMES[lang][id];
      el.textContent = lang === 'ka' ? mtav(word) : word; names.append(el);
      const nw = el.offsetWidth, nh = el.offsetHeight, cx = ox + PLACES[id][0] * s, cy = oy + PLACES[id][1] * s;
      const box = (dx, dy) => [cx + dx - nw / 2, cy + dy - nh / 2, cx + dx + nw / 2, cy + dy + nh / 2];
      const fits = r => r[0] >= 6 && r[2] <= w - 6 && r[1] >= top + 12 && r[3] <= h - 10 && !words.some(q => hit(r, q)) && !labels.some(l => hit(r, l.r)) && !wet(r);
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
    clearMenu(c);
    // fades out towards the text
    const x0 = text.offsetLeft, cw = w - 2 * x0;
    const g = wide ? c.createLinearGradient(x0 + cw * .32, 0, x0 + cw * .55, 0) : c.createLinearGradient(0, text.offsetTop - 12, 0, text.offsetTop - 90);
    g.addColorStop(0, '#0000'); g.addColorStop(1, '#000');
    c.globalCompositeOperation = 'destination-in'; c.fillStyle = g; c.fillRect(0, 0, w, h);
    if (wide) { const e = c.createLinearGradient(0, h, 0, h - 70); e.addColorStop(0, '#0000'); e.addColorStop(1, '#000'); c.fillStyle = e; c.fillRect(0, 0, w, h); } // no hard edge when the page scrolls
    c.globalCompositeOperation = 'source-over';
  }
  /* the words of the menu stand on clean ground: the streets melt away towards them, sideways and upwards */
  function clearMenu(c) {
    const m = document.createElement('canvas'), k = m.getContext('2d'); m.width = w; m.height = top + 72;
    const fade = (g, stops) => { stops.forEach(([at, a]) => g.addColorStop(at, `rgba(0,0,0,${a})`)); k.fillStyle = g; k.fillRect(0, 0, m.width, m.height); };
    fade(k.createLinearGradient(0, top * .7, 0, m.height), [[0, 1], [.3, .8], [.7, .2], [1, 0]]);
    k.globalCompositeOperation = 'destination-in';
    if (wide) fade(k.createLinearGradient(menu - 150, 0, menu - 10, 0), [[0, 0], [.3, .2], [.7, .8], [1, 1]]); // on phones the whole top is clean
    c.globalCompositeOperation = 'destination-out'; c.drawImage(m, 0, 0); c.globalCompositeOperation = 'source-over';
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
    cover();
    const t = clamp(scrollY / (h * .6)), pale = 1 - t * t * (3 - 2 * t);
    map.style.opacity = calm.matches ? 1 : pale; wash.style.opacity = pale; reveal(); flow.see(pale > .02 && scrollY < h);
  }

  // the header gets its ground only when something is about to pass under it: the headline on wide screens, the map itself on phones
  function cover() { const from = wide && words.length && !calm.matches ? Math.max(4, words[0][1] - top - 70) : 4; plate.style.opacity = clamp((scrollY - from) / 60); }

  function open() {
    opened = true;
    if (calm.matches || scrollY > 40 || document.hidden) return finish();
    titles.open();
    gsap.to(intro, { draw: 1, duration: 1.9, ease: 'power2.inOut', onUpdate: reveal });
    gsap.to(intro, { spread: 1, duration: 2.5, ease: 'none', onUpdate: paint });
  }
  function finish() { gsap.killTweensOf(intro); intro.draw = intro.spread = 1; paint(); reveal(); titles.finish(); }

  intro.draw = intro.spread = 0; cover();
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => { titles.start(); layout(); scrolled(); open(); }); // nothing is measured before the real letters are here
  addEventListener('scroll', () => { opened ? scrolled() : cover(); }, { passive: true });
  const again = () => { if (!opened) return; layout(); scrolled(); finish(); };
  let size = '';
  new ResizeObserver(() => { const now = stage.offsetWidth + 'x' + stage.offsetHeight, first = !size; if (now === size) return; size = now; if (!first) again(); }).observe(stage);
  big.addEventListener('change', again);
  document.addEventListener('velar:lang', () => { again(); titles.again(); });
  document.addEventListener('velar:mode', () => { if (opened) { drawNet(); paint(); } });
  calm.addEventListener('change', () => { if (opened) { finish(); scrolled(); } });
})();
