/* ---------- about ----------
   In reading order: the title (titles.js), the story, the small heading, then the cards.
   Each card opens from its lower edge up, one after another, and the person settles into place in the photo; the words come last.
   Under the mouse the photo opens out to the edges of its card and comes a little closer, the signs turn over one after another
   and the other two people step back (mostly in site.css). The photo does not follow the mouse and no text unfolds (user). */
(() => {
  const people = $$('.person'), wide = matchMedia('(hover: hover) and (min-width: 900px)'), story = $('.story');
  $$('.nets a').forEach((a, i) => { a.style.setProperty('--i', i % 3); a.append($('svg', a).cloneNode(true)); }); // the second one waits below and comes up white

  // the story opens like the sentence of the first screen: soft as dusk, from its first line down (user chose it over lines that rise). A tall text on a phone takes a little longer
  function tell() {
    story.classList.replace('waiting', 'dawning');
    gsap.fromTo(story, { '--seen': '-90%' }, { '--seen': '100%', delay: .2, duration: story.offsetHeight > 100 ? 1.45 : 1.2, ease: 'sine.inOut', onComplete() { story.classList.remove('dawning'); story.style.removeProperty('--seen'); } });
  }

  function enter(card, at) {
    const img = $('img', card);
    gsap.timeline({ delay: at, onStart: () => card.classList.remove('waiting'), onComplete: () => card.dataset.in = '' })
      .fromTo(card, { clipPath: 'inset(100% 0% 0% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.15, ease: 'power3.inOut', clearProps: 'clipPath' }, 0)
      .fromTo(img, { scale: 1.22, yPercent: 7 }, { scale: 1, yPercent: 0, duration: 1.5, ease: 'power3.out' }, .2)
      .fromTo($$('h4, p, .nets', card), { opacity: 0 }, { opacity: 1, duration: .5, ease: 'none', stagger: .1, clearProps: 'opacity' }, .95);
  }
  if (!calm.matches) {
    let next = 0;
    story.classList.add('waiting');
    new IntersectionObserver((all, me) => all.forEach(e => { if (e.isIntersecting) { me.disconnect(); next = performance.now() / 1000 + 1; tell(); } }), { rootMargin: '0px 0px -14% 0px' }).observe(story);
    const eye = new IntersectionObserver(all => all.forEach(e => {
      if (!e.isIntersecting) return;
      eye.unobserve(e.target);
      const now = performance.now() / 1000, at = Math.max(0, next - now); next = now + at + .16;
      $('img', e.target).decode().catch(() => {}).then(() => enter(e.target, at)); // an empty card must not open
    }), { rootMargin: '0px 0px -18% 0px' });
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
