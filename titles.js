/* ---------- titles ----------
   One rule for every title on the page: its words come up into place one after another, in reading order.
   Once for each title. No line under it (the user turned that down). */
const titles = (() => {
  const first = $('#top h1'), lead = $('.hero-text p'), button = $('.wa');
  const seen = new Set(), playing = new Map();
  let all = [], opening = null;

  function split(el) {
    const plain = T[lang][el.dataset.t], lines = el.textContent.split('\n');
    el.setAttribute('aria-label', plain.replace(/\n/g, ' ')); el.replaceChildren();
    return { el, lines: lines.map(line => {
      const box = document.createElement('span');
      box.className = 'line'; box.ariaHidden = 'true'; el.append(box);
      return line.split(' ').map((w, i) => {
        const mask = document.createElement('span'), up = document.createElement('span');
        mask.className = 'word'; up.textContent = w; mask.append(up); box.append(i ? ' ' : '', mask);
        return up;
      });
    }) };
  }
  const hide = t => { t.el.classList.add('rising'); gsap.set(t.lines.flat(), { yPercent: 125 }); };
  function rest(t) {
    playing.get(t.el)?.kill(); playing.delete(t.el); t.el.classList.remove('rising');
    t.lines.flat().forEach(w => { w.style.transform = ''; });
  }
  function play(t, wait = 0) {
    playing.get(t.el)?.kill(); hide(t);
    const tl = gsap.timeline({ delay: wait, onComplete: rest, onCompleteParams: [t] });
    t.lines.forEach((words, i) => tl.to(words, { yPercent: 0, duration: .9, ease: 'power3.out', stagger: .09 }, [0, .14, .25][i] ?? .34));
    playing.set(t.el, tl); return tl;
  }

  /* opening: the title, then the sentence comes out of the ground from its first line down, soft as the dusk of the phone menu, and the field opens out of its icon. Three things, three movements: the sentence must not be wiped sideways like the field (user) */
  function open() {
    root.classList.remove('intro');
    const a = button.getBoundingClientRect(), b = $('svg', button).getBoundingClientRect(), mid = b.left + b.width / 2 - a.left, r = a.height / 2;
    const shut = `inset(0px ${Math.max(0, a.width - mid - r)}px 0px ${Math.max(0, mid - r)}px round ${r}px)`;
    play(all.find(t => t.el === first)); lead.classList.add('dawning');
    opening = gsap.timeline({ onComplete: finish })
      .fromTo(lead, { '--seen': '-90%' }, { '--seen': '100%', duration: 1.1, ease: 'sine.inOut' }, .35)
      .fromTo(button, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none' }, .5)
      .fromTo(button, { clipPath: shut }, { clipPath: `inset(0px 0px 0px 0px round ${r}px)`, duration: .7, ease: 'power3.inOut' }, .6);
  }
  function finish() {
    root.classList.remove('intro'); opening?.kill(); opening = null;
    all.forEach(t => { if (t.el === first || calm.matches) { seen.add(t.el); rest(t); } });
    lead.classList.remove('dawning'); lead.style.removeProperty('--seen'); button.style.clipPath = button.style.opacity = '';
    document.dispatchEvent(new Event('velar:ready'));
  }
  // another language: the new words come up quickly
  function again() {
    if (calm.matches) return;
    for (const t of all) {
      const y = t.el.getBoundingClientRect().top; if (!seen.has(t.el) || y < 0 || y > innerHeight) continue;
      hide(t); playing.set(t.el, gsap.timeline({ onComplete: rest, onCompleteParams: [t] }).to(t.lines.flat(), { yPercent: 0, duration: .4, ease: 'power3.out', stagger: .03 }));
    }
  }

  const eye = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting || seen.has(e.target)) return;
    seen.add(e.target); eye.unobserve(e.target); play(all.find(t => t.el === e.target));
  }), { rootMargin: '0px 0px -16% 0px' });
  function start() {
    playing.forEach(tl => tl.kill()); playing.clear();
    all = $$('h1[data-title], h2[data-title], #about h3[data-title]').map(split);
    all.forEach(t => { t.el.classList.remove('rising'); if (t.el === first || seen.has(t.el) || calm.matches) return; hide(t); if (!('held' in t.el.dataset)) eye.observe(t.el); }); // data-held: another script says when (about.js)
  }
  document.addEventListener('velar:lang', () => { if (all.length) start(); });
  const show = (el, wait) => { if (!seen.has(el)) { seen.add(el); play(all.find(t => t.el === el), wait); } };
  return { start, open, finish, again, show };
})();
