/* ---------- contact ----------
   The business card is laid down on the page: it comes in from below a little turned and comes to rest straight.
   Then the number arrives in the groups people say it in (+995, 500, 09, 06, 59), and the ways to reach us are ruled one after another.
   With a mouse the number is copied, because a computer rarely calls; on a phone the same number calls. */
(() => {
  const card = $('.vcard'), num = $('.num'), rows = $$('.ways li'), copy = $('.copy button'), said = $('span', copy);
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');

  let timer;
  async function take() {
    try { await navigator.clipboard.writeText('+995500090659'); } catch { return; }
    say('copied'); clearTimeout(timer); timer = setTimeout(() => say('copy'), 2200);
  }
  function say(key) { said.dataset.t = key; said.textContent = T[lang][key]; copy.classList.toggle('done', key === 'copied'); }
  copy.addEventListener('click', take);
  num.addEventListener('click', e => { if (mouse.matches) { e.preventDefault(); take(); } });

  if (calm.matches) return;
  const once = (el, margin, f) => new IntersectionObserver((all, me) => { if (all.some(e => e.isIntersecting)) { me.disconnect(); f(); } }, { rootMargin: `0px 0px ${margin} 0px` }).observe(el);
  card.classList.add('waiting'); rows.forEach(r => r.classList.add('waiting'));

  let laid = 0;
  once(card, '-22%', () => {
    laid = performance.now();
    card.classList.remove('waiting');
    gsap.timeline()
      .fromTo(card, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'none', clearProps: 'opacity' }, 0)
      .fromTo(card, { y: 120, rotation: -5 }, { y: 0, rotation: 0, duration: 1.15, ease: 'power3.out', clearProps: 'transform' }, 0)
      .fromTo($$('.logo, small', card), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none', stagger: .12, clearProps: 'opacity' }, .45);
    $$('span', num).forEach((g, i) => gsap.fromTo(g, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out', delay: .75 + [0, .2, .42, .56, .7][i], clearProps: 'all' }));
  });
  // beside the card the rows wait for it, under it (phones) they come when they are reached
  once($('.ways'), '-8%', () => {
    const at = Math.max(0, .6 - (laid ? (performance.now() - laid) / 1000 : 0));
    rows.forEach((r, i) => gsap.timeline({ delay: at + i * .13, onStart: () => r.classList.remove('waiting') })
      .fromTo(r, { '--ruled': 0 }, { '--ruled': 1, duration: .8, ease: 'power3.inOut', clearProps: '--ruled' }, 0)
      .fromTo(r.firstElementChild, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'none', clearProps: 'opacity' }, .15));
  });
})();
