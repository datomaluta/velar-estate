/* ---------- about ----------
   In reading order: the title (titles.js), the story, the small heading, then the cards. The main page shows the founders and a button, about.html everybody.
   The faces come first and at once: a card must never leave an empty place on the page while it is scrolled to (user), so it starts as soon as it shows.
   Under the mouse the photo comes closer and opens out downwards, the words make room for it
   and the other people step back (all in site.css). The photo does not follow the mouse and no text unfolds (user). */
(() => {
  const people = $$('.person'), story = $('.story'), see = $('.see'), own = !$('.hero'); // own: this is about.html

  // the story opens like the titles: soft as dusk, from its first line down (user chose it over lines that rise). A tall text on a phone takes a little longer
  function tell(wait) {
    story.classList.replace('waiting', 'dawning');
    gsap.fromTo(story, { '--seen': '-90%' }, { '--seen': '100%', delay: wait, duration: story.offsetHeight > 100 ? 1.45 : 1.2, ease: 'sine.inOut', onComplete() { story.classList.remove('dawning'); story.style.removeProperty('--seen'); } });
  }

  // the photo is there at once and settles, the card opens out below it, and the name is written
  function enter(card, at) {
    const rest = card.offsetHeight - $('.pic', card).offsetHeight, open = r => `inset(0px 0px ${r}px 0px round 22px)`;
    gsap.timeline({ delay: at, onStart: () => card.classList.remove('waiting'), onComplete: () => { card.dataset.in = ''; } })
      .fromTo(card, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'sine.out', clearProps: 'opacity' }, 0)
      .fromTo($('img', card), { scale: 1.08 }, { scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' }, 0)
      .fromTo(card, { clipPath: open(rest) }, { clipPath: open(0), duration: .9, ease: 'power3.inOut', clearProps: 'clipPath' }, .25)
      .fromTo($$('h4, p', card), { opacity: 0 }, { opacity: 1, duration: .45, ease: 'none', stagger: .1, clearProps: 'opacity' }, .7);
  }
  let watch = () => {};
  if (!calm.matches) {
    // each thing starts as soon as it is on screen, but never before the thing above it (user): title, story, small heading, cards
    const h2 = $('#about :is(h1, h2)'), h3 = $('#about h3'), now = () => performance.now() / 1000;
    let next = 0, told = false;
    story.classList.add('waiting');
    function begin() {
      const a = h2.getBoundingClientRect(), b = story.getBoundingClientRect(), above = a.bottom < 0; // above: come to from below, the title is already past
      if (told || !(above ? b.bottom > 0 && b.top < innerHeight : a.top < innerHeight * .98)) return;
      told = true; const wait = above ? 0 : .4; next = now() + wait + (story.offsetHeight > 100 ? .42 : .28); tell(wait);
    }
    const eye = new IntersectionObserver(all => (begin(), all).forEach(e => {
      if (!e.isIntersecting) return;
      eye.unobserve(e.target); if (e.target === story) return;
      if (e.target === h2) return titles.show(h2, 0);
      const at = Math.max(0, next - now()); next = now() + at + (e.target === h3 ? .28 : .1); // the small heading comes softly: the first face must not outrun it
      if (e.target === h3) titles.show(h3, at);
      else if (e.target === see) gsap.fromTo(see, { opacity: 0 }, { opacity: 1, duration: .6, delay: at + .3, ease: 'sine.out', clearProps: 'opacity', onStart: () => see.classList.remove('waiting') });
      else $('img', e.target).decode().catch(() => {}).then(() => enter(e.target, at)); // an empty card must not open
    }), { rootMargin: '0px 0px -2% 0px' });
    const later = see ? [...people, see] : people;
    later.forEach(x => x.classList.add('waiting'));
    watch = () => [h2, story, h3, ...later].forEach(x => eye.observe(x));
  }
  // on the main page hero.js wakes the titles; here nobody else does
  if (own) {
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => { titles.start(); root.classList.remove('intro'); watch(); });
    document.addEventListener('velar:lang', titles.again);
  } else watch();
  // screen readers get the ordinary letters, not Mtavruli
  const label = () => $$('#about h3, #about h4').forEach(h => h.setAttribute('aria-label', T[lang][h.dataset.t]));
  document.addEventListener('velar:lang', label); label();
})();
