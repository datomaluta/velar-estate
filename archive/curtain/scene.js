// Velar Estate: a door you walk through by scrolling. Everything is built in code, no models or images.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const canvas = document.getElementById('gl'), walk = document.getElementById('walk');
const CURTAIN = 'curtain' in document.documentElement.dataset; // the version with a curtain in front of the balcony
const still = matchMedia('(prefers-reduced-motion: reduce)');
const small = Math.min(innerWidth, screen.width) < 760;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mix = (a, b, t) => a + (b - a) * t;
const span = (p, a, b) => { const t = Math.min(1, Math.max(0, (p - a) / (b - a))); return t * t * (3 - 2 * t); };

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
const HAZE = 0xe9d9c4;
scene.fog = new THREE.Fog(HAZE, 45, 300);
const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 900);

// ---------- textures drawn on canvas ----------
function draw(w, h, fn, rep, color = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (rep) t.repeat.set(rep[0], rep[1]);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8; return t;
}
function blotch(g, w, h, n, r0, r1, dark, light) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = mix(r0, r1, rnd());
    const col = rnd() < .5 ? dark : light;
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
      if (x + dx + r < 0 || x + dx - r > w || y + dy + r < 0 || y + dy - r > h) continue;
      const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
    }
  }
}
function grain(base, dark, light) {
  return (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) {
      const x = rnd() * w, a = 2 + rnd() * 9, f = (1 + Math.floor(rnd() * 3)) * Math.PI * 2 / h, o = rnd() * 6;
      g.strokeStyle = rnd() < .6 ? dark : light; g.globalAlpha = .05 + rnd() * .22; g.lineWidth = .5 + rnd() * 2.4;
      for (const dx of [-w, 0, w]) { g.beginPath(); for (let y = 0; y <= h; y += 16) g.lineTo(x + dx + Math.sin(y * f + o) * a, y); g.stroke(); }
    }
    g.globalAlpha = 1;
  };
}
const woodMap = draw(512, 1024, grain('#7a4424', '#2c1207', '#b4713f'), [1.4, .7]);
const woodBump = draw(512, 1024, grain('#808080', '#101010', '#e0e0e0'), [1.4, .7], false);
const plasterMap = draw(1024, 1024, (g, w, h) => { g.fillStyle = '#4f6a72'; g.fillRect(0, 0, w, h); blotch(g, w, h, 90, 60, 260, 'rgba(24,44,52,.07)', 'rgba(150,180,184,.05)'); blotch(g, w, h, 500, 2, 12, 'rgba(20,36,42,.16)', 'rgba(180,200,200,.10)'); }, [.22, .22]);
const roughBump = draw(1024, 1024, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); blotch(g, w, h, 1500, 3, 26, 'rgba(0,0,0,.24)', 'rgba(255,255,255,.22)'); blotch(g, w, h, 4000, 1, 4, 'rgba(0,0,0,.3)', 'rgba(255,255,255,.26)'); }, [.4, .4], false);
const stoneMap = draw(512, 512, (g, w, h) => { g.fillStyle = '#c9c3b6'; g.fillRect(0, 0, w, h); blotch(g, w, h, 60, 30, 130, 'rgba(110,100,84,.07)', 'rgba(255,250,238,.09)'); blotch(g, w, h, 900, 1, 5, 'rgba(70,62,50,.13)', 'rgba(255,255,255,.13)'); }, [.6, .6]);
const parquet = draw(1024, 1024, (g, w) => {
  const u = w / 8, tones = ['#9a6236', '#8a5530', '#a76d3e', '#7e4b29', '#b0774a'];
  const plank = (x, y, a, b) => {
    for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) {
      const X = x * u + dx, Y = y * u + dy; if (X > w || Y > w || X + a * u < 0 || Y + b * u < 0) continue;
      g.fillStyle = plank.c; g.fillRect(X, Y, a * u, b * u);
      g.globalAlpha = .16; g.strokeStyle = '#3a1c0a'; g.lineWidth = 1.4;
      for (let k = 0; k < 9; k++) { const q = (plank.k * (k + 3) * 37 % 100) / 100; g.beginPath(); if (a > b) { g.moveTo(X, Y + q * u); g.lineTo(X + a * u, Y + q * u); } else { g.moveTo(X + q * u, Y); g.lineTo(X + q * u, Y + b * u); } g.stroke(); }
      g.globalAlpha = 1; g.strokeStyle = '#3d200e'; g.lineWidth = 3; g.strokeRect(X, Y, a * u, b * u);
    }
  };
  for (let n = 0; n < 8; n++) { plank.c = tones[n * 3 % 5]; plank.k = n + 2; plank(n, n, 4, 1); plank.c = tones[(n * 2 + 1) % 5]; plank.k = n + 11; plank(n + 4, n - 3, 1, 4); }
}, [.95, .95]);
parquet.rotation = Math.PI / 4;
const slabs = draw(1024, 1024, (g, w, h) => { g.fillStyle = '#77797a'; g.fillRect(0, 0, w, h); blotch(g, w, h, 260, 10, 90, 'rgba(36,38,40,.2)', 'rgba(190,190,186,.14)'); g.strokeStyle = '#3c3e40'; g.lineWidth = 6; for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) g.strokeRect(((c + (r % 2) * .5) * w / 2) % w, r * h / 4, w / 2, h / 4); }, [.4, .4]);

// ---------- helpers ----------
// give every shape real-world UVs, so grain and plaster keep one scale
function worldUV(geo, turn) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v; if (az >= ax && az >= ay) { u = p.getX(i); v = p.getY(i); } else if (ax >= ay) { u = p.getZ(i); v = p.getY(i); } else { u = p.getX(i); v = p.getZ(i); }
    uv[i * 2] = turn ? v : u; uv[i * 2 + 1] = turn ? u : v;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo;
}
const std = o => new THREE.MeshStandardMaterial(o);
function add(parent, geo, mat, x = 0, y = 0, z = 0, turn = false) {
  const m = new THREE.Mesh(worldUV(geo, turn), mat); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
function rect(w, h, x = 0, y = 0) { const s = new THREE.Shape(); s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h); s.lineTo(x, y + h); s.closePath(); return s; }
function arch(half, spring, x = 0, y = 0, P = THREE.Path) { const s = new P(); s.moveTo(x - half, y); s.lineTo(x + half, y); s.lineTo(x + half, spring); s.absarc(x, spring, half, 0, Math.PI, false); s.closePath(); return s; }
const push = (shape, depth, bevel = 0) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 40 });

const wood = std({ map: woodMap, bumpMap: woodBump, bumpScale: 1.2, roughness: .46, metalness: 0, envMapIntensity: .8 });
const plaster = std({ map: plasterMap, bumpMap: roughBump, bumpScale: 2.2, roughness: .95, envMapIntensity: .55 });
const stone = std({ map: stoneMap, bumpMap: roughBump, bumpScale: 1.6, roughness: .85, envMapIntensity: .6 });
const brass = std({ color: 0xf0c987, roughness: .3, metalness: .8, envMapIntensity: 2.4 });
const iron = std({ color: 0x1c2022, roughness: .5, metalness: .6 });
const lime = std({ color: 0xefe6d6, bumpMap: roughBump, bumpScale: .5, roughness: .92, envMapIntensity: .55 });
const trim = std({ color: 0xf7f0e3, roughness: .7, envMapIntensity: .55 });

// ---------- facade ----------
{
  const s = rect(30, 13, -15, -.5); s.holes.push(arch(1, 3.2));
  add(scene, push(s, .5), plaster, 0, 0, -.5);
  const ring = (o, i) => { const q = arch(o, 3.2, 0, 0, THREE.Shape); q.holes.push(arch(i, 3.2)); return q; };
  add(scene, push(ring(1.42, 1.02), .1, .02), stone);
  add(scene, push(ring(1.27, 1.05), .17, .02), stone);
  add(scene, push(ring(1.12, 1.0), .11, .015), stone);
  for (const x of [-1, 1]) { add(scene, box(.5, .5, .3), stone, x * 1.24, .25, .13); add(scene, box(.54, .1, .34), stone, x * 1.24, .53, .13); add(scene, box(.52, .13, .32), stone, x * 1.24, 3.2, .12); }
  const k = new THREE.Shape(); k.moveTo(-.13, 4.14); k.lineTo(.13, 4.14); k.lineTo(.21, 4.76); k.lineTo(-.21, 4.76); k.closePath();
  add(scene, push(k, .24, .02), stone);
  // cornice and plinth on the wall
  add(scene, box(30, .16, .24), stone, 0, 7.7, .1); add(scene, box(30, .07, .34), stone, 0, 7.82, .15);
  for (const x of [-1, 1]) add(scene, box(13.4, .85, .1), stone, x * 8.25, .08, .05);
  // steps and pavement
  add(scene, box(3.3, .17, 1.0), stone, 0, -.085, .5); add(scene, box(4.0, .17, 1.7), stone, 0, -.255, .85);
  const g = add(scene, new THREE.PlaneGeometry(40, 16).rotateX(-Math.PI / 2), std({ map: slabs, bumpMap: slabs, bumpScale: 2, roughness: .8 }), 0, -.34, 8); g.castShadow = false;
  // brass name plate and bell
  const plate = draw(1024, 512, (c, w, h) => { c.fillStyle = '#ecc98c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2408'; c.lineWidth = 8; c.strokeRect(34, 34, w - 68, h - 68); c.fillStyle = '#2b1a06'; c.textAlign = 'center'; c.font = '300 150px "Noto Serif", Georgia, serif'; c.fillText('Velar', w / 2, 235); c.font = '300 104px "Noto Serif", Georgia, serif'; c.fillText('Estate', w / 2, 380); });
  const p = new THREE.Mesh(box(.5, .25, .025), [brass, brass, brass, brass, std({ map: plate, roughness: .4, metalness: .45, envMapIntensity: 1.8 }), brass]);
  p.position.set(1.86, 1.62, .015); p.castShadow = true; scene.add(p);
  const bell = add(scene, new THREE.CylinderGeometry(.045, .055, .03, 32).rotateX(Math.PI / 2), brass, 1.86, 1.36, .015);
  add(scene, new THREE.SphereGeometry(.02, 20, 12), trim, bell.position.x, 1.36, .035);
}

// ---------- the door ----------
const leaves = [];
function frame(w, h, t) { const s = rect(w, h, -w / 2, -h / 2), i = rect(w - t * 2, h - t * 2, -w / 2 + t, -h / 2 + t); s.holes.push(i); return push(s, .012, .011); }
function leaf(side) {
  const g = new THREE.Group(); g.position.set(side * .998, 0, -.27); scene.add(g); leaves.push(g);
  const X = x => -side * x, W = .996, H = 3.19;
  add(g, box(W, H, .035), wood, X(W / 2), H / 2, 0);
  for (const face of [1, -1]) {
    const f = new THREE.Group(); if (face < 0) f.rotation.y = Math.PI; g.add(f);
    const x = v => (face > 0 ? X(v) : -X(v)), z = .032;
    add(f, box(.13, H, .036), wood, x(.065), H / 2, z); add(f, box(.13, H, .036), wood, x(W - .065), H / 2, z);
    for (const [a, b] of [[0, .3], [1.0, 1.13], [2.36, 2.48], [3.05, 3.19]]) add(f, box(W - .26, b - a, .034), wood, x(W / 2), (a + b) / 2, z, true);
    const w = W - .26, cx = x(W / 2);
    for (const [a, b] of [[.3, 1.0], [1.13, 2.36], [2.48, 3.05]]) add(f, frame(w, b - a, .045), wood, cx, (a + b) / 2, .026);
    // lower panel: diamond point
    add(f, push(rect(w - .22, .48, -(w - .22) / 2, -.24), .004, .02), wood, cx, .65, .018);
    const d = add(f, new THREE.ConeGeometry(.25, .075, 4, 1).rotateY(Math.PI / 4).rotateX(Math.PI / 2), wood, cx, .65, .072); d.scale.set(1.12, .92, 1);
    // tall panel: arched field with fluting
    const q = arch((w - .2) / 2, .36, 0, -.52, THREE.Shape); add(f, push(q, .006, .02), wood, cx, 1.69, .018);
    for (let i = -2; i <= 2; i++) { const len = .86 - Math.abs(i) * .05; add(f, new THREE.CapsuleGeometry(.026, len, 6, 14), wood, cx + i * .083, 1.66 - Math.abs(i) * .02, .043); }
    // top panel: rosette
    add(f, push(rect(w - .2, .37, -(w - .2) / 2, -.185), .004, .018), wood, cx, 2.765, .016);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, m = add(f, new THREE.SphereGeometry(.052, 16, 10), wood, cx + Math.cos(a) * .098, 2.765 + Math.sin(a) * .098, .044); m.scale.set(1.15, .42, .5); m.rotation.z = a; }
    const o = add(f, new THREE.SphereGeometry(.042, 24, 16), wood, cx, 2.765, .048); o.scale.z = .7;
    // brass
    add(f, box(W - .1, .2, .006), brass, x(W / 2), .13, .053);
    const hx = x(W - .062);
    add(f, push(rect(.062, .46, -.031, -.23), .004, .004), brass, hx, 1.36, .05);
    add(f, new THREE.CapsuleGeometry(.014, .3, 8, 20), brass, hx, 1.4, .115);
    for (const y of [1.25, 1.55]) add(f, new THREE.CylinderGeometry(.011, .015, .06, 18).rotateX(Math.PI / 2), brass, hx, y, .082);
  }
  if (side > 0) add(g, box(.05, H, .03), wood, X(W), H / 2, .06);
  for (const y of [.35, 1.6, 2.85]) add(g, new THREE.CylinderGeometry(.016, .016, .16, 16), brass, 0, y, .04);
}
leaf(-1); leaf(1);
{ // transom and fan light
  add(scene, box(2.0, .11, .16), wood, 0, 3.25, -.25, true);
  const s = arch(1, 3.3, 0, 3.3, THREE.Shape), i = arch(.9, 3.36, 0, 3.36); s.holes.push(i); add(scene, push(s, .08, .008), wood, 0, 0, -.3);
  for (let a = 1; a < 6; a++) { const t = a / 6 * Math.PI, b = add(scene, box(.62, .032, .05), wood, Math.cos(t) * .62, 3.34 + Math.sin(t) * .62, -.26, true); b.rotation.z = t; }
  add(scene, new THREE.TorusGeometry(.31, .02, 10, 40, Math.PI), wood, 0, 3.34, -.26);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(.94, 48, 0, Math.PI), std({ color: 0xffd9a0, emissive: 0xffb760, emissiveIntensity: .6, roughness: .15, transparent: true, opacity: .8 }));
  glass.position.set(0, 3.33, -.285); scene.add(glass);
}

// ---------- the hall ----------
const Z0 = -.5, L = 11, HW = 2.6, HH = 4.7;
{
  const floor = add(scene, new THREE.PlaneGeometry(HW * 2 + 1, L + .5).rotateX(-Math.PI / 2), std({ map: parquet, bumpMap: parquet, bumpScale: .5, roughness: .36, userData: { inside: true } }), 0, .001, Z0 - L / 2 + .2); floor.castShadow = false;
  add(scene, box(HW * 2 + 1, .2, L), lime, 0, HH + .1, Z0 - L / 2);
  add(scene, box(.3, HH, L), lime, -HW - .15, HH / 2, Z0 - L / 2);
  const back = rect(HW * 2, HH, -HW, 0); back.holes.push(arch(1, 3.2)); add(scene, push(back, .02), lime, 0, 0, Z0 - .02);
  // right wall with three tall windows
  const wins = [2.3, 5.5, 8.7], r = rect(L, HH, 0, 0); wins.forEach(u => r.holes.push(arch(.72, 3.0, u, .55)));
  add(scene, push(r, .4), lime, HW, 0, Z0).rotation.y = Math.PI / 2;
  for (const u of wins) {
    const z = Z0 - u, x = HW + .2;
    add(scene, box(.06, 3.17, .06), trim, x, 2.1, z);
    for (const y of [1.35, 2.2, 3.0]) add(scene, box(.05, .05, 1.44), trim, x, y, z);
    for (const s of [-1, 1]) add(scene, box(.07, 2.5, .07), trim, x, 1.78, z + s * .69);
    add(scene, box(.5, .06, 1.66), trim, HW + .08, .53, z);
    const a = arch(.86, 3.0, 0, .55, THREE.Shape); a.holes.push(arch(.73, 3.0, 0, .55)); add(scene, push(a, .03, .012), trim, HW - .04, 0, z).rotation.y = Math.PI / 2;
  }
  // panelling
  const panel = (w, h, z, y, side) => { const m = add(scene, frame(w, h, .05), trim, side * (HW - .005), y, z); m.rotation.y = -side * Math.PI / 2; };
  for (let i = 0; i < 5; i++) { const z = Z0 - 1.25 - i * 2.12; panel(1.8, 2.5, z, 2.65, -1); panel(1.8, .62, z, .72, -1); }
  for (const s of [-1, 1]) {
    add(scene, box(.05, .24, L), trim, s * (HW - .02), .12, Z0 - L / 2);
    if (s < 0) add(scene, box(.06, .07, L), trim, s * (HW - .02), 1.16, Z0 - L / 2);
    add(scene, box(.26, .12, L), trim, s * (HW - .12), HH - .06, Z0 - L / 2); add(scene, box(.14, .14, L), trim, s * (HW - .06), HH - .18, Z0 - L / 2);
  }
  // runner rug
  const rug = draw(256, 1024, (g, w, h) => { g.fillStyle = '#23404a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d6c29c'; g.lineWidth = 5; g.strokeRect(16, 12, w - 32, h - 24); g.lineWidth = 2; g.strokeRect(28, 22, w - 56, h - 44); for (let y = 70; y < h - 40; y += 74) { g.save(); g.translate(w / 2, y); g.rotate(Math.PI / 4); g.fillStyle = '#8c3b2c'; g.fillRect(-24, -24, 48, 48); g.strokeRect(-24, -24, 48, 48); g.fillStyle = '#d6c29c'; g.fillRect(-8, -8, 16, 16); g.restore(); } blotch(g, w, h, 400, 2, 8, 'rgba(0,0,0,.14)', 'rgba(255,255,255,.06)'); });
  const rm = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 8.2), std({ map: rug, roughness: 1, userData: { inside: true } })); rm.rotation.x = -Math.PI / 2; rm.position.set(0, .012, Z0 - 5.3); rm.receiveShadow = true; scene.add(rm);
  // framed elevations of old houses
  for (let i = 0; i < 3; i++) {
    const art = draw(420, 560, (g, w, h) => {
      g.fillStyle = '#f3efe4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#25363d'; g.lineWidth = 2.4;
      const n = 3 + i % 2, fl = 2 + i % 2, bw = 260, x0 = 80, fh = 96, y0 = 450; g.strokeRect(x0, y0 - fl * fh, bw, fl * fh);
      g.beginPath(); g.moveTo(x0 - 16, y0 - fl * fh); g.lineTo(w / 2, y0 - fl * fh - 58); g.lineTo(x0 + bw + 16, y0 - fl * fh); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(40, y0); g.lineTo(w - 40, y0); g.stroke();
      for (let f = 0; f < fl; f++) for (let k = 0; k < n; k++) { const cx = x0 + (k + .5) * bw / n, y = y0 - f * fh; g.beginPath(); g.moveTo(cx - 17, y - 14); g.lineTo(cx - 17, y - 54); g.arc(cx, y - 54, 17, Math.PI, 0); g.lineTo(cx + 17, y - 14); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(cx, y - 14); g.lineTo(cx, y - 71); g.stroke(); }
      g.beginPath(); for (let x = x0 - 8; x <= x0 + bw + 8; x += 9) { g.moveTo(x, y0 - fh); g.lineTo(x, y0 - fh - 24); } g.moveTo(x0 - 8, y0 - fh - 24); g.lineTo(x0 + bw + 8, y0 - fh - 24); g.stroke();
    });
    const z = Z0 - 3.37 - i * 2.12; add(scene, box(.04, 1.36, 1.04), iron, -HW + .03, 2.62, z);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.96, 1.28), std({ map: art, roughness: .6, userData: { inside: true } })); m.rotation.y = Math.PI / 2; m.position.set(-HW + .053, 2.62, z); m.receiveShadow = true; scene.add(m);
  }
  // far wall opening to the balcony
  const e = rect(HW * 2 + 1, HH, -HW - .5, 0); e.holes.push(arch(1.15, 2.75)); add(scene, push(e, .4), lime, 0, 0, Z0 - L - .4);
  const a = arch(1.33, 2.75, 0, 0, THREE.Shape); a.holes.push(arch(1.17, 2.75)); add(scene, push(a, .035, .014), trim, 0, 0, Z0 - L);
  // balcony: turned balusters and rail
  add(scene, box(5, .16, 1.8), stone, 0, -.08, Z0 - L - 1.25);
  const zr = Z0 - L - 2.0; add(scene, box(5, .08, .15), wood, 0, 1.02, zr, true); add(scene, box(5, .07, .1), wood, 0, .14, zr, true);
  const prof = [[.02, 0], [.03, .05], [.018, .1], [.034, .24], [.04, .36], [.02, .5], [.018, .6], [.032, .68], [.018, .74], [.028, .82]].map(v => new THREE.Vector2(...v));
  const bal = new THREE.InstancedMesh(worldUV(new THREE.LatheGeometry(prof, 14)), wood, 33), M = new THREE.Matrix4(); for (let i = 0; i < 33; i++) bal.setMatrixAt(i, M.makeTranslation(-2.4 + i * .15, .17, zr)); bal.castShadow = true; scene.add(bal);
}

// ---------- the curtain ----------
const cloth = [];
let drape = () => {};
if (CURTAIN) {
  const z = Z0 - L + .3, top = 4.18, NX = small ? 110 : 170, NY = 26, weave = draw(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); for (let i = 0; i < w; i += 4) { g.fillStyle = `rgba(60,20,30,${.05 + rnd() * .1})`; g.fillRect(i, 0, 2, w); g.fillRect(0, i, w, 1); } }, [3, 6]);
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xa02c46, vertexColors: true, map: weave, side: THREE.DoubleSide, roughness: .85, sheen: .35, sheenRoughness: .5, sheenColor: new THREE.Color(0xe08a86), userData: { inside: true } });
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, NX, NY), mat); m.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(m.geometry.attributes.position.count * 3), 3)); m.position.set(0, 0, z); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData.s = s; scene.add(m); cloth.push(m); }
  add(scene, new THREE.CylinderGeometry(.022, .022, 4.1, 20).rotateZ(Math.PI / 2), brass, 0, top + .05, z);
  for (const s of [-1, 1]) { add(scene, new THREE.SphereGeometry(.055, 24, 16), brass, s * 2.08, top + .05, z); add(scene, box(.03, .03, .3), brass, s * 1.95, top + .05, z - .15); }
  const rings = []; for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const k = add(scene, new THREE.TorusGeometry(.036, .006, 8, 24).rotateY(Math.PI / 2), brass, 0, top + .035, z); k.userData = { s, f: i / 8 }; rings.push(k); }
  drape = o => { // o: 0 closed, 1 open. The same cloth gathers into deeper, tighter folds
    const move = Math.sin(o * Math.PI);
    for (const m of cloth) {
      const p = m.geometry.attributes.position, tint = m.geometry.attributes.color, s = m.userData.s; let i = 0;
      for (let b = 0; b <= NY; b++) for (let a = 0; a <= NX; a++, i++) {
        const v = b / NY, u = a / NX, lag = o - move * .13 * v * v; // the hem follows late
        const inner = mix(-.03, 1.3, Math.max(0, lag)), x = mix(1.86, inner, u), f = u * Math.PI * 2 * 9;
        const amp = mix(.07, .1, lag) * (.55 + .45 * v), wob = Math.sin(u * 9 + 1.3) * .5;
        p.setXYZ(i, s * (x + Math.sin(f * 2 + wob) * .006), mix(top, .025, v) + Math.sin(f) * .008 * v, Math.sin(f + wob + v * .35) * amp + Math.sin(u * 5 + v * 2) * .02 * v);
        const deep = .34 + .66 * Math.pow(.5 + .5 * Math.sin(f + wob + v * .35), .8); tint.setXYZ(i, deep, deep, deep); // folds hold shadow
      }
      p.needsUpdate = tint.needsUpdate = true; m.geometry.computeVertexNormals();
    }
    for (const k of rings) k.position.x = k.userData.s * mix(1.84, mix(0, 1.32, o), k.userData.f);
  };
  drape(0);
}

// ---------- Tbilisi beyond the balcony ----------
{
  const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 v;void main(){float t=clamp(v.y*3.2,0.,1.);vec3 c=mix(vec3(1.,.87,.70),vec3(.50,.68,.82),pow(t,.75));gl_FragColor=vec4(c,1.);}' })); scene.add(sky);
  const bump = (x, z, a, b, r) => Math.exp(-((x - a) ** 2 + (z - b) ** 2) / (r * r));
  const H = (x, z) => -25 + 11 * Math.max(0, (-z - 60) / 140) + 58 * bump(x, z, -95, -310, 95) + 34 * bump(x, z, 90, -340, 130) + 17 * bump(x, z, 48, -190, 42) + Math.sin(x * .05 + z * .03) * 2.2;
  const t = new THREE.PlaneGeometry(900, 460, 120, 70).rotateX(-Math.PI / 2); t.translate(0, 0, -250); const q = t.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, H(q.getX(i), q.getZ(i))); t.computeVertexNormals();
  scene.add(new THREE.Mesh(t, std({ color: 0x4c5638, roughness: 1 })));
  const face = draw(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { g.fillStyle = '#54504e'; g.fillRect(16 + c * 62, 22 + r * 80, 28, 46); g.strokeStyle = '#d9cfc0'; g.lineWidth = 4; g.strokeRect(16 + c * 62, 22 + r * 80, 28, 46); } g.fillStyle = '#8b6a50'; g.fillRect(0, 150, w, 7); });
  const N = small ? 420 : 620, up = new THREE.Vector3(0, 1, 0), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), M = new THREE.Matrix4(), C = new THREE.Color();
  const wall = std({ map: face, roughness: .95 }), plain = std({ color: 0xffffff, roughness: 1 });
  const houses = new THREE.InstancedMesh(box(1, 1, 1), [wall, wall, plain, plain, wall, wall], N), roofs = new THREE.InstancedMesh(new THREE.ConeGeometry(.76, 1, 4, 1).rotateY(Math.PI / 4), std({ color: 0xffffff, roughness: 1, flatShading: true }), N);
  const cw = [0xc9b699, 0xb99c80, 0xa9b0a4, 0x93a5ae, 0xcbbfae, 0xb28672, 0xd6cbb9], cr = [0x7a4233, 0x68382b, 0x8a5140, 0x5f4a40, 0x74706a];
  for (let i = 0; i < N; i++) {
    const z = -44 - Math.pow(rnd(), 1.1) * 200, x = (rnd() - .5) * (90 - z * 1.1), w = 6 + rnd() * 7, d = 6 + rnd() * 6, h = 7 + rnd() * 8; Q.setFromAxisAngle(up, (rnd() - .5) * .9); const y = H(x, z) - 2;
    houses.setMatrixAt(i, M.compose(P.set(x, y + h / 2, z), Q, S.set(w, h, d))); houses.setColorAt(i, C.setHex(cw[Math.floor(rnd() * cw.length)]));
    const rh = 1.6 + rnd() * 1.8; roofs.setMatrixAt(i, M.compose(P.set(x, y + h + rh / 2, z), Q, S.set(w * 1.02, rh, d * 1.02))); roofs.setColorAt(i, C.setHex(cr[Math.floor(rnd() * cr.length)]));
  }
  scene.add(houses, roofs);
  const T = small ? 900 : 1700, trees = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std({ color: 0xffffff, roughness: 1, flatShading: true }), T), ct = [0x34452c, 0x43532f, 0x2b3d2a, 0x515a35];
  for (let i = 0; i < T; i++) { const z = -40 - rnd() * 290, x = (rnd() - .5) * (110 - z * 1.2), r = 2.4 + rnd() * 3.4; trees.setMatrixAt(i, M.compose(P.set(x, H(x, z) + r * .7, z), Q, S.set(r, r * (1.1 + rnd() * 1.1), r))); trees.setColorAt(i, C.setHex(ct[i % 4])); }
  scene.add(trees);
  // the television mast on the ridge
  const mast = new THREE.Group(), red = std({ color: 0xb5503c, roughness: .8 }), wht = std({ color: 0xf0e8dc, roughness: .8 }); mast.position.set(-46, H(-46, -290) - 1, -290);
  for (let i = 0; i < 7; i++) { const r = 4.4 * (1 - i / 7.6), b = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(.35, r * .82), r, 7.6, 5), i % 2 ? wht : red); b.position.y = 3.8 + i * 7.6; mast.add(b); }
  scene.add(mast);
}

// ---------- light ----------
{
  const s = new THREE.Scene(), m = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
  s.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), [m('#8fa3ad', .5), m('#8fa3ad', .5), m('#b9c9d2', 1.0), m('#5a4a3c', .35), m('#9db0ba', .7), m('#c9a67d', .55)]));
  const warm = new THREE.Scene(); warm.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), [m('#ffe9cc', 1.35), m('#ecd8c0', .75), m('#efe0ca', .7), m('#d9a878', .8), m('#efe0cc', .8), m('#efe0cc', .8)]));
  for (const [x, y, z, w, h, k] of [[-6, 3, 9.8, 5, 6, 5], [5, 4, 9.8, 2, 7, 3], [9.8, 3, -3, 5, 5, 5], [0, 5.8, 0, 6, 6, 2.5]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m('#fff4e2', k)); p.position.set(x, y, z); p.lookAt(0, 0, 0); s.add(p); }
  const gen = new THREE.PMREMGenerator(renderer), env = gen.fromScene(s, .03).texture, sunny = gen.fromScene(warm, .03).texture;
  scene.traverse(o => { for (const k of [].concat(o.material || [])) if (k.isMeshStandardMaterial) {
    const inside = k === lime || k === trim || k.userData.inside;
    k.envMap = inside ? sunny : env; k.envMapIntensity = inside ? (k === lime || k === trim ? .47 : .36) : k.metalness > .4 ? 1.5 : k === wood ? .95 : .5;
  } });
}
const sun = new THREE.DirectionalLight(0xffd29c, 10); sun.position.set(20, 11, -4); sun.target.position.set(0, 0, -6); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 12, bottom: -12, near: 1, far: 60 }); sun.shadow.mapSize.setScalar(small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(sun, sun.target);
{ const b = new THREE.Mesh(box(.5, 24, 30), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); b.position.set(4.6, 8, 14.95); b.castShadow = true; scene.add(b); } // the house opposite keeps the facade in shade
const cool = new THREE.DirectionalLight(0xbdd3e0, 1.75); cool.position.set(-5, 8.5, 7); cool.target.position.set(0, 2, 0); cool.castShadow = true;
Object.assign(cool.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 }); cool.shadow.mapSize.setScalar(small ? 1024 : 2048); cool.shadow.bias = -.0005; cool.shadow.normalBias = .01; scene.add(cool, cool.target);
const spill = new THREE.SpotLight(0xffc27c, 0, 22, .62, .5, 1.4); spill.position.set(0, 3.5, -4.6); spill.target.position.set(0, -.3, 2.2); spill.castShadow = true; spill.shadow.mapSize.setScalar(1024); spill.shadow.bias = -.002; scene.add(spill, spill.target);
for (const z of [-3.2, -6.4, -9.4]) { const l = new THREE.PointLight(0xffc48c, .8, 7, 1.5); l.position.set(-.5, .45, z); scene.add(l); } // sun bouncing off the parquet
{ // shafts of sunlight standing in the air
  const dir = sun.target.position.clone().sub(sun.position).normalize(), len = 6.4;
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: .026 } },
    vertexShader: 'attribute float t;varying float a;void main(){a=t;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float k;varying float a;void main(){gl_FragColor=vec4(vec3(1.,.82,.58)*k*pow(1.-a,1.4),1.);}' });
  for (const u of [2.3, 5.5, 8.7]) for (const s of [-1, 1]) {
    const q = new THREE.Shape(); q.moveTo(s * .04, .6); q.lineTo(s * .66, .6); q.lineTo(s * .66, 3.05); q.absarc(0, 3.05, .66, s > 0 ? 0 : Math.PI, Math.PI / 2, s < 0); q.lineTo(s * .04, 3.71); q.closePath();
    const g = new THREE.ExtrudeGeometry(q, { depth: 1, steps: 10, bevelEnabled: false, curveSegments: 10 }), p = g.attributes.position, t = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) { const w = t[i] = p.getZ(i); p.setXYZ(i, HW - .02 + dir.x * w * len, p.getY(i) + dir.y * w * len, Z0 - u + p.getX(i) + dir.z * w * len); }
    g.setAttribute('t', new THREE.BufferAttribute(t, 1)); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; scene.add(m);
  }
}
{ // dust in the sunlight
  const n = 420, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = (rnd() - .5) * 4.6; a[i * 3 + 1] = rnd() * 3.6; a[i * 3 + 2] = Z0 - .8 - rnd() * 9.8; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffe6bd, size: .012, map: draw(32, 32, g => { const q = g.createRadialGradient(16, 16, 0, 16, 16, 15); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 32, 32); }), transparent: true, opacity: .6, depthWrite: false })));
}

// ---------- the walk ----------
// p, x, y, z, yaw, pitch
const wide = [[0, -1.85, 2.2, 8.4, 0, .012], [.1, -1.8, 2.2, 8.2, 0, .012], [.34, 0, 1.78, 4.6, 0, .03], [.52, 0, 1.68, .5, 0, 0], [.66, -.25, 1.68, -3.2, -.26, 0], [.8, 0, 1.7, -7.4, 0, 0], [.94, 0, 1.8, -11.1, .05, -.07], [1, 0, 1.82, -11.3, .05, -.06]];
const tall = [[0, 0, 3.35, 11.3, 0, 0], [.1, 0, 3.35, 11.1, 0, 0], [.34, 0, 2.2, 6.4, 0, 0], [.52, 0, 1.7, .6, 0, 0], [.66, -.3, 1.7, -3.2, -.32, 0], [.8, 0, 1.7, -7.4, 0, 0], [.94, 0, 1.85, -11.0, .1, -.05], [1, 0, 1.88, -11.2, .1, -.04]];
function at(path, p, k) { // smooth curve through the marks
  let i = 0; while (i < path.length - 2 && p > path[i + 1][0]) i++;
  const a = path[i], b = path[i + 1], h = b[0] - a[0], t = Math.min(1, Math.max(0, (p - a[0]) / h));
  const m = j => (j <= 0 || j >= path.length - 1) ? 0 : (path[j + 1][k] - path[j - 1][k]) / (path[j + 1][0] - path[j - 1][0]);
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * h * m(i + 1);
}
const s1 = document.getElementById('s1'), s2 = document.getElementById('s2'), s3 = document.getElementById('s3');
let now = -1, goal = 0, mx = 0, my = 0, sx = 0, sy = 0, angle = -1, drawn = 0, path = wide, dirty = true, running = false;
function pose(p) {
  const open = span(p, .1, .43) * 1.5; // radians, just under a right angle
  if (Math.abs(open - angle) > .0005) { angle = open; leaves[0].rotation.y = open; leaves[1].rotation.y = -open * .97; renderer.shadowMap.needsUpdate = true; }
  const o = CURTAIN ? span(p, .7, .9) : 0;
  if (Math.abs(o - drawn) > .0005) { drawn = o; drape(o); renderer.shadowMap.needsUpdate = true; }
  spill.intensity = 95 * span(p, .1, .28) * (1 - span(p, .36, .48));
  const c = i => at(path, p, i), loose = 1 - span(p, .3, .5) * .6;
  camera.position.set(c(1) + sx * .12 * loose, c(2) - sy * .06 * loose, c(3));
  camera.rotation.set(c(5), c(4) - sx * .012, 0, 'YXZ');
  scene.fog.near = mix(60, 26, p);
  const show = (e, v) => { e.style.opacity = v; e.style.visibility = v < .01 ? 'hidden' : 'visible'; };
  show(s1, 1 - span(p, .07, .18)); 
  show(s2, span(p, .57, .63) * (1 - span(p, .71, .77))); show(s3, span(p, .9, .96));
}
function size() {
  const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; path = (w / h < .85 ? tall : wide).map(k => CURTAIN && k[0] === .8 ? [.84, 0, 1.72, -7.0, 0, .01] : k);
  camera.fov = w / h < .85 ? 40 : w / h < 1.35 ? 44 : 38; camera.updateProjectionMatrix(); dirty = true; tick();
}
function read() { const r = walk.getBoundingClientRect(), d = r.height - innerHeight; goal = still.matches || d < 10 ? 0 : Math.min(1, Math.max(0, -r.top / d)); }
let last = 0;
function loop(ms) {
  const dt = Math.min(.25, Math.max(.008, (ms - last) / 1000)), ease = 1 - Math.exp(-dt * 8); last = ms; // same pace on fast and slow devices
  running = false; read();
  if (now < 0) now = goal;
  const dp = goal - now, dx = mx - sx, dy = my - sy;
  now = Math.abs(dp) < .0002 ? goal : now + dp * ease; sx = Math.abs(dx) < .002 ? mx : sx + dx * .07; sy = Math.abs(dy) < .002 ? my : sy + dy * .07;
  const seen = walk.getBoundingClientRect().bottom > 0;
  if (seen) { pose(now); renderer.render(scene, camera); }
  dirty = false; if (now !== goal || sx !== mx || sy !== my) tick();
}
function tick() { if (!running) { running = true; requestAnimationFrame(loop); } } // draws only when something moved
addEventListener('scroll', tick, { passive: true });
if (matchMedia('(hover: hover)').matches && !still.matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; tick(); });
still.addEventListener('change', tick);
new ResizeObserver(size).observe(canvas);
walk.classList.add('go'); // the long scroll exists only when 3D runs
renderer.shadowMap.needsUpdate = true; size();
document.fonts?.ready.then(() => { renderer.shadowMap.needsUpdate = true; tick(); });
