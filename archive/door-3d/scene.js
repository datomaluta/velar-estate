// Velar Estate: a door you walk through by scrolling. Everything is built in code, no models or images.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { gsap } from 'https://cdn.jsdelivr.net/npm/gsap@3.15.1/+esm';
import { ScrollTrigger } from 'https://cdn.jsdelivr.net/npm/gsap@3.15.1/ScrollTrigger/+esm';
gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById('gl'), walk = document.getElementById('walk');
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
// each light redraws its shadow only when told to: the door moves all of them, the breeze only the street light
const reshade = (...l) => (l.length ? l : [sun, cool, spill]).forEach(x => x.shadow.needsUpdate = true);
const scene = new THREE.Scene();
const HAZE = 0xe9d9c4;
scene.fog = new THREE.Fog(HAZE, 140, 2600); // haze thickens with distance, as over the Tbilisi basin
const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 3200);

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
const woodMap = draw(512, 1024, grain('#4d2c19', '#1a0c05', '#7d5536'), [1.4, .7]); // oiled walnut
const woodBump = draw(512, 1024, grain('#808080', '#101010', '#e0e0e0'), [1.4, .7], false);
const roughBump = draw(1024, 1024, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); blotch(g, w, h, 1500, 3, 26, 'rgba(0,0,0,.24)', 'rgba(255,255,255,.22)'); blotch(g, w, h, 4000, 1, 4, 'rgba(0,0,0,.3)', 'rgba(255,255,255,.26)'); }, [.4, .4], false);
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
// photographed surfaces (Poly Haven, CC0): colour, normal, and ARM (ambient occlusion, roughness, metal) per set
THREE.Cache.enabled = true;
const texLoader = new THREE.TextureLoader();
function pbr(name, metres, o = {}) {
  const get = (f, color) => { const t = texLoader.load(`tex/${name}_${f}.webp`, () => tick()); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / metres, 1 / metres); t.anisotropy = 8; if (o.turn) { t.center.set(.5, .5); t.rotation = Math.PI / 2; } if (color) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const arm = get('arm');
  return { map: get('col', true), normalMap: get('nor'), roughnessMap: arm, aoMap: o.ao === false ? null : arm, roughness: 1, metalness: 0 };
}
function add(parent, geo, mat, x = 0, y = 0, z = 0, turn = false) {
  const m = new THREE.Mesh(worldUV(geo, turn), mat); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
function rect(w, h, x = 0, y = 0) { const s = new THREE.Shape(); s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h); s.lineTo(x, y + h); s.closePath(); return s; }
function arch(half, spring, x = 0, y = 0, P = THREE.Path) { const s = new P(); s.moveTo(x - half, y); s.lineTo(x + half, y); s.lineTo(x + half, spring); s.absarc(x, spring, half, 0, Math.PI, false); s.closePath(); return s; }
// a second UV set stretched over one panel, for carving that belongs to that panel and not to the grain
function fitUV(geo) {
  geo.computeBoundingBox(); const b = geo.boundingBox, p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) - b.min.x) / (b.max.x - b.min.x); uv[i * 2 + 1] = (p.getY(i) - b.min.y) / (b.max.y - b.min.y); }
  geo.setAttribute('uv1', new THREE.BufferAttribute(uv, 2)); return geo;
}
const tube = (pts, r, seg = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v => new THREE.Vector3(...v))), seg, r, 8);
const push = (shape, depth, bevel = 0) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 40 });

const wood = std({ ...pbr('wood', 1.1, { turn: true }), color: new THREE.Color(.4, .47, .5), roughness: .62, envMapIntensity: 1 }); // dark wood, pulled from red towards walnut, grain running along each piece
// weather written into the wall by where it is: damp rising from the street, rain streaks, a darker skirt by the plinth
function weather(mat, k = 1) {
  mat.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vW;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}`).replace('#include <map_fragment>', `#include <map_fragment>
{ float edge = 1.05 + .55 * fbm(vW.xy * vec2(1.4, 1.1));
  float damp = 1. - smoothstep(edge - .35, edge, vW.y);
  float tide = smoothstep(.06, 0., abs(vW.y - edge + .05)) * .5;
  float rain = smoothstep(.58, .86, fbm(vec2(vW.x * 6.5, vW.y * .3))) * smoothstep(1.2, 4.5, vW.y);
  float age = fbm(vW.xy * .7) - .5;
  diffuseColor.rgb *= 1. - ${(.2 * k).toFixed(3)} * damp - ${(.07 * k).toFixed(3)} * tide - ${(.06 * k).toFixed(3)} * rain + ${(.06 * k).toFixed(3)} * age; }`);
  };
  mat.customProgramCacheKey = () => 'weather' + k; // the strength is baked into the shader, so each strength is its own program
  return mat;
}
const plaster = weather(std({ ...pbr('brick', .85), normalScale: new THREE.Vector2(1.3, 1.3), aoMapIntensity: .9 }), 1.1); // Tbilisi brick, lime mortar
const molding = weather(std({ ...pbr('lime', 1.2), color: new THREE.Color(1.8, 1.7, 1.52) }), .5); // lime-rendered portal and cornice, painted warm white
const tuff = std({ ...pbr('stone', 1.6), color: 0xd8d0c3 }); // dressed grey stone plinth
const glassDark = std({ color: 0x1b1712, roughness: .05, metalness: .2, transparent: true, opacity: .62, envMapIntensity: 1.4 });
const stone = std({ ...pbr('stone', 1.1), color: 0xcfc7ba });
const brass = std({ color: 0xf0c987, roughness: .3, metalness: .8, envMapIntensity: 2.4 });
const iron = std({ color: 0x1c2022, roughness: .5, metalness: .6 });
const lime = std({ color: 0xefe6d6, bumpMap: roughBump, bumpScale: .5, roughness: .92, envMapIntensity: .55 });
const trim = std({ color: 0xf7f0e3, roughness: .7, envMapIntensity: .55 });

// ---------- facade ----------
// a Sololaki house: lime plaster over brick, a tuff plinth, a painted portal, a threshold worn by a century of feet
{
  const s = rect(30, 13, -15, -.5); s.holes.push(arch(1, 3.2));
  add(scene, push(s, .5), plaster, 0, 0, -.5);
  const ring = (o, i) => { const q = arch(o, 3.2, 0, 0, THREE.Shape); q.holes.push(arch(i, 3.2)); return q; };
  add(scene, push(ring(1.42, 1.02), .1, .02), molding);
  add(scene, push(ring(1.27, 1.05), .17, .02), molding);
  add(scene, push(ring(1.12, 1.0), .11, .015), molding);
  for (const x of [-1, 1]) { add(scene, box(.5, .9, .3), tuff, x * 1.24, .11, .13); add(scene, box(.56, .09, .35), tuff, x * 1.24, .605, .135); add(scene, box(.52, .13, .32), molding, x * 1.24, 3.2, .12); }
  const k = new THREE.Shape(); k.moveTo(-.13, 4.14); k.lineTo(.13, 4.14); k.lineTo(.21, 4.76); k.lineTo(-.21, 4.76); k.closePath();
  add(scene, push(k, .24, .02), molding);
  // cornice, and the plinth that carries the wall
  add(scene, box(30, .16, .24), molding, 0, 7.7, .1); add(scene, box(30, .07, .34), molding, 0, 7.82, .15);
  for (const x of [-1, 1]) { const w = 13.51, c = x * (1.49 + w / 2); add(scene, box(w, .9, .07), tuff, c, .11, .035); add(scene, box(w, .07, .13), tuff, c, .595, .06); }
  // the threshold, hollowed where people step, then the lower step
  const worn = new THREE.BoxGeometry(3.2, .13, 1.0, 48, 1, 16), q = worn.attributes.position;
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i); if (y > 0) q.setY(i, y - .017 * Math.exp(-x * x / .28) * (.55 + .45 * Math.exp(-((z + .15) ** 2) / .12)) - (z > .46 ? .006 : 0)); }
  worn.computeVertexNormals(); add(scene, worn, stone, 0, -.105, .5);
  add(scene, box(3.9, .13, 1.6), stone, 0, -.275, .8); add(scene, push(rect(3.96, 1.63, -1.98, -1.63), .03, .008).rotateX(-Math.PI / 2), stone, 0, -.208, 0);
  const g = add(scene, new THREE.PlaneGeometry(40, 16).rotateX(-Math.PI / 2), std({ ...pbr('setts', 1.6), normalScale: new THREE.Vector2(1.2, 1.2) }), 0, -.34, 8); g.castShadow = false;
  // hairline cracks where an old house settles: off the arch, and low beside the portal
  const crack = (n, len) => draw(512, 512, (c, w, h) => {
    const keep = seed; seed = n; const st = c.createRadialGradient(w * .5, h * .5, 0, w * .5, h * .5, w * .5); st.addColorStop(0, 'rgba(90,56,26,.10)'); st.addColorStop(1, 'rgba(90,56,26,0)'); c.fillStyle = st; c.fillRect(0, 0, w, h);
    const run = (x, y, a, l, wd) => { const pts = [[x, y]]; for (let i = 0; i < l; i++) { a += (rnd() - .5) * .7; x += Math.cos(a) * 9; y += Math.sin(a) * 9; pts.push([x, y]); if (rnd() < .07 && wd > .8) run(x, y, a + (rnd() < .5 ? -.9 : .9), l * .35, wd * .6); }
      for (const [o, col, lw] of [[1.2, 'rgba(255,238,206,.35)', wd], [0, 'rgba(52,30,14,.8)', wd]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); pts.forEach(([X, Y], i) => i ? c.lineTo(X + o, Y + o) : c.moveTo(X + o, Y + o)); c.stroke(); } };
    run(40, 470, -.85, len, 1.8); seed = keep;
  });
  const decal = map => std({ map, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 });
  for (const [x, y, sz, n, l, r] of [[1.78, 4.28, 1.1, 17, 58, 0], [-1.86, 1.55, .8, 29, 40, 1.4]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), decal(crack(n, l))); m.position.set(x, y, .004); m.rotation.z = r; m.receiveShadow = true; scene.add(m); }
  // brass name plate and bell
  const plate = draw(1024, 512, (c, w, h) => { c.fillStyle = '#ecc98c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2408'; c.lineWidth = 8; c.strokeRect(34, 34, w - 68, h - 68); c.fillStyle = '#2b1a06'; c.textAlign = 'center'; c.font = '300 150px "Noto Serif", Georgia, serif'; c.fillText('Velar', w / 2, 235); c.font = '300 104px "Noto Serif", Georgia, serif'; c.fillText('Estate', w / 2, 380); });
  const p = new THREE.Mesh(box(.5, .25, .025), [brass, brass, brass, brass, std({ map: plate, roughness: .4, metalness: .45, envMapIntensity: 1.8 }), brass]);
  p.position.set(1.86, 1.62, .015); p.castShadow = true; scene.add(p);
  const bell = add(scene, new THREE.CylinderGeometry(.045, .055, .03, 32).rotateX(Math.PI / 2), brass, 1.86, 1.36, .015);
  add(scene, new THREE.SphereGeometry(.02, 20, 12), trim, bell.position.x, 1.36, .035);
}

// ---------- the vine ----------
// an old grape vine climbs beside the door and is trained along a wire above it
function vineLeaf() {
  const s = new THREE.Shape(), lobes = [[0, 1], [.95, .86], [-.95, .86], [1.9, .6], [-1.9, .6]];
  for (let i = 0; i <= 160; i++) {
    const a = -Math.PI + i / 160 * Math.PI * 2; let r = .3;
    for (const [c, l] of lobes) r = Math.max(r, l * Math.pow(Math.max(0, Math.cos((a - c) * 1.25)), 1.5));
    r *= 1 + .07 * Math.pow(Math.abs(Math.sin(a * 15)), 3); const d = Math.PI - Math.abs(a); if (d < .5) r *= .3 + .7 * d / .5;
    const x = Math.sin(a) * r, y = Math.cos(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  return new THREE.ShapeGeometry(s, 1);
}
const veins = draw(256, 256, (c, w) => {
  c.fillStyle = '#e4e4dc'; c.fillRect(0, 0, w, w); const o = [128, 160];
  const g = c.createRadialGradient(128, 128, 30, 128, 128, 130); g.addColorStop(0, 'rgba(255,255,240,0)'); g.addColorStop(1, 'rgba(60,60,30,.35)'); c.fillStyle = g; c.fillRect(0, 0, w, w);
  c.strokeStyle = '#fbfbf2'; c.lineCap = 'round';
  for (const [a, l] of [[0, 1], [.95, .86], [-.95, .86], [1.9, .6], [-1.9, .6]]) {
    const tx = 128 + Math.sin(a) * l * 118, ty = 128 - Math.cos(a) * l * 118; c.lineWidth = 3.2; c.beginPath(); c.moveTo(...o); c.lineTo(tx, ty); c.stroke();
    c.lineWidth = 1.4; for (let k = 1; k < 5; k++) { const f = k / 5, bx = o[0] + (tx - o[0]) * f, by = o[1] + (ty - o[1]) * f; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + Math.sin(a + sd * .8) * 26 * (1 - f * .5), by - Math.cos(a + sd * .8) * 26 * (1 - f * .5)); c.stroke(); } }
  }
});
veins.repeat.set(.5, .5); veins.offset.set(.5, .5); veins.wrapS = veins.wrapT = THREE.ClampToEdgeWrapping;
let vine;
{
  const V = (x, y, z) => new THREE.Vector3(x, y, z), curve = c => new THREE.CatmullRomCurve3(c.map(v => V(...v)));
  const trunk = [[2.82, -.4, .2], [2.74, .5, .14], [2.88, 1.3, .11], [2.76, 2.2, .14], [2.86, 3.1, .11], [2.74, 3.9, .13], [2.66, 4.7, .11], [2.5, 5.2, .1], [2.3, 5.42, .1]];
  const west = [[2.3, 5.42, .1], [1.6, 5.46, .11], [.7, 5.43, .1], [-.4, 5.48, .11], [-1.5, 5.44, .1], [-2.6, 5.48, .11], [-3.5, 5.45, .09], [-4.1, 5.5, .08]];
  const east = [[2.66, 4.7, .11], [3.2, 5.1, .11], [4.1, 5.36, .1], [5.2, 5.42, .09]];
  const across = !small; // on a phone the branch over the door would run behind the headline, so it stays on the right
  const parts = [tube(trunk, .034, 64), tube(east, .015, 36), ...(across ? [tube(west, .017, 80)] : [])];
  const N = small ? 150 : 230, leaves = vine = new THREE.InstancedMesh(vineLeaf(), std({ map: veins, roughness: .62, side: THREE.DoubleSide }), N);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), C = new THREE.Color(), tone = [0x7d9444, 0x8ba04c, 0x6f873c, 0x98aa55, 0x84984a, 0xaead5c, 0xbca863];
  let n = 0;
  const leaf = (p, big = 1) => { if (n >= N) return; Q.setFromEuler(E.set(.2 + rnd() * .6, (rnd() - .5) * .9, (rnd() - .5) * 1.3, 'YXZ')); const k = (.065 + rnd() * .05) * big; leaves.setMatrixAt(n, M.compose(p, Q, S.set(k, k, k))); leaves.setColorAt(n, C.setHex(tone[Math.floor(rnd() * (rnd() < .85 ? 5 : 7))])); n++; };
  const shoot = (o, reach) => { // a cane hanging from the wire, leaves at its nodes
    const len = (.3 + rnd() * .65) * reach, sx = (rnd() - .5) * .5, pts = [o.clone(), o.clone().add(V(sx * .3, .1 - len * .25, .12 + rnd() * .1)), o.clone().add(V(sx * .7, -len * .65, .2 + rnd() * .12)), o.clone().add(V(sx, -len, .16 + rnd() * .15))];
    parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, .006, 5)); const c = new THREE.CatmullRomCurve3(pts);
    for (let i = 0; i < 4; i++) leaf(c.getPoint((i + .6) / 4.4).add(V((rnd() - .5) * .08, 0, .03)), 1.1 - i * .08);
  };
  const W = curve(west), Ea = curve(east), T = curve(trunk);
  if (across) for (let i = 0; i <= 8; i++) { const o = W.getPoint((i + rnd() * .6) / 8.6); shoot(o, .3 + rnd() * .25); }
  for (let i = 0; i <= 3; i++) shoot(Ea.getPoint(i / 3), .4);
  for (let i = 0; i < 3; i++) shoot(T.getPoint(.45 + i * .12), .35);
  while (n < N) { const c = across && rnd() < .78 ? W : Ea, o = c.getPoint(rnd()); leaf(o.add(V((rnd() - .5) * .3, -rnd() * .12 + .12, .04 + rnd() * .22)), .95); }
  leaves.count = n; leaves.castShadow = leaves.receiveShadow = true; scene.add(leaves);
  const bark = std({ color: 0x6b5442, bumpMap: woodBump, bumpScale: 3, roughness: .95 });
  add(scene, mergeGeometries(parts), bark);
  add(scene, new THREE.CylinderGeometry(.036, .075, .16, 14), bark, 2.82, -.29, .2); // the trunk flares where it meets the ground
  // the pit it grows from: a gap left in the setts, edged with kerb stones, filled with earth
  const soil = std({ ...pbr('soil', .7), color: 0x8a7764 }), X0 = 2.82, Z0p = .3, pw = .62, pd = .46;
  const pit = add(scene, new THREE.BoxGeometry(pw, .06, pd, 12, 1, 10), soil, X0, -.36, Z0p); const pq = pit.geometry.attributes.position;
  for (let i = 0; i < pq.count; i++) if (pq.getY(i) > 0) pq.setY(i, pq.getY(i) + .012 * Math.sin(pq.getX(i) * 31) * Math.cos(pq.getZ(i) * 23) - .01 * Math.hypot(pq.getX(i) / pw, pq.getZ(i) / pd)); pit.geometry.computeVertexNormals();
  for (const [x, z, w, d] of [[X0, Z0p + pd / 2 + .04, pw + .16, .08], [X0 - pw / 2 - .04, Z0p, .08, pd], [X0 + pw / 2 + .04, Z0p, .08, pd]]) add(scene, new THREE.BoxGeometry(w, .1, d), stone, x, -.32, z);
}

// ---------- the old lantern ----------
const lamp = new THREE.PointLight(0xffb45e, 0, 9, 1.5), flame = std({ color: 0xfff0d2, emissive: 0xffb45e, emissiveIntensity: 0, roughness: .4 }), pane = std({ color: 0xfff2dc, emissive: 0xff9d3c, emissiveIntensity: 0, roughness: .12, transparent: true, opacity: .26, side: THREE.DoubleSide, depthWrite: false });
let halo;
{
  const g = new THREE.Group(); g.position.set(0, 3.7, .8); scene.add(g);
  // wrought iron arm growing from the keystone
  const arm = new THREE.CatmullRomCurve3([[0, .62, -.56], [0, .78, -.42], [0, .8, -.18], [0, .7, -.02], [0, .56, 0]].map(v => new THREE.Vector3(...v)));
  add(g, new THREE.TubeGeometry(arm, 40, .016, 10), iron); add(g, new THREE.TorusGeometry(.075, .011, 10, 28, 4.7).rotateY(Math.PI / 2), iron, 0, .66, -.3); add(g, new THREE.CylinderGeometry(.07, .07, .03, 24).rotateX(Math.PI / 2), iron, 0, .6, -.55);
  add(g, new THREE.TorusGeometry(.035, .009, 8, 24), iron, 0, .5, 0);
  // six-sided cage, wider at the top
  add(g, new THREE.ConeGeometry(.23, .15, 6), iron, 0, .345, 0); add(g, new THREE.CylinderGeometry(.075, .09, .06, 6), iron, 0, .43, 0); add(g, new THREE.SphereGeometry(.03, 16, 12), iron, 0, .475, 0);
  add(g, new THREE.CylinderGeometry(.215, .205, .03, 6), iron, 0, .262, 0); add(g, new THREE.CylinderGeometry(.13, .12, .035, 6), iron, 0, -.15, 0); add(g, new THREE.ConeGeometry(.09, .09, 6).rotateX(Math.PI), iron, 0, -.21, 0); add(g, new THREE.SphereGeometry(.022, 14, 10), iron, 0, -.27, 0);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, A = new THREE.Vector3(Math.sin(a) * .2, .25, Math.cos(a) * .2), B = new THREE.Vector3(Math.sin(a) * .125, -.135, Math.cos(a) * .125); add(g, new THREE.TubeGeometry(new THREE.LineCurve3(A, B), 1, .0085, 8), iron); }
  g.traverse(o => { if (o.isMesh) o.castShadow = false; });
  const gl = new THREE.Mesh(new THREE.CylinderGeometry(.193, .12, .385, 6, 1, true), pane); gl.position.y = .058; g.add(gl);
  add(g, new THREE.CylinderGeometry(.016, .016, .1, 14), brass, 0, -.09, 0).castShadow = false;
  const f = new THREE.Mesh(new THREE.SphereGeometry(.045, 20, 16), flame); f.scale.y = 1.5; f.position.y = .03; g.add(f);
  const glow = draw(128, 128, c => { const q = c.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,205,130,1)'); q.addColorStop(.18, 'rgba(255,170,80,.45)'); q.addColorStop(1, 'rgba(255,140,50,0)'); c.fillStyle = q; c.fillRect(0, 0, 128, 128); });
  halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false })); halo.scale.setScalar(1.9); halo.position.set(0, .04, .1); g.add(halo);
  lamp.position.set(0, 3.68, .95); scene.add(lamp);
}

// ---------- the door ----------
// two walnut leaves: a fielded lower panel, a carved middle, glazed tops behind wrought iron, a fanlight above
const relief = draw(512, 1024, (g, w, h) => { // height map of the carving: grey ground, rounded ridges
  g.fillStyle = '#787878'; g.fillRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round';
  const ridge = (path, wd) => { for (let k = 0; k < 7; k++) { const v = 124 + k * 18; g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = wd * (1 - k / 7.5); g.beginPath(); path(); g.stroke(); } };
  const bud = (x, y, rx, ry, a) => { for (let k = 0; k < 7; k++) { const v = 124 + k * 18, f = 1 - k / 8; g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(x, y, rx * f, ry * f, a, 0, 7); g.fill(); } };
  ridge(() => g.roundRect(16, 16, w - 32, h - 32, 6), 9);
  ridge(() => { g.moveTo(256, 968); g.lineTo(256, 252); }, 20);
  for (const y of [800, 600, 410]) for (const s of [-1, 1]) {
    ridge(() => { g.moveTo(256, y + 40); g.bezierCurveTo(256 + s * 40, y + 10, 256 + s * 150, y - 10, 256 + s * 168, y - 118); const cx = 256 + s * 118, cy = y - 118, a0 = s > 0 ? 0 : Math.PI; for (let t = 0; t <= 1.001; t += .02) { const r = 50 * (1 - t * .8), an = a0 - s * t * Math.PI * 1.7; g.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); } }, 17);
    bud(256 + s * 72, y + 14, 34, 12, -s * .35); bud(256 + s * 128, y - 26, 28, 11, -s * .95); bud(256 + s * 30, y - 46, 22, 9, -s * 1.25);
  }
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; bud(256 + Math.cos(a) * 40, 188 + Math.sin(a) * 40, 30, 12, a); }
  bud(256, 188, 18, 18, 0); bud(256, 978, 74, 20, 0); for (const s of [-1, 1]) bud(256 + s * 58, 952, 26, 10, s * .6);
}, null, false);
relief.channel = 1;
const carved = std({ map: wood.map, roughnessMap: wood.roughnessMap, color: new THREE.Color(.4, .47, .5), bumpMap: relief, bumpScale: 7, aoMap: relief, aoMapIntensity: 1, roughness: .7, envMapIntensity: .8 });
glassDark.side = THREE.DoubleSide;
const leaves = []; let fan;
function frame(w, h, t) { const s = rect(w, h, -w / 2, -h / 2), i = rect(w - t * 2, h - t * 2, -w / 2 + t, -h / 2 + t); s.holes.push(i); return push(s, .012, .011); }
function leaf(side) {
  const g = new THREE.Group(); g.position.set(side * .998, 0, -.27); scene.add(g); leaves.push(g);
  const X = x => -side * x, W = .996, H = 3.19, x0 = Math.min(X(0), X(W)), w = W - .26, top = [2.42, 3.05];
  // the leaf itself, open where the glass goes
  const core = rect(W, H, x0, 0); core.holes.push(rect(w, top[1] - top[0], x0 + .13, top[0]));
  add(g, push(core, .035).translate(0, 0, -.0175), wood);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, top[1] - top[0]), glassDark); glass.position.set(X(W / 2), (top[0] + top[1]) / 2, 0); g.add(glass);
  for (const face of [1, -1]) {
    const f = new THREE.Group(); if (face < 0) f.rotation.y = Math.PI; g.add(f);
    const x = v => (face > 0 ? X(v) : -X(v)), z = .032, cx = x(W / 2);
    add(f, box(.13, H, .036), wood, x(.065), H / 2, z); add(f, box(.13, H, .036), wood, x(W - .065), H / 2, z);
    for (const [a, b] of [[0, .28], [.95, 1.07], [2.3, 2.42], [3.05, 3.19]]) add(f, box(w, b - a, .034), wood, cx, (a + b) / 2, z, true);
    for (const [a, b] of [[.28, .95], [1.07, 2.3], top]) add(f, frame(w, b - a, .045), wood, cx, (a + b) / 2, .026);
    // lower panel: raised field with a lozenge
    add(f, push(rect(w - .22, .44, -(w - .22) / 2, -.22), .004, .02), wood, cx, .615, .018);
    const d = add(f, new THREE.ConeGeometry(.23, .05, 4, 1).rotateY(Math.PI / 4).rotateX(Math.PI / 2), wood, cx, .615, .062); d.scale.set(1.15, .85, 1);
    // middle panel: arched field, carved
    add(f, fitUV(push(arch((w - .2) / 2, .32, 0, -.52, THREE.Shape), .006, .012)), carved, cx, 1.66, .018);
    // brass pull on the meeting stile
    const hx = x(W - .062);
    add(f, push(rect(.06, .34, -.03, -.17), .004, .004), brass, hx, 1.3, .05);
    add(f, new THREE.CapsuleGeometry(.013, .22, 8, 20), brass, hx, 1.32, .112);
    for (const y of [1.22, 1.42]) add(f, new THREE.CylinderGeometry(.011, .014, .06, 18).rotateX(Math.PI / 2), brass, hx, y, .081);
  }
  // wrought iron over the glass, street side
  const c = X(W / 2), m = (top[0] + top[1]) / 2, hw = w / 2 - .02, hh = (top[1] - top[0]) / 2 - .02, zi = .006, ring = (x, y, r) => Array.from({ length: 25 }, (_, i) => [x + Math.cos(i / 24 * Math.PI * 2) * r, y + Math.sin(i / 24 * Math.PI * 2) * r, zi]);
  const bars = [ring(c, m, .15), ring(c - .255, m, .06), ring(c + .255, m, .06)];
  for (const dx of [-.15, .15]) bars.push([[c + dx, m - hh, zi], [c + dx, m + hh, zi]]);
  for (const s of [-1, 1]) { bars.push([[c + s * .15, m, zi], [c + s * .195, m, zi]], [[c + s * .315, m, zi], [c + s * hw, m, zi]]); }
  add(g, mergeGeometries(bars.map(p => tube(p, .0075, p.length > 2 ? 48 : 2))), iron);
  if (side > 0) {
    add(g, box(.05, H, .03), wood, X(W), H / 2, .06);
    // the knocker: a heavy ring on a boss
    add(g, new THREE.SphereGeometry(.03, 20, 14), brass, c, 1.7, .07).scale.z = .6;
    const k = add(g, new THREE.TorusGeometry(.075, .012, 12, 40), brass, c, 1.63, .078); k.rotation.x = -.12;
  }
  for (const y of [.35, 1.6, 2.85]) add(g, new THREE.CylinderGeometry(.016, .016, .16, 16), brass, 0, y, .04);
}
leaf(-1); leaf(1);
{ // transom and fanlight with a wrought iron sunburst
  add(scene, box(2.0, .11, .16), wood, 0, 3.25, -.25, true);
  const s = arch(1, 3.3, 0, 3.3, THREE.Shape), i = arch(.9, 3.36, 0, 3.36); s.holes.push(i); add(scene, push(s, .08, .008), wood, 0, 0, -.3);
  const z = -.255, y0 = 3.34, arc = (r, a = 0, b = Math.PI, n = 40) => Array.from({ length: n + 1 }, (_, k) => [Math.cos(a + (b - a) * k / n) * r, y0 + Math.sin(a + (b - a) * k / n) * r, z]);
  const bars = [arc(.16), arc(.52)];
  for (let k = 1; k < 8; k++) { const t = k / 8 * Math.PI; bars.push([[Math.cos(t) * .16, y0 + Math.sin(t) * .16, z], [Math.cos(t) * .9, y0 + Math.sin(t) * .9, z]]); }
  for (let k = 0; k < 8; k++) { const t = (k + .5) / 8 * Math.PI; bars.push(arc(.055, 0, Math.PI * 2, 20).map(([x, y]) => [x + Math.cos(t) * .72, y - y0 + y0 + Math.sin(t) * .72, z])); }
  bars.push([[-.9, y0 + .002, z], [.9, y0 + .002, z]]);
  add(scene, mergeGeometries(bars.map(p => tube(p, .009, p.length > 2 ? 56 : 2))), iron);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(.94, 48, 0, Math.PI), fan = std({ color: 0x2d2822, emissive: 0xffb760, emissiveIntensity: 0, roughness: .06, metalness: .2, transparent: true, opacity: .88 }));
  glass.position.set(0, 3.33, -.285); scene.add(glass);
}

// ---------- the hall ----------
const shade = std({ color: 0xfff6e6, emissive: 0xffbe74, emissiveIntensity: 0, roughness: .35 });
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
  const rug = draw(256, 1024, (g, w, h) => { g.fillStyle = '#3a3f2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d6c29c'; g.lineWidth = 5; g.strokeRect(16, 12, w - 32, h - 24); g.lineWidth = 2; g.strokeRect(28, 22, w - 56, h - 44); for (let y = 70; y < h - 40; y += 74) { g.save(); g.translate(w / 2, y); g.rotate(Math.PI / 4); g.fillStyle = '#8c3b2c'; g.fillRect(-24, -24, 48, 48); g.strokeRect(-24, -24, 48, 48); g.fillStyle = '#d6c29c'; g.fillRect(-8, -8, 16, 16); g.restore(); } blotch(g, w, h, 400, 2, 8, 'rgba(0,0,0,.14)', 'rgba(255,255,255,.06)'); });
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
  for (const x of [-1.85, 1.85]) { const z = Z0 - L; add(scene, new THREE.CylinderGeometry(.06, .06, .03, 24).rotateX(Math.PI / 2), brass, x, 2.1, z + .03); add(scene, new THREE.CylinderGeometry(.01, .01, .16, 10).rotateX(Math.PI / 2), brass, x, 2.1, z + .1); add(scene, new THREE.CylinderGeometry(.035, .05, .05, 20), brass, x, 2.13, z + .18); const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 24, 18), shade); m.position.set(x, 2.24, z + .18); scene.add(m); }
  // balcony: turned balusters and rail
  add(scene, box(5, .16, 1.8), stone, 0, -.08, Z0 - L - 1.25);
  const zr = Z0 - L - 2.0; add(scene, box(5, .08, .15), wood, 0, 1.02, zr, true); add(scene, box(5, .07, .1), wood, 0, .14, zr, true);
  const prof = [[.02, 0], [.03, .05], [.018, .1], [.034, .24], [.04, .36], [.02, .5], [.018, .6], [.032, .68], [.018, .74], [.028, .82]].map(v => new THREE.Vector2(...v));
  const bal = new THREE.InstancedMesh(worldUV(new THREE.LatheGeometry(prof, 14)), wood, 33), M = new THREE.Matrix4(); for (let i = 0; i < 33; i++) bal.setMatrixAt(i, M.makeTranslation(-2.4 + i * .15, .17, zr)); bal.castShadow = true; scene.add(bal);
}

// ---------- Tbilisi beyond the balcony ----------
// Mtatsminda seen from Sololaki: a wooded ridge rising to the left, the TV tower on its summit, the funicular cut
// straight down the slope, Mama Daviti half way up, and the old town's tin and tile roofs filling the basin below
let skin, town, beacon, redLight;
{
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 32, 20), skin = new THREE.ShaderMaterial({ uniforms: { low: { value: new THREE.Color() }, high: { value: new THREE.Color() }, stars: { value: 0 } }, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 low,high;uniform float stars;varying vec3 v;float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}void main(){float t=clamp(v.y*3.2,0.,1.);vec3 c=mix(low,high,pow(t,.75));vec3 q=v*150.,i=floor(q);float s=step(.992,h(i))*smoothstep(.32,.0,length(fract(q)-.5));c+=stars*s*t*vec3(.9,.92,1.);gl_FragColor=vec4(c,1.);}' })); scene.add(sky);
  const bump = (x, z, a, b, rx, rz = rx) => Math.exp(-((x - a) ** 2) / (rx * rx) - ((z - b) ** 2) / (rz * rz));
  // the basin floor, the long climb to the ridge, the ridge itself falling away to the right, the summit
  const H = (x, z) => -25 + .06 * Math.max(0, -z - 150) + 85 * bump(x, z, -8, -830, 700, 230) * (1 - .4 * Math.tanh((x + 8) / 380)) + 22 * bump(x, z, -23, -820, 170, 110) + 3 * Math.sin(x * .021 + z * .013) + 1.6 * Math.sin(x * .07 - z * .05);
  const t = new THREE.PlaneGeometry(3000, 1500, 240, 130).rotateX(-Math.PI / 2); t.translate(0, 0, -760); const q = t.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, H(q.getX(i), q.getZ(i))); t.computeVertexNormals();
  const woods = draw(512, 512, (g, w, h) => { g.fillStyle = '#34402a'; g.fillRect(0, 0, w, h); blotch(g, w, h, 900, 3, 14, 'rgba(14,22,10,.5)', 'rgba(96,110,64,.35)'); blotch(g, w, h, 60, 30, 90, 'rgba(20,26,14,.25)', 'rgba(120,110,70,.18)'); }, [1 / 60, 1 / 60]);
  scene.add(new THREE.Mesh(worldUV(t), std({ map: woods, roughness: 1 }))); // seen from a kilometre away, a forest is a mottled texture
  const face = draw(256, 256, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { g.fillStyle = '#4f4b49'; g.fillRect(16 + c * 62, 22 + r * 80, 28, 46); g.strokeStyle = '#d9cfc0'; g.lineWidth = 4; g.strokeRect(16 + c * 62, 22 + r * 80, 28, 46); } g.fillStyle = '#7d5d45'; g.fillRect(0, 150, w, 9); g.fillStyle = 'rgba(120,80,50,.5)'; for (let c = 0; c < 4; c++) g.fillRect(8 + c * 62, 150, 44, 34); });
  const N = small ? 700 : 1100, up = new THREE.Vector3(0, 1, 0), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), M = new THREE.Matrix4(), C = new THREE.Color();
  const lit = draw(256, 256, (g, w) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, w); for (const [c, r, k] of [[0, 0, '#ffb45a'], [2, 0, '#ff9f45'], [3, 1, '#ffc67a'], [1, 1, '#d98436'], [1, 2, '#ffb45a']]) { g.fillStyle = k; g.fillRect(18 + c * 62, 24 + r * 80, 24, 42); } });
  const wall = town = std({ map: face, emissiveMap: lit, emissive: 0xffffff, emissiveIntensity: 0, roughness: .95 }), plain = std({ color: 0xffffff, roughness: 1 });
  const houses = new THREE.InstancedMesh(box(1, 1, 1), [wall, wall, plain, plain, wall, wall], N), roofs = new THREE.InstancedMesh(new THREE.ConeGeometry(.76, 1, 4, 1).rotateY(Math.PI / 4), std({ color: 0xffffff, roughness: .75, metalness: .25, flatShading: true }), N);
  const cw = [0xd3c2a6, 0xc4a98c, 0xb7b2a4, 0xa9b3b4, 0xd6cbb8, 0xbf9a83, 0xe0d6c4, 0xc8b089], cr = [0x8c8a86, 0x7a7975, 0x9a6046, 0x7b3f30, 0x6e6a66, 0xa27a5c, 0x5d5c5a]; // tin, rusted tin, old tile
  let n = 0;
  for (let k = 0; k < N * 3 && n < N; k++) {
    const z = -40 - Math.pow(rnd(), 1.15) * 560, x = (rnd() - .5) * (120 - z * 1.25), y = H(x, z) - 2;
    if (y > 24 && rnd() < .9) continue; // the upper slope is woods, with only a few houses
    const w = 7 + rnd() * 8, d = 7 + rnd() * 7, h = 8 + rnd() * 9; Q.setFromAxisAngle(up, (rnd() - .5) * .9);
    houses.setMatrixAt(n, M.compose(P.set(x, y + h / 2, z), Q, S.set(w, h, d))); houses.setColorAt(n, C.setHex(cw[Math.floor(rnd() * cw.length)]));
    const rh = 1.4 + rnd() * 2.2; roofs.setMatrixAt(n, M.compose(P.set(x, y + h + rh / 2, z), Q, S.set(w * 1.04, rh, d * 1.04))); roofs.setColorAt(n, C.setHex(cr[Math.floor(rnd() * cr.length)])); n++;
  }
  houses.count = roofs.count = n; scene.add(houses, roofs);
  const T = small ? 2400 : 4200, trees = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std({ color: 0xffffff, roughness: 1, flatShading: true }), T), ct = [0x2c3a24, 0x36452a, 0x243322, 0x414b2c, 0x323f27, 0x4a4f30];
  for (let i = 0; i < T; i++) { const z = -40 - Math.pow(rnd(), .8) * 900, x = (rnd() - .5) * (160 - z * 1.4), lift = H(x, z), r = (2.2 + rnd() * 3) * (lift > 30 ? 1.25 : 1); if (lift < 10 && rnd() < .55) { i--; continue; }
    trees.setMatrixAt(i, M.compose(P.set(x, lift + r * .6, z), Q.identity(), S.set(r, r * (1.05 + rnd() * .9), r))); trees.setColorAt(i, C.setHex(ct[i % 6])); }
  scene.add(trees);
  // the funicular: a straight pale cut through the trees, from the old town up to the summit
  { const a = new THREE.Vector3(70, 0, -560), b = new THREE.Vector3(-6, 0, -806), seg = 40, pts = [];
    for (let i = 0; i <= seg; i++) { const p = a.clone().lerp(b, i / seg); p.y = H(p.x, p.z) + .6; pts.push(p); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 1.6, 4), std({ color: 0xbfb39b, roughness: 1 })); scene.add(m); }
  // the funicular's upper station: a long white arcade along the summit, left of the tower
  { const x0 = -84, z0 = -818, y0 = H(x0, z0), g = new THREE.Group(); g.position.set(x0, y0, z0); g.rotation.y = .12; scene.add(g);
    const white = std({ color: 0xece6da, roughness: .8 }), dark = std({ color: 0x3e3a35, roughness: .9 });
    g.add(new THREE.Mesh(box(64, 9, 14), white)).position.y = 4.5; const r = new THREE.Mesh(box(66, 1.2, 15), white); r.position.y = 9.6; g.add(r);
    for (let i = 0; i < 15; i++) { const w = new THREE.Mesh(box(2.4, 5, .4), dark); w.position.set(-29 + i * 4.15, 4.6, 7.1); g.add(w); } }
  // Mama Daviti: a small stone church with two conical domes, half way up the mountain
  { const x0 = 52, z0 = -660, y0 = H(x0, z0), g = new THREE.Group(); g.position.set(x0, y0, z0); scene.add(g);
    const st = std({ color: 0xcdb99a, roughness: .9 }), tin = std({ color: 0x9aa3a6, roughness: .5, metalness: .5 });
    g.add(new THREE.Mesh(box(11, 7, 16), st)).position.y = 3.5;
    for (const [x, z, h] of [[0, -3, 13], [-4.2, 6.5, 10]]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, h, 8), st); d.position.set(x, h / 2, z); g.add(d); const c = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.4, 8), tin); c.position.set(x, h + 1.7, z); g.add(c); } }
  // the TV tower, 1972: splayed red-and-white lattice legs, a white shaft, a round two-deck platform, a banded mast
  { const x0 = -20, z0 = -830, y0 = H(x0, z0) - 1, Ht = 100, g = new THREE.Group(); g.position.set(x0, y0, z0); scene.add(g);
    const bands = (n, top = 1) => draw(8, 256, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#f2efe8' : '#b8352a'; c.fillRect(0, h - (i + 1) * h / n * top, w, h / n * top + 1); } }, null);
    const red = std({ map: bands(12), roughness: .6, metalness: .3 }), mast = std({ map: bands(14), roughness: .6, metalness: .3 }), white = std({ color: 0xf1eee8, roughness: .5, metalness: .2 }), glass = std({ color: 0x3a4550, roughness: .2, metalness: .5 });
    const legs = [], foot = .14 * Ht, knee = .31 * Ht;
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, A = new THREE.Vector3(Math.cos(a) * foot, 0, Math.sin(a) * foot), B = new THREE.Vector3(Math.cos(a) * .03 * Ht, knee, Math.sin(a) * .03 * Ht);
      const len = A.distanceTo(B), leg = new THREE.Mesh(new THREE.CylinderGeometry(.35, .7, len, 6), red); leg.position.copy(A).add(B).multiplyScalar(.5); leg.quaternion.setFromUnitVectors(up, B.clone().sub(A).normalize()); g.add(leg); legs.push(A, B);
      for (let k = 1; k < 6; k++) { const f = k / 6, p = A.clone().lerp(B, f), a2 = a + Math.PI / 2, A2 = new THREE.Vector3(Math.cos(a2) * foot, 0, Math.sin(a2) * foot), B2 = new THREE.Vector3(Math.cos(a2) * .03 * Ht, knee, Math.sin(a2) * .03 * Ht), p2 = A2.lerp(B2, f); // bracing between neighbouring legs
        const bl = p.distanceTo(p2), br = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, bl, 4), white); br.position.copy(p).add(p2).multiplyScalar(.5); br.quaternion.setFromUnitVectors(up, p2.clone().sub(p).normalize()); g.add(br); } }
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.018 * Ht, .024 * Ht, .58 * Ht, 16), red); shaft.position.y = .29 * Ht; g.add(shaft);
    for (const [y, r, h] of [[.47, .072, .024], [.505, .064, .02], [.53, .05, .012]]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(r * Ht, r * Ht, h * Ht, 32), white); d.position.y = y * Ht; g.add(d); }
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(.073 * Ht, .073 * Ht, .009 * Ht, 32, 1, true), glass); ring.position.y = .468 * Ht; g.add(ring);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.004 * Ht, .014 * Ht, .42 * Ht, 10), mast); top.position.y = .79 * Ht; g.add(top);
    for (const y of [.68, .8]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.022 * Ht, .022 * Ht, .008 * Ht, 16), white); d.position.y = y * Ht; g.add(d); }
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(.0015 * Ht, .0025 * Ht, .05 * Ht, 6), white); tip.position.y = 1.02 * Ht; g.add(tip);
    // at night: a chain of white lights along legs and shaft, red warning lamps at the top
    const pts = [], add3 = v => pts.push(v.x, v.y, v.z);
    for (let i = 0; i < legs.length; i += 2) for (let k = 0; k <= 10; k++) add3(legs[i].clone().lerp(legs[i + 1], k / 10));
    for (let k = 0; k <= 40; k++) { const y = (.31 + k / 40 * .73) * Ht; add3(new THREE.Vector3(0, y, 0)); }
    for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; add3(new THREE.Vector3(Math.cos(a) * .073 * Ht, .47 * Ht, Math.sin(a) * .073 * Ht)); }
    const dot = draw(32, 32, c => { const q = c.createRadialGradient(16, 16, 0, 16, 16, 15); q.addColorStop(0, '#fff'); q.addColorStop(.35, 'rgba(255,240,220,.6)'); q.addColorStop(1, 'rgba(255,230,200,0)'); c.fillStyle = q; c.fillRect(0, 0, 32, 32); });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    g.add(new THREE.Points(geo, beacon = new THREE.PointsMaterial({ color: 0xfff1dc, size: 7, map: dot, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })));
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute([0, 1.045 * Ht, 0, 0, .9 * Ht, 0, 0, .58 * Ht, 0], 3));
    g.add(new THREE.Points(rg, redLight = new THREE.PointsMaterial({ color: 0xff3b2a, size: 12, map: dot, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))); }
}

// ---------- light ----------
{
  const s = new THREE.Scene(), m = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
  s.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), [m('#cfc0a8', .6), m('#cfc0a8', .6), m('#dfe2e0', 1.0), m('#7d6650', .5), m('#dccfb8', .85), m('#c9a67d', .55)]));
  const warm = new THREE.Scene(); warm.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), [m('#ffe9cc', 1.35), m('#ecd8c0', .75), m('#efe0ca', .7), m('#d9a878', .8), m('#efe0cc', .8), m('#efe0cc', .8)]));
  for (const [x, y, z, w, h, k] of [[-6, 3, 9.8, 5, 6, 5], [5, 4, 9.8, 2, 7, 3], [9.8, 3, -3, 5, 5, 5], [0, 5.8, 0, 6, 6, 2.5]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m('#fff4e2', k)); p.position.set(x, y, z); p.lookAt(0, 0, 0); s.add(p); }
  const gen = new THREE.PMREMGenerator(renderer), env = gen.fromScene(s, .03).texture, sunny = gen.fromScene(warm, .03).texture;
  const outdoor = [];
  scene.traverse(o => { for (const k of [].concat(o.material || [])) if (k.isMeshStandardMaterial) {
    const inside = k === lime || k === trim || k.userData.inside;
    k.envMap = inside ? sunny : env; k.envMapIntensity = inside ? (k === lime || k === trim ? .47 : .36) : k.metalness > .4 ? 1.5 : k === wood || k === carved ? .95 : .7;
    if (!inside) outdoor.push(k);
  } });
  // a real sky: a sunny old-town crossroads, photographed in 360°, lights and reflects in everything outside
  new RGBELoader().load('tex/sky.hdr', t => { t.mapping = THREE.EquirectangularReflectionMapping; const sky = gen.fromEquirectangular(t).texture; t.dispose(); for (const k of outdoor) { k.envMap = sky; k.needsUpdate = true; } tick(); });
}
const sun = new THREE.DirectionalLight(0xffd29c, 10); sun.position.set(20, 11, -4); sun.target.position.set(0, 0, -6); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 12, bottom: -12, near: 1, far: 60 }); sun.shadow.mapSize.setScalar(small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(sun, sun.target);
{ const b = new THREE.Mesh(box(.5, 24, 30), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); b.position.set(4.6, 8, 14.95); b.castShadow = true; scene.add(b); } // the house opposite keeps the facade in shade
const cool = new THREE.DirectionalLight(0xffe2b8, 5.2); cool.position.set(-9, 7, 5.2); cool.target.position.set(0, 2, 0); cool.castShadow = true;
Object.assign(cool.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 }); cool.shadow.mapSize.setScalar(small ? 1024 : 2048); cool.shadow.bias = -.0005; cool.shadow.normalBias = .01; scene.add(cool, cool.target);
const canopy = new THREE.Group();
{ // a plane tree across the street, seen only by its shade
  const l = new THREE.Shape(); l.moveTo(0, -.13); l.quadraticCurveTo(.09, 0, 0, .15); l.quadraticCurveTo(-.09, 0, 0, -.13);
  const n = 420, t = new THREE.InstancedMesh(new THREE.ShapeGeometry(l, 4), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false, depthWrite: false }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3(), dir = cool.position.clone().sub(cool.target.position).normalize();
  const twigs = Array.from({ length: 26 }, (_, i) => i < 17 ? [-7.4 + rnd() * 4.6, 3.6 + rnd() * 2.6] : [2.0 + rnd() * 3.2, 3.4 + rnd() * 2.4]); // where the shade falls on the wall
  for (let i = 0; i < n; i++) { const w = twigs[i % 26]; P.set(w[0] + (rnd() - .5) * 1.5, w[1] + (rnd() - .5) * 1.1, 0).addScaledVector(dir, 4.6 + rnd() * .8); const k = .32 + rnd() * .4; t.setMatrixAt(i, M.compose(P, Q.setFromEuler(E.set((rnd() - .5) * 1.4, (rnd() - .5) * 1.4, rnd() * 6)), S.set(k, k, k))); }
  t.castShadow = true; t.frustumCulled = false;
  canopy.position.set(-1.5, -6, 14); t.position.copy(canopy.position).negate(); canopy.add(t); scene.add(canopy); // swings from a trunk across the street
}
for (const l of [sun, cool]) l.shadow.autoUpdate = false;
const spill = new THREE.SpotLight(0xffc27c, 0, 22, .62, .5, 1.4); spill.shadow.autoUpdate = false; spill.position.set(0, 3.5, -4.6); spill.target.position.set(0, -.3, 2.2); spill.castShadow = true; spill.shadow.mapSize.setScalar(1024); spill.shadow.bias = -.002; scene.add(spill, spill.target);
const bounce = [];
for (const z of [-3.2, -6.4, -9.4]) { const l = new THREE.PointLight(0xffc48c, .8, 7, 1.5); l.position.set(-.5, .45, z); scene.add(l); bounce.push(l); } // sun bouncing off the parquet
let shafts;
{ // shafts of sunlight standing in the air
  const dir = sun.target.position.clone().sub(sun.position).normalize(), len = 6.4;
  const mat = shafts = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: .026 } },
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

// ---------- day and night ----------
const moon = new THREE.HemisphereLight(0x5f7fc0, 0x1a1d2c, 0); scene.add(moon);
const skylight = new THREE.HemisphereLight(0xc9dcf5, 0x8a6e55, 0); scene.add(skylight); // blue sky and warm street bounce, the light that lives in shadows
const base = new Map(); scene.traverse(o => { for (const k of [].concat(o.material || [])) if (k.isMeshStandardMaterial) base.set(k, k.envMapIntensity); });
const col = (...h) => h.map(x => new THREE.Color(x)); // day, sunset, night
const PAL = { sun: col(0xffd29c, 0xff8a4a, 0x8fa8e6), out: col(0xffe6c4, 0xff9e6a, 0x7f97d6), haze: col(HAZE, 0xd98a62, 0x1b2440), high: col(0x7fadd1, 0x6a6a9c, 0x0b1226), low: col(0xffdeb3, 0xf59a62, 0x27335a) };
const three = (list, n, to) => n < .5 ? to.copy(list[0]).lerp(list[1], n * 2) : to.copy(list[1]).lerp(list[2], n * 2 - 1);
function mood(n) { // 0 noon, 1 night
  const day = 1 - span(n, 0, .8), on = span(n, .62, .78), blink = n > .6 && n < .95 ? .82 + .18 * Math.sin(n * 190) : 1, l = on * blink;
  three(PAL.sun, n, sun.color); sun.intensity = mix(1.0, 10, day); three(PAL.out, n, cool.color); cool.intensity = mix(.42, 5.2, day);
  three(PAL.haze, n, scene.fog.color); three(PAL.high, n, skin.uniforms.high.value); three(PAL.low, n, skin.uniforms.low.value); skin.uniforms.stars.value = span(n, .75, 1);
  for (const [k, v] of base) k.envMapIntensity = v * mix(.1, 1, day);
  moon.intensity = .55 * (1 - day); skylight.intensity = .6 * day * (1 - span(walkState.p, .55, .72)); shafts.uniforms.k.value = .026 * day;
  lamp.intensity = 8.5 * l; flame.emissiveIntensity = 7 * l; pane.emissiveIntensity = 1.3 * l; pane.opacity = mix(.26, .5, l); halo.material.opacity = .6 * l;
  shade.emissiveIntensity = 2.6 * on; town.emissiveIntensity = 2.2 * on; beacon.opacity = .95 * on; redLight.opacity = on; fan.emissiveIntensity = 1.15 * on; fan.color.setHex(0x2d2822);
  bounce.forEach((b, i) => { b.intensity = mix(.8, 5.2, on); b.position.set(on > .01 ? [0, -1.7, 1.7][i] : -.5, on > .01 ? 2.3 : .45, on > .01 ? [-4.4, -10.9, -10.9][i] : [-3.2, -6.4, -9.4][i]); });
}

// ---------- the walk ----------
// p, x, y, z, yaw, pitch
const wide = [[0, -1.85, 2.2, 8.4, 0, .012], [.07, -1.8, 2.2, 8.2, 0, .012], [.4, 0, 1.85, 4.6, 0, .02], [.72, 0, 1.75, .2, 0, .01], [1, 0, 1.75, -4.3, 0, .015]];
const tall = [[0, 0, 3.35, 11.3, 0, 0], [.07, 0, 3.35, 11.1, 0, 0], [.4, 0, 2.3, 6.2, 0, 0], [.72, 0, 1.8, .3, 0, 0], [1, 0, 1.75, -4.0, 0, 0]];
function at(path, p, k) { // smooth curve through the marks
  let i = 0; while (i < path.length - 2 && p > path[i + 1][0]) i++;
  const a = path[i], b = path[i + 1], h = b[0] - a[0], t = Math.min(1, Math.max(0, (p - a[0]) / h));
  const m = j => (j <= 0 || j >= path.length - 1) ? 0 : (path[j + 1][k] - path[j - 1][k]) / (path[j + 1][0] - path[j - 1][0]);
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * h * m(i + 1);
}
const s1 = document.getElementById('s1'), s2 = document.getElementById('s2');
const root = document.documentElement;
let night = root.dataset.mode === 'dark' ? 1 : 0, dusk = night;
const walkState = { p: 0 }; // driven by GSAP ScrollTrigger
let mx = 0, my = 0, sx = 0, sy = 0, angle = -1, path = wide, running = false;
function pose(p) {
  const open = span(p, .07, .56) * 1.5; // radians, just under a right angle
  if (Math.abs(open - angle) > .0005) { angle = open; leaves[0].rotation.y = open; leaves[1].rotation.y = -open * .97; reshade(); }
  spill.intensity = 95 * span(p, .07, .3) * (1 - span(p, .46, .64));
  const c = i => at(path, p, i), loose = 1 - span(p, .3, .5) * .6;
  camera.position.set(c(1) + sx * .12 * loose, c(2) - sy * .06 * loose, c(3));
  camera.rotation.set(c(5), c(4) - sx * .012, 0, 'YXZ');
  scene.fog.near = mix(160, 90, p); skylight.intensity = .6 * (1 - dusk) * (1 - span(p, .55, .72));
  const show = (e, v) => { e.style.opacity = v; e.style.visibility = v < .01 ? 'hidden' : 'visible'; };
  show(s1, 1 - span(p, .05, .2)); show(s2, span(p, .82, .95));
}
// ---------- the lens ----------
// shade in the corners where light cannot reach (GTAO, desktop only), then the photograph: a little grain, a soft vignette
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
let gtao = null;
// glows, glass, decals, dust and invisible shadow casters live on layer 1, which the shading pass does not see
scene.traverse(o => { const m = o.material; if (o.isSprite || o.isPoints || (m && !Array.isArray(m) && (m.transparent || m.colorWrite === false))) o.layers.set(1); });
camera.layers.enable(1);
if (!small) { gtao = new GTAOPass(scene, camera, 2, 2); const draw = gtao.render.bind(gtao); gtao.render = (...a) => { camera.layers.disable(1); draw(...a); camera.layers.enable(1); }; gtao.updateGtaoMaterial({ radius: .45, distanceExponent: 1.6, thickness: 1.2, scale: 1.25, samples: 12 }); gtao.blendIntensity = 1; composer.addPass(gtao); }
composer.addPass(new OutputPass());
const film = new ShaderPass({ uniforms: { tDiffuse: { value: null }, seed: { value: 0 }, aspect: { value: 1 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float seed,aspect;varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 q=(vUv-.5)*vec2(aspect,1.);float v=smoothstep(1.15,.35,length(q));c.rgb*=mix(.8,1.,v);
float g=h(vUv*vec2(1733.,977.)+seed)-.5;c.rgb+=g*.035*(1.-c.rgb*.6);gl_FragColor=c;}` });
composer.addPass(film);
function size() {
  const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); composer.setPixelRatio(Math.min(renderer.getPixelRatio(), small ? 1.6 : 1.5)); composer.setSize(w, h); film.uniforms.aspect.value = w / h; camera.aspect = w / h; path = w / h < .85 ? tall : wide;
  camera.fov = w / h < .85 ? 40 : w / h < 1.35 ? 44 : 38; camera.updateProjectionMatrix(); tick();
}
let last = 0, breezeAt = 0;
const breezy = () => !still.matches && !document.hidden && walkState.p < .2; // the street is only alive while you stand in it
function loop(ms) {
  const dt = Math.min(.25, Math.max(.008, (ms - last) / 1000)); last = ms;
  running = false;
  const dx = mx - sx, dy = my - sy;
  sx = Math.abs(dx) < .002 ? mx : sx + dx * (1 - Math.exp(-dt * 4.2)); sy = Math.abs(dy) < .002 ? my : sy + dy * (1 - Math.exp(-dt * 4.2));
  if (dusk !== night) { dusk = still.matches ? night : dusk < night ? Math.min(night, dusk + dt / 2.2) : Math.max(night, dusk - dt / 1.6); mood(dusk); }
  const seen = walk.getBoundingClientRect().bottom > 0, breeze = seen && breezy();
  if (breeze && ms - breezeAt > 40) { // plane tree in a light wind: two slow swells and a quicker shiver, ~25 shadow updates a second
    breezeAt = ms; const t = ms / 1000;
    canopy.rotation.z = .006 * Math.sin(t * .55) + .003 * Math.sin(t * 1.37 + 1) + .0012 * Math.sin(t * 3.1);
    canopy.rotation.x = .004 * Math.sin(t * .42 + 2) + .0015 * Math.sin(t * 2.3);
    reshade(cool);
  }
  if (seen) { pose(walkState.p); film.uniforms.seed.value = (ms % 1000) / 7; composer.render(); }
  if (sx !== mx || sy !== my || dusk !== night || breeze) tick();
}
function tick() { if (!running) { running = true; requestAnimationFrame(loop); } } // draws only when something moved
addEventListener('mode', e => { night = e.detail === 'dark' ? 1 : 0; tick(); });
if (matchMedia('(hover: hover)').matches && !still.matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; tick(); });
still.addEventListener('change', tick);
document.addEventListener('visibilitychange', tick);
new ResizeObserver(size).observe(canvas);
mood(dusk);
if (!still.matches) { // the long scroll exists only when 3D runs and motion is welcome
  walk.classList.add('go');
  gsap.to(walkState, { p: 1, ease: 'none', onUpdate: tick, scrollTrigger: { trigger: walk, start: 'top top', end: 'bottom bottom', scrub: .9 } });
}
reshade(); size();
document.fonts?.ready.then(() => { reshade(); ScrollTrigger.refresh(); tick(); });
