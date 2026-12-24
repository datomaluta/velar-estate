/* ---------- the page of the services ----------
   Wide screens: the list of names stays on the left, the services pass on the right, a green mark stands by the one being read.
   Phones: glass cards that fold, one open at a time. A card of the main page leads to its own service here (/ka/services/#legal). */
(() => {
  const list = $('.offer-list'), items = $$('.item', list), index = $('.index'), links = $$('a', index), here = $('.here', index), small = matchMedia('(max-width: 899px)');
  const asked = items.find(i => '#' + i.id === location.hash);

  /* on screen for the first time. Wide: the icon is drawn, the name and the sentence come like the titles, then each line is ticked off */
  function enter(item, at) {
    if (small.matches) return lines.enter(item, at);
    item.classList.replace('waiting', 'drawing');
    const ticks = $$('.in path', item), rows = $$('.in li', item);
    lines.icon(gsap.timeline({ delay: at, onComplete() { gsap.set([...ticks, ...rows, ...$$('.icon *', item)], { clearProps: 'all' }); item.classList.remove('drawing'); } }), item, 0)
      .fromTo(rows, { opacity: 0 }, { opacity: 1, duration: .4, ease: 'none', stagger: .09 }, .65)
      .fromTo(ticks, { strokeDasharray: '100 120', strokeDashoffset: 102 }, { strokeDashoffset: 0, duration: .38, ease: 'power2.inOut', stagger: .09 }, .75);
    titles.dawn($('h2', item), .9, at + .1); titles.dawn($('p', item), 1, at + .35);
  }

  /* wide: which service is being read */
  let now = null, held = null; // held: chosen in the list. It stays until the page is scrolled by hand, also when the last ones cannot come up to the top
  function mark(instant) {
    const link = links.find(a => a.hash === '#' + now?.id); if (!link || !index.offsetWidth) return;
    links.forEach(a => a === link ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    if (instant) here.style.transition = 'none';
    here.style.height = link.offsetHeight + 'px'; here.style.transform = `translateY(${link.offsetTop}px)`;
    if (instant) { here.offsetWidth; here.style.transition = ''; }
  }
  function track() {
    if (small.matches) return;
    const end = scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 2;
    const next = held || (end ? items.at(-1) : items.findLast(i => i.getBoundingClientRect().top <= innerHeight * .4) || items[0]);
    if (next !== now) { const first = !now; now = next; mark(first || calm.matches); }
  }
  index.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { held = items.find(i => '#' + i.id === a.hash); track(); } });
  ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, e => { if (!e.target.closest?.('.index')) held = null; }, { passive: true }));
  addEventListener('scroll', track, { passive: true });
  new ResizeObserver(() => mark(true)).observe(index);
  items.forEach(i => i.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !small.matches) lines.move(i); }));

  /* phones: one card open at a time */
  let open = null;
  const top = card => $('h2', card);
  function set(card, on) { card.classList.toggle('open', on); top(card).setAttribute('aria-expanded', on); }
  function toggle(card) {
    const was = open, closing = was === card;
    if (was) {
      // the open card above folds up, so this one will rise: if it would end under the header, the page goes with it
      const lost = !closing && items.indexOf(was) < items.indexOf(card) ? was.offsetHeight - card.offsetHeight : 0;
      const end = card.getBoundingClientRect().top - lost - head.offsetHeight - 12;
      if (end < 0) scrollBy({ top: end, behavior: calm.matches ? 'auto' : 'smooth' });
      set(was, false);
    }
    open = closing ? null : card;
    if (open) { set(card, true); lines.move(card, .22); }
  }
  function fit() {
    list.classList.add('still'); list.classList.toggle('fold', small.matches);
    items.forEach(card => {
      const h = top(card);
      if (small.matches) { h.setAttribute('role', 'button'); h.tabIndex = 0; set(card, card === open); }
      else ['role', 'tabindex', 'aria-expanded'].forEach(a => h.removeAttribute(a));
    });
    list.offsetWidth; list.classList.remove('still'); track(); mark(true);
  }
  list.addEventListener('click', e => { const card = e.target.closest('.item'); if (small.matches && card && (card !== open || e.target.closest('h2') || !getSelection().toString())) toggle(card); });
  list.addEventListener('keydown', e => { if (small.matches && e.target.matches('h2') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(e.target.closest('.item')); } });

  /* start */
  // screen readers get the ordinary letters, not Mtavruli
  const label = () => { items.forEach(i => top(i).setAttribute('aria-label', T[lang][i.id].replace('\n', ' '))); mark(true); };
  open = asked || items[0]; held = asked || null;
  small.addEventListener('change', fit); document.addEventListener('velar:lang', () => { label(); titles.again(); });
  fit(); label();
  const arrive = () => { if (asked && held === asked) asked.scrollIntoView({ behavior: 'instant' }); };
  arrive(); // the cards have folded since the browser went to the address
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => { arrive(); titles.start(); lines.watch(items, enter); if (!calm.matches && index.offsetWidth) titles.dawn(index, 1.1, .25); root.classList.remove('intro'); });
})();
