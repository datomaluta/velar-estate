/* ---------- services ----------
   A card is made of lines, so it comes in as a line: its outline is drawn from the corner by the icon, both ways round, then the icon, the name and the text.
   Each card does it when it comes on screen itself. After that the green detail of a card moves
   when the mouse comes to it (wide screens) or when the card opens (phones): once, without jumps: it leaves from where it stands and ends where it began. */
(() => {
  const list = $('.cards'), cards = $$('.card', list), small = matchMedia('(max-width: 899px)');
  // every line counts as 100 long (pathLength), whatever its size. With a length of 1 the offset was rounded and the line appeared in one jump
  const hidden = { strokeDasharray: '100 120', strokeDashoffset: 102 };
  const moves = {
    sales: (t, q) => t.to(q('.do'), { rotation: 32, svgOrigin: '33 33', duration: .34, ease: 'power2.inOut' }).to(q('.do'), { rotation: 0, duration: .5, ease: 'power2.inOut' }, '+=.06'),
    renovation: (t, q) => t.fromTo(q('.go'), { strokeDasharray: '100 120', strokeDashoffset: 0 }, { strokeDashoffset: -102, duration: .28, ease: 'power1.in' }).to(q('.do'), { y: 5, duration: .24, ease: 'power2.inOut' }, 0).to(q('.do'), { y: 0, duration: .5, ease: 'power2.out' }).fromTo(q('.go'), hidden, { strokeDashoffset: 0, duration: .8, ease: 'sine.inOut', stagger: .1, immediateRender: false }, .32),
    management: (t, q) => t.to(q('.leaf'), { scale: .3, svgOrigin: i => i ? '48 42' : '48 50', duration: .28, ease: 'power2.inOut' }).to(q('.do'), { scaleY: .55, svgOrigin: '48 57', duration: .28, ease: 'power2.inOut' }, 0).to(q('.do'), { scaleY: 1, duration: .8, ease: 'power2.out' }, .3).to(q('.leaf'), { scale: 1, duration: .8, ease: 'power2.out', stagger: .14 }, .36),
    legal: (t, q) => t.fromTo(q('.do'), { strokeDasharray: '100 120', strokeDashoffset: 0 }, { strokeDashoffset: -102, duration: .32, ease: 'power1.in' }).fromTo(q('.do'), hidden, { strokeDashoffset: 0, duration: .95, ease: 'sine.inOut', immediateRender: false }, '+=.05'),
    residency: (t, q) => t.fromTo(q('.do path'), { strokeDasharray: '100 120', strokeDashoffset: 0 }, { strokeDashoffset: -102, duration: .36, ease: 'power1.in' }).to(q('.do circle'), { scale: 0, svgOrigin: '48 51', duration: .24, ease: 'power2.in' }, 0).fromTo(q('.do path'), hidden, { strokeDashoffset: 0, duration: .9, ease: 'sine.inOut', immediateRender: false }, .41).to(q('.do circle'), { scale: 1, duration: .32, ease: 'power2.out' }, 1.02),
    tax: (t, q) => t.to(q('.do'), { scaleX: .3, svgOrigin: '53 70', duration: .42, ease: 'power2.inOut' }).to(q('.do'), { scaleX: 1, duration: .5, ease: 'power2.inOut' }, '+=.22'),
    invest: (t, q) => t.to(q('.floor'), { scaleY: 0, transformOrigin: '50% 100%', duration: .28, ease: 'power2.in' }).to(q('.hook'), { y: -6, duration: .3, ease: 'power2.inOut' }, 0).to(q('.hook'), { y: 0, duration: .7, ease: 'power2.inOut' }, .34).to(q('.floor'), { scaleY: 1, duration: .75, ease: 'power2.inOut' }, .36)
  };
  const running = new Map();
  function move(card, at = 0) {
    if (calm.matches || card.matches('.waiting, .entering') || running.get(card)?.isActive()) return;
    const t = gsap.timeline({ delay: at }); moves[card.dataset.k](t, gsap.utils.selector(card)); running.set(card, t);
  }

  /* on screen for the first time */
  const NS = 'http://www.w3.org/2000/svg';
  function enter(card, at) {
    const frame = document.createElementNS(NS, 'svg'), rect = document.createElementNS(NS, 'rect');
    frame.setAttribute('class', 'frame'); frame.setAttribute('aria-hidden', 'true');
    for (const [k, v] of Object.entries({ pathLength: 100, width: '100%', height: '100%', rx: 17.5 })) rect.setAttribute(k, v);
    frame.append(rect); card.append(frame); card.style.setProperty('--at', at + 's'); card.classList.replace('waiting', 'entering');
    const lines = $$('.icon [pathLength]', card), white = lines.filter(l => !l.matches('.go')), green = lines.filter(l => l.matches('.go'));
    const name = $('h3 span', card), rest = [$('.more p', card), $('.chev', card)], floor = $('.floor', card), way = { v: 0 };
    const trace = () => { rect.style.strokeDasharray = way.v > 99.8 ? 'none' : `${way.v} ${100 - way.v}`; rect.style.strokeDashoffset = way.v / 2; };
    trace();
    const t = gsap.timeline({ delay: at, onComplete() {
      card.style.transition = 'none'; card.classList.remove('entering'); frame.remove(); // the real border takes over in the same frame
      gsap.set([name, ...rest, ...$$('.icon *', card)], { clearProps: 'all' }); card.offsetWidth; card.style.transition = '';
    } });
    t.to(way, { v: 100, duration: 1.05, ease: 'power2.inOut', onUpdate: trace }, 0)
      .fromTo(white, hidden, { strokeDashoffset: 0, duration: 1, ease: 'sine.inOut' }, .2)
      .fromTo(name, { yPercent: 110, clipPath: 'inset(-20% 0% 110% 0%)' }, { yPercent: 0, clipPath: 'inset(-20% 0% -20% 0%)', duration: .75, ease: 'power3.out' }, .4)
      .fromTo(rest, { opacity: 0 }, { opacity: 1, duration: .6, ease: 'none' }, .6)
      .fromTo(green, hidden, { strokeDashoffset: 0, duration: .65, ease: 'sine.inOut' }, .85);
    if (floor) t.fromTo(floor, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'none' }, .95);
  }
  if (!calm.matches) {
    let next = 0;
    const eye = new IntersectionObserver(all => all.forEach(e => {
      if (!e.isIntersecting) return;
      const now = performance.now() / 1000, at = Math.max(0, next - now); next = now + at + .11; // one after another, also when they arrive together
      eye.unobserve(e.target); enter(e.target, at);
    }), { rootMargin: '0px 0px -13% 0px' });
    cards.forEach(card => { card.classList.add('waiting'); eye.observe(card); });
  }
  cards.forEach(card => card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !small.matches) move(card); }));

  /* phones: one card open at a time */
  let open = null;
  const top = card => $('h3', card);
  function set(card, on) { card.classList.toggle('open', on); top(card).setAttribute('aria-expanded', on); }
  function toggle(card) {
    const was = open, closing = was === card;
    if (was) {
      // the open card above folds up, so this one will rise: if it would end under the header, the page goes with it
      const lost = !closing && cards.indexOf(was) < cards.indexOf(card) ? was.offsetHeight - card.offsetHeight : 0;
      const end = card.getBoundingClientRect().top - lost - head.offsetHeight - 12;
      if (end < 0) scrollBy({ top: end, behavior: calm.matches ? 'auto' : 'smooth' });
      set(was, false);
    }
    open = closing ? null : card;
    if (open) { set(card, true); move(card, .22); }
  }
  // screen readers get the ordinary letters, not Mtavruli
  function label() { cards.forEach(card => { top(card).setAttribute('aria-label', T[lang][card.dataset.k]); }); }
  function fit() {
    list.classList.add('still'); list.classList.toggle('fold', small.matches);
    cards.forEach(card => {
      const h = top(card);
      if (small.matches) { h.setAttribute('role', 'button'); h.tabIndex = 0; set(card, card === open); }
      else ['role', 'tabindex', 'aria-expanded'].forEach(a => h.removeAttribute(a));
    });
    list.offsetWidth; list.classList.remove('still');
  }
  list.addEventListener('click', e => { const card = e.target.closest('.card'); if (small.matches && card && (card !== open || e.target.closest('h3') || !getSelection().toString())) toggle(card); });
  list.addEventListener('keydown', e => { if (small.matches && e.target.matches('h3') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(e.target.closest('.card')); } });
  open = cards[0];
  small.addEventListener('change', fit); document.addEventListener('velar:lang', label);
  fit(); label();
})();
