// Title screen, the phone call, and the medina of Tunis.
SCENES.title = () => {
  const go1 = () => { newGame(); go('intro'); }; let sel = 0;
  const opts = () => [['New trip', go1], ['Zaghouan', () => { newGame(2); go('intro2'); }], ['FSEGT exam', () => go('fsegt')], ...(S.at ? [['Continue', () => go(S.at)]] : []), ['Change names', openNames], ['My music', () => openMusic()]];
  return { tune: 'title', update() { const o = opts(); if (hit('down') || hit('right')) sel = (sel + 1) % o.length; if (hit('up') || hit('left')) sel = (sel + o.length - 1) % o.length; if (hit('act') || hit('jump')) o[Math.min(sel, o.length - 1)][1](); },
    draw() {
      sky('#1a78d6', '#5db8f2', '#d9f3fb'); cloud(790, 190, 1.7); cloud(180, 150, .8); cloud(480 + Math.sin(time * .1) * 20, 262, .9);
      boukornine(700, 330, .9, '#7aa7cf', '#8fb9da'); sea(330, 90, '#1f8fc6', '#4fc0d8');
      c.fillStyle = '#e9cf98'; c.beginPath(); c.moveTo(0, 410); c.quadraticCurveTo(480, 380, W, 408); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.fillStyle = '#4c4a57'; c.fillRect(0, 442, W, 98); c.fillStyle = '#fff'; for (let i = -1; i < 9; i++) c.fillRect(i * 130 - (calm ? 0 : time * 150 % 130), 520, 70, 6);
      palm(904, 430, 1.25, Math.sin(time) * .03); palm(34, 432, 1, Math.sin(time + 1) * .03);
      louage(700, 494, 1.42, { bob: calm ? 0 : Math.sin(time * 9) * 1.2, rot: time * 7, driver: 1 });
      [['nour', 330], ['lina', 418], ['salma', 238]].forEach(([g, x], i) => { shadow(x, 528, 58); girl(g, i === 1 ? 'front' : 'q', x, 530 + (calm ? 0 : Math.sin(time * 2 + i) * 1.5), 372, g === 'salma' ? false : true); });
      T('Louage!', 480, 126, 108, '#fff', { big: 1, line: COL.deep, lw: 22 }); T('Louage!', 480, 122, 108, COL.sun, { big: 1, line: '#fff', lw: 8 });
      T('لواج', 938, 112, 50, COL.red, { big: 1, line: '#fff', lw: 9, al: 'right' });
      T('Three friends, eight seats, one wedding', 484, 164, 23, '#fff', { line: COL.deep, lw: 6, w: 700 });
      opts().forEach(([l, f], i) => button(l, 484 + i % 3 * 152, 186 + (i / 3 | 0) * 58, 142, 48, f, { on: sel === i && !touch, size: 19, col: i ? '#fff' : COL.red, ink: i ? INK : '#fff' }));
      muteBtnAt(846, 494);
      if (S.best || S.best2 || S.best3) T(`Best baraka: ${S.best}` + (S.best2 ? `   Zaghouan: ${S.best2}` : '') + (S.best3 ? `   Exam: ${S.best3}/20` : ''), 484, 318, 18, '#fff', { line: COL.deep, lw: 5, w: 700 });
    } };
};
function muteBtnAt(x, y) { button(S.mute ? 'Sound off' : 'Sound on', x, y, 104, 34, toggleMute, { size: 16 }); }
function openNames() { const d = document.getElementById('names'); held.clear(); for (const k in S.names) d.querySelector('#n-' + k).value = S.names[k]; d.showModal(); }

SCENES.intro = () => ({ tune: 'medina', async enter() {
  S.at = 'intro'; save();
  await say('amira', "Aslema! Are you three on your way? The wedding is TONIGHT, and I have no jasmine and no bambalouni!", '!');
  await say('lina', "Relax, ya Amira. We hop on the TGM and we're in Sidi Bou Said in half an hour.", 'spark');
  await say('nour', "About that. The TGM isn't running today. \"Technical reasons.\"", 'sweat');
  await say('salma', "It is always technical reasons.", 'dots');
  await say('lina', "Then we take a louage!", '!');
  await say('nour', "Eight seats, and it only leaves when it's full. Also, we have exactly two dinars.");
  await say('salma', "Khalti Mbarka needs help in her lablebi shop. We cook, she pays, we ride. Yalla!", 'spark');
  go('medina');
}, draw() {
  sky('#3b9be6', '#a9dcf5', '#fbeed3'); cloud(740, 180, 1.3); cloud(260, 140, .7); rooftops(0, 400, 7);
  c.fillStyle = '#f3e4c4'; c.fillRect(0, 400, W, 140); pth('M0 400H960', null, INK, 3); tiles(0, 402, W, 26);
  for (let i = 0; i < 3; i++) { poly([560 + i * 90, 300, 640 + i * 90, 306, 634 + i * 90, 372, 566 + i * 90, 366], ['#d6352b', '#fff', '#1557b0'][i], INK, 2.5); } pth('M520 296Q700 312 900 296', null, INK, 2.5);
  ['nour', 'lina', 'salma'].forEach((g, i) => { shadow(330 + i * 130, 520, 40); girl(g, 'q', 330 + i * 130, 520, 300, i === 0); });
} });
function rooftops(x0, base, seed) {
  const r = seeded(seed); for (let x = x0 - 20; x < x0 + 1000; x += 78) { const h = 60 + r() * 90, w = 90 + r() * 30; box(x, base - h, w, h + 5, 0, pick2(r, ['#fff8e8', '#f7e6c4', '#fdf1da', '#efd9b4']), INK, 2); box(x + 18, base - h + 22, 18, 26, [9, 9, 0, 0], pick2(r, ['#1557b0', '#2f8f7a', '#6b4a33']), INK, 2); if (r() < .35) ell(x + w * .6, base - h, 24, 22, '#fff', INK, 2); if (r() < .4) { pth(`M${x + 60} ${base - h}V${base - h - 26}M${x + 50} ${base - h - 26}H${x + 74}M${x + 53} ${base - h - 19}H${x + 71}`, null, INK, 2); } }
  // square minaret with green tiled cap
  box(x0 + 128, base - 268, 52, 270, 0, '#f3dcae', INK, 2.5); box(x0 + 121, base - 276, 66, 12, 0, '#fff2d2', INK, 2.5); for (let i = 0; i < 3; i++) box(x0 + 134 + i * 14, base - 246, 10, 26, [5, 5, 0, 0], '#8a5a2b', INK, 1.5); box(x0 + 140, base - 312, 28, 36, 0, '#f3dcae', INK, 2.5); poly([x0 + 136, base - 312, x0 + 172, base - 312, x0 + 154, base - 344], '#2f8f5b', INK, 2.5); ell(x0 + 154, base - 350, 4, 4, COL.sun, INK, 1.5);
}

function facade(x, w, top, col, r) {
  box(x, top, w, GROUND - top, 0, col, INK, 2.5); c.fillStyle = 'rgba(120,60,20,.10)'; c.fillRect(x, GROUND - 90, w, 90); c.fillRect(x, top, 12, GROUND - top); box(x - 5, top - 9, w + 10, 13, 0, '#fff4da', INK, 2.5);
  for (let i = 0; i < w / 24; i++) { const a = x + r() * (w - 40) + 10, b = top + 20 + r() * 260; c.fillStyle = 'rgba(150,90,40,.16)'; c.fillRect(a, b, 18, 3); c.fillRect(a + 7, b + 7, 16, 3); }
}
function mashrabiya(x, y, col) { box(x - 34, y, 68, 84, 3, col, INK, 2.5); c.save(); c.beginPath(); c.rect(x - 32, y + 2, 64, 80); c.clip(); for (let i = -100; i < 120; i += 11) pth(`M${x + i} ${y}L${x + i + 84} ${y + 84}M${x + i + 84} ${y}L${x + i} ${y + 84}`, null, 'rgba(255,255,255,.35)', 1.6); c.restore(); box(x - 40, y - 9, 80, 11, 3, col, INK, 2.5); poly([x - 34, y + 84, x + 34, y + 84, x + 20, y + 98, x - 20, y + 98], col, INK, 2.5); }
function awning(x, y, w, a, b) { const n = Math.round(w / 26), s = w / n; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(x + i * s, y); c.lineTo(x + (i + 1) * s, y); c.lineTo(x + (i + 1) * s, y + 34); c.arc(x + (i + .5) * s, y + 34, s / 2, 0, Math.PI); c.closePath(); P(i % 2 ? a : b, INK, 2.2); } }
function sign(ar, x, y, w, col = COL.blue) { box(x - w / 2, y, w, 44, 6, col, INK, 3); box(x - w / 2 + 5, y + 5, w - 10, 34, 4, null, '#ffe9a8', 1.6); T(ar, x, y + 30, 28, '#fff', { big: 1, al: 'center', max: w - 24 }); }

SCENES.medina = () => {
  if (S.at !== 'medina') { S.at = 'medina'; save(); }
  const chechiaDone = () => S.done.chechia, w = 3050;
  async function salah() {
    if (chechiaDone()) return say('salah', "Wear it in good health! Tell the groom to tilt it a little. Just a little.", 'heart');
    await say('salah', "Marhba! A real chechia, wool, dyed and pressed by hand. Every groom needs one. For you, 12 dinars.");
    let price = 12;
    const a = await ask('salah', "So? Shall I wrap it?", ['12 dinars? For one hat?!', "It's beautiful, but we're students...", 'Not now, bislema']);
    if (a === 2) return;
    price = a === 0 ? 10 : 8; await say('salah', a === 0 ? "Hat?! My grandfather is crying in his grave. Fine. Ten." : "Students... ya hasra, I was young too. Eight.", a === 0 ? 'anger' : 'sweat');
    const l = S.who === 'lina', o = l ? ['Walk away very slowly...', `Deal, ${price} dinars`, 'We will come back'] : ['Throw in a discount for the bride?', `Deal, ${price} dinars`, 'We will come back'];
    const b = await ask('salah', "It's my last price. My very last price.", o);
    if (b === 2) return; if (b === 0) { price = l ? 4 : price - 1; await say('salah', l ? "Wait, wait, WAIT! Come back! Four dinars, and you tell nobody!" : "One dinar less, for the bride. Finished.", l ? '!' : 'dots'); if (l) await say('lina', "Works every single time.", 'spark'); else await say('lina', "You should have let me do the walking away.", 'dots'); }
    if (S.money < price) return say('nour', `We only have ${S.money} dinars. Let's work at the lablebi shop first, then come back.`, 'sweat');
    S.money -= price; sfx('coin'); once('chechia', 10); await say('salma', "A chechia for the groom! Straight into the bag.", 'heart');
  }
  async function plaque() {
    if (S.done.plaque) return say('nour', "\"I leave only when I am full, yet I never eat.\" I'm keeping that one for the wedding speech.", 'spark');
    if (S.who !== 'nour') return say(S.who, "There's a riddle carved over the fountain, but the letters are so worn. {nour} could read it.", 'dots');
    await say('nour', "Give me a second... It's a riddle. Two of them, actually.", 'spark');
    let ok = 0;
    const a = await ask('nour', "\"I leave only when I am full, yet I never eat. What am I?\"", ['A louage', 'A donkey', 'A couscous pot']);
    ok += a === 0; await say('nour', a === 0 ? "A louage! And whoever wrote this was clearly waiting for one." : "No... it's a louage! It only leaves when all the seats are full.", a === 0 ? 'heart' : 'sweat');
    const b = await ask('nour', "\"I dress in white, my eyes are blue, and I keep my feet in the sea.\"", ['A sailor', 'A seagull', 'Sidi Bou Said']);
    ok += b === 2; await say('nour', b === 2 ? "Sidi Bou Said. White walls, blue doors, sea below. That's where we're going." : "It's Sidi Bou Said! White walls, blue doors, the sea below.", b === 2 ? 'heart' : 'dots');
    once('plaque', 2 + ok * 4); pop(`+${2 + ok * 4} baraka`, 480, 200, COL.pink);
  }
  async function zohra() {
    if (S.done.zohra) return say('zohra', "Remember, my girls: a fish and a khomsa, no moon. Bislema!");
    await say('zohra', "Ya bnaiti, this basket weighs more than my husband did. Could you carry it to my door?");
    if (S.who === 'salma') { await say('salma', "Give it here, Hajja. There's always room in the bag.", 'heart'); await say('zohra', "Allah bless your hands! Take these makroudh for the road. I don't want to hear no.", 'heart'); once('zohra', 10); }
    else { await say(S.who, "Of course, Hajja! Oof... what is in here, bricks?", 'sweat'); await say('zohra', "Quinces. And one brick. God bless you, my daughter.", 'heart'); once('zohra', 6); }
    await say('zohra', "A wedding in Sidi Bou Said? I know that family. Their blue door has a fish and a khomsa in the studs, and never a moon. Don't knock on the wrong one!", '!');
  }
  async function shop() {
    await say('mbarka', S.done.lablebi ? "Back for another shift? The chickpeas missed you." : "Girls! Thank God. The whole souk is hungry and I have only two hands.", '!');
    const a = await ask('mbarka', "Ready to serve some lablebi?", ['Yalla, aprons on!', 'In a minute']); if (a === 0) go('lablebi');
  }
  async function gate() {
    if (S.money < 15) { await say('nour', `The louage costs 15 dinars for the three of us. We have ${S.money}.`, 'sweat'); return say('salma', S.done.lablebi ? "One more shift at Khalti Mbarka's and we're there." : "Khalti Mbarka's shop is back that way. Follow the smell of cumin.", 'spark'); }
    const a = await ask('nour', "Through Bab Bhar, then straight to the louage station. Are we done in the medina?", ["Yes, let's go!", 'Not yet']); if (a === 0) go('station');
  }
  return walkScene({ w, farW: 1500, tune: 'medina', start: scene?.name === 'lablebi' ? 1560 : 150, hint: 'Arrows to walk, Space to jump, E to talk, 1 2 3 to switch girls', goal: () => S.money >= 15 ? 'Go through Bab Bhar to the louage station' : `Earn 15 dinars at the lablebi shop (${S.money}/15)`,
    sky: () => sky('#2f8fe0', '#8fd0f3', '#fdf0d2'), far() { cloud(260, 150, 1.1); cloud(820, 120, 1.4); cloud(1280, 170, .9); rooftops(0, 340, 3); rooftops(900, 330, 11); },
    main() {
      const r = seeded(42), cols = ['#f7e3b8', '#fbeccd', '#efc88c', '#f6dcae', '#fff3dc', '#eebf83'];
      let x = -10, i = 0; while (x < w - 420) { const ww = 230 + r() * 90, top = 96 + r() * 74; facade(x, ww, top, cols[i++ % 6], r); if (i % 2) mashrabiya(x + ww * .5, top + 34, ['#2f8f7a', '#1557b0', '#7a4a2b'][i % 3]); else for (const q of [.3, .7]) box(x + ww * q - 17, top + 40, 34, 52, [17, 17, 0, 0], '#3b5f7d', INK, 2.5); x += ww; }
      c.fillStyle = '#e2c391'; c.fillRect(0, GROUND - 14, w, 80); pth(`M0 ${GROUND - 14}H${w}`, null, INK, 2.5); for (let j = 0; j < w / 46; j++) { const y = GROUND - 2 + j % 3 * 20; pth(`M${j * 46 + j % 3 * 14} ${y}h${26 + r() * 14}`, null, 'rgba(120,70,30,.35)', 2.5); }
      studDoor(300, GROUND - 14, 92, 190, '#c98a2c', ['star']); studDoor(1230, GROUND - 14, 96, 196, '#2f8f7a', ['khomsa']); studDoor(2010, GROUND - 14, 96, 196, '#a5472f', ['fish']);
      // chechia stall
      box(445, 240, 230, 232, 0, '#6e4630', INK, 3); for (let a = 0; a < 3; a++) { box(450, 292 + a * 46, 220, 7, 0, '#a3714a', INK, 2); for (let b = 0; b < 6; b++) pth(`M${462 + b * 35} ${292 + a * 46}v-14q0-10 13-10t13 10v14z`, ['#c1212b', '#8f1822', '#c1212b', '#23222c'][(a + b) % 4], INK, 2); } awning(436, 226, 248, '#fff', COL.red); sign('سوق الشواشين', 560, 172, 210);
      box(600, 420, 90, 52, 0, '#a3714a', INK, 2.5);
      // fountain with plaque
      box(925, 250, 170, 222, [85, 85, 0, 0], '#fdf4dd', INK, 3); c.save(); c.beginPath(); c.roundRect(940, 268, 140, 200, [70, 70, 0, 0]); c.clip(); for (let a = 0; a < 7; a++) tiles(940, 268 + a * 29, 140, 29); c.restore(); box(962, 318, 96, 50, 4, '#e9dcc0', INK, 2.5); for (let a = 0; a < 3; a++) pth(`M972 ${331 + a * 12}q8-7 16 0t16 0t16 0t16 0`, null, '#7a6248', 2.5); box(945, 420, 130, 52, 6, '#d8c7a4', INK, 3); c.fillStyle = '#63bfe0'; c.fillRect(953, 426, 114, 9); pth('M1010 392V422', null, '#63bfe0', 5); ell(1010, 388, 7, 7, '#b9893a', INK, 2);
      // lablebi shop
      box(1390, 226, 340, 246, 0, '#35525e', INK, 3); c.fillStyle = '#ffdc91'; c.globalAlpha = .35; c.fillRect(1392, 228, 336, 200); c.globalAlpha = 1; tiles(1391, 386, 338, 24); box(1384, 410, 352, 62, 0, '#fdf4dd', INK, 3); tiles(1386, 436, 348, 20);
      for (let a = 0; a < 7; a++) { pth(`M${1420 + a * 26} 292q-11 8-9 0q2-8 9-10q7 2 9 10q2 8-9 0z`, '#d6352b', INK, 1.5); } pth('M1402 280H1600', null, INK, 2); box(1640, 330, 70, 58, 8, '#c5732d', INK, 3); ell(1675, 330, 35, 9, '#efc877', INK, 3); awning(1376, 214, 368, '#2f8f5b', '#fff'); sign('لبلابي', 1560, 158, 170, COL.red);
      // carpets
      for (let a = 0; a < 3; a++) { const X = 2180 + a * 86, k = ['#b5305a', '#1557b0', '#c4552d'][a]; box(X, 236, 74, 180, 2, k, INK, 3); for (let b = 0; b < 4; b++) poly([X + 37, 250 + b * 42, X + 62, 268 + b * 42, X + 37, 286 + b * 42, X + 12, 268 + b * 42], b % 2 ? '#ffe2a0' : '#fff6e2', INK, 1.5); for (let b = 0; b < 8; b++) pth(`M${X + 6 + b * 9} 416v9`, null, '#fff6e2', 2.5); } pth('M2160 230H2450', null, '#6e4630', 7);
      // pots
      for (const [a, k] of [[800, '#1557b0'], [845, '#2f8f5b'], [2560, '#c4552d'], [2600, '#1557b0']]) pth(`M${a - 16} ${GROUND - 14}c-14-20-8-40 6-46h20c14 6 20 26 6 46z`, k, INK, 2.5);
      // Bab Bhar, the sea gate
      box(2700, 130, 300, 342, 0, '#ecc98d', INK, 3); for (let a = 0; a < 9; a++) box(2696 + a * 35, 108, 24, 28, 0, '#ecc98d', INK, 3); c.beginPath(); c.moveTo(2775, 472); c.lineTo(2775, 300); c.bezierCurveTo(2768, 200, 2932, 200, 2925, 300); c.lineTo(2925, 472); c.closePath(); P('#9fdcf0', INK, 4); c.save(); c.clip(); c.fillStyle = '#e9e4da'; c.fillRect(2770, 420, 160, 60); box(2788, 330, 40, 92, 0, '#fff', INK, 2); box(2880, 310, 40, 112, 0, '#fff', INK, 2); c.restore(); for (let y = 160; y < 460; y += 26) pth(`M2706 ${y}h${20 + y % 3 * 12}M2990 ${y + 10}h-${24 + y % 4 * 8}`, null, 'rgba(120,70,30,.4)', 2.5); sign('باب بحر', 2850, 146, 150);
      for (const a of [380, 1330, 1770, 2110, 2660]) lantern(a, 236, 1.3, 1);
      c.save(); bougain(740, 190, 130, 80, 5); bougain(1890, 200, 150, 90, 8); c.restore();
    },
    things: [{ x: 575, label: 'Am Salah', h: 220, draw: (x, y) => npc(x + 10, y, .98, CAST.salah, time), act: salah }, catThing(0, 800),
      { x: 1010, label: 'Old fountain', h: 245, act: plaque }, { x: 1560, r: 120, label: 'Lablebi shop', h: 243, draw: (x, y) => { c.save(); c.beginPath(); c.rect(x - 90, 200, 180, 210); c.clip(); npc(x, y - 22, 1.02, CAST.mbarka, time, true); c.restore(); food('bread', x - 110, 402, .7); food('egg', x + 60, 402, .6); }, act: shop },
      catThing(1, 1850), { x: 2140, label: 'Hajja Zohra', h: 215, draw: (x, y) => { npc(x, y, .92, CAST.zohra, time); if (!S.done.zohra) { pth(`M${x + 34} ${y}q-12-26 0-34h40q12 8 0 34z`, '#d9a55b', INK, 2.5); pth(`M${x + 40} ${y - 34}q14-26 28 0`, null, INK, 3); } }, act: zohra }, catThing(2, 2520),
      { x: 2850, r: 110, label: 'Bab Bhar', h: 258, act: gate }],
  });
};
