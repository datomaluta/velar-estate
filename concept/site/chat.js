/* ---------- message field ----------
   Looks and works like the bottom of a WhatsApp chat. Examples are typed into it: one quick round,
   then a new one now and then. It stops for good as soon as somebody steps into the field.
   The arrow opens WhatsApp with the message already written: the visitor's own words, or the example on show. */
(() => {
  const SAY = {
    ka: ['გამარჯობა', 'ბინის ყიდვა მინდა', 'რემონტი მჭირდება', 'ბინის მართვა მჭირდება', 'საბუთებზე კითხვა მაქვს'],
    en: ['Hello', "I'd like to buy a flat", 'I need a renovation', 'I need my flat managed', 'I need help with paperwork'],
    ru: ['Здравствуйте', 'хочу купить квартиру', 'нужен ремонт', 'нужно управление квартирой', 'нужна помощь с документами']
  };
  const form = $('.wa'), input = $('input', form), ghost = $('.ghost', form), shown = $('b', ghost);
  let i = 0, long = true, timer = 0, ready = false, stopped = false, count = 0;

  const upper = s => lang === 'ka' ? s : s[0].toUpperCase() + s.slice(1); // Georgian has no capital at the start of a sentence
  const full = k => `${SAY[lang][0]}, ${SAY[lang][k]}`;
  const text = k => long ? full(k) : upper(SAY[lang][k]);
  const wait = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };

  // the greeting is shown only where every example fits with it
  function fit() {
    long = true; const was = shown.textContent;
    long = [1, 2, 3, 4].every(k => { shown.textContent = full(k); return shown.offsetWidth + 6 < ghost.clientWidth; });
    shown.textContent = was;
  }
  function rest() { clearTimeout(timer); shown.textContent = text(i); form.classList.remove('typing'); }
  function type(n) {
    const s = text(i); shown.textContent = s.slice(0, n);
    if (n < s.length) return wait(() => type(n + 1), s[n] === ' ' ? 90 : 34 + (n * 7) % 5 * 9); // uneven, like a hand
    wait(() => { form.classList.remove('typing'); wait(() => { form.classList.add('typing'); erase(s.length); }, count < 4 ? 900 : 5500); }, 1300);
  }
  function erase(n) {
    const keep = long ? SAY[lang][0].length + 2 : 0; // the greeting stays
    shown.textContent = text(i).slice(0, n);
    if (n > keep) return wait(() => erase(n - 1), 16);
    i = i % 4 + 1; count++; wait(() => type(keep), 260);
  }
  function start() {
    fit(); i = 1; count = 0;
    if (calm.matches || stopped) return rest();
    form.classList.add('typing'); shown.textContent = ''; wait(() => type(1), 250);
  }

  input.addEventListener('focus', () => { stopped = true; if (ready) rest(); });
  input.addEventListener('input', () => form.classList.toggle('own', !!input.value));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const a = document.createElement('a'); // a real link: phones hand it straight to the app
    a.href = `${form.action}?text=${encodeURIComponent(input.value.trim() || full(i || 1))}`; a.target = '_blank'; a.rel = 'noopener'; a.click();
  });
  new IntersectionObserver(([e]) => { if (!ready || stopped || calm.matches) return; rest(); if (e.isIntersecting) { form.classList.add('typing'); wait(() => erase(text(i).length), 1500); } }).observe(form);
  document.addEventListener('velar:ready', () => { if (!ready) { ready = true; start(); } });
  document.addEventListener('velar:lang', () => { if (ready) start(); });
  let w = 0;
  new ResizeObserver(() => { if (w && w !== form.offsetWidth && ready) { fit(); rest(); if (!stopped && !calm.matches) wait(() => erase(text(i).length), 2500); } w = form.offsetWidth; }).observe(form);
})();
