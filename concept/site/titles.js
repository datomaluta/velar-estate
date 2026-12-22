/* ---------- titles ----------
   One rule for every title on the page: at the edges of the screen it is drawn with hairlines, like the streets
   on the map, and it thickens letter by letter as it comes into the middle. Scrolling back undoes it. */
const titles = (() => {
  const THIN = 100, FULL = 800;
  const view = { y: scrollY };
  const clamp = gsap.utils.clamp(0, 1), smooth = t => t * t * (3 - 2 * t);
  const first = $('#top h1'), lead = $('.hero-text p'), button = $('.wa');
  let all = [], opening = null, bar = 0, tall = innerHeight;

  function split(el) {
    const plain = T[lang][el.dataset.t], lines = el.textContent.split('\n');
    el.setAttribute('aria-label', plain.replace(/\n/g, ' ')); el.replaceChildren();
    return { el, lines: lines.map(line => {
      const box = document.createElement('span'), rise = document.createElement('span');
      box.className = 'line'; box.ariaHidden = 'true'; box.append(rise); el.append(box);
      let word = null;
      const letters = [...line].map((c, i, a) => {
        if (c === ' ') { rise.append(' '); word = null; return null; }
        if (!word) { word = document.createElement('span'); word.className = 'word'; rise.append(word); }
        const s = document.createElement('i'); s.textContent = c; word.append(s);
        return { s, at: i / Math.max(1, a.length - 1), k: 1, w: 0 }; // at: place in the line, k: how far the opening has got
      }).filter(Boolean);
      return { box, rise, letters, top: 0 };
    }) };
  }
  // every letter gets the place it takes in full weight: thinning moves nothing and costs the browser no new layout
  function measure() { // all writing, then all reading: the browser lays the page out twice and no more
    const flat = all.flatMap(t => t.lines.flatMap(l => l.letters));
    all.forEach(t => { t.el.classList.remove('set'); t.size = 0; });
    flat.forEach(o => { o.s.style.fontWeight = o.s.style.width = ''; o.w = FULL; });
    all.forEach(t => { t.size = parseFloat(getComputedStyle(t.el).fontSize); });
    const wide = flat.map(o => o.s.getBoundingClientRect().width);
    all.forEach(t => t.lines.forEach(l => { l.top = l.box.getBoundingClientRect().top + scrollY; l.letters.forEach(o => { o.size = t.size; }); }));
    flat.forEach((o, i) => { o.s.style.width = (wide[i] / o.size).toFixed(4) + 'em'; });
    all.forEach(t => t.el.classList.add('set'));
    bar = head.offsetHeight; tall = innerHeight; paint();
  }
  function paint() {
    const H = tall, still = calm.matches; // asked once: inside the loop each question would cost a layout
    for (const { el, lines, size } of all) for (const l of lines) {
      const step = size < 50 ? 50 : 25; // every new weight costs the browser time; on small letters a coarser step cannot be seen
      const y = l.top - view.y; if (y < -300 || y > H + 300) continue;
      const out = (y + 12 - bar) / 105, come = el === first ? 9 : (H * .98 - y) / (H * .3);
      for (const o of l.letters) {
        const t = still ? 1 : Math.min(o.k, smooth(clamp(out * 1.3 - .3 * (1 - o.at))), smooth(clamp(come * 1.6 - .6 * o.at)));
        const w = Math.round((THIN + (FULL - THIN) * t) / step) * step;
        if (w !== o.w) { o.w = w; o.s.style.fontWeight = w; }
      }
    }
  }
  function scrolled() {
    if (calm.matches) return;
    gsap.to(view, { y: scrollY, duration: .25, ease: 'power2.out', overwrite: true, onUpdate: paint });
  }

  /* opening: lines come up as hairlines, the weight runs through them, the sentence is wiped in, the button opens out of its icon */
  function open() {
    root.classList.remove('intro');
    const { el, lines } = all.find(t => t.el === first), letters = lines.flatMap(l => l.letters);
    letters.forEach(o => { o.k = 0; }); paint(); el.classList.add('rising');
    const a = button.getBoundingClientRect(), b = $('svg', button).getBoundingClientRect(), mid = b.left + b.width / 2 - a.left, r = a.height / 2;
    const shut = `inset(0px ${Math.max(0, a.width - mid - r)}px 0px ${Math.max(0, mid - r)}px round ${r}px)`;
    opening = gsap.timeline({ onUpdate: paint, onComplete: finish });
    lines.forEach((l, i) => {
      const at = [0, .11, .26][i] ?? .4;
      opening.fromTo(l.rise, { yPercent: 125 }, { yPercent: 0, duration: .75, ease: 'power3.out' }, at);
      l.letters.forEach(o => opening.to(o, { k: 1, duration: .85, ease: 'sine.inOut' }, at + .3 + o.at * .5));
    });
    opening.fromTo(lead, { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% 0% -10% 0%)', duration: .9, ease: 'power2.inOut' }, .7)
      .fromTo(button, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none' }, .75)
      .fromTo(button, { clipPath: shut }, { clipPath: `inset(0px 0px 0px 0px round ${r}px)`, duration: .7, ease: 'power3.inOut' }, .85);
  }
  function finish() {
    root.classList.remove('intro'); opening?.kill(); opening = null;
    all.forEach(t => { gsap.killTweensOf(t.lines.flatMap(l => l.letters)); t.el.classList.remove('rising'); t.lines.forEach(l => { l.rise.style.transform = ''; l.letters.forEach(o => { o.k = 1; }); }); });
    lead.style.clipPath = button.style.clipPath = button.style.opacity = ''; paint();
    document.dispatchEvent(new Event('velar:ready'));
  }
  // another language: the new words thicken quickly in place
  function again() {
    if (calm.matches) return;
    for (const { lines } of all) for (const l of lines) {
      const y = l.top - scrollY; if (y < 0 || y > innerHeight) continue;
      l.letters.forEach(o => { o.k = .15; gsap.to(o, { k: 1, duration: .4, delay: o.at * .18, ease: 'power2.out', onUpdate: paint }); });
    }
    paint();
  }

  const start = () => { gsap.killTweensOf(all.flatMap(t => t.lines.flatMap(l => l.letters))); all = $$('h1[data-title], h2[data-title]').map(split); view.y = scrollY; measure(); };
  addEventListener('scroll', scrolled, { passive: true });
  document.addEventListener('velar:lang', () => { if (all.length) start(); });
  return { start, measure, open, finish, again };
})();
