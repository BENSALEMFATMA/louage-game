// Sidi Bou Said, the bambalouni game, and the wedding.
SCENES.sidi = () => {
  if (S.at !== 'sidi') { S.at = 'sidi'; save(); }
  const w = 3300, G = S.sidiJ = S.sidiJ || []; let py = 0;
  const flowers = [[330, 330], [470, 270], [640, 350], [1010, 300], [1160, 240], [1330, 330], [1560, 280], [1800, 330], [2010, 250], [2220, 320], [2510, 270], [2790, 330]].map((p, i) => ({ x: p[0], y: p[1], i }));
  async function stall() {
    if (S.done.rings) { await say('bechir', "Another round? The oil is hot and my arm is warm!", 'spark'); if (await ask('bechir', "Catch some more?", ['Yalla!', 'We are full']) === 0) go('rings'); return; }
    await say('bechir', "Bambalouni! Hot, hot, hot! How many for the wedding? ...ALL of them?!", '!');
    await say('bechir', "Then we do it the old way. I throw, you catch.", 'spark');
    if (await ask('bechir', "Ready?", ['Throw them!', 'Give us a minute']) === 0) go('rings');
  }
  async function posy() {
    if (S.done.posy) return say('yassine', "Behind the ear, like this! Left side means your heart is free. That's what my uncle says.", 'heart');
    await say('yassine', "Machmoum! Machmoum of jasmine! Bring me 8 flowers and I'll tie you the best one in Sidi Bou.");
    if (S.jasmine >= 8) { if (await ask('yassine', `You have ${S.jasmine} flowers. Shall I tie one?`, ['Yes please!', 'Not yet']) === 0) { S.jasmine -= 8; once('posy', 12); S.fine = 1; sfx('win'); await say('salma', "Oh, the smell... now it feels like a wedding.", 'heart'); } }
    else { await say('yassine', `You have ${S.jasmine}. Look up! They float on the wind here. Jump for them.`, '!');
      if (await ask('yassine', "Or... I have a small one left from this morning.", ["We'll find 8 fresh ones", 'We take the small one']) === 1) { once('posy', 4); await say('yassine', "It's a little tired. Like my mother says about my father.", 'dots'); } }
  }
  const door = (n, right) => async () => {
    if (n === 'A') { await say('painter', "Shhh! I've been painting this same blue since March. It keeps changing.", 'dots'); if (S.who === 'nour') await say('nour', "There's a moon on this door. Hajja Zohra said never a moon.", 'spark'); return; }
    if (n === 'B') { await say('uncle', "Hmm? Wedding? I was having a siesta. It's always siesta.", 'sweat'); return say('nour', "A star and a khomsa, but no fish. Not this one."); }
    if (n === 'D') { await say('neighbour', "Everybody knocks here for the wedding! Fish, khomsa AND a moon. It's the other one, my dears.", 'anger'); return; }
    if (!S.done.rings) return say('lina', "This is it! But we can't walk in without the bambalouni. Am Bechir's stall is back toward the plaza.", 'sweat');
    if (!S.done.posy) return say('salma', "This is the door! But Amira begged for jasmine. The boy near the cafe ties machmoum.", 'sweat');
    if (await ask('nour', "A fish and a khomsa, and no moon. This is the wedding house. Shall we knock?", ['Knock!', 'One last walk']) === 0) go('wedding');
  };
  const goal = () => !S.done.rings ? 'Get bambalouni from Am Bechir' : !S.done.posy ? `Bring Yassine 8 jasmine (${Math.min(8, S.jasmine)}/8)` : 'Find the door: a fish and a khomsa, no moon';
  return walkScene({ w, farW: 1400, tune: 'sidi', start: scene?.name === 'rings' ? 1010 : 130, goal, hint: 'Jump to catch the jasmine floating above the street',
    enter: S.done.arrive ? null : async () => { S.done.arrive = 1; await say('salma', "Look at that blue. Every time, I forget how blue it is.", 'heart'); await say('lina', "Sun's going down. Bambalouni, jasmine, then the right door. Three things, easy!", 'spark'); },
    sky: () => { sky('#3a86d8', '#9fcdea', '#ffd9a0', '#ffb27d'); ell(690, 250, 38, 38, '#fff3c4', 0); }, far() { cloud(240, 130, 1.1, '#f7c9a8'); cloud(900, 110, 1.4, '#f7c9a8'); cloud(1300, 170, .8, '#f7c9a8'); boukornine(560, 262, 1, '#8a8fbd', '#a5a0c6'); },
    mid() { sea(262, 210, '#2f86bf', '#7fd0d6'); c.fillStyle = 'rgba(255,240,190,.5)'; for (let i = 0; i < 14; i++) c.fillRect(690 - 34 + (i * 29 % 30) - i * 2, 268 + i * 13, 30 + i * 4, 4); for (const [x, y, s] of [[200, 330, 1], [860, 300, .7]]) { const q = x + Math.sin(time * .3 + x) * 14; poly([q - 26 * s, y, q + 26 * s, y, q + 16 * s, y + 12 * s, q - 16 * s, y + 12 * s], '#fff', INK, 2); poly([q, y - 5, q, y - 52 * s, q + 24 * s, y - 5], '#fff', INK, 2); } },
    main() {
      const r = seeded(7);
      c.fillStyle = '#e7dcc6'; c.fillRect(0, GROUND - 14, w, 80); pth(`M0 ${GROUND - 14}H${w}`, null, INK, 2.5); for (let i = 0; i < w / 34; i++) ell(i * 34 + r() * 12, GROUND + 2 + (i % 3) * 19, 15, 6, ['#d8cab0', '#efe6d3', '#cdbd9f'][i % 3], 'rgba(90,60,40,.35)', 1.5);
      const house = (x, ww, top, dome) => { if (dome) ell(x + ww * .3, top + 4, 46, 44, '#fff', INK, 2.5); box(x, top, ww, GROUND - 14 - top, 0, '#fffdf6', INK, 2.5); c.fillStyle = 'rgba(70,110,190,.13)'; c.fillRect(x + 1, top, 18, GROUND - 14 - top); c.fillRect(x + 1, GROUND - 74, ww - 2, 60); box(x - 5, top - 8, ww + 10, 12, 0, '#fff', INK, 2.5); };
      const win = (x, y) => { box(x - 28, y, 56, 62, [28, 28, 4, 4], '#24447c', INK, 2.5); pth(`M${x - 28} ${y + 34}Q${x - 40} ${y + 62} ${x - 24} ${y + 72}H${x + 24}Q${x + 40} ${y + 62} ${x + 28} ${y + 34}`, null, COL.blue, 5); for (let i = -20; i <= 20; i += 10) pth(`M${x + i} ${y + 8}V${y + 72}`, null, COL.blue, 3.5); pth(`M${x - 28} ${y + 34}H${x + 28}M${x - 24} ${y + 72}H${x + 24}`, null, COL.blue, 4); };
      house(-10, 250, 170); house(700, 330, 150, 1); house(1180, 420, 196); house(1700, 270, 140); house(1970, 280, 180, 1); house(2250, 290, 150); house(2540, 300, 176, 1);
      // low sea wall in the gaps
      for (const [a, b] of [[240, 460], [1030, 150], [1600, 100], [2840, 470]]) { box(a, 420, b, 52, 0, '#fffdf6', INK, 2.5); box(a - 3, 412, b + 6, 11, 0, COL.blue, INK, 2.5); }
      studDoor(70, GROUND - 14, 90, 184, COL.blue, ['star']); win(178, 250);
      // bambalouni stall
      box(860, 262, 270, 210, 0, '#24447c', INK, 3); box(852, 402, 286, 70, 0, '#fffdf6', INK, 3); tiles(855, 428, 280, 20); awning(846, 250, 298, COL.blue, '#fff'); sign('بمبالوني', 995, 192, 200, COL.red); for (let i = 0; i < 5; i++) ring(1040 + i * 18, 390 - i % 2 * 10, .6, i % 2); 
      // cafe on the steps
      for (let i = 0; i < 4; i++) box(1290 + i * 22, GROUND - 32 - i * 18, 200 - i * 44, 20, 0, '#f3ead7', INK, 2.5); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? COL.red : '#2f8f5b'; c.fillRect(1296 + i * 21, 214, 21, 12); } studDoor(1390, 400, 74, 150, COL.red, ['star'], '#2f8f5b'); sign('قهوة', 1390, 206 - 8, 110, '#2f8f5b'); win(1240, 276); win(1530, 276);
      for (const x of [1236, 1524]) { ell(x, 434, 34, 9, COL.blue, INK, 2.5); pth(`M${x} 443V470`, null, INK, 5); box(x - 10, 414, 12, 15, 3, '#8fc06a', INK, 2); }
      // the four doors
      studDoor(1835, GROUND - 14, 108, 220, COL.blue, ['fish', 'moon']); studDoor(2110, GROUND - 14, 108, 220, COL.blue, ['khomsa', 'star']); studDoor(2395, GROUND - 14, 108, 220, COL.blue, ['fish', 'khomsa']); studDoor(2690, GROUND - 14, 108, 220, COL.blue, ['fish', 'khomsa', 'moon']);
      for (const x of [1960, 2240, 2530]) { pth(`M${x - 18} ${GROUND - 12}l5-34h26l5 34z`, '#c4703c', INK, 2.5); c.save(); bougain(x, GROUND - 66, 60, 56, x); c.restore(); }
      for (const [x, y, a, b] of [[230, 180, 130, 90], [760, 168, 150, 70], [1190, 214, 130, 80], [1600, 230, 110, 120], [1712, 150, 120, 80], [2250, 176, 170, 90], [2820, 190, 150, 110]]) bougain(x, y, a, b, x);
      for (const x of [780, 1700, 2255, 2560]) lantern(x, 262, 1.3, 1); palm(560, 430, 1.35); palm(3060, 430, 1.5);
      // birdcage, the emblem of the village
      pth('M330 416V404M306 404H354V360Q354 326 330 322Q306 326 306 360Z', '#fff', INK, 2.5); for (let i = 0; i < 5; i++) pth(`M${311 + i * 9.5} 404V${i === 0 || i === 4 ? 350 : 332}`, null, COL.blue, 2.5); pth('M306 372H354', null, COL.blue, 2.5);
    },
    things: [{ x: 990, r: 100, label: 'Bambalouni', h: 250, draw: (x, y) => { c.save(); c.beginPath(); c.rect(x - 100, 200, 160, 202); c.clip(); npc(x - 50, y - 16, 1, CAST.bechir, time, true); c.restore(); }, act: stall },
      { x: 1450, label: 'Yassine', h: 180, draw: (x, y) => npc(x + 6, y + 4, 1.02, CAST.yassine, time), act: posy }, catThing(3, 600), catThing(4, 3130),
      { x: 1835, r: 70, label: 'Knock', h: 250, act: door('A') }, { x: 2110, r: 70, label: 'Knock', h: 250, act: door('B') }, { x: 2395, r: 70, label: 'Knock', h: 250, act: door('C') }, { x: 2690, r: 70, label: 'Knock', h: 250, act: door('D') }],
    update(dt, x, y) { py = y; for (const f of flowers) if (!G.includes(f.i) && Math.abs(f.x - x) < 44 && f.y > y - 185 && f.y < y - 20) { G.push(f.i); S.jasmine++; sfx('coin'); burst(f.x - scene.cam, f.y, ['#fff', COL.sun], 8); save(); } if (G.length === flowers.length && !S.done.posy && S.jasmine < 8) G.length = 0; },
    front() { for (const f of flowers) if (!G.includes(f.i)) { const y = f.y - 40 + Math.sin(time * 2 + f.i) * 7; ell(f.x, y, 24, 24, 'rgba(255,255,255,.35)', 0); blossom(f.x, y, 1.35, time * .6 + f.i); } },
  });
};

SCENES.rings = () => {
  let on = false, t = 38, x = 480, stuff = [], nx = .4, got = 0, gold = 0, oil = 0, jas = 0, g = S.who, slow = 0, toss = 0, face = 1;
  const end = async () => {
    on = false; const pts = got + gold * 3 - oil, st = pts >= 28 ? 3 : pts >= 16 ? 2 : 1; S.rings = Math.max(S.rings, got + gold); S.jasmine += jas; const old = S.done.rings || 0, p = st * 7; if (p > old) { S.baraka += p - old; S.done.rings = p; } save();
    await result('What a catch!', [['Bambalouni', got], ['Golden ones', gold], ['Oil splashes', oil]], st); await say('bechir', st === 3 ? "You could work here! ...Do you want to work here? Please?" : "The ones on the floor are for the cats. The cats say thank you.", st === 3 ? 'heart' : 'spark'); go('sidi');
  };
  return { tune: 'rush', get state() { return { t, x, stuff, got, gold, oil }; }, set x(v) { x = v; },
    async enter() { g = await chooseGirl('Bambalouni!', 'بمبالوني', [touch ? 'Slide your finger to move the basket.' : 'Move with left and right, or with the mouse.', 'Catch the rings. Golden ones count for three!', 'Watch out for drops of hot oil.'], { lina: 'Sweet-talks the baker: more golden rings', salma: 'Uses the big bag: a much wider catch', nour: 'Calculates: shows where each ring will land' }); on = true; },
    update(dt) {
      if (!on) return; t -= dt; slow -= dt; toss -= dt; const s = slow > 0 ? 210 : 520; let d = (down('right') ? 1 : 0) - (down('left') ? 1 : 0); const p = [...ptrs.values()][0] || (!touch && mouse.moved ? mouse : null);
      if (d) { x += d * s * dt; mouse.moved = 0; } else if (p) { const q = clamp(p.x - x, -s * 1.5 * dt, s * 1.5 * dt); x += q; if (Math.abs(q) > 1) d = Math.sign(q); } if (d) face = d; x = clamp(x, 70, 890);
      nx -= dt; if (nx <= 0) { const q = Math.random(), hard = 1 - t / 38; nx = lerp(.78, .44, hard); toss = .25; const tx = clamp(x + rand(-330, 330), 80, 880); stuff.push({ k: q < .17 ? 'oil' : q < (g === 'lina' ? .47 : .3) ? 'gold' : q < .36 && g !== 'lina' ? 'jas' : 'ring', x0: 480, tx, y: 250, vy: rand(-560, -470), a: 0 }); }
      const wide = g === 'salma' ? 84 : 54;
      for (const o of stuff) { o.vy += 520 * dt; if (o.vy > 330) o.vy = 330; o.y += o.vy * dt; o.a += dt * 4; o.x = lerp(o.x ?? o.x0, o.tx, Math.min(1, dt * 2.6)); if (o.vy > 0 && o.y > 372 && o.y < 408 && Math.abs(o.x - x) < wide) { o.done = 1; if (o.k === 'oil') { oil++; slow = 1; sfx('bad'); shake = .6; pop('Hot!', x, 330, '#ffb3a8'); } else { sfx(o.k === 'ring' ? 'ok' : 'coin'); if (o.k === 'ring') got++; if (o.k === 'gold') { gold++; pop('+3', x, 330, COL.sun); } if (o.k === 'jas') { jas++; pop('+1 jasmine', x, 330, '#fff'); } } } if (o.y > 516) { o.done = 1; if (o.k !== 'oil') burst(o.x, 510, ['#e9bd76', '#fff'], 4); } }
      stuff = stuff.filter(o => !o.done); if (t <= 0) end();
    },
    draw() {
      sky('#3a86d8', '#9fcdea', '#ffd9a0'); cloud(160, 110, .9, '#f7c9a8'); cloud(820, 130, 1.2, '#f7c9a8'); sea(270, 80, '#2f86bf', '#7fd0d6'); box(-10, 170, 240, 330, 0, '#fffdf6', INK, 3); box(730, 150, 250, 350, 0, '#fffdf6', INK, 3); studDoor(110, 440, 84, 176, COL.blue, ['star']); studDoor(850, 440, 84, 176, COL.blue, ['khomsa']); bougain(220, 180, 130, 90, 3); bougain(740, 160, 130, 90, 4);
      box(330, 214, 300, 226, 0, '#24447c', INK, 3); npc(480, 486, 1.1, CAST.bechir, time, toss > 0); box(316, 340, 328, 104, 0, '#fffdf6', INK, 3); tiles(319, 372, 322, 24); ell(480, 340, 104, 20, '#4b4b55', INK, 3); ell(480, 338, 92, 14, '#f0b429', INK, 2); for (let i = 0; i < 6; i++) ring(410 + i * 28, 338 + Math.sin(time * 4 + i) * 2, .42, i % 2); awning(316, 200, 328, COL.blue, '#fff'); sign('بمبالوني', 480, 150, 210, COL.red);
      c.fillStyle = '#e7dcc6'; c.fillRect(0, 440, W, 100); pth('M0 440H960', null, INK, 3); for (let i = 0; i < 40; i++) ell(i * 53 % 980, 456 + i * 31 % 80, 22, 7, i % 2 ? '#d8cab0' : '#efe6d3', 'rgba(90,60,40,.3)', 1.5);
      if (g === 'nour') for (const o of stuff) if (o.k !== 'oil') { ell(o.tx, 516, 28, 7, 'rgba(21,87,176,.25)', COL.blue, 3); }
      shadow(x, 520, 46); girl(g, 'front', x, 522, 262); const w = g === 'salma' ? 84 : 54; pth('M0 0', null, 0); c.save(); c.translate(x, 392); poly([-w, 0, w, 0, w * .78, 44, -w * .78, 44], '#d9a55b', INK, 3); for (let i = -3; i < 4; i++) poly([i * w / 4, 2, i * w / 5, 42], null, 'rgba(110,60,20,.5)', 2, 1); ell(0, 0, w, 10, '#b9823c', INK, 3); for (let i = 0; i < Math.min(6, got + gold); i++) ring(-w * .6 + i * w * .24, -4 - i % 2 * 7, .55, i < gold); c.restore();
      for (const o of stuff) { const X = o.x ?? 480; if (o.k === 'oil') { c.save(); c.translate(X, o.y); pth('M0-22C14-4 14 14 0 14C-14 14-14-4 0-22Z', '#f0b429', COL.red, 3.5); c.restore(); } else if (o.k === 'jas') blossom(X, o.y, 1.3, o.a); else ring(X, o.y, 1, o.k === 'gold', o.a); }
      box(12, 10, 110, 38, 19, '#fff', INK, 2.5); T(`${Math.max(0, Math.ceil(t))} s`, 67, 38, 26, t < 8 ? COL.red : INK, { big: 1, al: 'center' }); chip((a, b) => ring(a, b, .5), got, 134, 12); chip((a, b) => ring(a, b, .5, 1), gold, 236, 12); muteBtn();
    } };
};
cv.addEventListener('pointermove', () => { mouse.moved = 1; });

SCENES.wedding = () => {
  S.at = 'wedding'; save(); let dance = false, petals = 0, over = false;
  const toZag = () => { newGame(2); go('intro2'); };
  const tier = () => S.baraka >= 95 ? 3 : S.baraka >= 60 ? 2 : 1;
  const END = { 3: ['Wedding of the year!', 'The whole village will talk about it until next summer.'], 2: ['A beautiful night', 'Good food, good music, and nobody noticed you were late.'], 1: ['Fashionably late', 'You missed the couscous, but you never missed a dance.'] };
  return { tune: 'wedding', async enter() {
    await say('amira', "YOU MADE IT! Ya rabbi, look at you. Is that... is that BAMBALOUNI?!", '!');
    await say('lina', "Still warm. Mostly.", 'spark');
    await say('salma', S.fine ? "And a machmoum, tied fresh. For the most beautiful bride in Tunisia." : "And a machmoum. It had a long day, like us.", 'heart');
    if (S.done.chechia) await say('groom', "A real chechia, from the souk! I'm never taking this off.", 'heart');
    await say('nour', "We cooked for a whole souk, filled a louage and negotiated with sheep.", 'dots');
    await say('amira', "And tomorrow you'll tell me everything. Tonight, we dance! Youyouyouyou!", 'heart');
    dance = true; sfx('win'); S.best = Math.max(S.best, S.baraka); S.at = null; save(); setTimeout(() => scene?.name === 'wedding' && (over = true), 5200);
  }, update() { if (over && (hit('act') || hit('jump'))) toZag(); }, always(dt) { if (dance) { petals += dt; if (petals > .14) { petals = 0; fx.push({ x: rand(0, W), y: -10, col: pick(['#fff', COL.pink, COL.sun, '#ffd3e6']), t: 4, vx: rand(-20, 20), vy: rand(80, 150), r: rand(3, 6) }); } } }, finish() { over = true; },
  draw() {
    sky('#0f2a63', '#1d4f97', '#3b78b5'); const r = seeded(5); for (let i = 0; i < 70; i++) ell(r() * W, r() * 240, 1.4, 1.4, `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(time + i))})`, 0); pth('M826 40A44 44 0 1 0 866 104A36 36 0 1 1 826 40Z', '#ffe9a8', 0);
    box(-10, 200, 980, 220, 0, '#dfe9f7', INK, 3); box(-14, 190, 988, 14, 0, '#fff', INK, 3); for (let i = 0; i < 5; i++) { const x = 100 + i * 190; c.beginPath(); c.moveTo(x - 60, 420); c.lineTo(x - 60, 300); c.arc(x, 300, 60, Math.PI, 0); c.lineTo(x + 60, 420); c.closePath(); P(grad(240, 420, '#e58a2e', '#ffd98a'), INK, 3); lantern(x, 262, 1.2, 1); tiles(x + 62, 380, 66, 22); }
    bougain(30, 200, 170, 110, 2); bougain(930, 200, 180, 120, 6);
    c.fillStyle = '#efe3cd'; c.fillRect(0, 418, W, 130); pth('M0 418H960', null, INK, 3); box(150, 440, 660, 92, 8, '#b5305a', INK, 3); box(164, 452, 632, 68, 4, null, COL.sun, 3); for (let i = 0; i < 11; i++) poly([190 + i * 58, 486, 210 + i * 58, 468, 230 + i * 58, 486, 210 + i * 58, 504], i % 2 ? COL.sun : '#fff6e2', INK, 1.5);
    for (const k of [0, 1]) { const y0 = 60 + k * 44; pth(`M0 ${y0}Q240 ${y0 + 90} 480 ${y0}T960 ${y0}`, null, INK, 2.5); for (let i = 0; i <= 16; i++) { const q = i / 16, x = q * W, u = (q * 2) % 1, sg = q < .5 ? 1 : -1; const y = y0 + sg * 4 * u * (1 - u) * 45; const on = Math.sin(time * 4 + i * 2 + k) > -.3; ell(x, y + 9, 12, 12, on ? 'rgba(255,215,100,.28)' : 'rgba(0,0,0,0)', 0); ell(x, y + 9, 6, 7, on ? ['#ffd766', '#ff8fb8', '#8fe0ff'][i % 3] : '#7d86a8', INK, 1.5); } }
    const b = i => dance && !calm ? Math.abs(Math.sin(time * 6.8 + i)) * 13 : 0, tilt = (i, x, y, f) => { c.save(); c.translate(x, y - b(i)); if (dance && !calm) c.rotate(Math.sin(time * 3.4 + i) * .06); f(); c.restore(); };
    // musicians
    [[60, { skin: '#c98a5c', robe: '#1557b0', trim: '#fff', hat: 'chechia', must: '#2a1a18' }], [896, { skin: '#cf9367', robe: '#2f8f7a', trim: '#fff', hat: 'chechia' }]].forEach(([x, o], i) => { npc(x, 478, 1.02, o, time * 1.6 + i, dance); c.save(); c.translate(x, 392); if (i) { ell(0, 0, 26, 26, '#f3dcae', INK, 3); for (let q = 0; q < 6; q++) ell(Math.cos(q) * 26, Math.sin(q) * 26, 4, 4, COL.sun, INK, 1.5); } else { pth('M-22-14H22Q18 8 8 12V34H-8V12Q-18 8-22-14Z', '#c5732d', INK, 3); ell(0, -14, 22, 7, '#f7ecd6', INK, 3); } c.restore(); });
    tilt(1, 425, 470, () => npc(0, 0, 1.12, CAST.amira, time, dance)); tilt(2, 535, 470, () => npc(0, 0, 1.12, { ...CAST.groom, ...(S.done.chechia ? { hat: 'chechia' } : {}), flower: 1 }, time, dance));
    [['salma', 230, 0], ['lina', 330, 1.4], ['nour', 670, 2.6]].forEach(([g, x, i]) => { shadow(x, 522, 42); tilt(i, x, 522, () => girl(g, dance && Math.sin(time * 1.7 + i) > .55 ? 'back' : 'front', 0, 0, 272)); });
    npc(770, 520, .95, CAST.hedi, time, dance);
    if (dance && over) { const k = tier(); box(170, 26, 620, 190, 24, INK, 0); box(170, 20, 620, 190, 24, COL.cream, INK, 3); c.save(); c.beginPath(); c.roundRect(172, 22, 616, 186, 22); c.clip(); tiles(172, 22, 616, 18); c.restore(); T(END[k][0], W / 2, 80, 40, COL.red, { big: 1, al: 'center' }); T(END[k][1], W / 2, 106, 20, INK, { al: 'center' }); for (let i = 0; i < 3; i++) star(236 + i * 40, 131, 15, i < k ? COL.sun : '#d9cfbd'); T(`Baraka ${S.baraka}   Cats ${S.cats.length}/5   Bambalouni ${S.rings}`, 348, 138, 21, COL.blue, { w: 700, max: 400 }); button('Next trip: Zaghouan', 240, 154, 290, 46, toZag, { col: COL.red, ink: '#fff', big: 1, size: 23 }); button('Title screen', 546, 154, 176, 46, () => go('title'), { size: 20 }); }
    else if (dance) { T('Youyouyouyou!', W / 2, 176, 66, COL.sun, { big: 1, al: 'center', line: COL.deep, lw: 14 }); }
    if (!modal) muteBtnAt(846, 496);
  } };
};
