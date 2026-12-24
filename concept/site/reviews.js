/* ---------- reviews ----------
   The title, the score, then the cards. The stars light up one after another, as they are given.
   The row goes on by one card every few seconds and never ends: the cards stand in it three times, and at rest it steps back unseen into the middle set.
   It is an ordinary scrolling row, so a finger, a trackpad and the keyboard move it too. It waits under the mouse, under a finger, with the keyboard in it, off the screen and in a hidden tab. */
(() => {
  const row = $('.voices'), rate = $('.rate'), own = $$('.voice', row), n = own.length;
  const copy = () => own.map(v => { const c = v.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; });
  row.prepend(...copy()); row.append(...copy());
  const all = [...row.children];
  const step = () => all[1].getBoundingClientRect().left - all[0].getBoundingClientRect().left;
  const at = () => Math.round(row.scrollLeft / step());
  let index = n, tween = null, timer = 0, rest = 0, held = false, seen = false, inside = false;

  const place = i => { index = i; row.scrollLeft = i * step(); };
  const middle = () => { const i = at(); place(n + (i % n + n) % n); }; // the same cards stand there, nothing is seen to change
  function to(i) {
    tween?.kill(); index = i;
    if (calm.matches) return place(i), middle();
    row.classList.add('going');
    tween = gsap.to(row, { scrollLeft: i * step(), duration: .8, ease: 'power2.inOut', onComplete() { tween = null; middle(); row.classList.remove('going'); } });
  }
  function turn(by) {
    if (!tween) middle(); // pressed quickly, it goes on from where it is; near the end of the copies it steps back by a whole set
    else { tween.kill(); const s = index + by > 2 * n + 2 ? -n : index + by < 1 ? n : 0; row.scrollLeft += s * step(); index += s; }
    to(index + by);
  }
  const stay = () => matchMedia('(min-width: 900px)').matches ? 3500 : 5000; // one card at a time on phones: it needs longer to be read
  function wait(ms = stay()) { clearTimeout(timer); if (!calm.matches) timer = setTimeout(() => { if (seen && !inside && !held && !document.hidden && !row.matches(':focus-within, :focus-visible')) turn(1); wait(); }, ms); }

  // a finger takes the row over at any moment; when it has come to rest the row goes back to its own pace
  row.addEventListener('touchstart', () => { held = true; tween?.kill(); tween = null; }, { passive: true });
  const free = () => { held = false; settle(); wait(6000); };
  row.addEventListener('touchend', free); row.addEventListener('touchcancel', free);
  function settle() { clearTimeout(rest); rest = setTimeout(() => { if (held || tween) return; row.classList.contains('going') ? to(at()) : middle(); }, 160); }
  row.addEventListener('scroll', () => { if (!tween) settle(); }, { passive: true });
  row.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { tween?.kill(); tween = null; settle(); wait(6000); } }, { passive: true });
  row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') inside = true; });
  row.addEventListener('pointerleave', () => { if (inside) { inside = false; wait(1500); } });
  $('.prev', rate).addEventListener('click', () => { turn(-1); wait(6000); });
  $('.next', rate).addEventListener('click', () => { turn(1); wait(6000); });
  new ResizeObserver(() => { tween?.kill(); tween = null; row.classList.remove('going'); place(n + (index % n + n) % n); }).observe(row);
  new IntersectionObserver(l => { const was = seen; seen = l.at(-1).isIntersecting; if (seen && !was) wait(); }, { threshold: .5 }).observe(row);
  place(n);

  /* how it comes in. A card is there at once (no empty place while scrolling) and its words come softly from the first line down */
  if (calm.matches) return;
  const h2 = $('#reviews h2'), score = $('.score');
  const now = () => gsap.globalTimeline.time();
  let next = 0; // nothing starts before what stands above it
  [score, rate, ...all].forEach(x => x.classList.add('waiting'));
  const fade = (el, at) => gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: .45, delay: at, ease: 'sine.out', clearProps: 'opacity', onStart: () => el.classList.remove('waiting') });
  const play = new Map([
    [h2, () => { titles.show(h2, 0); return .25; }],
    [score, at => {
      fade(score, at);
      gsap.fromTo($$('.stars svg'), { opacity: .18, scale: .7 }, { opacity: 1, scale: 1, duration: .4, delay: at + .3, ease: 'power2.out', stagger: .09, clearProps: 'all' });
      return .2;
    }],
    [row, at => {
      // every card that shows, from the left edge of the screen on: the half card in the margin too, or it would stand there before the others (user)
      const shown = all.filter(v => { const b = v.getBoundingClientRect(), show = b.right > 0 && b.left < innerWidth; if (!show) v.classList.remove('waiting'); return show; });
      shown.forEach((v, i) => { fade(v, at + i * .14); titles.dawn($('p', v), 1.2, at + i * .14 + .1); });
      return .4;
    }],
    [rate, at => { fade(rate, at); return 0; }],
  ]);
  const order = [...play.keys()];
  const eye = new IntersectionObserver(list => list.filter(e => e.isIntersecting).sort((a, b) => order.indexOf(a.target) - order.indexOf(b.target)).forEach(e => {
    eye.unobserve(e.target);
    const at = Math.max(0, next - now()); next = now() + at + play.get(e.target)(at);
  }), { rootMargin: '0px 0px -2% 0px' });
  order.forEach(el => eye.observe(el));
})();
