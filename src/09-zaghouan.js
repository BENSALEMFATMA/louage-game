// Chapter 2: Zaghouan. Mountain road, town, nesri distilling, the aqueduct puzzle, the Water Temple.
TUNES.zag = { bpm: 96, v: [0,_,3,_,4,_,5,4,3,_,4,_,2,_,_,_, 4,_,5,_,7,_,6,5,4,_,3,2,0,_,_,_] };
function olive(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); pth('M-10 0C-4-20-16-34-6-52L10-50C4-34 16-22 12 0Z', '#8a6a4a', INK, 2.5); for (const [a, b, q] of [[-28, -62, 24], [26, -64, 25], [0, -84, 30], [0, -58, 24]]) ell(a, b, q, q * .8, '#7f9a5c', INK, 2.5); for (const [a, b, q] of [[-24, -64, 20], [22, -66, 21], [0, -82, 26], [0, -62, 26]]) ell(a, b, q, q * .75, '#7f9a5c', 0); for (const [a, b] of [[-26, -72], [6, -94], [26, -72], [-6, -70]]) ell(a, b, 10, 5, '#a3b97c', 0); c.restore(); }
function pine(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); box(-5, -26, 10, 26, 0, '#7a5236', INK, 2.5); for (const [b, w] of [[-20, 36], [-46, 29], [-70, 21]]) poly([-w, b, w, b, 0, b - 44], '#3f7550', INK, 2.5); c.restore(); }
// Jebel Zaghouan: pale limestone ridges over dark forest
function jebel(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); pth('M-420 0L-330-70L-270-96L-214-168L-170-150L-120-232L-84-214L-40-286L6-240L44-262L96-184L150-198L212-110L280-92L350-36L430 0Z', '#93a9bf', 0); pth('M-120-232L-84-214L-40-286L-22-190L-52-120L-30-40L-90 0H-150L-128-90ZM44-262L96-184L108-90L160 0H90L62-110ZM-214-168L-196-80L-230 0H-280L-250-80ZM212-110L236-50L230 0H270L300-20L280-92Z', '#7c94ae', 0); pth('M-40-286L6-240L-6-170L20-90L-10-20L-22-190Z', '#b5c6d6', 0); pth('M-420 0L-350-34L-290-30L-220-62L-150-40L-80-66L0-44L90-70L170-44L250-52L330-20L430 0Z', '#557f63', 0); c.restore(); }
function arches(x, y, h, n, broken) { for (let i = 0; i < n; i++) { const X = x + i * 74, k = broken && i % 4 === 3 ? h * .55 : h; box(X, y - k, 22, k, 0, '#e0bd86', INK, 2.5); if (!(broken && (i % 4 > 1))) { c.beginPath(); c.moveTo(X, y - h - 34); c.lineTo(X + 96, y - h - 34); c.lineTo(X + 96, y - h + 26); c.arc(X + 48, y - h + 26, 26, 0, Math.PI, true); c.lineTo(X, y - h + 26); c.closePath(); P('#e9cb98', INK, 2.5); pth(`M${X | 0} ${y - h - 20}h96`, null, 'rgba(120,80,30,.45)', 2.5); } for (let q = 18; q < k - 8; q += 18) { c.fillStyle = 'rgba(120,80,30,.28)'; c.fillRect(X + 3, y - q, 16, 2.5); } } }
function redRoof(x, w, y) { poly([x - 10, y, x + w + 10, y, x + w - 10, y - 34, x + 10, y - 34], '#c8603a', INK, 2.5); for (let i = 0; i < w / 20 - 1; i++) pth(`M${(x + 14 + i * 20) | 0} ${y - 32}l${i * 20 < w / 2 ? -5 : 5} 30`, null, 'rgba(90,30,20,.45)', 2.5); }
function zagRoad(p, far) {
  sky('#2a8ade', '#93d2f4', '#f1f6da'); cloud(780 - far * .008, 120, 1.2); cloud(200 - far * .005, 90, .8); jebel(610, 338, lerp(.55, 1.12, p));
  c.fillStyle = '#b9c274'; c.beginPath(); c.moveTo(0, 312); c.quadraticCurveTo(300, 284, 560, 318); c.quadraticCurveTo(800, 300, W, 320); c.lineTo(W, 372); c.lineTo(0, 372); c.fill();
  for (let i = 0; i < 24; i++) { const x = ((i * 47 - far * .2) % 1128 + 1128) % 1128 - 80; ell(x, 322 + i * 29 % 14, 9, 7, '#7f9a5c', 0); }
  c.fillStyle = '#d9c274'; c.fillRect(0, 338, W, 34); pth('M0 338H960', null, 'rgba(43,27,30,.35)', 2);
  for (let i = 0; i < 6; i++) { const x = (((i * 260 - far * .45) % 1560) + 1560) % 1560 - 300; if (p > .3 && p < .8) { if (i !== 4) arches(x, 368, 92, 3, i % 2); else olive(x + 100, 370, .9); } else if (p >= .8) { if (i % 2) { box(x, 286, 130, 84, 0, '#fff6e4', INK, 2.5); redRoof(x, 130, 288); studDoor(x + 92, 370, 32, 54, '#2f8f5b'); box(x + 20, 312, 28, 28, 3, '#2f8f5b', INK, 2); } else pine(x + 60, 370, 1); } else olive(x + 40, 370, .8 + i % 3 * .15); }
}

SCENES.intro2 = () => ({ tune: 'zag', async enter() {
  S.at = 'intro2'; save();
  await say('amira', "Sabah el khir! Did you sleep? No? Good, neither did I. I need one tiny favour.", 'spark');
  await say('nour', "The last \"tiny favour\" was 38 bambalouni.", 'dots');
  await say('khadija', "I am Mehdi's grandmother. I have not had real ka'ak warka since the doctor told me to stop. Today I am not listening to the doctor.", '!');
  await say('salma', "Real ka'ak warka means Zaghouan. Almond paste, paper-thin dough, and nesri water!", 'heart');
  await say('khadija', "And bring me water from the temple spring. My mother took me there when I was seven.", 'heart');
  await say('lina', "Zaghouan is a red-stripe trip. Am Hedi! Do you know anyone with a red stripe?", '!');
  await say('hedi', "My cousin lent me his. Get in before he changes his mind!", 'spark');
  go('drive');
}, draw() {
  sky('#5db4ee', '#c6e8f7', '#ffeccb'); cloud(700, 150, 1.2); sea(270, 110, '#2f8fc6', '#7fd0dc'); boukornine(620, 272, .8, '#8fa9c9', '#a5bbd6');
  c.fillStyle = '#fffdf6'; c.fillRect(0, 372, W, 170); pth('M0 372H960', null, INK, 3); tiles(0, 375, W, 24); bougain(60, 250, 180, 150, 12); bougain(910, 260, 160, 170, 14);
  box(700, 438, 170, 10, 4, COL.blue, INK, 3); pth('M730 448V520M840 448V520', null, INK, 6); pth('M760 436q-4-26 10-30q-6-12 6-14q12 2 6 14q14 4 10 30z', '#c9ced6', INK, 2.5); for (const x of [812, 838]) box(x, 420, 14, 17, 3, '#8fc06a', INK, 2);
  ['nour', 'lina', 'salma'].forEach((g, i) => { shadow(330 + i * 130, 520, 40); girl(g, 'q', 330 + i * 130, 520, 300, i === 0); });
} });

const JAR = (x, y, s = 1, lv = 1) => { c.save(); c.translate(x, y); c.scale(s, s); pth('M-7-58H7V-42C26-34 28-8 20 0H-20C-28-8-26-34-7-42Z', '#eaf7f8', INK, 2.5); if (lv > .03) { c.save(); c.clip(new Path2D('M-7-58H7V-42C26-34 28-8 20 0H-20C-28-8-26-34-7-42Z')); c.fillStyle = 'rgba(255,170,205,.85)'; c.fillRect(-30, -44 * lv, 60, 60); c.restore(); } pth('M-14-28Q-18-16-14-8', null, '#fff', 4); box(-8, -66, 16, 10, 3, '#b98a56', INK, 2); c.restore(); };
const KAAK = (x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 20, 15, 0, 0, TAU); c.ellipse(0, -1, 7, 5, 0, 0, TAU, true); P('#fff3dc', INK, 2.2); pth('M-13-5Q-6-11 3-10', null, '#fff', 3); c.restore(); };

SCENES.zag = () => {
  if (S.at !== 'zag') { S.at = 'zag'; save(); }
  const w = 3300, G = S.roses = S.roses || [], from = scene?.name;
  const roses = [[640, 320], [800, 262], [1130, 330], [1290, 252], [1660, 320], [1790, 258], [1940, 330], [2060, 246], [2190, 300], [2320, 262], [2440, 325], [2560, 256]].map((p, i) => ({ x: p[0], y: p[1], i }));
  async function mongia() {
    if (S.done.nesri) { if (await ask('mongia', "The still is warm. Another bottle?", ['Yes, light the fire!', 'No, thank you']) === 0) go('distil'); return; }
    await say('mongia', "Smell that? Nesri, the wild rose. It opens for a few weeks in spring, and then you wait a whole year.", 'heart');
    if (S.jasmine < 8) return say('mongia', `Bring me 8 roses, my girls, and we'll distil them together. You have ${S.jasmine}. Look along the hill path!`, '!');
    if (await ask('mongia', "Eight roses, beautiful. Shall we light the fire?", ["Let's distil!", 'In a minute']) === 0) go('distil');
  }
  async function pastry() {
    if (S.done.kaak) return say('taoufik', "Eat them slowly. Or don't. Nobody ever does.", 'heart');
    await say('taoufik', "Ka'ak warka! Almond inside, dough so thin you could read a newspaper through it.");
    if (!S.done.nesri) return say('taoufik', "But I'm out of nesri water, and I refuse to use the fake one! Khalti Mongia distils the real thing, further up the street.", 'sweat');
    const o = S.who === 'lina' ? ['Two boxes for one bottle, and we tell everyone in Tunis'] : S.who === 'salma' ? ['Let me help you shape them!'] : ['Is it true the recipe is Andalusian?'];
    await ask('taoufik', "Is that... real nesri water? Name your price!", [...o, 'One box, please']).then(async a => {
      if (a === 0) { await say('taoufik', { lina: "Two boxes?! You're worse than my wife. Fine, two boxes!", salma: "Look at those hands! Perfect circles. Take an extra box, you earned it.", nour: "So they say! The families who came from Andalusia brought it, and Zaghouan added the nesri. Here, a box for a good question." }[S.who], S.who === 'lina' ? 'anger' : 'heart'); once('kaak', 14); } else once('kaak', 8);
    });
    sfx('win'); burst(480, 260, ['#fff3dc', '#ffb3cf', COL.sun]); await say('salma', "Into the bag, right next to the chechia dust.", 'spark');
  }
  async function guard() {
    if (S.done.aqueduct) { if (await ask('ridha', "The water sings again! Do you want to try another channel?", ['One more time', 'No, listen to it']) === 0) go('aqueduct'); return; }
    await say('ridha', "Welcome to the Water Temple. From this spring, the Romans sent water all the way to Carthage. 132 kilometres of channels!");
    await say('nour', "A hundred and thirty-two?! With no pumps? Just... slope?", '!');
    await say('ridha', "Just slope, and patience. I built a model for the school visits, but the kids mixed up all the pieces.", 'sweat');
    if (await ask('ridha', "Can you help me get the water to Carthage again?", ['Of course!', 'A little later']) === 0) go('aqueduct');
  }
  async function temple() {
    if (!S.done.aqueduct) return say(S.who, "It's so quiet here. Let's help Am Ridha with his aqueduct before we go up.", 'dots');
    if (!S.done.kaak) return say('salma', "A picnic at the temple without ka'ak warka? Lella Khadija would never forgive us.", 'sweat');
    if (await ask('nour', "We have the ka'ak and the water is running. Shall we go up to the spring?", ["Let's go up!", 'One last walk']) === 0) go('temple');
  }
  const goal = () => !S.done.nesri ? (S.jasmine < 8 ? `Pick nesri roses (${S.jasmine}/8)` : 'Take the roses to Khalti Mongia') : !S.done.kaak ? "Bring nesri water to Am Taoufik's pastry shop" : !S.done.aqueduct ? 'Help Am Ridha near the Water Temple' : 'Go up to the Water Temple';
  return walkScene({ w, farW: 1500, tune: 'zag', start: { distil: 1440, aqueduct: 2700 }[from] || 130, goal, hint: 'Jump to pick the nesri roses',
    enter: S.done.arrive2 ? null : async () => { S.done.arrive2 = 1; await say('nour', "Breathe in. Pine, stone, roses... my lungs don't recognise it.", 'spark'); await say('lina', "Look at that mountain! Okay: roses, ka'ak, temple. Yalla!", '!'); },
    sky: () => sky('#2a8ade', '#93d2f4', '#fdf2d3'), far() { cloud(230, 120, 1.1); cloud(1200, 110, 1.3); jebel(780, 400, 1.12); },
    mid() { c.fillStyle = '#8fae6b'; c.beginPath(); c.moveTo(0, 392); c.quadraticCurveTo(300, 352, 620, 388); c.quadraticCurveTo(800, 366, W, 384); c.lineTo(W, H); c.lineTo(0, H); c.fill(); },
    main() {
      const r = seeded(21), Y = GROUND - 14;
      const house = (x, ww, top, col, tile) => { box(x, top, ww, Y - top, 0, col, INK, 2.5); c.fillStyle = 'rgba(120,70,20,.10)'; c.fillRect(x + 1, top, 14, Y - top); c.fillRect(x + 1, Y - 66, ww - 2, 64); if (tile) redRoof(x, ww, top + 4); else box(x - 5, top - 8, ww + 10, 12, 0, '#fff4da', INK, 2.5); };
      const win = (x, y, k = '#2f8f5b') => { box(x - 24, y, 48, 58, 3, '#3b5f7d', INK, 2.5); box(x - 40, y, 18, 58, 2, k, INK, 2.5); box(x + 22, y, 18, 58, 2, k, INK, 2.5); for (let i = 10; i < 56; i += 9) pth(`M${x - 37} ${y + i}h12M${x + 25} ${y + i}h12`, null, 'rgba(0,30,20,.4)', 2); };
      c.fillStyle = '#dcc79c'; c.fillRect(0, Y, w, 80); pth(`M0 ${Y}H${w}`, null, INK, 2.5); for (let i = 0; i < w / 40; i++) ell(i * 40 + r() * 14, GROUND + 3 + i % 3 * 19, 17, 5, ['#cdb788', '#e8d7b2'][i % 2], 'rgba(100,70,30,.3)', 1.5);
      house(-10, 230, 196, '#fff6e4', 1); win(60, 270); studDoor(160, Y, 74, 158, '#2f8f5b', ['star']);
      // Roman arch at the entrance of the town
      box(300, 176, 66, Y - 176, 0, '#e0bd86', INK, 3); box(494, 176, 66, Y - 176, 0, '#e0bd86', INK, 3); c.beginPath(); c.moveTo(286, 128); c.lineTo(574, 128); c.lineTo(574, 300); c.lineTo(494, 300); c.arc(430, 300, 64, 0, Math.PI, true); c.lineTo(286, 300); c.closePath(); P('#e9cb98', INK, 3); box(276, 112, 308, 20, 2, '#f3dcae', INK, 3); for (let y = 160; y < 290; y += 24) for (let x = 294; x < 560; x += 46) if (Math.hypot(x - 420, y - 300) > 104) pth(`M${x + y % 5 * 4} ${y}h24`, null, 'rgba(120,80,30,.4)', 2.5); for (const x of [318, 512]) for (let y = 320; y < 460; y += 26) pth(`M${x} ${y}h28`, null, 'rgba(120,80,30,.4)', 2.5); sign('زغوان', 430, 150, 150, '#2f8f5b');
      house(600, 250, 178, '#f6dfb4', 1); win(690, 240); win(780, 240); studDoor(730, Y, 70, 130, '#2f8f5b', ['khomsa']);
      // pastry shop
      house(850, 330, 150, '#fff6e4'); box(885, 256, 262, Y - 256, 0, '#7a4a3a', INK, 3); c.fillStyle = 'rgba(255,220,145,.4)'; c.fillRect(887, 258, 258, 140); for (let a = 0; a < 2; a++) { box(1030, 306 + a * 48, 108, 7, 0, '#c99463', INK, 2); for (let b = 0; b < 4; b++) KAAK(1046 + b * 26, 296 + a * 48, .62); } box(876, 404, 280, 68, 0, '#fff6e4', INK, 3); tiles(879, 430, 274, 20); awning(868, 246, 296, '#e88aac', '#fff'); sign('كعك ورقة', 1016, 190, 210, '#b5305a');
      house(1180, 180, 200, '#efc88c', 1); win(1270, 262);
      // distillery yard
      house(1360, 330, 160, '#fdf4dd', 1); box(1396, 250, 256, Y - 250, 0, '#5a6a52', INK, 3); c.fillStyle = 'rgba(255,220,145,.3)'; c.fillRect(1398, 252, 252, 200); pth('M1560 446C1540 400 1548 384 1570 378V360H1606V378C1628 384 1636 400 1616 446Z', '#c5732d', INK, 3); pth('M1572 362Q1588 326 1604 362Z', '#d98a45', INK, 3); pth('M1600 346Q1640 330 1640 400', null, INK, 9); pth('M1600 346Q1640 330 1640 400', null, '#d98a45', 5); for (let i = 0; i < 4; i++) JAR(1424 + i * 34, 330, .62); box(1404, 330, 140, 7, 0, '#c99463', INK, 2); awning(1380, 240, 288, '#2f8f5b', '#fff'); sign('ماء النسري', 1526, 184, 210, '#2f8f5b');
      // hill path with wild rose bushes, pines and olive trees
      for (const [x, s] of [[1760, 1.5], [2100, 1.7], [2400, 1.5]]) pine(x, Y, s); olive(1930, Y, 1.6); olive(2250, Y, 1.7);
      for (const x of [1700, 1850, 2010, 2170, 2330, 2500]) { const q = seeded(x); for (let i = 0; i < 22; i++) ell(x + (q() - .5) * 110, Y - 8 - q() * 46, 13, 10, ['#5a8f52', '#437544', '#6da05c'][i % 3], INK, 1); for (let i = 0; i < 7; i++) nesri(x + (q() - .5) * 90, Y - 14 - q() * 42, .55, i); } for (let i = 0; i < 9; i++) box(1700 + i * 100, Y - 12, 92, 13, 5, '#cbb68c', INK, 2);
      // Water Temple, seen from the path
      for (let i = 0; i < 4; i++) box(2830 + i * 14, Y - 14 - i * 13, 440 - i * 28, 15, 0, '#ecdcb8', INK, 2.5); const B = Y - 53; for (const x of [2872, 2918, 2964, 3112, 3158, 3204]) { box(x, B - 130, 36, 130, 0, '#e4cb98', INK, 2.5); box(x + 8, B - 96, 20, 60, [10, 10, 0, 0], '#8f7347', INK, 2); } box(2862, B - 146, 144, 18, 0, '#f3e3bd', INK, 2.5); box(3104, B - 146, 144, 18, 0, '#f3e3bd', INK, 2.5); box(3004, B - 190, 104, 190, 0, '#efdcb0', INK, 3); poly([2994, B - 190, 3118, B - 190, 3056, B - 236], '#f3e3bd', INK, 3); box(3034, B - 120, 44, 120, [22, 22, 0, 0], '#6d5636', INK, 2.5); ell(3056, Y - 8, 90, 11, '#6cc5e0', INK, 2.5); pine(2850, Y, 1.3); pine(3270, Y, 1.5); sign('معبد المياه', 2720, 230, 170, COL.blue); pth('M2720 274V472', null, INK, 7);
      for (const x of [600, 1190, 1680]) lantern(x, 262, 1.2, 1);
    },
    things: [{ x: 990, r: 105, label: 'Am Taoufik', h: 220, draw: (x, y) => { c.save(); c.beginPath(); c.rect(x - 110, 200, 200, 204); c.clip(); npc(x - 30, y + 8, 1, CAST.taoufik, time, true); c.restore(); for (let i = 0; i < 3; i++) KAAK(x + 40 + i * 24, 397, .7); }, act: pastry },
      { x: 1480, r: 105, label: 'Khalti Mongia', h: 225, draw: (x, y) => { npc(x - 10, y, .98, CAST.mongia, time); pth(`M${x + 34} ${y + 2}q-10-22 2-30h44q12 8 2 30z`, '#d9a55b', INK, 2.5); for (let i = 0; i < 5; i++) nesri(x + 44 + i * 8, y - 30 - i % 2 * 6, .5, i); }, act: mongia },
      catThing(5, 700), catThing(6, 2140), { x: 2640, label: 'Am Ridha', h: 220, draw: (x, y) => npc(x + 6, y, .98, CAST.ridha, time), act: guard }, { x: 3050, r: 130, label: 'Water Temple', h: 262, act: temple }],
    update(dt, x, y) { for (const f of roses) if (!G.includes(f.i) && Math.abs(f.x - x) < 44 && f.y > y - 185 && f.y < y - 20) { G.push(f.i); S.jasmine++; sfx('coin'); burst(f.x - scene.cam, f.y, ['#ffb3cf', COL.sun], 8); save(); } if (G.length === roses.length && !S.done.nesri && S.jasmine < 8) G.length = 0; },
    front() { for (const f of roses) if (!G.includes(f.i)) { const y = f.y - 40 + Math.sin(time * 2 + f.i) * 7; ell(f.x, y, 25, 25, 'rgba(255,255,255,.4)', 0); nesri(f.x, y, 1.25, time * .5 + f.i); } },
  });
};

// ---------- Distilling: keep the fire in the sweet spot ----------
SCENES.distil = () => {
  let on = false, t = 45, h = .2, z = .45, zt = .45, znext = .6, zc = 3.4, fill = 0, burn = 0, safe = 0, g = S.who, inside1 = false, drip = 0;
  const end = async () => {
    on = false; const st = fill >= .98 ? 3 : fill >= .6 ? 2 : 1, p = st * 7; if (!S.done.nesri) S.jasmine = Math.max(0, S.jasmine - 8); const old = S.done.nesri || 0; if (p > old) { S.baraka += p - old; S.done.nesri = p; } save();
    await result('Nesri water!', [['Bottle filled', Math.round(fill * 100) + '%'], ['Boiled over', burn], ['Time left', Math.max(0, Math.ceil(t)) + ' s']], st); await say('mongia', st === 3 ? "Clear as morning. My grandmother would have hired you on the spot." : "A small bottle, but an honest one. Take it to Taoufik, he's been crying since Monday.", 'heart'); go('zag');
  };
  return { tune: 'zag', get state() { return { t, h, z, fill, burn }; },
    async enter() { g = await chooseGirl('The nesri still', 'ماء النسري', [touch ? 'Hold your finger down to feed the fire. Let go to cool it.' : 'Hold Space or the mouse to feed the fire. Let go to cool it.', 'Keep the heat inside the pink zone while it moves, and the bottle fills.', 'Too much fire and the pot boils over!'], { lina: 'Chats the fire down: the heat moves more gently', salma: 'Knows her kitchen: a much wider pink zone', nour: 'Studies the steam: sees where the zone goes next' }); on = true; },
    update(dt) {
      if (!on) return; t -= dt; safe -= dt; const hot = down('jump') || down('act') || down('up') || ptrs.size > 0, k = g === 'lina' ? .72 : 1; if (safe <= 0) h = clamp(h + (hot ? .46 : -.36) * k * dt, 0, 1); else h = Math.max(.1, h - dt * .5);
      zc -= dt; if (zc <= 0) { zc = rand(2.8, 4); zt = znext; do znext = rand(.2, .78); while (Math.abs(znext - zt) < .16); } z += clamp(zt - z, -dt * .3, dt * .3);
      inside1 = Math.abs(h - z) < (g === 'salma' ? .16 : .1); if (inside1) { fill += dt / 23; drip += dt; if (drip > .5) { drip = 0; sfx('blip'); } }
      if (h > .95 && safe <= 0) { burn++; safe = 1.4; fill = Math.max(0, fill - .06); sfx('bad'); shake = .8; pop('It boiled over!', 420, 170, '#ffb3a8'); burst(380, 230, ['#fff', '#ffd3e2'], 16); } if (fill >= 1 || t <= 0) { fill = Math.min(1, fill); end(); }
    },
    draw() {
      c.fillStyle = grad(0, H, '#e9d3a2', '#f7e9c8'); c.fillRect(0, 0, W, H); tiles(0, 66, W, 26); c.fillStyle = '#b98a56'; c.fillRect(0, 440, W, 100); pth('M0 440H960', null, INK, 3); for (let i = 0; i < 6; i++) pth(`M${i * 180 - 20} 440l-40 100`, null, 'rgba(70,40,20,.35)', 3);
      box(590, 120, 340, 9, 0, '#8a5a3a', INK, 2.5); for (let i = 0; i < 8; i++) JAR(622 + i * 40, 120, .62, i % 3 ? 1 : .5); pth('M30 100Q200 130 330 100', null, INK, 2.5); for (let i = 0; i < 8; i++) nesri(50 + i * 36, 112 + Math.sin(i / 7 * Math.PI) * 8, .7, i);
      npc(700, 470, 1.35, CAST.mongia, time, inside1); shadow(840, 508, 46); girl(g, g === 'salma' ? 'front' : 'q', 840, 510, 285, g !== 'salma');
      // hearth, copper still, cooling barrel, bottle
      box(268, 424, 224, 74, 10, '#8b7a6b', INK, 3.5); c.save(); c.beginPath(); c.roundRect(296, 442, 168, 56, [28, 28, 0, 0]); P('#2d2026', INK, 3); c.clip(); for (let i = 0; i < 5; i++) { const f = 14 + h * 62 + Math.sin(time * 13 + i * 2) * 5, x = 320 + i * 30; pth('M0 0', null, 0); c.save(); c.translate(x, 500); c.scale(1, f / 50); pth('M-17 0C-22-22-6-28-2-52C10-34 22-22 17 0Z', '#ff8a2b', 0); pth('M-9 0C-12-12-3-16 0-30C6-18 12-12 9 0Z', COL.sun, 0); c.restore(); } c.restore();
      const wob = !calm && h > .75 ? Math.sin(time * 40) * 2 * h : 0; c.save(); c.translate(wob, 0); pth('M300 426C258 360 290 306 340 298H420C470 306 502 360 460 426Z', '#c5732d', INK, 4); pth('M318 404C294 362 308 330 338 318', null, 'rgba(255,220,170,.75)', 9); box(332, 282, 96, 20, 6, '#a85a20', INK, 3); pth('M336 284C326 214 434 214 424 284Z', '#d98a45', INK, 4); pth('M352 262Q354 240 372 236', null, 'rgba(255,235,200,.8)', 6); c.restore();
      pth('M412 244C500 196 524 230 530 330V404H566', null, INK, 17); pth('M412 244C500 196 524 230 530 330V404H566', null, '#d98a45', 10); box(492, 318, 78, 122, 8, '#9a7048', INK, 3.5); c.fillStyle = INK; c.fillRect(492, 340, 78, 6); c.fillRect(492, 414, 78, 6); ell(531, 320, 36, 9, '#7fd0e6', INK, 2.5);
      pth('M566 394H588Q598 394 598 406', null, INK, 15); pth('M566 394H588Q598 394 598 406', null, '#d98a45', 8);
      JAR(598, 502, 1.35, fill); if (inside1) ell(598, 410 + drip * 14, 3.5, 5, '#ff9ec4', INK, 1);
      if (!calm) for (let i = 0; i < 4; i++) { const q = (time * .5 + i * .25) % 1; c.globalAlpha = (1 - q) * .5 * h; ell(380 + Math.sin(q * 7 + i) * 16, 226 - q * 120, 12 + q * 18, 10 + q * 14, '#fff', 0); } c.globalAlpha = 1;
      // heat gauge
      const gy = v => 470 - v * 340, wz = g === 'salma' ? .16 : .1; box(96, 118, 62, 364, 31, '#fff', INK, 3.5); c.save(); c.beginPath(); c.roundRect(99, 121, 56, 358, 28); c.clip(); c.fillStyle = grad(120, 480, '#d6352b', '#ffb347', '#bfe6f2'); c.globalAlpha = .4; c.fillRect(96, 118, 62, 364); c.globalAlpha = 1; c.fillStyle = inside1 ? '#ff7fb0' : '#ffb3cf'; c.fillRect(96, gy(z + wz), 62, wz * 680); c.restore(); pth(`M98 ${gy(z + wz) | 0}h58M98 ${gy(z - wz) | 0}h58`, null, '#a83a68', 3); if (paths.size > 900) paths.clear();
      if (g === 'nour') { c.setLineDash([7, 6]); box(98, gy(znext + wz), 58, wz * 680, 4, null, COL.blue, 3); c.setLineDash([]); } poly([82, gy(h) - 13, 82, gy(h) + 13, 104, gy(h)], COL.red, INK, 3); poly([172, gy(h) - 13, 172, gy(h) + 13, 150, gy(h)], COL.red, INK, 3); T('Heat', 127, 512, 24, INK, { big: 1, al: 'center' });
      box(12, 10, 110, 38, 19, '#fff', INK, 2.5); T(`${Math.max(0, Math.ceil(t))} s`, 67, 38, 26, t < 8 ? COL.red : INK, { big: 1, al: 'center' }); nesri(152, 29, .9); bar(174, 18, 300, 22, fill, '#ff7fb0'); muteBtn();
    } };
};

// ---------- Aqueduct: turn the stones so water runs from the temple to Carthage ----------
SCENES.aqueduct = () => {
  const N = 1, E = 2, So = 4, We = 8, DIR = [[0, -1, N, So], [1, 0, E, We], [0, 1, So, N], [-1, 0, We, E]], SIZES = [[5, 3], [6, 4], [7, 4]], turn = m => (m << 1 | m >> 3) & 15;
  let on = false, lv = 0, B = null, t = 0, turns = 0, paid = 0, free = 0, cur = [0, 0], won = 0, g = S.who, keys = false;
  const wet = () => { const s = new Set(), q = []; const a = B.at(0, B.r0); if (a.m & We) { q.push(a); s.add(a); } while (q.length) { const p = q.pop(); for (const [dx, dy, o, i] of DIR) { const n = B.at(p.x + dx, p.y + dy); if ((p.m & o) && n && (n.m & i) && !s.has(n)) { s.add(n); q.push(n); } } } return s; };
  const build = () => {
    const [w, h] = SIZES[lv], r0 = Math.random() * h | 0, r1 = Math.random() * h | 0, need = w + 1 + lv * 2; let path = null;
    for (let k = 0; k < 4000 && !path; k++) { const p = [[0, r0]], seen = new Set(['0,' + r0]); while (true) { const [x, y] = p.at(-1); if (x === w - 1 && y === r1 && p.length >= need) { path = p; break; } const o = DIR.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < w && b < h && !seen.has(a + ',' + b)); if (!o.length || p.length > need + 5) break; const n = pick(o); seen.add(n + ''); p.push(n); } }
    if (!path) { path = []; for (let x = 0; x < w; x++) path.push([x, r0]); }
    const end = path.at(-1)[1], cells = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) cells.push({ x, y, m: pick([N | So, N | E, N | E, N | E | So]), a: 0 });
    B = { w, h, r0, r1: end, cells, at: (x, y) => x < 0 || y < 0 || x >= w || y >= h ? null : cells[y * w + x] };
    B.path = path.map(([x, y], i) => { const q = B.at(x, y); let m = 0; const link = (a, b) => { for (const [dx, dy, o] of DIR) if (dx === a - x && dy === b - y) m |= o; }; i ? link(...path[i - 1]) : m |= We; i < path.length - 1 ? link(...path[i + 1]) : m |= E; q.goal = m; q.m = m; return q; });
    for (const q of cells) { const k = 1 + Math.random() * 3 | 0; for (let i = 0; i < k; i++) q.m = turn(q.m); if (q.m === q.goal) q.m = turn(q.m); }
    if (g === 'nour') [...B.path].sort(() => Math.random() - .5).slice(0, 3 + lv).forEach(q => { q.m = q.goal; q.lock = 1; }); cur = [0, r0]; won = 0; check();
  };
  const check = () => { const s = wet(), e = B.at(B.w - 1, B.r1); B.wet = s; if (s.has(e) && (e.m & E) && !won) { won = .01; sfx('win'); pop('Water!', 480, 120, '#9fe6ff'); } };
  const spin = q => { if (!on || won || !q) return; if (q.lock) { sfx('bad'); return; } q.m = turn(q.m); q.a = -Math.PI / 2; turns++; sfx('blip'); check(); };
  const hint = () => { if (!on || won) return; const q = B.path.find(q => q.m !== q.goal); if (!q) return; q.m = q.goal; q.lock = 1; q.a = -Math.PI / 2; if (free > 0) free--; else paid++; sfx('coin'); check(); };
  const end = async () => {
    on = false; const s = t - (g === 'salma' ? 40 : 0), st = s < 100 && !paid ? 3 : s < 200 && paid < 5 ? 2 : 1, p = st * 8, old = S.done.aqueduct || 0; if (p > old) { S.baraka += p - old; S.done.aqueduct = p; } save();
    await result('It reaches Carthage!', [['Time', Math.round(t) + ' s'], ['Stones turned', turns], ['Hints', paid]], st); await say('ridha', "Listen! It's running! You just did in minutes what took the Romans years.", 'heart'); await say('nour', "To be fair, theirs was slightly bigger.", 'dots'); go('zag');
  };
  const geo = () => { const s = 84, w = B.w * s, h = B.h * s; return { s, x: (W - w) / 2, y: 98 + (336 - h) / 2, w, h }; };
  return { tune: 'zag', get state() { return { B, lv, t, turns, paid, won }; }, spin, hint,
    async enter() { g = await chooseGirl('Water to Carthage', 'القناة الرومانية', [touch ? 'Tap a stone to turn it.' : 'Click a stone to turn it, or use the arrows and Space. H gives a hint.', 'Join the channels from the temple on the left to Carthage on the right.', 'Three aqueducts, each longer than the last. Take your time.'], { lina: "Sweet-talks Am Ridha: 4 free hints", salma: 'Brings snacks: 40 extra seconds for a good score', nour: 'Read the plans: some stones start in place' }); free = g === 'lina' ? 4 : 0; build(); on = true; },
    update(dt) {
      if (!B) return; for (const q of B.cells) q.a += (0 - q.a) * Math.min(1, dt * 14); if (!on) return; if (won) { won += dt; if (won > 1.7) { if (++lv === 3) { lv = 2; end(); } else build(); } return; } t += dt;
      const mv = (a, b) => { keys = true; cur = [clamp(cur[0] + a, 0, B.w - 1), clamp(cur[1] + b, 0, B.h - 1)]; }; if (hit('left')) mv(-1, 0); if (hit('right')) mv(1, 0); if (hit('up')) mv(0, -1); if (hit('down')) mv(0, 1); if (hit('jump') || hit('act')) { keys = true; spin(B.at(...cur)); } if (hit('hint')) hint();
    },
    tap(p) { if (!B) return; keys = false; const k = geo(); spin(B.at(Math.floor((p.x - k.x) / k.s), Math.floor((p.y - k.y) / k.s))); },
    draw() {
      sky('#2a8ade', '#a9dcf5', '#f4efcf'); jebel(140, 330, .8); c.fillStyle = '#c9b77a'; c.fillRect(0, 320, W, 220); for (let i = 0; i < 9; i++) olive(30 + i * 118, 520 - i % 2 * 14, .5); if (!B) return;
      const k = geo(), y0 = k.y + (B.r0 + .5) * k.s, y1 = k.y + (B.r1 + .5) * k.s, done = won > 0; box(k.x - 16, k.y - 12, k.w + 32, k.h + 32, 14, INK, 0); box(k.x - 16, k.y - 16, k.w + 32, k.h + 32, 14, '#d8b77d', INK, 3.5);
      const chan = (x, y, w, on) => { box(x, y - 14, w, 28, 0, '#a98a55', INK, 3); c.fillStyle = on ? '#4db8e0' : '#8a6d3f'; c.fillRect(x, y - 8, w, 16); }; chan(k.x - 74, y0, 62, true); chan(k.x + k.w + 12, y1, 62, done);
      // temple and Carthage markers
      { const x = k.x - 106; box(x - 34, y0 - 26, 68, 52, 0, '#efdcb0', INK, 3); poly([x - 42, y0 - 26, x + 42, y0 - 26, x, y0 - 58], '#f3e3bd', INK, 3); box(x - 12, y0 - 8, 24, 34, [12, 12, 0, 0], '#4db8e0', INK, 2.5); T('Zaghouan', x, y0 + 50, 20, '#fff', { big: 1, al: 'center', line: INK, lw: 5 }); }
      { const x = k.x + k.w + 106; for (const q of [-30, 0, 30]) box(x + q - 8, y1 - 34, 16, 60, 0, '#f6ecd4', INK, 2.5); box(x - 44, y1 - 46, 88, 13, 0, '#fffaf0', INK, 3); if (done) ell(x, y1 + 28, 46, 9, '#4db8e0', INK, 2.5); T('Carthage', x, y1 + 56, 20, '#fff', { big: 1, al: 'center', line: INK, lw: 5 }); }
      for (const q of B.cells) { const x = k.x + (q.x + .5) * k.s, y = k.y + (q.y + .5) * k.s, w = B.wet.has(q), hov = !touch && inside(mouse, { x: x - 42, y: y - 42, w: 84, h: 84 }); c.save(); c.translate(x, y); box(-39, -39, 78, 78, 8, q.lock ? '#ffe2a0' : hov ? '#fff4d8' : '#efd9ae', keys && cur[0] === q.x && cur[1] === q.y ? COL.red : INK, keys && cur[0] === q.x && cur[1] === q.y ? 5 : 2.5); c.rotate(q.a); for (const [col, lw] of [[INK, 30], ['#a98a55', 24], [w ? '#4db8e0' : '#8a6d3f', 14]]) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'butt'; c.lineJoin = 'round'; for (const [dx, dy, o] of DIR) if (q.m & o) { c.beginPath(); c.moveTo(0, 0); c.lineTo(dx * 38, dy * 38); c.stroke(); } c.fillStyle = col; c.beginPath(); c.arc(0, 0, lw / 2, 0, TAU); c.fill(); }
        if (w && !calm) for (const [dx, dy, o] of DIR) if (q.m & o) { const f = (time * .9 + q.x * .3) % 1 * 34; ell(dx * f, dy * f, 3, 3, 'rgba(255,255,255,.8)', 0); } c.restore(); }
      box(12, 10, 110, 38, 19, '#fff', INK, 2.5); T(`${Math.floor(t)} s`, 67, 38, 26, INK, { big: 1, al: 'center' }); box(134, 10, 170, 38, 19, COL.deep, INK, 2.5); T(`Aqueduct ${lv + 1} of 3`, 219, 36, 20, '#fff', { al: 'center', w: 700 }); button(free > 0 ? `Hint (${free} free)` : 'Hint', 390, 478, 180, 46, hint, { col: COL.sun, big: 1, size: 23 }); muteBtn();
    } };
};
MAP.KeyH = 'hint';

// ---------- Finale at the Water Temple ----------
SCENES.temple = () => {
  S.at = 'temple'; save(); let over = false, show = false, n = 0; const tier = () => S.baraka >= 70 ? 3 : S.baraka >= 45 ? 2 : 1;
  const END = { 3: ['Queens of Zaghouan!', 'Lella Khadija ate four ka\'ak and called her doctor to tell him.'], 2: ['A perfect picnic', 'The water sings, the ka\'ak are gone, and nobody wants to leave.'], 1: ['A quiet afternoon', 'The ka\'ak broke in the bag. They taste exactly the same.'] };
  return { tune: 'zag', async enter() {
    await say('nour', "Twelve niches. They say each one held a statue, one for every month of the year.", 'spark');
    await say('lina', "So which one is \"wedding season\"?", '!');
    await say('khadija', "All of them, my daughter. All of them.", 'heart');
    await say('salma', "Lella Khadija! You came all this way?");
    await say('khadija', "Did you think I'd let you eat my ka'ak alone? Mmm... almond, nesri... I am seven years old again.", 'heart');
    await say('lina', "Same time next spring?", 'spark'); await say('nour', "Same time. Same louage. Different sheep.", 'dots');
    show = true; sfx('win'); S.best2 = Math.max(S.best2, S.baraka); S.at = null; save(); setTimeout(() => scene?.name === 'temple' && (over = true), 3200);
  }, update() { if (over && (hit('act') || hit('jump'))) go('title'); }, finish() { over = true; },
  always(dt) { if (!show) return; n += dt; if (n > .2) { n = 0; fx.push({ x: rand(0, W), y: -10, col: pick(['#ffb3cf', '#ffd3e2', '#fff']), t: 4.5, vx: rand(-24, 10), vy: rand(60, 120), r: rand(3, 6) }); } },
  draw() {
    sky('#4a92d6', '#ffd9a8', '#ffc08a'); cloud(170, 110, .9, '#f7c9a8'); jebel(480, 330, 1.12); c.fillStyle = '#7f9f62'; c.fillRect(0, 326, W, 214); for (const [x, s] of [[24, 1.7], [86, 1.3], [880, 1.4], [940, 1.8]]) pine(x, 372, s);
    // half-circle colonnade: twelve niches around the shrine
    for (let i = 0; i < 12; i++) { const s = i < 6 ? -1 : 1, q = i < 6 ? 5 - i : i - 6, x = 480 + s * (92 + q * 50), y = 352 + q * q * 1.6, h = 118 + q * 5; box(x - 24, y - h, 48, h + 24, 0, '#e8d09e', INK, 2.5); box(x - 13, y - h + 30, 26, 62, [13, 13, 0, 0], '#8f7347', INK, 2.5); box(x - 29, y - h - 10, 58, 14, 0, '#f6e8c6', INK, 2.5); }
    box(418, 176, 124, 200, 0, '#f1dfb4', INK, 3); poly([404, 176, 556, 176, 480, 124], '#f9edcf', INK, 3); box(452, 232, 56, 144, [28, 28, 0, 0], '#5f4a2e', INK, 3); for (const x of [424, 520]) box(x, 180, 16, 196, 0, '#fbf1d8', INK, 2.5);
    c.fillStyle = '#e3cf9f'; c.beginPath(); c.moveTo(130, 412); c.quadraticCurveTo(480, 352, 830, 412); c.lineTo(W, 460); c.lineTo(W, H); c.lineTo(0, H); c.lineTo(0, 460); c.closePath(); P('#e3cf9f', INK, 3); for (let i = 0; i < 3; i++) box(300 - i * 26, 376 + i * 16, 360 + i * 52, 17, 0, '#f6e8c6', INK, 2.5);
    pth('M468 372H492V432H468Z', '#7fd6ef', INK, 2); ell(480, 456, 236, 36, '#c9ad74', INK, 3.5); ell(480, 454, 216, 28, '#4db8e0', INK, 2.5); if (!calm) for (let i = 0; i < 4; i++) { const q = (time * .3 + i / 4) % 1; c.globalAlpha = 1 - q; ell(480, 448, 20 + q * 180, 4 + q * 22, null, '#fff', 2.5); } c.globalAlpha = 1; for (let i = 0; i < 7; i++) nesri(320 + i * 54 + Math.sin(time * .5 + i) * 8, 452 + Math.sin(i * 2) * 13, .7, time * .2 + i);
    const b = i => show && !calm ? Math.abs(Math.sin(time * 5 + i)) * 6 : 0; [['salma', 172, 0], ['lina', 282, 1]].forEach(([g, x, i]) => { shadow(x, 526, 42); girl(g, 'front', x, 526 - b(i), 268); }); shadow(676, 526, 42); girl('nour', 'q', 676, 526 - b(2), 268, false); npc(800, 524, 1.22, CAST.khadija, time, show); KAAK(845, 372 + Math.sin(time * 3) * 2, 1);
    box(420, 504, 124, 12, 6, '#c5732d', INK, 3); for (let i = 0; i < 4; i++) KAAK(444 + i * 25, 497, .8); JAR(566, 516, .7);
    if (over) { const k = tier(); box(170, 20, 620, 190, 24, INK, 0); box(170, 14, 620, 190, 24, COL.cream, INK, 3); c.save(); c.beginPath(); c.roundRect(172, 16, 616, 186, 22); c.clip(); tiles(172, 16, 616, 18); c.restore(); T(END[k][0], W / 2, 76, 40, '#b5305a', { big: 1, al: 'center' }); T(END[k][1], W / 2, 102, 20, INK, { al: 'center', max: 580 }); for (let i = 0; i < 3; i++) star(290 + i * 40, 128, 15, i < k ? COL.sun : '#d9cfbd'); T(`Baraka ${S.baraka}   Cats ${S.cats.length}/2`, 414, 135, 21, COL.blue, { w: 700 }); button('Title screen', 390, 150, 180, 44, () => go('title'), { col: COL.red, ink: '#fff', big: 1, size: 23 }); }
    if (!modal) muteBtnAt(846, 496);
  } };
};
