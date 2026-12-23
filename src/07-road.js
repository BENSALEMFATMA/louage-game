// Mini-games 2 and 3: fill the louage, then drive it.
SCENES.station = () => {
  S.at = 'station'; save();
  const YES = ['Sidi Bou Said', 'Carthage', 'La Marsa'], NO = ['Sousse', 'Sfax', 'Bizerte', 'Nabeul', 'Gabes', 'Tozeur', 'Kairouan'];
  let on = false, left = 45, ppl = [], seats = [], spawn = 0, g = S.who, sel = null, wrong = 0, n = 0, bag = [];
  const dest = () => { if (!bag.length) { const mix = a => [...a].sort(() => Math.random() - .5); bag = mix([...mix(YES).slice(0, 2), ...mix(NO).slice(0, 3)]); }; return bag.pop(); };
  const add = () => { const d = Math.random() < .5 ? 1 : -1; ppl.push({ id: n++, o: randNpc(), to: dest(), row: n % 3, d, x: d > 0 ? -60 : W + 60, v: rand(72, 118) * (g === 'lina' ? .66 : 1) }); };
  const call = p => {
    if (!on || !p || p.go || p.no) return;
    if (YES.includes(p.to)) { p.go = 1; seats.push(p.o); sfx('coin'); pop('Tfaddal, get in!', clamp(p.x, 120, 840), 250, COL.sun); if (seats.length === 5) end(); }
    else { p.no = 1; wrong++; sfx('bad'); pop(`I'm going to ${p.to}!`, clamp(p.x, 170, 790), 250, '#ffb3a8'); if (g !== 'nour') left -= 4; }
  };
  const end = async () => {
    on = false; const st = seats.length < 5 ? 1 : left > 14 ? 3 : 2; once('station', st * 7); sfx('horn');
    await result(seats.length === 5 ? 'Full! Yalla!' : 'Close enough!', [['Passengers found', seats.length + '/5'], ['Wrong calls', wrong], ['Time left', Math.max(0, Math.ceil(left)) + ' s']], st);
    if (seats.length < 5) await say('hedi', "An empty seat breaks my heart. But a bride is waiting, so we go!", 'sweat');
    S.money = Math.max(0, S.money - 15); S.at = 'drive'; save(); go('drive');
  };
  return { tune: 'rush', get state() { return { left, seats, ppl }; }, call,
    async enter() {
      await say('hedi', "SIDI BOU! SIDI BOU! CARTHAGE! LA MARSA! ...Ah, three? That makes three. I need eight.", '!');
      await say('nour', "So we wait for five more people. How long can that take?");
      await say('hedi', "Yesterday? Four hours.", 'dots');
      await say('lina', "Absolutely not. Give me that list, I'm filling this louage myself.", 'anger');
      g = await chooseGirl('Fill the louage', 'كمّل اللواج', ['Find 5 passengers going your way: Sidi Bou Said, Carthage or La Marsa.', touch ? 'Tap a person to call them over.' : 'Click a person to call them, or use left and right, then Space.', 'Calling someone who is going elsewhere wastes 4 seconds.'], { lina: 'Talks to everyone: people walk past more slowly', salma: 'Hands out snacks: 12 extra seconds', nour: 'Knows every road: wrong calls cost no time' });
      if (g === 'salma') left += 12; for (let i = 0; i < 4; i++) { add(); ppl[i].x = 180 + i * 190; } on = true;
    },
    update(dt) {
      for (const p of ppl) { if (p.go) { p.x += (770 - p.x) * dt * 3.2; p.t = (p.t || 0) + dt; } else p.x += p.d * p.v * dt * (p.no ? 1.8 : 1); }
      ppl = ppl.filter(p => p.x > -90 && p.x < W + 90 && !(p.t > 1.2)); if (!on) return;
      left -= dt; spawn += dt; if (spawn > .95 && ppl.length < 8) { spawn = 0; add(); }
      const a = ppl.filter(p => !p.go && !p.no && p.x > 20 && p.x < W - 20).sort((p, q) => p.x - q.x); let i = a.findIndex(p => p.id === sel);
      if (hit('right')) sel = a[(i + 1) % a.length]?.id; if (hit('left')) sel = a[(i + a.length - 1 + (i < 0)) % a.length]?.id; if (hit('jump') || hit('act')) call(a.find(p => p.id === sel));
      if (left <= 0) end();
    },
    tap(p) { const b = ppl.filter(q => !q.go && !q.no && Math.abs(q.x - p.x) < 62).sort((q, r) => r.row - q.row || Math.abs(q.x - p.x) - Math.abs(r.x - p.x)).find(q => p.y > this.top(q) - 50 && p.y < 440 + q.row * 42); call(b); },
    top: q => 262 + q.row * 42,
    draw() {
      sky('#2f8fe0', '#a8dcf6', '#fdf0d2'); cloud(180, 110, 1); cloud(700, 130, 1.3); rooftops(0, 230, 9);
      c.fillStyle = '#e8dcc6'; c.fillRect(0, 226, W, 320); pth('M0 226H960', null, INK, 3); c.fillStyle = '#d6c7ab'; c.fillRect(0, 330, W, 220); for (let i = 0; i < 8; i++) pth(`M${i * 140 - 30} 330l-60 210`, null, 'rgba(255,255,255,.75)', 5);
      box(250, 96, 380, 62, 10, COL.blue, INK, 3); T('محطة اللواج', 440, 140, 40, '#fff', { big: 1, al: 'center' }); pth('M290 158V300M590 158V300', null, INK, 7);
      louage(100, 300, .72, { stripe: COL.red }); louage(300, 300, .72, { stripe: COL.red }); louage(500, 300, .72, { stripe: '#efb71f' });
      louage(790, 330, 1.12, { heads: ['lina', 'salma', 'nour'], driver: 1, bob: on ? Math.sin(time * 9) : 0 });
      [...ppl].sort((a, b) => a.row - b.row).forEach(p => { const y = 420 + p.row * 42; npc(p.x, y, .8, { ...p.o, flip: p.d < 0 && !p.go }, time); });
      ppl.forEach(p => { if (p.go) return; const y = this.top(p), s = p.id === sel; c.font = font(19, 0, 700); const w = c.measureText(p.to).width + 26; box(p.x - w / 2, y - 40, w, 32, 14, p.no ? '#f3c1ba' : s ? COL.sun : '#fff', INK, s ? 4 : 2.5); T(p.to, p.x, y - 17, 19, INK, { al: 'center', w: 700 }); });
      box(12, 10, 120, 38, 19, '#fff', INK, 2.5); T(`${Math.max(0, Math.ceil(left))} s`, 72, 38, 26, left < 10 ? COL.red : INK, { big: 1, al: 'center' });
      box(150, 10, 300, 38, 19, '#fff', INK, 2.5); for (let i = 0; i < 8; i++) { const x = 176 + i * 35, f = i < 3 + seats.length; box(x - 11, 16, 22, 25, 6, f ? (i < 3 ? [COL.lina, COL.salma, COL.nour][i] : COL.blue) : '#e7e0d2', INK, 2); if (f) ell(x, 24, 5, 5, '#f0bf98', INK, 1.5); }
      muteBtn();
    } };
};

SCENES.drive = () => {
  S.at = 'drive'; save();
  const zg = S.ch === 2, LEN = 62, LANES = [402, 452, 502], TALK = ["Slower, weldi, slower!", 'Close the window, the draft!', 'Who has a charger?', 'Turn up the mezwed!', 'Are we there yet?', 'My cousin drives faster.', 'Did someone bring tuna?', 'Mind the sheep!'];
  let on = false, d = 0, lane = 1, y = LANES[1], v = 0, hp = 5, max = 5, stuff = [], nextS = 1.4, g = S.who, safe = 0, flats = 0, jas = 0, cash = 0, hits0 = 0, talk = null, talkT = 3, far = 0, brake = false, first = true;
  const spawn = () => {
    const p = d / LEN, r = Math.random(), x = W + (g === 'nour' ? 420 : 120), free = Math.random() * 3 | 0, L = [0, 1, 2].filter(l => l !== free);
    if (first || (r < .2 && p > .12)) { stuff.push({ k: 'bump', x: x + 60, l: 1 }); first = false; return 2.1; }
    if (r < .5) { const a = pick(L); stuff.push({ k: 'hole', x, l: a }); if (p > .35) stuff.push({ k: 'hole', x: x + rand(0, 70), l: L.find(q => q !== a) }); }
    else if (r < .75) { L.slice(0, p > .3 ? 2 : 1).forEach((l, i) => stuff.push({ k: 'sheep', x: x + i * 46, l, ph: i })); }
    else stuff.push({ k: 'moto', x: x + 60, l: pick(L), v: -70 });
    if (Math.random() < .8) for (let i = 0; i < 3; i++) stuff.push({ k: Math.random() < .5 ? 'coin' : 'jas', x: x + i * 58, l: free });
    return lerp(1.5, 1.02, p);
  };
  const end = async () => {
    on = false; sfx('win'); const st = hits0 <= 2 ? 3 : hits0 <= 5 ? 2 : 1; once('drive', st * 7); S.jasmine += zg ? Math.min(4, jas) : jas; S.money += cash; save();
    await result('Hamdoullah, we arrived!', [['Bumps taken', hits0], zg ? ['Roses that survived the bumps', Math.min(4, jas)] : ['Jasmine picked', jas], ['Coins found', cash + ' DT']], st);
    await say('hedi', st === 3 ? "Thirty years I drive this road. Never have I been this impressed." : "The louage has two new noises. I like them. " + (zg ? 'Breathe that mountain air!' : 'Sahha, have a beautiful wedding!'), st === 3 ? 'spark' : 'sweat'); go(zg ? 'zag' : 'sidi');
  };
  const hurt = o => { if (safe > 0) return; o.hit = 1; hits0++; hp--; safe = 1.1; shake = 1; sfx('bad'); talk = o.k === 'sheep' ? 'Baaaaa!' : o.k === 'bump' ? 'MY BACK!' : pick(['Ya latif!', 'My eggs!', 'Aaah!']); talkT = 1.8; burst(280, y - 20, ['#d6c7ab', '#8a8792'], 10);
    if (hp <= 0) { flats++; hp = 3; v = 0; safe = 3.2; pop('Flat tyre! Everybody push!', 480, 220, '#ffb3a8'); if (S.money > 0) S.money--; } };
  return { tune: 'drive', get state() { return { d, hp, hits0, jas, cash, lane, stuff, v }; }, set lane(l) { lane = l; }, skip() { d = LEN; },
    async enter() {
      g = await chooseGirl(zg ? 'Road to Zaghouan' : 'The back road', 'عالطريق', [touch ? 'Up and down buttons change lane. Hold Brake for speed bumps!' : 'Up and down change lane. HOLD LEFT to brake on speed bumps!', 'Dodge potholes, sheep and scooters. Collect ' + (zg ? 'nesri roses' : 'jasmine') + ' and coins.', 'If comfort runs out you get a flat tyre, but the trip goes on.'], { lina: 'Chats with the driver: every coin is worth double', salma: 'Shares makroudh: 2 extra comfort hearts', nour: 'Reads the road: warnings appear much earlier' });
      if (g === 'salma') hp = max = 7; on = true;
    },
    update(dt) {
      if (!on) return; brake = down('left');
      if (hit('up')) lane = Math.max(0, lane - 1); if (hit('down')) lane = Math.min(2, lane + 1);
      const top = lerp(330, 470, d / LEN) * (brake ? .38 : 1); v += (top - v) * Math.min(1, dt * (brake ? 7 : 2.4)); y += (LANES[lane] - y) * Math.min(1, dt * 12); far += v * dt; d += dt * v / 420; safe -= dt;
      nextS -= dt * v / 400; if (nextS <= 0 && d < LEN - 4) nextS = spawn();
      for (const o of stuff) { o.x -= (v + (o.v || 0)) * dt; if (o.hit) continue; const near = Math.abs(LANES[o.l] - y) < 27;
        if (o.k === 'bump') { if (o.x < 270 && o.x > 100) { if (v > 235) hurt(o); else { o.hit = 1; pop('Smooth!', 280, 300, COL.sun); sfx('ok'); } } }
        else if (near && o.x < 300 && o.x > 88) { if (o.k === 'coin') { o.hit = o.got = 1; const q = g === 'lina' ? 2 : 1; cash += q; sfx('coin'); pop(`+${q} DT`, 300, y - 90, COL.sun); } else if (o.k === 'jas') { o.hit = o.got = 1; jas++; sfx('ok'); pop('+1', 300, y - 90, '#fff'); } else hurt(o); } }
      stuff = stuff.filter(o => o.x > -120 && !o.got); talkT -= dt; if (talkT < 0) { talk = talk ? null : pick(TALK); talkT = talk ? 2.4 : rand(3, 5); }
      if (d >= LEN) end();
    },
    tap(p) { if (on && p.x < 760) lane = p.y < y ? Math.max(0, lane - 1) : Math.min(2, lane + 1); },
    draw() {
      const p = d / LEN; if (zg) zagRoad(p, far); else { sky('#1f82da', '#83cbf3', p > .6 ? '#ffe3b0' : '#def4fb'); cloud(760 - far * .01 % 1200, 140, 1.4); cloud(260 - far * .006, 110, .9); boukornine(620 - p * 160, 262, .85, '#6f9dc6', '#86b2d6'); sea(262, 74, '#1f8fc6', '#62cbdc');
      if (p < .45) for (let i = 0; i < 9; i++) { const x = ((i * 137 - far * .12) % 1200 + 1200) % 1200 - 100, q = 300 + i * 53 % 30; pth(`M${x | 0} ${q}v22M${(x | 0) + 7} ${q}v22`, null, '#d6456a', 2); ell(x + 3, q - 3, 13, 8, '#ff9ec0', INK, 1.8); pth(`M${(x | 0) + 13} ${q - 5}q14-8 5-18q-6-8-10 0`, null, '#ff9ec0', 5); ell(x + 9, q - 24, 3, 3, INK, 0); } paths.size > 900 && paths.clear();
      c.fillStyle = '#d9c078'; c.fillRect(0, 330, W, 40); pth('M0 330H960', null, 'rgba(43,27,30,.5)', 2);
      for (let i = 0; i < 6; i++) { const a = i * 260 - far * .45, n = Math.floor((far * .45 + 1400) / 1560), x = ((a % 1560) + 1560) % 1560 - 260, id = i;
        if (p < .4 || id % 3 === 0) palm(x, 368, .78, Math.sin(time + i) * .03);
        else if (p < .72) { for (const q of [0, 58]) { box(x + q, 262, 22, 104, 2, '#f6ecd4', INK, 2.5); box(x + q - 7, 250, 36, 14, 3, '#f6ecd4', INK, 2.5); box(x + q - 5, 360, 32, 10, 2, '#e6d8b8', INK, 2.5); pth(`M${(x + q + 7) | 0} 266v92M${(x + q + 15) | 0} 266v92`, null, 'rgba(120,90,50,.4)', 2); } if (id % 2) box(x - 8, 236, 96, 15, 2, '#f6ecd4', INK, 2.5); }
        else { box(x, 272 - id % 2 * 22, 130, 98 + id % 2 * 22, 0, '#fff', INK, 2.5); ell(x + 34, 272 - id % 2 * 22, 24, 20, '#fff', INK, 2.5); studDoor(x + 92, 370, 32, 58, COL.blue); box(x + 20, 300, 30, 34, 3, COL.blue, INK, 2); c.save(); bougain(x + 118, 268, 60, 40, id + 2); c.restore(); } } }
      c.fillStyle = '#565361'; c.fillRect(0, 370, W, 170); pth('M0 370H960', null, INK, 3.5); c.fillStyle = '#f7f0dc'; for (const q of [420, 470]) for (let i = 0; i < 9; i++) c.fillRect(i * 130 - far % 130, q, 62, 5);
      const items = [...stuff.map(o => [LANES[o.l], () => this.item(o)]), [y, () => { if (safe > 0 && Math.sin(time * 30) > 0) c.globalAlpha = .55; louage(190, y + 18, .88, { bob: Math.sin(far * .09) * 1.6, rot: far / 18, driver: 1, stripe: zg ? COL.red : COL.blue, heads: ['nour', 'salma', 'lina'] }); c.globalAlpha = 1; }]];
      stuff.filter(o => o.k === 'bump' || o.k === 'hole').forEach(o => this.item(o)); items.filter((q, i) => i === stuff.length || !['bump', 'hole'].includes(stuff[i].k)).sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
      if (!S.mute && !calm) for (let i = 0; i < 3; i++) { const q = (time * .45 + i / 3) % 1; c.globalAlpha = Math.min(1, (1 - q) * 2); T(i % 2 ? '♫' : '♪', 80 - q * 60 + Math.sin(time * 4 + i * 2) * 7, y - 84 - q * 56, 28, COL.sun, { al: 'center', line: INK, lw: 5 }); } c.globalAlpha = 1; // mezwed out of the back window
      stuff.filter(o => o.x > W - 20 && !['coin', 'jas'].includes(o.k)).forEach(o => { const q = LANES[o.l]; poly([W - 40, q - 24, W - 14, q + 16, W - 66, q + 16], COL.sun, INK, 3.5); T(o.k === 'bump' ? 'slow' : '!', W - 40, q + 12, o.k === 'bump' ? 18 : 30, INK, { big: 1, al: 'center' }); });
      if (talk && on) { c.font = font(20, 0, 700); const w = c.measureText(talk).width + 30; box(130, y - 162, w, 34, 14, '#fff', INK, 2.5); poly([160, y - 129, 182, y - 129, 164, y - 114], '#fff', INK, 2.5); c.fillStyle = '#fff'; c.fillRect(161, y - 134, 21, 6); T(talk, 145, y - 138, 20, INK, { w: 700 }); }
      for (let i = 0; i < max; i++) { c.save(); c.translate(30 + i * 32, 34); c.scale(.72, .72); pth('M0 14C-34-10-22-38 0-20C22-38 34-10 0 14Z', i < hp ? COL.pink : '#fff', INK, 3.5); c.restore(); }
      box(280, 16, 390, 20, 10, '#fff', INK, 2.5); c.fillStyle = COL.blue; c.beginPath(); c.roundRect(282, 18, Math.max(16, 386 * p), 16, 8); c.fill(); (zg ? [['Tunis', 0], ['Mohamedia', .33], ['Aqueduct', .66], ['Zaghouan', 1]] : [['Tunis', 0], ['La Goulette', .33], ['Carthage', .66], ['Sidi Bou', 1]]).forEach(([l, q]) => { ell(284 + q * 382, 26, 6, 6, p >= q ? COL.sun : '#fff', INK, 2.5); T(l, 284 + q * 382, 56, 16, '#fff', { al: 'center', line: COL.deep, lw: 4, w: 700 }); });
      chip((a, b) => dinar(a, b), cash, 746, 10); chip((a, b) => zg ? nesri(a, b, .8) : blossom(a, b, .8), jas, 746, 50); muteBtn();
      if (touch && !modal) { pad('up', 900, 400, 36, UP); pad('down', 900, 486, 36, DOWN); pad('left', 806, 474, 44, null, 'Brake'); }
      else if (d < 9 && on) T('Up / Down: change lane     Left: brake', W / 2, 88, 19, '#fff', { al: 'center', line: INK, lw: 4 });
    },
    item(o) { const x = o.x, q = LANES[o.l];
      if (o.k === 'hole') { ell(x, q + 10, 42, 13, '#2d2a35', INK, 3); ell(x + 3, q + 14, 32, 7, '#44404e', 0); }
      if (o.k === 'bump') { c.save(); c.beginPath(); c.roundRect(x - 17, 374, 34, 166, 12); P('#8a8792', INK, 3); c.clip(); c.fillStyle = COL.sun; for (let i = 0; i < 6; i++) poly([x - 20, 380 + i * 32, x + 20, 366 + i * 32, x + 20, 380 + i * 32, x - 20, 394 + i * 32], COL.sun, 0); c.restore(); }
      if (o.k === 'coin') dinar(x, q - 8 + Math.sin(time * 6 + x * .02) * 3, 1.25); if (o.k === 'jas') (zg ? nesri : blossom)(x, q - 8, 1.25, time);
      if (o.k === 'sheep') { c.save(); c.translate(x, q + 14 - Math.abs(Math.sin(time * 8 + (o.ph || 0))) * 4); ell(0, 2, 30, 5, 'rgba(30,20,50,.3)', 0); poly([-14, -14, -14, 0], null, INK, 5, 1); poly([12, -14, 12, 0], null, INK, 5, 1); for (const [a, b] of [[-16, -22], [0, -30], [16, -22], [-6, -16], [10, -14]]) ell(a, b, 14, 12, '#fffaf0', INK, 3); for (const [a, b] of [[-12, -22], [2, -26], [12, -20], [0, -16]]) ell(a, b, 12, 10, '#fffaf0', 0); ell(-28, -30, 10, 12, '#3a3340', INK, 2); ell(-31, -32, 2.6, 3, '#fff', 0); ell(-18, -36, 7, 4, '#3a3340', INK, 1.5, .5); c.restore(); }
      if (o.k === 'moto') { c.save(); c.translate(x, q + 14); ell(0, 2, 40, 6, 'rgba(30,20,50,.3)', 0); npc(-2, 6, .56, { skin: '#c98a5c', shirt: '#2f8f7a', pants: '#33507c', hair: '#2a1a18' }, time); pth('M-32-18Q-10-34 6-20L30-22L24-46', null, INK, 11); pth('M-32-18Q-10-34 6-20L30-22L24-46', null, COL.red, 6); for (const w of [-26, 28]) { ell(w, -8, 12, 12, '#2c2a33', INK, 2.5); ell(w, -8, 5, 5, '#d5d8df', INK, 1.5); } c.restore(); }
    } };
};
