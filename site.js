const T = {
  ka: { code: 'ქარ', services: 'სერვისები', about: 'ჩვენ შესახებ', founders: 'დამფუძნებლები', faq: 'კითხვები', agency: 'უძრავი ქონების სააგენტო თბილისში', call: 'დაგვირეკეთ', facebook: 'Facebook-ის გვერდი', copy: 'ნომრის კოპირება', copied: 'ნომერი დაკოპირდა', save: 'ნომრის შენახვა ტელეფონში', contact: 'კონტაქტი', menu: 'მენიუ', close: 'დახურვა', nav: 'მთავარი მენიუ', lang: 'ენა', dark: 'მუქი რეჟიმი', light: 'ღია რეჟიმი', h1: 'უძრავი ქონების\nსააგენტო\nთბილისში', lead: 'ბინების, სახლებისა და საინვესტიციო ქონების ყიდვა, გაყიდვა და გაქირავება', write: 'მოგვწერეთ WhatsApp-ზე', source: 'რუკის მონაცემები: © OpenStreetMap-ის ავტორები',
    sales: 'ყიდვა, გაყიდვა, გაქირავება', salesText: 'ბინები, სახლები და კომერციული ფართები, ძიებიდან გარიგების გაფორმებამდე',
    renovation: 'რემონტი და ინტერიერი', renovationText: 'სრული რემონტი, შეკეთება და დიზაინი, რომ სახლი მზად იყოს საცხოვრებლად ან გასაქირავებლად',
    management: 'ქონების მართვა', managementText: 'სანამ შორს ხართ, ჩვენ ვზრუნავთ მოიჯარეებზე, ქირასა და მოვლაზე',
    legal: 'იურიდიული დახმარება', legalText: 'საბუთების შემოწმება, ხელშეკრულებები, რეგისტრაცია და მინდობილობა',
    residency: 'ბინადრობა და გადმოსვლა', residencyText: 'ბინადრობის ნებართვა, თარგმანი, საბანკო ანგარიში და მოწყობა საქართველოში',
    tax: 'გადასახადები და ბიზნესი', taxText: 'საგადასახადო რეზიდენტობა, მცირე ბიზნესის 1%-იანი სტატუსი, კომპანიის რეგისტრაცია და ბუღალტერია',
    invest: 'ინვესტიცია', investText: 'მშენებარე და გასაქირავებელი ქონება, ბაზრის ექსპერტის რჩევით',
    story: 'ბინას ერთთან ყიდულობდი, რემონტს მეორე აკეთებდა, საბუთებს მესამე, პასუხს კი არავინ აგებდა. Velar Estate იმიტომ შევქმენით, რომ ეს ყველაფერი ერთ გუნდში ყოფილიყო. დღეს სამ მიმართულებას სამი ადამიანი უძღვება, მათთან ერთად კი კიდევ 30 თანამშრომელი მუშაობს.',
    zaur: 'ზაურ ვაშაკიძე', zaurArea: 'კერძო რეზიდენციები', irakli: 'ირაკლი წიქურიშვილი', irakliArea: 'კომერციული ინვესტიციები', rezi: 'რეზი არევაძე', reziArea: 'მიწა და დეველოპმენტი' },
  en: { code: 'Eng', services: 'Services', about: 'About Us', founders: 'Founders', faq: 'Questions', agency: 'Real estate agency in Tbilisi', call: 'Call us', facebook: 'Facebook page', copy: 'Copy the number', copied: 'Number copied', save: 'Save to your contacts', contact: 'Contact', menu: 'Menu', close: 'Close', nav: 'Main menu', lang: 'Language', dark: 'Dark mode', light: 'Light mode', h1: 'Real Estate\nAgency\nIn Tbilisi', lead: 'Buying, selling and renting apartments, homes and investment property', write: 'Message us on WhatsApp', source: 'Map data © OpenStreetMap contributors',
    sales: 'Sales & Rentals', salesText: 'Buying, selling and renting apartments, houses and commercial property, from search to closing',
    renovation: 'Renovation & Interior Design', renovationText: 'Full renovation, repairs and interior design, turning any space into a ready-to-live or ready-to-rent home',
    management: 'Property Management', managementText: 'Complete care of your property while you\'re away: tenants, rentals and maintenance',
    legal: 'Legal Support', legalText: 'Due diligence, contracts, property registration and power of attorney, for safe and transparent deals',
    residency: 'Residency & Relocation', residencyText: 'Residence permits, document translation, bank accounts and help settling into life in Georgia',
    tax: 'Tax & Business Setup', taxText: 'Tax residency, Small Business (1%) status, company registration and accounting',
    invest: 'Investment Consulting', investText: 'Off-plan and rental investment opportunities, with expert market advice',
    story: 'You bought the apartment from one person, a second did the renovation, a third handled the paperwork, and nobody answered for the result. We started Velar Estate to bring all of it into one team. Today three people lead our three departments, and another 30 work alongside them.',
    zaur: 'Zaur Vashakidze', zaurArea: 'Private Residences', irakli: 'Irakli Tsikurishvili', irakliArea: 'Commercial Investments', rezi: 'Rezi Arevadze', reziArea: 'Land & Development' },
  ru: { code: 'Рус', services: 'Услуги', about: 'О нас', founders: 'Основатели', faq: 'Вопросы', agency: 'Агентство недвижимости в Тбилиси', call: 'Позвонить', facebook: 'Страница в Facebook', copy: 'Скопировать номер', copied: 'Номер скопирован', save: 'Сохранить в контакты', contact: 'Контакты', menu: 'Меню', close: 'Закрыть', nav: 'Главное меню', lang: 'Язык', dark: 'Тёмная тема', light: 'Светлая тема', h1: 'Агентство\nнедвижимости\nв Тбилиси', lead: 'Покупка, продажа и аренда квартир, домов и инвестиционной недвижимости', write: 'Написать в WhatsApp', source: 'Данные карты © участники OpenStreetMap',
    sales: 'Продажа и аренда', salesText: 'Квартиры, дома и коммерческая недвижимость, от поиска до сделки',
    renovation: 'Ремонт и интерьер', renovationText: 'Полный и текущий ремонт, дизайн интерьера: жильё будет готово для жизни или сдачи',
    management: 'Управление недвижимостью', managementText: 'Пока вас нет, мы занимаемся арендаторами, оплатой и обслуживанием',
    legal: 'Юридическая поддержка', legalText: 'Проверка документов, договоры, регистрация недвижимости и доверенности',
    residency: 'ВНЖ и переезд', residencyText: 'Вид на жительство, переводы, банковские счета и обустройство в Грузии',
    tax: 'Налоги и бизнес', taxText: 'Налоговое резидентство, статус малого бизнеса 1%, регистрация компании и бухгалтерия',
    invest: 'Инвестиции', investText: 'Строящиеся объекты и жильё под аренду, с советом эксперта рынка',
    story: 'Квартиру покупали у одних, ремонт делали другие, документами занимались третьи, а за результат не отвечал никто. Мы создали Velar Estate, чтобы всем этим занималась одна команда. Сегодня тремя направлениями руководят три человека, а вместе с ними работают ещё 30 сотрудников.',
    zaur: 'Заур Вашакидзе', zaurArea: 'Частные резиденции', irakli: 'Ираклий Цикуришвили', irakliArea: 'Коммерческие инвестиции', rezi: 'Рези Аревадзе', reziArea: 'Земля и девелопмент' }
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const store = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
// Georgian titles in Mtavruli: Noto only has it as separate letters, so the text itself is swapped
const mtav = s => s.replace(/[\u10d0-\u10f0]/g, c => String.fromCodePoint(c.codePointAt(0) + 0xbc0));

const head = $('.head'), strip = $('.strip'), sheet = $('.sheet'), langs = $('.langs'), langBtn = $('.lang-btn');
let lang = T[read('velar-lang')] ? read('velar-lang') : 'ka';

/* ---------- the green line ----------
   Stands under the section you are in, goes to whatever you point at, then returns. At the top there is none.
   The front end arrives before the back end, so it stretches across the gap instead of sliding like a tab. */
// four sections, three words: each word stands for everything under it
const WORD = { faq: 'contact' };
const edge = { l: 0, r: 0 };
let current = null, pointed = null, jumping = false;
const cellOf = sec => $(`.cell[data-sec="${sec}"]`, strip);
const mark = $('.mark');
const draw = () => { mark.style.transform = `translateX(${edge.l}px) scaleX(${(edge.r - edge.l) / 100})`; };
// the word itself, without the padding around it
const span = cell => { const s = getComputedStyle(cell); return [cell.offsetLeft + parseFloat(s.paddingLeft), cell.offsetLeft + cell.offsetWidth - parseFloat(s.paddingRight)]; };

function moveLine(instant) {
  const cell = pointed || cellOf(current || 'top');
  const none = !cell.offsetWidth || cell.dataset.sec === 'top'; // on phones the sections live in the menu
  const mid = (edge.l + edge.r) / 2, shown = edge.r - edge.l > 1;
  gsap.killTweensOf(edge);
  const [l, r] = none ? [mid, mid] : span(cell); // leaving: it closes where it stands
  if (!none && !shown) edge.l = edge.r = (l + r) / 2; // appearing: it opens under the word
  if (instant || calm.matches) { Object.assign(edge, { l, r }); return draw(); }
  const right = l + r > edge.l + edge.r;
  const far = Math.min(1, Math.abs(l - edge.l) / 700); // longer trips take a little longer
  const lead = .17 + far * .05, trail = lead + .06 + far * .02; // under .3s in all: the header is for use, not for show
  gsap.to(edge, { l, duration: right ? trail : lead, ease: 'power3.out', onUpdate: draw });
  gsap.to(edge, { r, duration: right ? lead : trail, ease: 'power3.out', onUpdate: draw });
}
const point = (cell, instant) => { if (pointed !== cell) { pointed = cell; moveLine(instant); } };

strip.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && !listed) point(e.target.closest('.cell')); });
strip.addEventListener('pointerleave', () => { if (!listed) point(null); });
strip.addEventListener('focusin', e => { if (e.target.matches(':focus-visible') && !listed) point(e.target.closest('.cell'), true); }); // keyboard: no waiting
strip.addEventListener('focusout', () => { if (!listed && pointed) point(null); });

// which section is on screen
const sections = $$('main section');
function track() {
  if (jumping) return;
  const line = innerHeight * .4;
  setCurrent(sections.findLast(s => s.getBoundingClientRect().top <= line)?.id || 'top');
}
function setCurrent(sec) {
  sec = WORD[sec] || sec;
  if (sec === current) return;
  current = sec;
  $$('[data-sec]').forEach(a => a.dataset.sec === sec ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  moveLine();
}
addEventListener('scroll', track, { passive: true });
// a click goes straight to its section: the line must not stop at every word on the way
let jumpTimer;
const land = () => { clearTimeout(jumpTimer); jumping = false; track(); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  jumping = true; clearTimeout(jumpTimer); jumpTimer = setTimeout(land, 1600);
  setCurrent(a.hash.slice(1));
});
addEventListener('scrollend', land);
// taking over the scroll by hand cancels the jump
['wheel', 'touchmove'].forEach(t => addEventListener(t, () => { if (jumping) land(); }, { passive: true }));

/* ---------- language ---------- */
function setLang(l) {
  lang = l; root.lang = l; store('velar-lang', l); root.classList.remove('wait');
  const t = T[l];
  $$('[data-t]').forEach(el => {
    const s = t[el.dataset.t], caps = 'title' in el.dataset && l === 'ka';
    el.textContent = caps ? mtav(s) : s;
    const act = el.closest('a, button'); // screen readers get the ordinary letters
    if (act && !act.dataset.label) caps ? act.setAttribute('aria-label', s) : act.removeAttribute('aria-label');
  });
  $$('[data-label]').forEach(el => el.setAttribute('aria-label', el === langBtn ? `${t.lang}: ${t.code}` : t[el.dataset.label]));
  $$('[data-lang]').forEach(b => b.dataset.lang === l ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  labelMode(); moveLine(true);
  document.dispatchEvent(new Event('velar:lang'));
}
// the globe really turns: its meridians run round behind the edge and come back. Every 60 degrees it looks the same again
const globe = { at: 0, to: 0 }, arcs = $$('.globe .turn');
function turnGlobe(deg) {
  if (calm.matches) return;
  globe.to += deg;
  gsap.to(globe, { at: globe.to, duration: .5 + deg / 400, ease: 'power3.out', overwrite: true, onUpdate() {
    const d = [0, 60, 120].map(a => { const x = 9.5 * Math.sin(((a + globe.at) % 180 - 90) * Math.PI / 180); return `M12 2.5A${Math.abs(x).toFixed(2)} 9.5 0 0 ${x > 0 ? 1 : 0} 12 21.5`; }).join('');
    arcs.forEach(p => p.setAttribute('d', d));
  } });
}
let listed = false;
function openLangs(open, instant) {
  if (open === listed) return;
  listed = open;
  langBtn.setAttribute('aria-expanded', open);
  langs.classList.toggle('now', !!instant); langs.classList.toggle('on', open);
  if (open) {
    langs.style.left = span(langBtn)[1] - langs.offsetWidth + 'px'; // ends where the content ends
    point(langBtn); turnGlobe(60);
  } else { pointed = null; moveLine(); }
}
langBtn.addEventListener('click', e => openLangs(!listed, !e.detail));
document.addEventListener('pointerdown', e => { if (listed && !e.target.closest('.langs, .lang-btn')) openLangs(false); });
head.addEventListener('keydown', e => {
  if (!listed) return;
  if (e.key === 'Escape') { openLangs(false, true); langBtn.focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const items = $$('button', langs), i = items.indexOf(document.activeElement), n = items.length;
    items[e.key === 'ArrowDown' ? (i + 1) % n : (i - 1 + n) % n].focus();
  }
});
langs.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.langs, .lang-btn')) openLangs(false); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b) return;
  if (b.dataset.lang !== lang) turnGlobe(180);
  openLangs(false, !e.detail); setLang(b.dataset.lang);
  if (!sheet.open) langBtn.focus({ preventScroll: true });
});

/* ---------- light and dark ---------- */
const labelMode = () => $$('.mode-btn').forEach(b => b.setAttribute('aria-label', T[lang][root.dataset.mode === 'dark' ? 'light' : 'dark']));
const box = el => { const r = el.getBoundingClientRect(); return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`; };
let turning = null, wanted = root.dataset.mode; // the page changes a moment after the click, so a second click must go by what was asked for
// while the new ground opens, the browser gives every click to <html>: finish at once and pass the click on
document.addEventListener('click', e => {
  if (!turning || e.target !== root) return;
  turning.skipTransition();
  turning.finished.then(() => document.elementFromPoint(e.clientX, e.clientY)?.closest('a, button')?.click());
});
document.addEventListener('click', e => {
  const b = e.target.closest('.mode-btn'); if (!b) return;
  const next = wanted = wanted === 'dark' ? 'light' : 'dark', from = box(b);
  const flip = () => { root.dataset.mode = next; store('velar-mode', next); labelMode(); document.dispatchEvent(new Event('velar:mode')); };
  if (!document.startViewTransition || calm.matches || sheet.open) return flip();
  const turn = turning = document.startViewTransition(flip);
  turn.finished.finally(() => { if (turning === turn) turning = null; });
  turn.ready.then(() =>
    root.animate({ clipPath: [from, 'inset(0 0 0 0)'] }, { duration: 620, easing: 'cubic-bezier(.7, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' })
  ).catch(() => {}); // skipped by a second click: the mode itself has already changed
});

/* ---------- phone menu: the movement itself is in site.css, under .sheet.on ---------- */
const menuBtn = $('.menu-btn', strip);
let sheetTimer;
function openSheet() {
  clearTimeout(sheetTimer);
  if (!sheet.open) { sheet.showModal(); sheet.offsetWidth; } // drawn once shut, so there is something to move from
  sheet.classList.add('on'); turnGlobe(60);
}
function closeSheet() {
  if (!sheet.open) return;
  sheet.classList.remove('on'); clearTimeout(sheetTimer);
  if (calm.matches) return sheet.close();
  sheetTimer = setTimeout(() => sheet.close(), 400); // as long as the ground takes to lift
}
menuBtn.addEventListener('click', openSheet);
$('.close').addEventListener('click', () => sheet.classList.contains('on') ? closeSheet() : openSheet()); // tapped again on the way up: it comes back
sheet.addEventListener('cancel', e => { e.preventDefault(); closeSheet(); });
$$('.sheet-nav a').forEach(a => a.addEventListener('click', closeSheet));

/* ---------- start ---------- */
setLang(lang);
track();
new ResizeObserver(() => { openLangs(false); moveLine(true); if (sheet.open && menuBtn.offsetWidth === 0) { sheet.classList.remove('on'); sheet.close(); } }).observe(head);
document.fonts.ready.then(() => moveLine(true));
