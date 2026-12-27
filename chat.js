/* ---------- WhatsApp button ----------
   Looks like the bottom of a WhatsApp chat. Examples are typed into it and sent: the round mark goes down,
   the arrow flies off, the message leaves upwards. One quick round, then a new one now and then.
   It is one plain link: nothing can be typed, and nothing is passed on to WhatsApp (user, 2026-12-24). */
(() => {
  // the greeting, then what people write about (list by the user, 2026-12-27)
  const SAY = {
    ka: ['გამარჯობა', 'ბინის ყიდვა მინდა', 'ბინის გაქირავება მინდა', 'დაინტერესებული ვარ ინვესტირებით', 'ბინის გაყიდვა მინდა', 'კონსულტაციის გავლა მინდა თქვენთან'],
    en: ['Hello', "I'd like to buy a flat", "I'd like to rent out my flat", "I'm interested in investing", "I'd like to sell my flat", "I'd like to book a consultation"],
    ru: ['Здравствуйте', 'хочу купить квартиру', 'хочу сдать квартиру', 'интересуют инвестиции', 'хочу продать квартиру', 'хочу записаться на консультацию']
  };
  const link = $('.wa'), ghost = $('.ghost', link), shown = $('b', ghost), caret = $('i', ghost), button = $('.send', link), arrow = $('.fly', link);
  let i = 1, long = true, timer = 0, ready = false, count = 0, sending = null;

  const upper = s => lang === 'ka' ? s : s[0].toUpperCase() + s.slice(1); // Georgian has no capital at the start of a sentence
  const full = k => `${SAY[lang][0]}, ${SAY[lang][k]}`;
  const text = k => long ? full(k) : upper(SAY[lang][k]);
  const wait = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };

  // the greeting is shown where most of the examples fit with it
  function fit() {
    const was = shown.textContent, all = SAY[lang].slice(1);
    long = all.filter((_, k) => { shown.textContent = full(k + 1); return shown.offsetWidth + 6 <= ghost.clientWidth; }).length > all.length / 2;
    shown.textContent = was;
  }
  // a line longer than the field moves to the left under the cursor, as in a real one
  function put(s) {
    shown.textContent = s;
    const x = Math.min(0, ghost.clientWidth - 6 - shown.offsetWidth);
    gsap.set([shown, caret], { x }); ghost.classList.toggle('over', x < 0);
  }
  function rest() { clearTimeout(timer); sending?.kill(); sending = null; gsap.set(shown, { clearProps: 'all' }); put(text(i)); link.classList.remove('typing'); }
  function type(n) {
    const s = text(i); put(s.slice(0, n));
    if (n < s.length) return wait(() => type(n + 1), s[n] === ' ' ? 90 : 34 + (n * 7) % 5 * 9); // uneven, like a hand
    wait(() => { link.classList.remove('typing'); wait(send, count < 5 || ghost.classList.contains('over') ? 500 : 5500); }, 900); // a line that is cut never stays for long
  }
  // the arrow leaves through the right edge of the button and the next one comes in from the left
  function fly() {
    if (calm.matches) return;
    gsap.killTweensOf(arrow);
    gsap.timeline().to(arrow, { x: 38, duration: .26, ease: 'power2.in' }).set(arrow, { x: -38 }).to(arrow, { x: 0, duration: .42, ease: 'power3.out', clearProps: 'transform' }, '+=.1');
  }
  function send() {
    button.classList.add('press'); setTimeout(() => button.classList.remove('press'), 130);
    fly();
    sending = gsap.timeline({ onComplete: next }).to(shown, { y: -34, duration: .34, ease: 'power2.in' }, .1).to(shown, { opacity: 0, duration: .16, ease: 'none' }, .28);
  }
  function next() {
    sending = null; gsap.set(shown, { clearProps: 'all' }); put(''); link.classList.add('typing');
    i = i % (SAY[lang].length - 1) + 1; count++; wait(() => type(1), 420);
  }
  function start() {
    fit(); i = 1; count = 0;
    if (calm.matches) return rest();
    rest(); link.classList.add('typing'); put(''); wait(() => type(1), 250);
  }

  link.addEventListener('click', fly);
  new IntersectionObserver(([e]) => { if (!ready || calm.matches) return; rest(); if (e.isIntersecting) { wait(send, 1500); } }).observe(link);
  document.addEventListener('velar:ready', () => { if (!ready) { ready = true; start(); } });
  document.addEventListener('velar:lang', () => { if (ready) start(); });
  let w = 0;
  new ResizeObserver(() => { if (w && w !== link.offsetWidth && ready) { fit(); rest(); if (!calm.matches) wait(send, 2500); } w = link.offsetWidth; }).observe(link);
})();
