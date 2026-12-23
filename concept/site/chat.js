/* ---------- message field ----------
   Looks and works like the bottom of a WhatsApp chat. Examples are typed into it and sent: the button goes down,
   the arrow flies off, the message leaves upwards. One quick round, then a new one now and then. It stops for good as soon as somebody steps into the field.
   The arrow opens WhatsApp with the visitor's own words; from an empty field only with the greeting, because the example on show is not what they said. */
(() => {
  // the greeting, then plain sentences and ones with a district by turns; two about the same thing never follow each other
  const SAY = {
    ka: ['გამარჯობა', 'ბინის ყიდვა მინდა', 'ისანში ბინას ვყიდი', 'ბინის გაქირავება მინდა', 'ვაკეში ბინას ვეძებ', 'ინვესტიცია მაინტერესებს', 'ვერაზე ბინას ვაქირავებ', 'ბინის გაყიდვა მინდა', 'სად ჯობია ინვესტიცია?'],
    en: ['Hello', "I'd like to buy a flat", 'selling a flat in Isani', "I'd like to rent out my flat", 'looking for a flat in Vake', "I'm interested in investing", 'renting out a flat in Vera', "I'd like to sell my flat", 'where should I invest?'],
    ru: ['Здравствуйте', 'хочу купить квартиру', 'продаю квартиру в Исани', 'хочу сдать квартиру', 'ищу квартиру в Ваке', 'интересуют инвестиции', 'сдаю квартиру на Вере', 'хочу продать квартиру', 'куда лучше инвестировать?']
  };
  const form = $('.wa'), input = $('input', form), ghost = $('.ghost', form), shown = $('b', ghost), button = $('button', form), arrow = $('.fly', form);
  let i = 1, turn = [1], long = true, timer = 0, ready = false, stopped = false, count = 0, sending = null;

  const upper = s => lang === 'ka' ? s : s[0].toUpperCase() + s.slice(1); // Georgian has no capital at the start of a sentence
  const full = k => `${SAY[lang][0]}, ${SAY[lang][k]}`;
  const text = k => long ? full(k) : upper(SAY[lang][k]);
  const wait = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };

  // the greeting is shown only where every example fits with it; an example too long for a narrow phone is left out
  function fit() {
    const was = shown.textContent, all = SAY[lang].map((_, k) => k).slice(1);
    const fits = k => { shown.textContent = text(k); return shown.offsetWidth + 6 <= ghost.clientWidth; };
    long = true; long = all.every(fits);
    turn = all.filter(fits); if (!turn.length) turn = [1];
    if (!turn.includes(i)) i = turn[0];
    shown.textContent = was;
  }
  function rest() { clearTimeout(timer); sending?.kill(); sending = null; gsap.set(shown, { clearProps: 'all' }); shown.textContent = text(i); form.classList.remove('typing'); }
  function type(n) {
    const s = text(i); shown.textContent = s.slice(0, n);
    if (n < s.length) return wait(() => type(n + 1), s[n] === ' ' ? 90 : 34 + (n * 7) % 5 * 9); // uneven, like a hand
    wait(() => { form.classList.remove('typing'); wait(send, count < 4 ? 500 : 5500); }, 900);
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
    sending = null; shown.textContent = ''; gsap.set(shown, { clearProps: 'all' }); form.classList.add('typing');
    i = turn[(turn.indexOf(i) + 1) % turn.length]; count++; wait(() => type(1), 420);
  }
  function start() {
    fit(); i = turn[0]; count = 0;
    if (calm.matches || stopped) return rest();
    rest(); form.classList.add('typing'); shown.textContent = ''; wait(() => type(1), 250);
  }

  input.addEventListener('focus', () => { stopped = true; if (ready) rest(); });
  input.addEventListener('input', () => form.classList.toggle('own', !!input.value));
  form.addEventListener('submit', e => {
    e.preventDefault(); fly();
    const a = document.createElement('a'); // a real link: phones hand it straight to the app
    a.href = `${form.action}?text=${encodeURIComponent(input.value.trim() || SAY[lang][0])}`; a.target = '_blank'; a.rel = 'noopener'; a.click();
  });
  new IntersectionObserver(([e]) => { if (!ready || stopped || calm.matches) return; rest(); if (e.isIntersecting) { wait(send, 1500); } }).observe(form);
  document.addEventListener('velar:ready', () => { if (!ready) { ready = true; start(); } });
  document.addEventListener('velar:lang', () => { if (ready) start(); });
  let w = 0;
  new ResizeObserver(() => { if (w && w !== form.offsetWidth && ready) { fit(); rest(); if (!stopped && !calm.matches) wait(send, 2500); } w = form.offsetWidth; }).observe(form);
})();
