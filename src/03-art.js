// Everything that is drawn: the three heroines (from the character sheets), the cast, vehicles, food, scenery.
const IMG = {}, DARK = {};
const CUT = { lina: .6, salma: .635, nour: .6 }, FACE = { lina: 1, salma: -1, nour: 1 };
async function loadArt() {
  await Promise.all(Object.entries(ART).map(async ([k, src]) => { const i = new Image(); await new Promise((ok, no) => { i.onload = ok; i.onerror = no; i.src = src; }); IMG[k] = i; }));
  for (const k of ['lina', 'salma', 'nour']) { const i = IMG[k + '_side'], d = document.createElement('canvas'); d.width = i.width; d.height = i.height; const x = d.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(12,14,26,.42)'; x.fillRect(0, 0, d.width, d.height); DARK[k] = d; }
}
function girl(id, view, x, y, h, flip) {
  const i = IMG[id + '_' + view], w = h * i.width / i.height; c.save(); c.translate(x, y); if (flip) c.scale(-1, 1); c.drawImage(i, -w / 2, -h, w, h); c.restore();
}
// Side sheet pose turned into a walk: the trousers are drawn twice and swung from the thigh
function girlWalk(id, x, y, h, dir, ph) {
  const i = IMG[id + '_side'], w = h * i.width / i.height, k = CUT[id], a = Math.sin(ph) * .27, bob = Math.abs(Math.cos(ph)) * h * .012;
  c.save(); c.translate(x, y - bob); c.scale(dir * FACE[id], 1);
  const leg = (im, r) => { c.save(); c.translate(0, -h * (1 - k)); c.rotate(r); const sy = i.height * (k - .035), sh = i.height - sy; c.drawImage(im, 0, sy, i.width, sh, -w * .45, -h * .035, w * .9, h * (1 - k + .035)); c.restore(); };
  leg(DARK[id], -a); leg(i, a); const uh = i.height * k; c.drawImage(i, 0, 0, i.width, uh, -w / 2, -h, w, h * k); c.restore();
}
const shadow = (x, y, w) => ell(x, y, w, w * .16, 'rgba(30,20,50,.25)', 0);

// ---------- Cast ----------
const CAST = {
  amira: { name: 'Amira', fem: 1, skin: '#f0bf98', robe: '#f6f0e2', trim: '#d9a520', hair: '#3a2320', gold: 1 },
  mbarka: { name: 'Khalti Mbarka', fem: 1, skin: '#d99a6c', robe: '#b5305a', trim: '#ffc93c', scarf: '#f4e3b8', apron: '#fff', old: 1 },
  salah: { name: 'Am Salah', skin: '#cf9367', robe: '#6d7b8c', trim: '#eee', hat: 'chechia', must: '#eee', old: 1 },
  zohra: { name: 'Hajja Zohra', fem: 1, skin: '#dba67c', robe: '#fdf7e6', trim: '#d8cba8', veil: '#fdf7e6', old: 1 },
  hedi: { name: 'Am Hedi', skin: '#c98a5c', shirt: '#4b86b8', pants: '#54493f', must: '#3b2a24', hat: 'cap', belly: 1 },
  bechir: { name: 'Am Bechir', skin: '#cc8e60', shirt: '#f4f4f0', pants: '#33507c', must: '#59443a', hat: 'chechia', apron: '#fff', belly: 1 },
  yassine: { name: 'Yassine', kid: 1, skin: '#c98a5c', shirt: '#f0b429', pants: '#355c99', hair: '#2c1b18', flower: 1 },
  mongia: { name: 'Khalti Mongia', fem: 1, skin: '#d99a6c', robe: '#2f8f7a', trim: '#ffb3cf', scarf: '#ffd3e2', apron: '#fff', old: 1 },
  taoufik: { name: 'Am Taoufik', skin: '#dba67c', shirt: '#fff', pants: '#8a6a4a', hair: '#8d8580', must: '#8d8580', apron: '#ffd9a8', belly: 1 },
  ridha: { name: 'Am Ridha', skin: '#c98a5c', shirt: '#7c8a5b', pants: '#4d4a3f', must: '#555', hat: 'cap', old: 1 },
  khadija: { name: 'Lella Khadija', fem: 1, skin: '#e0ac82', robe: '#6d4a8c', trim: '#ffc93c', scarf: '#fff4da', old: 1, gold: 1 },
  groom: { name: 'Mehdi', skin: '#d79c6e', robe: '#efe4cc', trim: '#b98d2f', hair: '#2a1a18', beard: '#2a1a18' },
  painter: { name: 'A painter', skin: '#e3ae84', shirt: '#7fa99b', pants: '#574a3e', hair: '#8b8078', beard: '#8b8078' },
  uncle: { name: 'A sleepy uncle', skin: '#cf9367', shirt: '#e9e4da', pants: '#7c97b8', must: '#777', hair: '#777', belly: 1 },
  neighbour: { name: 'A neighbour', fem: 1, skin: '#d99a6c', robe: '#2f8f7a', trim: '#fff', hair: '#2a1a18' },
  baker: { name: 'A baker', skin: '#c98a5c', shirt: '#fff', pants: '#777', hair: '#2a1a18', apron: '#f4d9a6' },
};
function npc(x, y, s, o, t = 0, talk) {
  const L = 1.5, bob = calm ? 0 : Math.sin(t * 2.1 + (o.ph || 0)) * .9, sk = o.skin, sd = 'rgba(60,20,40,.16)';
  c.save(); c.translate(x, y); if (o.kid) s *= .74; c.scale(s * (o.flip ? -1 : 1), s); ell(0, 0, 34, 6, 'rgba(30,20,50,.25)', 0);
  const st = o.walk ? Math.sin(t * 9 + (o.ph || 0)) * 7 : 0;
  ell(-11 + st, -4, 10, 5, '#4a3128', INK, L); ell(11 - st, -4, 10, 5, '#4a3128', INK, L);
  if (o.pants) { poly([-19, -84, 0, -84, -2 + st, -7, -20 + st, -7], o.pants, INK, L); poly([19, -84, 0, -84, 2 - st, -7, 20 - st, -7], o.pants, INK, L); }
  c.translate(0, bob);
  const torso = o.belly ? 'M-24-148Q-32-110-27-80Q0-72 27-80Q32-110 24-148Q0-158-24-148Z' : 'M-24-148Q-24-110-20-78Q0-73 20-78Q24-110 24-148Q0-158-24-148Z';
  // back hair or veil
  if (o.fem && o.hair) pth('M-22-184C-32-160-30-130-24-122C-8-114 8-114 24-122C30-130 32-160 22-184Z', o.hair, INK, L);
  if (o.veil) pth('M0-207C-30-207-30-172-36-140C-44-90-42-40-36-10Q0-2 36-10C42-40 44-90 36-140C30-172 30-207 0-207Z', o.veil, INK, L);
  const main = o.robe || o.shirt;
  if (o.robe) { pth('M-24-148C-30-100-34-50-33-12Q0-4 33-12C34-50 30-100 24-148Q0-158-24-148Z', main, INK, L); pth('M10-150C16-100 20-50 18-9L33-12C34-50 30-100 24-148Z', sd, 0); pth('M0-150L0-60', null, o.trim, 3); pth('M-8-148L-7-100M8-148L7-100', null, o.trim, 1.5); pth('M-32-22Q0-14 32-22', null, o.trim, 3); }
  else { pth(torso, main, INK, L); pth('M10-151Q14-110 8-76L20-78Q26-110 24-148Z', sd, 0); pth('M-8-151L0-140L8-151', '#fff', INK, L); pth('M0-140V-78', null, 'rgba(40,20,30,.35)', 1.2); }
  // arms
  const w = talk ? Math.sin(t * 3) * 5 : 0;
  ell(-31, -88, 6, 7, sk, INK, L); pth('M-23-148C-36-138-40-110-38-92L-25-92C-26-110-22-125-20-132Z', main, INK, L);
  if (talk) { c.save(); c.translate(0, w * .5); ell(45, -133, 6.5, 7.5, sk, INK, L); pth('M21-148C32-142 33-126 34-119L39-129L48-122L39-99C32-92 24-98 20-122Z', main, INK, L); c.restore(); }
  else { ell(31, -88, 6, 7, sk, INK, L); pth('M23-148C36-138 40-110 38-92L25-92C26-110 22-125 20-132Z', main, INK, L); }
  if (o.apron) { pth('M-15-132L15-132L18-104L22-46Q0-40-22-46L-18-104Z', o.apron, INK, L); pth('M-10-88H10V-72H-10Z', null, 'rgba(40,20,30,.35)', 1.2); }
  // neck and head
  pth('M-7-160V-149Q0-143 7-149V-160Z', sk, INK, L);
  if (o.gold) for (let i = -2; i < 3; i++) ell(i * 5, -146 + Math.abs(i) * -1.5, 2.6, 2.6, COL.sun, '#a87413', 1);
  pth('M-17-184C-18-168-11-155 0-152C11-155 18-168 17-184C16-200-16-200-17-184Z', sk, INK, L);
  ell(-18, -176, 3.4, 5, sk, INK, L); ell(18, -176, 3.4, 5, sk, INK, L);
  const blink = (t * .7 + (o.ph || 0)) % 3.4 < .1;
  for (const q of [-1, 1]) {
    if (blink) pth(q < 0 ? 'M-11-176Q-7-173-3.5-176' : 'M11-176Q7-173 3.5-176', null, INK, 1.4);
    else { ell(q * 7, -176, 3.4, o.old ? 3.4 : 4.6, '#fff', 0); ell(q * 7, -175.6, 2.6, o.old ? 3 : 4, '#4a2a1c', 0); ell(q * 7 - 1, -177.4, 1, 1.2, '#fff', 0); pth(q < 0 ? 'M-11.5-178Q-7-183-3-179' : 'M11.5-178Q7-183 3-179', null, INK, 1.7); }
    ell(q * 11, -168, 3.4, 1.8, 'rgba(235,90,80,.35)', 0);
  }
  pth('M-12-186Q-7-189-3-186.5M12-186Q7-189 3-186.5', null, o.old && !o.fem ? (o.must || INK) : INK, o.fem ? 1.3 : 2.2);
  pth('M0-174L-1.6-168.5L.8-168', null, 'rgba(90,40,30,.7)', 1.1);
  if (o.old) pth('M-13-169Q-11-165-12-162M13-169Q11-165 12-162', null, 'rgba(90,40,30,.4)', 1);
  if (o.beard) pth('M-17-176C-17-162-10-150 0-149C10-150 17-162 17-176C14-166 8-165 0-166C-8-165-14-166-17-176Z', o.beard, INK, 1);
  const open = talk && Math.sin(t * 13) > 0;
  if (open) ell(0, -161, 3.6, 2.8, '#7c2430', INK, 1); else pth('M-4.5-162Q0-158.5 4.5-162', null, o.fem ? '#b8374a' : INK, 1.5);
  if (o.must) pth('M0-166C-4-169-11-167-12-162C-7-162-3-162 0-164C3-162 7-162 12-162C11-167 4-169 0-166Z', o.must, INK, 1);
  // top hair and hats
  if (o.hair) pth(o.fem ? 'M-20-170C-24-206-8-206 0-206C8-206 24-206 20-170C17-184 10-192 2-195C-4-190-16-186-20-170Z' : 'M-19-180C-22-204-8-206 0-206C10-206 22-204 19-180C16-188 12-192 8-191C0-194-10-194-14-190Z', o.hair, INK, L);
  if (o.hat === 'chechia') { pth('M-18-187C-19-207-11-212 0-212C11-212 19-207 18-187Q0-194-18-187Z', '#c1212b', INK, L); pth('M6-211C16-209 18-200 17-188L10-190C12-200 10-206 6-211Z', sd, 0); }
  if (o.hat === 'cap') { pth('M-19-187C-20-206-10-209 0-209C10-209 20-206 19-187Q0-193-19-187Z', '#7d6a55', INK, L); pth('M-20-187Q0-198 20-187Q0-183-20-187Z', '#63523f', INK, L); }
  if (o.scarf) { pth('M-20-168C-26-206-10-209 0-209C10-209 26-206 20-168C18-184 12-193 0-193C-12-193-18-184-20-168Z', o.scarf, INK, L); pth('M-17-172Q-22-158-14-150M17-172Q22-158 14-150', null, INK, L); }
  if (o.veil) pth('M0-209C-28-209-24-172-26-146L-16-156C-20-172-20-194 0-194C20-194 20-172 16-156L26-146C24-172 28-209 0-209Z', o.veil, INK, L);
  if (o.flower) { machmoum(17, -186, .5); }
  c.restore();
}
function randNpc() {
  const fem = Math.random() < .5, sk = pick(['#f0bf98', '#d99a6c', '#c98a5c', '#e3ae84']), k = pick(['#c4552d', '#2f8f7a', '#e0a21d', '#4b86b8', '#8a5a9e', '#d6456a', '#eee3cd', '#5b7a3a']);
  return { skin: sk, fem, walk: 1, ph: rand(0, 6), ...(fem ? { robe: k, trim: '#fff', ...(Math.random() < .5 ? { scarf: pick(['#f4e3b8', '#b9d3e8', '#f2b8c4']) } : { hair: pick(['#2a1a18', '#5b3524']) }) } : { shirt: k, pants: pick(['#33507c', '#54493f', '#4b4b55']), hair: '#2a1a18', ...(Math.random() < .35 ? { hat: 'chechia', hair: 0 } : {}), ...(Math.random() < .5 ? { must: '#2a1a18' } : {}) }) };
}
function cat(x, y, s, col, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); const w = calm ? 0 : Math.sin(t * 2.5) * 7; ell(0, 0, 22, 4, 'rgba(30,20,50,.25)', 0);
  c.beginPath(); c.moveTo(16, -5); c.quadraticCurveTo(34, -10, 28 + w, -32); P(null, INK, 8.5); P(null, col, 5.5);
  pth('M-14 0C-18-20-10-30 0-30C12-30 20-18 17 0Z', col, INK, 2); pth('M-7-2V-13M3-2V-13', null, INK, 1.4);
  pth('M-20-38L-19-54L-9-47Q-3-49 3-47L13-54L14-38C14-28 6-24-3-24C-12-24-20-28-20-38Z', col, INK, 2);
  ell(-10, -38, 2.6, 3.4, '#2d7d46', INK, 1); ell(5, -38, 2.6, 3.4, '#2d7d46', INK, 1); pth('M-4-33L-1-33L-2.5-31ZM-2.5-31Q-5-28-8-30M-2.5-31Q0-28 3-30', '#e77', INK, 1); c.restore();
}
function machmoum(x, y, s) { // jasmine posy
  c.save(); c.translate(x, y); c.scale(s, s); poly([-3, 4, 3, 4, 2, 34, -2, 34], '#5f8f3b', INK, 1.5); pth('M-4 12L4 14M-4 18L4 20', null, '#d6352b', 2.5);
  for (const [a, b] of [[-9, -2], [0, -8], [9, -2], [-5, 5], [5, 5]]) blossom(a, b, .55); c.restore();
}
function blossom(x, y, s = 1, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); ell(0, -8, 5, 8, '#fff', '#c98aa0', 1.4); } ell(0, 0, 3.6, 3.6, COL.sun, 0); c.restore(); }
function nesri(x, y, s = 1, r = 0) { // wild rose of Zaghouan
  c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); pth('M0 0C-13-5-12-17-4-17Q0-13 4-17C12-17 13-5 0 0Z', '#ffb3cf', '#a83a68', 1.5); } ell(0, 0, 5, 5, COL.sun, '#b87d10', 1.2); c.restore(); }
function dinar(x, y, s = 1) { ell(x, y, 11 * s, 11 * s, COL.sun, INK, 2); ell(x, y, 7 * s, 7 * s, null, '#b87d10', 1.5); }
function ring(x, y, s, gold, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 25, 23, 0, 0, TAU); c.ellipse(1, 0, 8, 7, 0, 0, TAU, true); P(gold ? '#ffc62e' : '#dd9440', INK, 2.5); pth('M-17-8Q-10-19 2-18', null, 'rgba(255,255,255,.75)', 4); for (const [a, b] of [[-15, 5], [-6, 15], [9, 14], [17, 3], [12, -12], [-2, -14]]) ell(a, b, 1.8, 1.8, '#fff', 0); c.restore(); }

// ---------- Louage: white minibus, blue stripe ----------
function louage(x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); ell(0, 2, 128, 10, 'rgba(30,20,50,.3)', 0); c.translate(0, o.bob || 0);
  pth('M-122-18V-96Q-122-112-106-112H46Q66-112 78-94L94-68Q120-64 122-46V-18Q122-12 114-12H-114Q-122-12-122-18Z', '#fbfaf5', INK, 3);
  pth('M-122-30V-18Q-122-12-114-12H114Q122-12 122-18V-30Z', 'rgba(60,50,90,.16)', 0);
  c.fillStyle = o.stripe || COL.blue; c.fillRect(-120.5, -56, 241, 13); pth('M-122-56H112M-122-43H122', null, INK, 1.5);
  for (const wx of [-108, -62, -16]) box(wx, -100, 40, 34, 6, '#9fdcf0', INK, 2.5);
  pth('M32-100H46Q60-100 69-87L82-66H32Z', '#9fdcf0', INK, 2.5);
  (o.heads || []).slice(0, 3).forEach((h, i) => { c.save(); c.beginPath(); c.roundRect(-107 + i * 46, -99, 38, 32, 5); c.clip(); if (isGirl(h)) { const im = IMG[h + '_q']; c.drawImage(im, 0, 0, im.width, im.width * .84, -109 + i * 46, -97, 42, 35); } else npc(-88 + i * 46, 22, .56, h, time); c.restore(); });
  if (o.driver) { c.save(); c.beginPath(); c.rect(33, -99, 45, 33); c.clip(); npc(54, 22, .56, CAST.hedi, time); c.restore(); }
  pth('M-16-98L4-68M36-98L48-68', null, 'rgba(255,255,255,.7)', 3);
  pth('M26-104V-14M-20-104V-14', null, 'rgba(43,27,30,.45)', 1.5); box(4, -38, 14, 5, 2, '#888', INK, 1.5); box(34, -38, 14, 5, 2, '#888', INK, 1.5);
  box(110, -46, 13, 13, 5, '#ffe892', INK, 2); box(-124, -40, 8, 16, 2, COL.red, INK, 2);
  // roof sign and luggage
  box(6, -128, 58, 17, 4, COL.sun, INK, 2.5); T('لواج', 35, -114, 16, INK, { big: 1, al: 'center' });
  if (o.bags !== 0) { box(-106, -132, 42, 20, 5, '#b5305a', INK, 2.5); box(-62, -128, 34, 16, 4, '#8a5a2b', INK, 2.5); pth('M-100-122H-70M-56-120H-34', null, 'rgba(255,255,255,.6)', 2); pth('M-28-112Q-20-138-8-112Z', '#2f8f7a', INK, 2.5); }
  for (const wx of [-76, 78]) { ell(wx, -12, 21, 21, '#2c2a33', INK, 3); c.save(); c.translate(wx, -12); c.rotate(o.rot || 0); ell(0, 0, 11, 11, '#d5d8df', INK, 2); pth('M-8 0H8M0-8V8', null, INK, 2); c.restore(); }
  c.restore();
}

// ---------- Food icons (centre x,y, about 60 wide at s=1) ----------
const FOOD = {
  bread: ['Bread', () => { pth('M-30 8C-34-4-20-18 4-20C26-22 34-8 28 4C22 18-24 22-30 8Z', '#e2a255', INK, 3); pth('M-14-10L-8 4M2-15L8 0M16-15L21-3', null, '#fff0c9', 4); }],
  chick: ['Chickpeas', () => { for (const [a, b] of [[-15, 6], [0, 10], [15, 6], [-8, -6], [8, -6], [0, -16]]) { ell(a, b, 9.5, 9, '#efc877', INK, 2.5); ell(a - 3, b - 3, 2.5, 2, '#fff3cf', 0); } }],
  cumin: ['Cumin', () => { pth('M4-2L30-22', null, INK, 9); pth('M4-2L30-22', null, '#c9ced6', 5); ell(-8, 6, 19, 13, '#c9ced6', INK, 3, -.4); ell(-8, 3, 15, 9, '#9a6a2c', 0, 0, -.4); }],
  harissa: ['Harissa', () => { box(-17, -20, 34, 42, 5, COL.red, INK, 3); c.fillStyle = COL.sun; c.fillRect(-15.5, -7, 31, 15); ell(0, -20, 17, 5, '#e9edf2', INK, 3); pth('M-8 2Q2-9 9-2Q3 8-8 2Z', COL.red, INK, 1.5); }],
  egg: ['Egg', () => { pth('M-27 6C-30-12-10-22 4-18C26-18 32 0 22 12C10 22-22 20-27 6Z', '#fff', INK, 3); ell(1, -1, 10.5, 10, '#ffb52b', '#d98a12', 2); ell(-2, -5, 3, 2.2, '#fff3cf', 0); }],
  oil: ['Olive oil', () => { pth('M-6-26H6V-14C15-8 15 0 15 8V20Q15 24 11 24H-11Q-15 24-15 20V8C-15 0-15-8-6-14Z', '#a9b93b', INK, 3); box(-7, -31, 14, 8, 2, '#8a5a2b', INK, 2.5); ell(0, 9, 8, 6, '#5d7325', INK, 1.5); }],
  tuna: ['Tuna', () => { pth('M-26-4V10Q0 22 26 10V-4Z', '#4b86b8', INK, 3); ell(0, -4, 26, 10, '#e9edf2', INK, 3); pth('M-15-3Q-8-12 0-5Q8-13 16-4Q4 3-15-3Z', '#e8a88f', INK, 2); }],
  caper: ['Capers', () => { for (const [a, b] of [[-14, 5], [3, 10], [17, 1], [-5, -9], [10, -13]]) { ell(a, b, 9, 7.5, '#6f9440', INK, 2.5, .5); ell(a - 2, b - 2, 2.5, 2, '#c9dd91', 0); } }],
};
function food(k, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); FOOD[k][1](); c.restore(); }

// ---------- Scenery ----------
function prerender(w, h, fn) { const k = Math.min(K, 1.6), d = document.createElement('canvas'); d.width = Math.ceil(w * k); d.height = Math.ceil(h * k); const o = c; c = d.getContext('2d'); c.scale(k, k); fn(); c = o; return { d, w, h, k }; }
function blit(L, x) { const sx = clamp(x, 0, L.w - W); c.drawImage(L.d, sx * L.k, 0, W * L.k, L.h * L.k, 0, 0, W, L.h); }
function sky(...cols) { c.fillStyle = grad(0, H, ...cols); c.fillRect(0, 0, W, H); }
function cloud(x, y, s, tint = '#cfe4f7') {
  c.save(); c.translate(x, y); c.scale(s, s);
  const puff = (dy, col) => { c.fillStyle = col; c.beginPath(); for (const [a, b, r] of [[-86, 4, 28], [-52, -16, 38], [-8, -40, 48], [40, -20, 40], [80, 2, 30], [0, 0, 44]]) { c.moveTo(a + r, b + dy); c.arc(a, b + dy, r, 0, TAU); } c.fill(); };
  c.beginPath(); c.rect(-140, -120, 280, 140); c.clip(); puff(0, tint); c.translate(-5, -9); puff(0, '#fff'); c.restore();
}
function sea(y, h, a, b) { c.fillStyle = grad(y, y + h, a, b); c.fillRect(0, y, W, h); c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 34; i++) { const yy = y + 5 + (i * 37 % h), w = 10 + yy % 24, x = (i * 173 + Math.sin(time * .8 + i) * 12) % W; c.fillRect(x, yy, w, 2); } }
function boukornine(x, y, s, col, col2) { c.save(); c.translate(x, y); c.scale(s, s); pth('M-260 0C-190-24-150-60-110-92Q-88-116-66-92C-50-74-34-70-18-84Q20-140 52-104C110-60 170-20 280 0Z', col, 0); pth('M-88-108Q-70-60-40 0H-10Q-50-50-66-92ZM22-118Q40-60 110 0H150Q70-50 52-104Z', col2, 0); c.restore(); }
function palm(x, y, s, sway = 0) { c.save(); c.translate(x, y); c.scale(s, s); pth('M-9 0C-4-60 0-110 6-160L16-160C12-110 12-60 13 0Z', '#a8713f', INK, 2.5); pth('M-6-24L12-28M-4-54L12-58M0-86L13-90M3-118L14-121', null, 'rgba(43,27,30,.5)', 2.5); c.translate(11, -160); c.rotate(sway); for (const [r, k] of [[-2.9, 1], [-2.3, .95], [-1.6, .8], [-.9, .95], [-.25, 1], [.3, .8], [2.9, .85]]) { c.save(); c.rotate(r); c.scale(k, 1); pth('M0-4C28-26 62-20 84 6C62-2 58 6 52 2C46 10 40 2 34 6C26 10 14 8 0 4Z', '#4d9a4a', INK, 2.5); c.restore(); } ell(-4, 5, 6, 7, '#c2701d', INK, 2); ell(6, 7, 6, 7, '#c2701d', INK, 2); c.restore(); }
function bougain(x, y, w, h, seed = 1) { const r = seeded(seed * 991); for (let i = 0; i < w * h / 120; i++) { const a = r() * TAU, d = Math.sqrt(r()); ell(x + Math.cos(a) * d * w / 2, y + Math.sin(a) * d * h / 2, 7 + r() * 6, 6 + r() * 5, pick2(r, ['#3f7d43', '#5a9c4b', '#2f6b3d']), 0); } for (let i = 0; i < w * h / 62; i++) { const a = r() * TAU, d = Math.sqrt(r()); ell(x + Math.cos(a) * d * w / 2, y + Math.sin(a) * d * h / 2, 4 + r() * 4, 3.5 + r() * 3, pick2(r, ['#e0357f', '#f0559a', '#c51f69', '#ff83b8']), 0); } }
const pick2 = (r, a) => a[r() * a.length | 0];
// Studded arched door. marks: any of fish, khomsa, star, moon
function studDoor(x, y, w, h, col, marks = [], frame = '#f1dfae') {
  c.save(); c.translate(x, y); const r = w / 2;
  c.beginPath(); c.moveTo(-r - 14, 0); c.lineTo(-r - 14, -h + r); c.arc(0, -h + r, r + 14, Math.PI, 0); c.lineTo(r + 14, 0); c.closePath(); P(frame, INK, 2.5);
  c.beginPath(); c.moveTo(-r, 0); c.lineTo(-r, -h + r); c.arc(0, -h + r, r, Math.PI, 0); c.lineTo(r, 0); c.closePath(); P(col, INK, 2.5); c.save(); c.clip();
  c.fillStyle = 'rgba(0,0,30,.14)'; c.fillRect(-r, -h, r * .28, h); c.restore(); pth(`M0 0V${-h}`, null, INK, 2.5);
  const S1 = (a, b) => ell(a, b, 2.3, 2.3, '#1e2236', 0);
  for (let i = -r + 9; i < r - 4; i += 9) { S1(i, -8); S1(i, -h * .3); } for (let i = 8; i < h - r; i += 10) { S1(-r + 7, -i); S1(r - 7, -i); S1(-6, -i); S1(6, -i); }
  for (let a = Math.PI + .15; a < TAU; a += .2) S1(Math.cos(a) * (r - 8), -h + r + Math.sin(a) * (r - 8));
  marks.forEach((m, i) => { c.save(); c.translate(0, -h * .82 + i * h * .185); ell(0, 0, 21, 16, col, 0); doorMark(m); c.restore(); });
  ell(-14, -h * .24, 5, 5, null, '#d9a520', 3); ell(14, -h * .24, 5, 5, null, '#d9a520', 3); c.restore();
}
function doorMark(m) {
  const k = '#fff3c4';
  if (m === 'fish') pth('M-16 0C-8-10 4-10 11 0L19-8V8L11 0C4 10-8 10-16 0Z', k, INK, 1.8);
  if (m === 'khomsa') pth('M-10-2V-9Q-7-13-5-9V-13Q-2-17 0-13Q2-17 5-13V-9Q7-13 10-9V-2Q16-4 13 3Q8 13 0 14Q-8 13-13 3Q-16-4-10-2Z', k, INK, 1.8);
  if (m === 'moon') pth('M8-12A14 14 0 1 0 8 12A13 13 0 0 1 8-12Z', k, INK, 1.8);
  if (m === 'star') star(0, 0, 13, k);
  if (m === 'fish') ell(-9, -1, 1.8, 1.8, INK, 0); if (m === 'khomsa') ell(0, 1, 1.8, 1.8, INK, 0);
}
function lantern(x, y, s, lit) { c.save(); c.translate(x, y); c.scale(s, s); if (lit) { const g = c.createRadialGradient(0, 14, 2, 0, 14, 60); g.addColorStop(0, 'rgba(255,210,90,.6)'); g.addColorStop(1, 'rgba(255,210,90,0)'); c.fillStyle = g; c.fillRect(-60, -46, 120, 120); } pth('M0-20V0', null, INK, 2); pth('M-11 6L0-3L11 6L8 26H-8Z', lit ? '#ffd766' : '#e9c46a', INK, 2.2); pth('M0-2V26M-10 14H10', null, INK, 1.4); c.restore(); }
