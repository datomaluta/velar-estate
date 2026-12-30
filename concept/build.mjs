/* Run after every change and before every publish: node concept/build.mjs
   Makes the pages of the site: every page in concept/pages/ x every language in site/texts.js -> site/ka/, site/en/, site/ru/.
   Never edit those by hand: words are in site/texts.js, the pages in concept/pages/.
   The scripts of a page go together into one file, site/all/ (the sources stay in site/).
   It also fingerprints scripts and styles (site.css?v=1a2b3c4d; without it a visitor could get the new page with the old styles),
   and writes the front door (site/index.html, sends everyone to their language) and sitemap.xml. */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// the address of the site, with the slash at the end. LIVE = true: Google may show it (since 2026-12-28)
const BASE = 'https://velarestate.ge/';
const LIVE = true;

const at = p => new URL(p, import.meta.url), read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const T = new Function(read('site/texts.js') + '\nreturn T;')();
const LANGS = Object.keys(T), PAGES = { home: '', services: 'services/', review: 'review/' }; // page: its address after the language
const QUIET = ['review']; // sent to clients by hand: hidden from Google, not in the sitemap
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), attr = s => esc(s).replace(/"/g, '&quot;').replace(/\n/g, ' ');
const mtav = s => s.replace(/[\u10d0-\u10f0]/g, c => String.fromCodePoint(c.codePointAt(0) + 0xbc0)); // the same as in site.js
const mark = f => createHash('sha256').update(readFileSync(at('site/' + f))).digest('hex').slice(0, 8); // pictures
const icons = up => `<link rel="icon" type="image/png" sizes="96x96" href="${up}icon.png?v=${mark('icon.png')}">\n<link rel="apple-touch-icon" href="${up}icon-phone.png?v=${mark('icon-phone.png')}">`;
const prints = {}, print = f => prints[f] ??= createHash('sha256').update(read('site/' + f)).digest('hex').slice(0, 8);
const FONTS = { ka: ['commissioner-latin', 'noto-georgian'], en: ['commissioner-latin'], ru: ['commissioner-latin', 'commissioner-cyrillic'] }; // what the first screen is written with
// the styles go into the page itself: as a separate file they kept a slow phone waiting for one more trip to the server. Edit site/site.css as before
// touch screens: the height of the screen is measured once and kept, so the page stays still when the bar of an in-app browser (Messenger, Facebook, Instagram) hides or comes back.
// It is measured again when the width changes (the phone is turned), and until the first touch or scroll, while the window may still be settling
const HOLD = `<script>
  if (matchMedia('(pointer: coarse)').matches) {
    const r = document.documentElement, units = ['--svh', '--vh']; let w, still = true;
    const hold = () => {
      if (!still && w === r.clientWidth) return;
      w = r.clientWidth; units.forEach(u => r.style.removeProperty(u));
      const c = getComputedStyle(r); units.map(u => [u, c.getPropertyValue(u)]).forEach(([u, v]) => r.style.setProperty(u, v));
    };
    hold(); addEventListener('resize', hold);
    for (const e of ['touchstart', 'scroll']) addEventListener(e, () => still = false, { once: true, passive: true });
  }
</script>`;
const style = read('site/site.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n+/g, '\n').trim();
/* the few letters of the header (three words and the code of the language) lie in the page itself, so on a slow connection the menu never shows in another font and never moves.
   They are kept in header-font.json; when the words change they are taken anew from Google Fonts, for that one run the internet is needed */
const HEADER = { ka: 'Noto Sans Georgian:wght@500', en: 'Commissioner:wght@450', ru: 'Commissioner:wght@450' };
const kept = existsSync(at('header-font.json')) ? JSON.parse(read('header-font.json')) : {};
for (const l of LANGS) {
  const t = T[l], words = ['services', 'about', 'contact', 'code'].map(k => t[k]).join(' ');
  const letters = [...new Set(l === 'ka' ? mtav(words) : words)].sort().join('');
  if (kept[l]?.letters === letters && kept[l].font === HEADER[l]) continue;
  const chrome = { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' } }; // or else Google sends the old, heavy format
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(HEADER[l]).replace(/%20/g, '+')}&text=${encodeURIComponent(letters)}`, chrome)).text();
  const from = css.match(/url\((https:[^)]+)\) format\('woff2'\)/)?.[1], range = css.match(/unicode-range: ([^;]+)/)?.[1];
  if (!from || !range) throw new Error(`no letters of the header for ${l}: ${css.slice(0, 200)}`);
  kept[l] = { font: HEADER[l], letters, range, data: Buffer.from(await (await fetch(from)).arrayBuffer()).toString('base64') };
  writeFileSync(at('header-font.json'), JSON.stringify(kept, null, 1) + '\n');
}
const header = l => `@font-face { font-family: Header; font-weight: ${HEADER[l].split('@')[1]}; font-display: block; src: url(data:font/woff2;base64,${kept[l].data}) format('woff2'); unicode-range: ${kept[l].range}; }\n`;
const url = (l, page) => BASE + l + '/' + PAGES[page];
const others = page => [...LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${url(l, page)}">`), `<link rel="alternate" hreflang="x-default" href="${page === 'home' ? BASE : url('en', page)}">`].join('\n');
// the picture of a sent link (brand/make.mjs); the fingerprint makes Facebook take a new one when it changes
const picture = `<meta property="og:image" content="${BASE}share.jpg?v=${mark('share.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Velar Estate">
<meta name="twitter:card" content="summary_large_image">`;
const robots = LIVE ? '' : '<meta name="robots" content="noindex">\n';

const agency = l => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'RealEstateAgent', '@id': BASE + '#agency', name: 'Velar Estate', url: url(l, 'home'),
  description: T[l].pages.home.desc, telephone: '+995568919135', email: 'info@velarestate.ge',
  address: { '@type': 'PostalAddress', ...T[l].place, postalCode: '0108', addressCountry: 'GE' }, hasMap: 'https://www.google.com/maps?cid=1771961545975578545',
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }, // always open
  knowsLanguage: LANGS,
  sameAs: ['https://www.facebook.com/VashakidzeEstate/'],
}).replace(/</g, '\\u003c');

// the name Google writes above the address in its results; it reads it on the front door, the same on every home page
const siteName = `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': BASE + '#site', name: 'Velar Estate', url: BASE })}</script>`;

// the logo: the drawing of the designer. The pages say VELAR ESTATE in .logo; the first one gets the drawing, the others repeat it
const sign = [...read('brand/velar-estate-logo.svg').matchAll(/<path id="\w+" class="st([01])" d="([^"]+)"/g)].map(([, hole, d]) => `<path${hole === '1' ? ' fill-rule="evenodd"' : ''} d="${d}"/>`).join('');
if (sign.split('<path').length !== 12) throw new Error('the logo should have eleven letters');
const logos = h => { let n = 0; return h.replace(/(<(a|span) class="(?:cell )?logo"[^>]*>)VELAR ESTATE(<\/\2>)/g, (_, open, tag, close) => `${open}<svg class="sign" viewBox="7 16 1102 310" role="img" aria-label="Velar Estate">${n++ ? '<use href="#velar"/>' : `<g id="velar">${sign}</g>`}</svg>${close}`); };

function make(page, l) {
  const t = T[l], me = t.pages[page], up = '../'.repeat(1 + PAGES[page].split('/').length - 1), missing = [];
  const word = k => { if (typeof t[k] !== 'string') missing.push(k); return t[k] ?? ''; };
  let h = read(`pages/${page}.html`);
  h = h.replace('<html ', `<html lang="${l}" data-page="${page}" `);
  const quiet = QUIET.includes(page);
  h = h.replace('<!-- head: build.mjs -->', `${quiet ? '<meta name="robots" content="noindex">\n' : robots}<title>${esc(me.title)}</title>
<meta name="description" content="${attr(me.desc)}">
<link rel="canonical" href="${url(l, page)}">
${quiet ? '' : others(page) + '\n'}<meta property="og:type" content="website">
<meta property="og:site_name" content="Velar Estate">
<meta property="og:title" content="${attr(me.title)}">
<meta property="og:description" content="${attr(me.desc)}">
<meta property="og:url" content="${url(l, page)}">
${picture}
${icons(up)}${page === 'home' ? `\n<script type="application/ld+json">${agency(l)}</script>${siteName}` : ''}`);
  h = logos(h);
  if (h.includes('VELAR ESTATE')) throw new Error(`${page}: a logo was left as words`);
  // the words, as setLang in site.js puts them
  h = h.replace(/(<(\w+)\b[^>]*\bdata-t="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (_, open, tag, k, close) => open + esc(l === 'ka' && /\bdata-title\b/.test(open) ? mtav(word(k)) : word(k)) + close);
  h = h.replace(/<[a-z]+\b[^>]*\bdata-label="(\w+)"[^>]*>/g, (tag, k) => tag.replace(/ aria-label="[^"]*"/, '').replace(/>$/, ` aria-label="${attr(k === 'lang' ? `${t.lang}: ${t.code}` : word(k))}">`));
  // the languages are real links, so Google finds them
  h = h.replace(/<a data-lang="(\w+)"/g, (_, o) => `<a href="${up}${o}/${PAGES[page]}" hreflang="${o}"${o === l ? ' aria-current="true"' : ''} data-lang="${o}"`);
  // pages/ speaks of page:home and page:services#legal; files are named as they lie in site/
  h = h.replace(/href="page:(\w+)(#\w+)?"/g, (_, p, hash = '') => `href="${(PAGES[page] ? '../' : '') + PAGES[p] || './'}${hash}"`);
  // the scripts of the page, in their order, as one file: it is asked for at once and runs when the page is read
  const own = []; h = h.replace(/<!-- build.mjs puts .*?-->\n/, '').replace(/<script src="([\w.-]+\.js)"><\/script>\n?/g, (_, f) => { own.push(f); return ''; });
  if (own.length) {
    const all = own.map(f => read('site/' + f).trimEnd()).join('\n;\n') + '\n';
    mkdirSync(at('site/all'), { recursive: true }); writeFileSync(at(`site/all/${page}.js`), all);
    h = h.replace('</head>', `<script defer src="${up}all/${page}.js?v=${createHash('sha256').update(all).digest('hex').slice(0, 8)}"></script>\n</head>`);
  }
  if (!h.includes('<link rel="stylesheet" href="site.css">')) throw new Error('no place for the styles');
  h = h.replace('<link rel="stylesheet" href="site.css">', () => FONTS[l].map(f => `<link rel="preload" as="font" type="font/woff2" href="${up}fonts/${f}.woff2" crossorigin>\n`).join('') + '<style>' + header(l) + style.replaceAll('url(fonts/', `url(${up}fonts/`) + '</style>\n' + HOLD);
  h = h.replace('<!-- title -->', (l === 'ka' ? mtav(t.h1) : t.h1).replace(/\n/g, ' '));
  h = h.replace(/(src|href)="([\w-]+\.(?:js|css))"/g, (_, a, f) => `${a}="${up}${f}?v=${print(f)}"`).replace(/src="(people\/)/g, `src="${up}$1`);
  if (missing.length) throw new Error(`${page} ${l}: no words for ${missing}`);
  if (h.includes('page:') || h.includes('build.mjs -->')) throw new Error(`${page} ${l}: something was not filled in`);
  mkdirSync(at(`site/${l}/${PAGES[page]}`), { recursive: true });
  writeFileSync(at(`site/${l}/${PAGES[page]}index.html`), h.replace(/^<!doctype html>\n<!--.*-->\n/, '<!doctype html>\n<!-- made by concept/build.mjs, do not edit -->\n'));
}
for (const page in PAGES) for (const l of LANGS) make(page, l);

// the front door: the language chosen before, or the browser's, or English
const door = (page, up) => `<!doctype html>
<!-- made by concept/build.mjs, do not edit -->
<html lang="en" style="background:#00382b">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${QUIET.includes(page) ? '<meta name="robots" content="noindex">\n' : robots}<title>${esc(T.en.pages[page].title)}</title>
<meta name="description" content="${attr(T.en.pages[page].desc)}">
${QUIET.includes(page) ? '' : others(page) + '\n'}<meta property="og:type" content="website">
<meta property="og:site_name" content="Velar Estate">
<meta property="og:title" content="${attr(T.en.pages[page].title)}">
<meta property="og:description" content="${attr(T.en.pages[page].desc)}">
<meta property="og:url" content="${BASE + PAGES[page]}">
${picture}
${icons(up)}${page === 'home' ? siteName : ''}
<script>
  let l; try { l = localStorage.getItem('velar-lang'); } catch {}
  const all = ${JSON.stringify(LANGS)}, own = (navigator.languages || [navigator.language || '']).map(x => x.slice(0, 2).toLowerCase());
  if (!all.includes(l)) l = own.find(x => all.includes(x)) || 'en';
  location.replace('${up}' + l + '/${PAGES[page]}' + location.search + location.hash);
</script>
</head>
<body style="font:18px/2 sans-serif;padding:24px"><noscript>${LANGS.map(l => `<a style="color:#fff" href="${up}${l}/${PAGES[page]}" hreflang="${l}">${{ ka: 'ქართული', en: 'English', ru: 'Русский' }[l]}</a>`).join('<br>')}</noscript></body>
</html>
`;
writeFileSync(at('site/index.html'), door('home', ''));
// one short link for every client: velarestate.ge/review
mkdirSync(at('site/review'), { recursive: true }); writeFileSync(at('site/review/index.html'), door('review', '../'));
writeFileSync(at('site/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(PAGES).filter(p => !QUIET.includes(p)).flatMap(p => LANGS.map(l => `  <url><loc>${url(l, p)}</loc>${LANGS.map(o => `<xhtml:link rel="alternate" hreflang="${o}" href="${url(o, p)}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
writeFileSync(at('site/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
console.log(Object.keys(PAGES).length * LANGS.length, 'pages in', LANGS.join(', '), '|', LIVE ? 'Google may show them' : 'hidden from Google (noindex)');
