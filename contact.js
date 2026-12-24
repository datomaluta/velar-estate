/* ---------- contact ----------
   The business card is laid down on the page: it comes in from below a little turned and comes to rest straight.
   Then the number arrives in the groups people say it in (+995, 568, 91, 91, 35), and the ways to reach us are ruled one after another. */
(() => {
  const card = $('.vcard'), num = $('.num'), rows = $$('.ways li');
  if (calm.matches) return;
  const once = (el, margin, f) => new IntersectionObserver((all, me) => { if (all.some(e => e.isIntersecting)) { me.disconnect(); f(); } }, { rootMargin: `0px 0px ${margin} 0px` }).observe(el);
  card.classList.add('waiting'); rows.forEach(r => r.classList.add('waiting'));

  const beside = matchMedia('(min-width: 900px)').matches;
  let laid = 0;
  once(card, '-22%', () => {
    laid = gsap.globalTimeline.time();
    if (beside) rule(.6);
    card.classList.remove('waiting');
    gsap.timeline()
      .fromTo(card, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'none', clearProps: 'opacity' }, 0)
      .fromTo(card, { y: 120, rotation: -5 }, { y: 0, rotation: 0, duration: 1.15, ease: 'power3.out', clearProps: 'transform' }, 0)
      .fromTo($$('.logo, small', card), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none', stagger: .12, clearProps: 'opacity' }, .45)
      .fromTo($('.where', card), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none', clearProps: 'opacity' }, 1.5); // after the number, in reading order
    $$('span', num).forEach((g, i) => gsap.fromTo(g, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out', delay: .75 + [0, .2, .42, .56, .7][i], clearProps: 'all' }));
  });
  // beside the card the rows are ruled after it. On phones they are whole buttons under it: each opens out of its icon when they are reached, like the field of the first screen
  function rule(at) {
    rows.forEach((r, i) => gsap.timeline({ delay: at + i * .13, onStart: () => r.classList.remove('waiting') })
      .fromTo(r, { '--ruled': 0 }, { '--ruled': 1, duration: .8, ease: 'power3.inOut', clearProps: '--ruled' }, 0)
      .fromTo(r.firstElementChild, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'none', clearProps: 'opacity' }, .15));
  }
  if (!beside) once($('.ways'), '-14%', () => rows.forEach((r, i) => {
    const at = Math.max(0, .6 - (laid && gsap.globalTimeline.time() - laid)); // both on screen at once (from the menu): the card lands first. The browser may report the buttons before the card, then laid is still 0
    const a = r.firstElementChild, w = a.offsetWidth - 60;
    gsap.timeline({ delay: at + i * .14, onStart: () => r.classList.remove('waiting') })
      .fromTo(a, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'none', clearProps: 'opacity' }, 0)
      .fromTo(a, { clipPath: `inset(0px ${w}px 0px 0px round 30px)` }, { clipPath: 'inset(0px 0px 0px 0px round 30px)', duration: .75, ease: 'power3.inOut', clearProps: 'clipPath' }, .05);
  }));
})();
