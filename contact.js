/* ---------- contact ----------
   The business card is laid down on the page: it comes in from below a little turned and comes to rest straight.
   Then the number arrives in the groups people say it in (+995, 500, 09, 06, 59), and the ways to reach us are ruled one after another. */
(() => {
  const card = $('.vcard'), num = $('.num'), rows = $$('.ways li');
  if (calm.matches) return;
  const once = (el, margin, f) => new IntersectionObserver((all, me) => { if (all.some(e => e.isIntersecting)) { me.disconnect(); f(); } }, { rootMargin: `0px 0px ${margin} 0px` }).observe(el);
  card.classList.add('waiting'); rows.forEach(r => r.classList.add('waiting'));

  const beside = matchMedia('(min-width: 900px)').matches;
  once(card, '-22%', () => {
    if (beside) rule(.6);
    card.classList.remove('waiting');
    gsap.timeline()
      .fromTo(card, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'none', clearProps: 'opacity' }, 0)
      .fromTo(card, { y: 120, rotation: -5 }, { y: 0, rotation: 0, duration: 1.15, ease: 'power3.out', clearProps: 'transform' }, 0)
      .fromTo($$('.logo, small', card), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none', stagger: .12, clearProps: 'opacity' }, .45);
    $$('span', num).forEach((g, i) => gsap.fromTo(g, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out', delay: .75 + [0, .2, .42, .56, .7][i], clearProps: 'all' }));
  });
  // beside the card the rows follow it, under it (phones) they come when they are reached
  function rule(at) {
    rows.forEach((r, i) => gsap.timeline({ delay: at + i * .13, onStart: () => r.classList.remove('waiting') })
      .fromTo(r, { '--ruled': 0 }, { '--ruled': 1, duration: .8, ease: 'power3.inOut', clearProps: '--ruled' }, 0)
      .fromTo(r.firstElementChild, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'none', clearProps: 'opacity' }, .15));
  }
  if (!beside) once($('.ways'), '-8%', () => rule(0));
})();
