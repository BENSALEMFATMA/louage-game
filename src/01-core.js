// Engine: canvas, input, sound, saving, scenes.
const W = 960, H = 540, TAU = Math.PI * 2, INK = '#2b1b1e';
const cv = document.getElementById('game'), main = cv.getContext('2d');
let c = main, K = 1, rot = false, time = 0;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const seeded = n => () => ((n = Math.imul(n ^ n >>> 15, 1 | n) + 0x6D2B79F5 | 0, n ^ n >>> 14) >>> 0) / 4294967296;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function fit() {
  const w = innerWidth, h = innerHeight;
  rot = h > w * 1.15 && w < 640;               // phone held upright: turn the whole game
  const s = rot ? Math.min(h / W, w / H) : Math.min(w / W, h / H);
  K = clamp(s * (devicePixelRatio || 1), .75, 2.5);
  cv.width = Math.round(W * K); cv.height = Math.round(H * K);
  cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px';
  cv.style.transform = `translate(-50%,-50%)${rot ? ' rotate(90deg)' : ''}`;
}
addEventListener('resize', fit); fit();

// ---------- Saved game ----------
const FRESH = () => ({ ch: 1, best2: 0, best3: 0, at: null, money: 2, jasmine: 0, baraka: 0, rings: 0, cats: [], done: {}, who: 'lina', best: 0,
  names: { lina: 'Fatma', salma: 'Wafa', nour: 'Emna' }, mute: false });
let S = FRESH();
try { const o = JSON.parse(localStorage.getItem('louage')); if (o) {
  const old = { lina: 'Lina', salma: 'Salma', nour: 'Nour' }, names = { ...S.names }; // first version's names give way to the new ones
  for (const k in names) if (o.names?.[k] && o.names[k] !== old[k]) names[k] = o.names[k];
  S = { ...S, ...o, names };
} } catch {}
const save = () => { try { localStorage.setItem('louage', JSON.stringify(S)); } catch {} };
const newGame = (ch = 1) => { S = { ...FRESH(), ch, money: ch === 2 ? 20 : 2, names: S.names, mute: S.mute, best: S.best, best2: S.best2, best3: S.best3 }; save(); };
const once = (key, pts) => { if (S.done[key]) return false; S.done[key] = 1; S.baraka += pts; save(); return true; };

// ---------- Input ----------
const MAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  Space: 'jump', KeyE: 'act', Enter: 'act', Tab: 'swap', KeyM: 'mute' };
const held = new Set(), hits = new Set(), ptrs = new Map();
let touch = matchMedia('(pointer: coarse)').matches, btns = [], pads = [];
const typing = () => !!document.querySelector('dialog[open]');
addEventListener('keydown', e => {
  if (typing() || e.ctrlKey || e.metaKey || e.altKey) return;
  const n = /^(Digit|Numpad)([1-9])$/.exec(e.code), a = n ? n[2] : MAP[e.code];
  if (!a) return;
  if (a === 'swap' && e.shiftKey) return;       // Shift+Tab still leaves the game
  e.preventDefault(); wake();
  if (!e.repeat) { held.add(a); hits.add(a); if (a === 'mute') toggleMute(); }
});
addEventListener('keyup', e => { const n = /^(Digit|Numpad)([1-9])$/.exec(e.code); held.delete(n ? n[2] : MAP[e.code]); });
addEventListener('blur', () => { held.clear(); ptrs.clear(); });
function at(e) {
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  return rot ? { x: y * W, y: (1 - x) * H } : { x: x * W, y: y * H };
}
const inside = (p, b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); cv.focus({ preventScroll: true }); wake(); touch = e.pointerType !== 'mouse';
  const p = at(e); ptrs.set(e.pointerId, p); try { cv.setPointerCapture(e.pointerId); } catch {}
  tapAt(p);
});
cv.addEventListener('pointermove', e => { const p = at(e); mouse = p; if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { ...p, pad: ptrs.get(e.pointerId).pad }); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => ptrs.delete(e.pointerId));
let mouse = { x: -1, y: -1 };
function tapAt(p) {
  if (fade.to) return;
  for (let i = btns.length; i--;) if (inside(p, btns[i])) { btns[i].fn(); return; }
  for (const b of pads) if (inside(p, b)) { p.pad = 1; hits.add(b.a); return; }
  if (modal) modal.tap?.(p); else scene?.tap?.(p);
}
const down = a => held.has(a) || (!modal && pads.some(b => b.a === a && [...ptrs.values()].some(p => inside(p, b))));
const hit = a => hits.has(a);

// ---------- Sound: a small darbuka and a lead, all synthesised ----------
let ac, out, nextT = 0, beat = 0, tune = null, noise;
const HIJAZ = [0, 1, 4, 5, 7, 8, 10], hz = d => 293.66 * 2 ** ((HIJAZ[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7)) / 12);
const _ = null, TUNES = {
  title:  { bpm: 92,  v: [4,_,5,4,3,_,2,_,3,_,4,3,2,1,0,_, 0,_,2,3,4,_,5,_,4,3,2,1,0,_,_,_] },
  medina: { bpm: 100, v: [0,_,2,_,3,4,3,2,1,_,2,1,0,_,_,_, 4,_,4,5,6,_,5,4,3,4,3,2,1,_,0,_] },
  rush:   { bpm: 134, v: [0,0,2,_,3,_,2,3,4,_,3,2,1,2,0,_, 4,4,5,_,7,_,5,4,3,_,4,3,2,1,0,_] },
  // Mezwed in the louage: a quick 6/8, one note per step, _ holds the note because the bag never stops blowing
  drive:  { bpm: 88, mezwed: 1, r: 'D.tT.tDDtT.t', v: [4,_,4,5,4,3, 4,_,_,3,2,3, 4,_,4,5,4,3, 2,_,3,2,1,_, 2,_,2,3,2,1, 2,_,3,4,3,2, 1,_,2,1,0,1, 0,_,_,_,_,_,
    4,_,5,6,5,4, 5,_,_,4,3,4, 5,_,4,3,4,5, 4,_,_,_,3,2, 3,_,3,4,3,2, 3,_,2,1,2,3, 2,1,2,1,0,1, 0,_,_,_,_,_] },
  sidi:   { bpm: 84,  v: [7,_,_,6,5,_,4,_,5,_,4,3,4,_,_,_, 4,_,5,_,3,_,2,_,1,_,2,1,0,_,_,_] },
  wedding:{ bpm: 130, v: [4,4,_,5,4,_,3,2,3,3,_,4,3,_,2,1, 2,2,_,3,4,_,5,4,3,2,1,2,0,_,0,_] } };
function wake() {
  if (!ac) try {
    ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = S.mute ? 0 : .5; out.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * .2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch { ac = null; }
  if (ac?.state === 'suspended' && !document.hidden) ac.resume().catch(() => {});
}
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function toggleMute() { S.mute = !S.mute; if (out) out.gain.value = S.mute ? 0 : .5; save(); }
function tone(f, t, d, type = 'triangle', v = .12, f2) {
  if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02);
}
function tek(t, v) { const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = noise; f.type = 'bandpass'; f.frequency.value = 3200; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .06); b.connect(f).connect(g).connect(out); b.start(t); b.stop(t + .1); }
// Two reed pipes, a hair apart in pitch, squeezed through one nasal filter. Quarter tones, as on a real mezwed.
const MEZWED = [0, 1.5, 3, 5, 7, 8.5, 10], pipeHz = d => 440 * 2 ** (MEZWED[d] / 12);
function pipes(f, t, d, grace) {
  const g = ac.createGain(), nose = ac.createBiquadFilter(), soft = ac.createBiquadFilter(); nose.type = 'peaking'; nose.frequency.value = 1500; nose.Q.value = 1.4; nose.gain.value = 11; soft.type = 'lowpass'; soft.frequency.value = 4200;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.026, t + .012); g.gain.setValueAtTime(.026, t + d); g.gain.linearRampToValueAtTime(0, t + d + .02);
  for (const [type, k] of [['sawtooth', 1], ['square', 1.008]]) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime((grace || f) * k, t); if (grace) o.frequency.setValueAtTime(f * k, t + .045); o.connect(nose); o.start(t); o.stop(t + d + .03); }
  nose.connect(soft).connect(g).connect(out);
}
// One step of a tune at time t; len is the step's length
function playStep(q, b, t, len) {
  const R = q.r || 'D.T..TD.T.D.T.tt', r = R[b % R.length];
  if (r === 'D') tone(120, t, .22, 'sine', .32, 55); else if (r !== '.') tek(t, r === 'T' ? .2 : .09);
  if (q.mezwed) { const i = b % q.v.length, n = q.v[i]; if (n != null) { let k = 1; while (q.v[i + k] === _ && i + k < q.v.length) k++; pipes(pipeHz(n), t, k * len, k > 1 && pipeHz(n + 1)); } return; }
  if (b % 2 === 0) { const n = q.v[(b / 2) % q.v.length]; if (n != null) { tone(hz(n), t, .34, 'triangle', .1); tone(hz(n) * 2.005, t, .16, 'sawtooth', .014); } }
  if (b % 16 === 0) tone(hz(0) / 4, t, 1.1, 'triangle', .13);
}
function music() {
  if (!ac || ac.state !== 'running' || !tune) return;
  if (Mine.ride(tune === 'drive')) { nextT = 0; return; }
  const q = TUNES[tune]; if (nextT < ac.currentTime) nextT = ac.currentTime + .05;
  while (nextT < ac.currentTime + .15) {
    const len = 30 / q.bpm / 2; playStep(q, beat, nextT, len); beat++; nextT += len;
  }
}
const SFX = { ok: [[660, 0], [880, .07]], bad: [[190, 0], [140, .09]], coin: [[988, 0], [1319, .06]], blip: [[520, 0]], jump: [[340, 0, 620]], win: [[587, 0], [740, .1], [880, .2], [1175, .32]], horn: [[415, 0], [415, .16]], meow: [[700, 0, 480]] };
function sfx(n) { if (!ac || ac.state !== 'running') return; for (const [f, d, g] of SFX[n]) tone(f, ac.currentTime + d, n === 'blip' ? .05 : .16, n === 'bad' || n === 'horn' ? 'square' : 'triangle', n === 'blip' ? .03 : .11, g); }

// ---------- Scenes, floating text ----------
const SCENES = {}; let scene = null, modal = null, fade = { a: 0, to: null }, fx = [], shake = 0;
function go(name, arg) { if (!fade.to) fade.to = [name, arg]; }
function setScene(name, arg) { modal = null; fx = []; held.clear(); ptrs.clear(); scene = SCENES[name](arg); scene.name = name; tune = scene.tune || 'medina'; beat = 0; scene.enter?.(); }
const pop = (text, x, y, col = '#fff') => fx.push({ text, x, y, col, t: 1.3, vy: -46 });
function burst(x, y, cols, n = 14) { for (let i = 0; i < n; i++) fx.push({ x, y, col: pick(cols), t: rand(.5, 1.1), vx: rand(-150, 150), vy: rand(-230, -40), g: 420, r: rand(2.5, 6) }); }

function step(dt) {
  time += dt; shake = Math.max(0, shake - dt * 3);
  if (fade.to) { fade.a += dt * 3.2; if (fade.a >= 1) { const [n, a] = fade.to; fade.to = null; fade.a = 1; setScene(n, a); } }
  else fade.a = Math.max(0, fade.a - dt * 2.6);
  if (modal) modal.update?.(dt); else if (!fade.to) scene?.update?.(dt);
  scene?.always?.(dt);
  for (const p of fx) { p.t -= dt; p.vy += (p.g || 0) * dt; p.y += p.vy * dt; p.x += (p.vx || 0) * dt; }
  fx = fx.filter(p => p.t > 0); hits.clear();
}
function render() {
  c = main; btns = []; pads = []; c.setTransform(K, 0, 0, K, 0, 0); c.clearRect(0, 0, W, H);
  c.save(); if (shake && !calm) c.translate(rand(-7, 7) * shake, rand(-5, 5) * shake);
  scene?.draw?.(); c.restore();
  for (const p of fx) { c.globalAlpha = clamp(p.t * 2.5, 0, 1); if (p.text) T(p.text, p.x, p.y, 24, p.col, { al: 'center', big: 1, line: INK }); else { c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); } } c.globalAlpha = 1;
  if (modal) { btns = []; pads = []; modal.draw(); }
  if (fade.a > 0) { c.fillStyle = '#123a72'; const r = (1 - fade.a) * 620; c.beginPath(); c.rect(0, 0, W, H); c.arc(W / 2, H / 2, Math.max(0, r), 0, TAU, true); c.fill(); }
  cv.style.cursor = btns.some(b => inside(mouse, b)) ? 'pointer' : 'default';
}
