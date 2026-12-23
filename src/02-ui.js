// Text, shapes, panels, dialogue and the cards shown around mini-games.
const BIG = 'Lalezar, "Arial Black", Impact, sans-serif', BODY = '"Baloo Bhaijaan 2", "Trebuchet MS", "Segoe UI", sans-serif';
const COL = { lina: '#c4552d', salma: '#8a4a34', nour: '#8d2348', blue: '#1557b0', deep: '#123a72', cream: '#fff8ea', sun: '#ffc93c', red: '#d6352b', pink: '#e0357f' };
const font = (s, big, w = 600) => big ? `${s}px ${BIG}` : `${w} ${s}px ${BODY}`;
function T(s, x, y, size, col, o = {}) {
  c.font = font(size, o.big, o.w); c.textAlign = o.al || 'left'; c.textBaseline = o.base || 'alphabetic';
  if (o.line) { c.strokeStyle = o.line; c.lineWidth = o.lw || size / 5; c.lineJoin = 'round'; c.strokeText(s, x, y, o.max); }
  c.fillStyle = col; c.fillText(s, x, y, o.max);
}
const wraps = new Map();
function wrap(s, w, size, big) {
  const k = s + w + size + big + document.fonts?.status; if (wraps.has(k)) return wraps.get(k);
  c.font = font(size, big); const out = []; let l = '';
  for (const word of s.split(' ')) { const n = l ? l + ' ' + word : word; if (l && c.measureText(n).width > w) { out.push(l); l = word; } else l = n; }
  out.push(l); if (wraps.size > 400) wraps.clear(); wraps.set(k, out); return out;
}
function para(s, x, y, w, size, col, o = {}) { const L = wrap(s, w, size, o.big); L.forEach((l, i) => T(l, x, y + i * size * 1.3, size, col, o)); return L.length * size * 1.3; }
function P(fill, line, lw) { if (fill) { c.fillStyle = fill; c.fill(); } if (line !== 0) { c.strokeStyle = line || INK; c.lineWidth = lw || 2; c.lineJoin = c.lineCap = 'round'; c.stroke(); } }
function box(x, y, w, h, r, fill, line, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); P(fill, line, lw); }
function ell(x, y, a, b, fill, line, lw, ro = 0) { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), ro, 0, TAU); P(fill, line, lw); }
function poly(p, fill, line, lw, open) { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); if (!open) c.closePath(); P(fill, line, lw); }
const paths = new Map();
function pth(d, fill, line, lw) { let p = paths.get(d); if (!p) paths.set(d, p = new Path2D(d)); if (fill) { c.fillStyle = fill; c.fill(p); } if (line !== 0) { c.strokeStyle = line || INK; c.lineWidth = lw || 2; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } }
function grad(y0, y1, ...cols) { const g = c.createLinearGradient(0, y0, 0, y1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; }
function button(label, x, y, w, h, fn, o = {}) {
  const on = o.on || inside(mouse, { x, y, w, h });
  box(x, y + 4, w, h, 12, INK, 0); box(x, y + (on ? 1 : 0), w, h, 12, on ? COL.sun : o.col || '#fff', INK, 2.5);
  T(label, x + w / 2, y + h / 2 + 2 + (on ? 1 : 0), o.size || 21, on ? INK : o.ink || INK, { al: 'center', base: 'middle', big: o.big, max: w - 18, w: 700 });
  btns.push({ x: x - 3, y: y - 3, w: w + 6, h: h + 8, fn: () => { sfx('ok'); fn(); } });
}
// Tile border in the spirit of Qallaline ceramics
function tiles(x, y, w, s = 18) {
  c.save(); c.beginPath(); c.rect(x, y, w, s); c.clip(); c.fillStyle = '#f7e9bf'; c.fillRect(x, y, w, s);
  for (let i = x; i < x + w; i += s) { poly([i, y + s / 2, i + s / 2, y, i + s, y + s / 2, i + s / 2, y + s], COL.blue, 0); poly([i + s * .28, y + s / 2, i + s / 2, y + s * .28, i + s * .72, y + s / 2, i + s / 2, y + s * .72], COL.sun, 0); ell(i, y, s * .16, s * .16, '#2f8f5b', 0); ell(i, y + s, s * .16, s * .16, '#2f8f5b', 0); }
  c.restore();
}
const live = document.getElementById('live');

// ---------- Dialogue ----------
const isGirl = w => w in COL && w in S.names;
const nameOf = w => S.names[w] || CAST[w]?.name || '';
const fill = s => s.replace(/\{(\w+)\}/g, (m, k) => S.names[k] || m);
function portrait(who, emo) {
  const bob = calm ? 0 : Math.sin(time * 2.2) * 3;
  c.save(); c.beginPath(); c.rect(0, 0, W, 392); c.clip();
  if (isGirl(who)) girl(who, emo && emo !== '!' ? 'front' : 'q', 150, 905 + bob, 800);
  else if (CAST[who]) npc(150, 700 + bob, CAST[who].kid ? 3.4 : 2.75, CAST[who], time, true);
  c.restore();
  if (emo) emote(emo, 258, (CAST[who]?.kid ? 215 : 165) + bob);
}
function emote(e, x, y) {
  c.save(); c.translate(x, y); const p = 1 + (calm ? 0 : Math.sin(time * 7) * .08); c.scale(p, p);
  if (e === '!') { poly([-12, -46, 14, -50, 7, -8, -5, -8], COL.red, '#fff', 5); ell(0, 8, 8, 8, COL.red, '#fff', 5); }
  if (e === 'heart') pth('M0 14C-34-10-22-38 0-20C22-38 34-10 0 14Z', COL.pink, '#fff', 4);
  if (e === 'sweat') pth('M0-34C16-10 18 8 0 10C-18 8-16-10 0-34Z', '#7fd0f5', '#fff', 4);
  if (e === 'spark') for (const [a, b, s] of [[0, -18, 1], [26, 6, .6], [-20, 10, .5]]) { c.save(); c.translate(a, b); c.scale(s, s); pth('M0-26Q3-3 24 0Q3 3 0 26Q-3 3-24 0Q-3-3 0-26Z', COL.sun, '#fff', 4); c.restore(); }
  if (e === 'dots') { box(-34, -28, 68, 34, 17, '#fff', INK, 3); for (const i of [-1, 0, 1]) ell(i * 16, -11, 4, 4, INK, 0); }
  if (e === 'anger') for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); pth('M5-22Q5-5 22-5', null, '#fff', 11); pth('M5-22Q5-5 22-5', null, COL.red, 6); }
  c.restore();
}
function talkBox(who, text, shown) {
  box(24, 386, 912, 138, 20, INK, 0); box(24, 382, 912, 138, 20, COL.cream, INK, 3);
  c.save(); c.beginPath(); c.roundRect(26, 384, 908, 134, 18); c.clip(); tiles(26, 504, 908, 16); c.restore();
  if (who) { const n = nameOf(who); c.font = font(25, 1); const w = c.measureText(n).width + 40; box(48, 362, w, 40, 12, COL[who] || COL.blue, INK, 3); T(n, 68, 391, 25, '#fff', { big: 1 }); }
  const L = wrap(text, 830, 24); let left = shown; L.forEach((l, i) => { T(l.slice(0, Math.max(0, left)), 64, 433 + i * 31, 24, INK, { w: 600 }); left -= l.length + 1; });
}
const dim = a => { c.fillStyle = `rgba(18,40,80,${a})`; c.fillRect(0, 0, W, H); };
function say(who, text, emo) {
  text = fill(text); live.textContent = nameOf(who) + ': ' + text;
  return new Promise(res => {
    let n = 0, b = 0; const next = () => { if (n < text.length) n = 1e4; else { modal = null; res(); } };
    modal = { kind: 'say', tap: next, update(dt) { n += dt * 58; b += dt; if (n < text.length && b > .06) { b = 0; sfx('blip'); } if (hit('act') || hit('jump')) next(); },
      draw() { dim(.32); portrait(who, emo); talkBox(who, text, n);
        if (n >= text.length) { const y = 488 + (calm ? 0 : Math.sin(time * 6) * 3); poly([896, y, 916, y, 906, y + 11], COL.red, INK, 2); } } };
  });
}
function ask(who, text, opts, emo) {
  text = fill(text); opts = opts.map(fill); live.textContent = nameOf(who) + ': ' + text + ' ' + opts.map((o, i) => `${i + 1}: ${o}`).join('. ');
  return new Promise(res => {
    let sel = -1, n = 0; const end = i => { modal = null; res(i); };
    modal = { kind: 'ask', tap() { n = 1e4; }, update(dt) { n += dt * 70; if (hit('down')) sel = (sel + 1) % opts.length; if (hit('up')) sel = (sel + opts.length - (sel < 0 ? 0 : 1)) % opts.length; if ((hit('act') || hit('jump'))) { if (sel >= 0) return end(sel); n = 1e4; sel = 0; } for (let i = 0; i < opts.length; i++) if (hit(String(i + 1))) return end(i); },
      draw() { dim(.32); portrait(who, emo); talkBox(who, text, n);
        opts.forEach((o, i) => button(`${i + 1}. ${o}`, 390, 350 - (opts.length - i) * 58, 536, 46, () => end(i), { on: sel === i, size: 20 })); } };
  });
}
// Mini-game card: explains the game and lets the player choose who plays
function chooseGirl(title, ar, lines, talents) {
  live.textContent = title + '. ' + lines.join(' ') + ' ' + Object.entries(talents).map(([k, v], i) => `${i + 1}: ${nameOf(k)}, ${v}`).join('. ');
  return new Promise(res => {
    const ids = Object.keys(talents); let sel = Math.max(0, ids.indexOf(S.who)); const end = i => { S.who = ids[i]; modal = null; res(ids[i]); };
    modal = { kind: 'card', update() { if (hit('left')) sel = (sel + 2) % 3; if (hit('right')) sel = (sel + 1) % 3; if (hit('act') || hit('jump')) return end(sel); ids.forEach((q, i) => hit(String(i + 1)) && modal && end(i)); },
      draw() {
        dim(.62); box(70, 26, 820, 494, 24, INK, 0); box(70, 20, 820, 494, 24, COL.cream, INK, 3);
        c.save(); c.beginPath(); c.roundRect(72, 22, 816, 490, 22); c.clip(); tiles(72, 22, 816, 20); c.restore();
        T(title, 104, 88, 40, COL.blue, { big: 1 }); T(ar, 856, 88, 36, COL.red, { big: 1, al: 'right' });
        lines.forEach((l, i) => T(l, 104, 120 + i * 25, 19, INK, { max: 750 }));
        T('Who takes this one?', W / 2, 218, 23, COL.red, { big: 1, al: 'center' });
        ids.forEach((q, i) => { const x = 104 + i * 256, w = 240, on = sel === i || inside(mouse, { x, y: 232, w, h: 262 });
          box(x, 236, w, 262, 16, INK, 0); box(x, 232, w, 262, 16, on ? COL.sun : '#fff', INK, 3);
          c.save(); c.beginPath(); c.roundRect(x + 2, 234, w - 4, 150, 14); c.clip(); c.fillStyle = COL[q]; c.globalAlpha = .22; c.fillRect(x, 232, w, 152); c.globalAlpha = 1; girl(q, 'front', x + w / 2, 640, 400); c.restore();
          T(nameOf(q), x + w / 2, 412, 26, COL[q], { big: 1, al: 'center' }); wrap(talents[q], w - 24, 17).forEach((l, j) => T(l, x + w / 2, 436 + j * 21, 17, INK, { al: 'center' }));
          btns.push({ x, y: 232, w, h: 262, fn: () => { sfx('ok'); end(i); } }); });
      } };
  });
}
function result(title, rows, stars) {
  sfx('win'); live.textContent = title + '. ' + rows.map(r => r.join(' ')).join('. ');
  return new Promise(res => {
    let t = 0; const end = () => { modal = null; res(); };
    modal = { kind: 'result', update(dt) { t += dt; if (t > .5 && (hit('act') || hit('jump'))) end(); },
      draw() {
        dim(.62); const h = 250 + rows.length * 34, y = (H - h) / 2;
        box(240, y + 6, 480, h, 24, INK, 0); box(240, y, 480, h, 24, COL.cream, INK, 3); c.save(); c.beginPath(); c.roundRect(242, y + 2, 476, h - 4, 22); c.clip(); tiles(242, y + 2, 476, 20); c.restore();
        T(title, W / 2, y + 74, 36, COL.blue, { big: 1, al: 'center', max: 440 });
        for (let i = 0; i < 3; i++) { const s = clamp(t * 4 - i * .8, 0, 1); c.save(); c.translate(W / 2 + (i - 1) * 74, y + 118); c.scale(s, s); star(0, 0, 28, i < stars ? COL.sun : '#d9cfbd'); c.restore(); }
        rows.forEach(([a, b], i) => { T(a, 286, y + 180 + i * 34, 21, INK); T(String(b), 674, y + 180 + i * 34, 23, COL.red, { al: 'right', big: 1 }); });
        button('Yalla!', 390, y + h - 66, 180, 46, end, { col: COL.blue, ink: '#fff', big: 1, size: 25 });
      } };
  });
}
function star(x, y, r, col) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * TAU / 10, q = i % 2 ? r * .5 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); P(col, INK, 2.5); }
function bar(x, y, w, h, v, col) { box(x, y, w, h, h / 2, '#fff', INK, 2.5); if (v > .02) { c.save(); c.beginPath(); c.roundRect(x + 2, y + 2, w - 4, h - 4, h / 2); c.clip(); c.fillStyle = col; c.fillRect(x, y, w * clamp(v, 0, 1), h); c.restore(); } }
function chip(icon, val, x, y) { box(x, y, 92, 34, 17, '#fff', INK, 2.5); icon(x + 20, y + 17); T(String(val), x + 80, y + 25, 22, INK, { big: 1, al: 'right' }); }
function muteBtn() { button(S.mute ? 'Sound off' : 'Sound on', 846, 10, 104, 34, toggleMute, { size: 16 }); }
