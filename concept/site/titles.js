/* ---------- titles ----------
   One rule for every title on the page: it comes out of the ground from its first line down, soft as the dusk of the phone menu.
   Tried on the first screen, then taken for all of them (user, 2026-12-24); before that the words came up one by one.
   Once for each title. No line under it (the user turned that down). */
const titles = (() => {
  const first = $('#top h1'), lead = $('.hero-text p'), button = $('.wa');
  const seen = new Set(), playing = new Map();
  let all = [], opening = null;

  const hide = el => { el.classList.add('dawning'); el.style.setProperty('--seen', '-90%'); };
  function rest(el) { playing.get(el)?.kill(); playing.delete(el); el.classList.remove('dawning'); el.style.removeProperty('--seen'); }
  function dawn(el, duration, delay = 0) {
    playing.get(el)?.kill(); hide(el);
    const t = gsap.fromTo(el, { '--seen': '-90%' }, { '--seen': '100%', duration, delay, ease: 'sine.inOut', onComplete: rest, onCompleteParams: [el] });
    playing.set(el, t); return t;
  }

  /* opening: the title and then the sentence, one after the other like one wave (site.css, .early: they start before the scripts are here); then the button opens out of its icon. The sentence must not be wiped sideways like the button (user) */
  function open() {
    root.classList.add('early'); root.classList.remove('intro');
    const a = button.getBoundingClientRect(), b = $('svg', button).getBoundingClientRect(), mid = b.left + b.width / 2 - a.left, r = a.height / 2;
    const shut = `inset(0px ${Math.max(0, a.width - mid - r)}px 0px ${Math.max(0, mid - r)}px round ${r}px)`;
    const gone = (first.getAnimations()[0]?.currentTime ?? 0) / 1000; // how far the title is
    opening = gsap.timeline({ onComplete: finish, delay: -Math.min(gone, .9) })
      .to({}, { duration: 1.6 }, 0) // the sentence ends at 1.55
      .fromTo(button, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none' }, .9)
      .fromTo(button, { clipPath: shut }, { clipPath: `inset(0px 0px 0px 0px round ${r}px)`, duration: .7, ease: 'power3.inOut' }, 1);
  }
  function finish() {
    root.classList.remove('intro', 'early'); opening?.kill(); opening = null;
    seen.add(first); rest(first); rest(lead); if (calm.matches) all.forEach(el => { seen.add(el); rest(el); });
    button.style.clipPath = button.style.opacity = '';
    document.dispatchEvent(new Event('velar:ready'));
  }
  // another language: the new words come quickly
  function again() {
    if (calm.matches) return;
    for (const el of all) { const y = el.getBoundingClientRect().top; if (seen.has(el) && y >= 0 && y <= innerHeight) dawn(el, .5); }
  }

  const show = (el, wait) => { if (!seen.has(el)) { seen.add(el); dawn(el, 1, wait); } };
  const eye = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { eye.unobserve(e.target); show(e.target); } }), { rootMargin: '0px 0px -16% 0px' });
  function start() {
    all = $$('h1[data-title], h2[data-title], #about h3[data-title]');
    all.forEach(el => {
      el.setAttribute('aria-label', T[lang][el.dataset.t].replace(/\n/g, ' ')); // screen readers get the ordinary letters, not Mtavruli
      if (el === first || seen.has(el) || calm.matches) return rest(el);
      hide(el); if (!('held' in el.dataset)) eye.observe(el); // data-held: another script says when (about.js)
    });
  }
  document.addEventListener('velar:lang', () => { if (all.length) start(); });
  return { start, open, finish, again, show, dawn };
})();
