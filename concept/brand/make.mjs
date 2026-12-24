/* The pictures of the brand: node concept/brand/make.mjs, then node concept/build.mjs. Needs Chrome and the internet (the font).
   site/share.jpg   shown when somebody sends a link of the site
   site/icon.png    the tab of the browser and Google; site/icon-phone.png: the site saved to a phone's screen
   brand/ready/     to upload by hand: the profile picture (all networks show it round) and the Facebook cover */
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PICTURES = [
  ['../site/share.jpg', 1200, 630, 'VELAR ESTATE', .49], // the letters fit into the middle square too: some apps cut the picture to it
  ['ready/profile.jpg', 1080, 1080, 'VELAR/ESTATE', .6],
  ['ready/facebook-cover.jpg', 1640, 720, 'VELAR ESTATE', .44], // computers cut the top and bottom, phones the sides: the logo stays clear of both
  ['../site/icon.png', 96, 96, 'V', .56, 'tab'],
  ['../site/icon-phone.png', 180, 180, 'V', .46, 'phone'],
];
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const here = p => fileURLToPath(new URL(p, import.meta.url)), sleep = ms => new Promise(r => setTimeout(r, ms));
const profile = mkdtempSync(join(tmpdir(), 'velar-brand-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
try {
  const port = await new Promise((r, no) => { let b = ''; chrome.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/[^:]+:(\d+)/); if (m) r(m[1]); }); setTimeout(() => no(new Error('Chrome did not start')), 15000); });
  const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page');
  const s = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map(); let id = 0;
  await new Promise(r => { s.onopen = r; });
  s.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { waiting.get(m.id)(m.result); waiting.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { waiting.set(++id, r); s.send(JSON.stringify({ id, method, params })); });
  mkdirSync(here('ready'), { recursive: true });
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  for (const [file, width, height, text, share, icon = ''] of PICTURES) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: `${new URL('picture.html', import.meta.url)}?${new URLSearchParams({ text, share, icon })}` });
    let ok = false;
    for (let i = 0; i < 100 && !ok; i++) { await sleep(100); ok = (await send('Runtime.evaluate', { expression: `document.title==='ready'&&location.search.includes('share=${share}&')` })).result?.value; }
    if (!ok) throw new Error(`${file}: the font did not load`);
    await sleep(100);
    const { data } = await send('Page.captureScreenshot', file.endsWith('.png') ? { format: 'png' } : { format: 'jpeg', quality: 92 });
    writeFileSync(here(file), Buffer.from(data, 'base64')); console.log(file, `${width}x${height}`, Math.round(data.length * .75 / 1024) + ' KB');
  }
} finally { chrome.kill(); await sleep(500); try { rmSync(profile, { recursive: true, force: true }); } catch {} }
