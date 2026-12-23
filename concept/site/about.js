/* ---------- about ----------
   In reading order: the title (titles.js), the story, the small heading, then the cards.
   The faces come first and at once: a card must never leave an empty place on the page while it is scrolled to (user), so it starts as soon as it shows and waits for nothing but its neighbour.
   Under the mouse the photo opens out to the edges of its card and comes a little closer
   and the other two people step back (mostly in site.css). The photo does not follow the mouse and no text unfolds (user). */
(() => {
  const people = $$('.person'), wide = matchMedia('(hover: hover) and (min-width: 900px)'), story = $('.story');

  // the story opens like the sentence of the first screen: soft as dusk, from its first line down (user chose it over lines that rise). A tall text on a phone takes a little longer
  function tell() {
    story.classList.replace('waiting', 'dawning');
    gsap.fromTo(story, { '--seen': '-90%' }, { '--seen': '100%', delay: .05, duration: story.offsetHeight > 100 ? 1.45 : 1.2, ease: 'sine.inOut', onComplete() { story.classList.remove('dawning'); story.style.removeProperty('--seen'); } });
  }

  // the hover played backwards: the photo is there at once over the whole width, then it draws back into its frame while the card opens out below it, and the name is written
  function enter(card, at) {
    const pic = $('.pic', card), edge = getComputedStyle(card).getPropertyValue('--in').trim(), below = card.offsetHeight - pic.offsetHeight - 1;
    pic.style.transition = 'none';
    gsap.timeline({ delay: at, onStart: () => card.classList.remove('waiting'), onComplete: () => { pic.style.transition = ''; card.dataset.in = ''; } })
      .fromTo(card, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'sine.out', clearProps: 'opacity' }, 0)
      .fromTo($('img', card), { scale: 1.1 }, { scale: 1, duration: 1.4, ease: 'power3.out' }, 0)
      .fromTo(pic, { clipPath: 'inset(0.6px 0.6px 0px 0.6px round 21px 21px 21px 21px)' }, { clipPath: `inset(${edge} ${edge} 0px ${edge} round 10px 10px 10px 10px)`, duration: .85, ease: 'power3.inOut', clearProps: 'clipPath' }, .35)
      .fromTo(card, { clipPath: `inset(0px 0px ${below}px 0px round 22px)` }, { clipPath: 'inset(0px 0px 0px 0px round 22px)', duration: .85, ease: 'power3.inOut', clearProps: 'clipPath' }, .35)
      .fromTo($$('h4, p', card), { opacity: 0 }, { opacity: 1, duration: .45, ease: 'none', stagger: .1, clearProps: 'opacity' }, .85);
  }
  if (!calm.matches) {
    let next = 0;
    story.classList.add('waiting');
    new IntersectionObserver((all, me) => all.forEach(e => { if (e.isIntersecting) { me.disconnect(); next = performance.now() / 1000 + .12; tell(); } }), { rootMargin: '0px 0px -5% 0px' }).observe(story);
    const eye = new IntersectionObserver(all => all.forEach(e => {
      if (!e.isIntersecting) return;
      eye.unobserve(e.target);
      const now = performance.now() / 1000, at = Math.max(0, next - now); next = now + at + .1;
      $('img', e.target).decode().catch(() => {}).then(() => enter(e.target, at)); // an empty card must not open
    }), { rootMargin: '0px 0px -2% 0px' });
    people.forEach(card => { card.classList.add('waiting'); eye.observe(card); });

    people.forEach(card => {
      const near = s => gsap.to($('img', card), { scale: s, duration: .8, ease: 'power3.out', overwrite: 'auto' });
      card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches && 'in' in card.dataset) near(1.05); });
      card.addEventListener('pointerleave', () => { if ('in' in card.dataset) near(1); });
    });
  }
  // screen readers get the ordinary letters, not Mtavruli
  const label = () => $$('#about h3, #about h4').forEach(h => h.setAttribute('aria-label', T[lang][h.dataset.t]));
  document.addEventListener('velar:lang', label); label();
})();
