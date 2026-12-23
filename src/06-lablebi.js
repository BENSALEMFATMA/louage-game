// Mini-game 1: build bowls of lablebi in the right order.
SCENES.lablebi = () => {
  const K8 = Object.keys(FOOD); let on = false, time0 = 70, cust = null, served = 0, earn = 0, tips = 0, miss = 0, saved = false, girlId = S.who, anim = [], gap = 0, wait = [];
  const order = () => { const extra = K8.slice(2); const n = clamp(1 + (served + 1 >> 1), 2, 5), a = [...extra].sort(() => Math.random() - .5).slice(0, n).sort((x, y) => K8.indexOf(x) - K8.indexOf(y)); return ['bread', 'chick', ...a]; };
  const next = () => { const max = Math.max(7.5, 13 - served * .45) * (girlId === 'salma' ? 1.35 : 1), need = order(); cust = { who: wait.shift(), need, i: 0, p: max, max, x: -140, mood: 0 }; wait.push(randNpc()); };
  const finish = async () => {
    on = false; const pay = Math.max(earn + tips, 14), first = !S.done.lablebi; S.money += pay; const stars = served >= 9 ? 3 : served >= 6 ? 2 : 1;
    const pts = stars * 10; if (first) { S.done.lablebi = pts; S.baraka += pts; } else if (pts > S.done.lablebi) { S.baraka += pts - S.done.lablebi; S.done.lablebi = pts; }
    save(); await result('Shift over!', [['Bowls served', served], ['Tips', tips + ' DT'], ['Khalti Mbarka pays', pay + ' DT']], stars);
    await say('mbarka', stars === 3 ? "You cook like my own mother! Come back any time. I mean tomorrow. At six." : "Not bad at all! Take your pay, and eat something, you're all skin and bones.", 'heart'); go('medina');
  };
  const add = k => {
    if (!on || !cust || cust.left || cust.x < 0) return; const x = 86 + K8.indexOf(k) * 112.5;
    if (cust.need[cust.i] === k) { cust.i++; sfx('ok'); anim.push({ k, x, t: 0 });
      if (cust.i === cust.need.length) { served++; const tip = Math.round(cust.p / cust.max * 2) + (girlId === 'lina' ? 1 : 0); earn += 2; tips += tip; cust.left = 1; cust.mood = 1; sfx('coin'); pop(`Sahha! +${2 + tip} DT`, 480, 190, COL.sun); burst(480, 300, [COL.sun, '#fff', COL.red]); } }
    else if (girlId === 'nour' && !saved) { saved = true; pop(`${nameOf('nour')} stopped you!`, 480, 200, '#fff'); sfx('blip'); }
    else { sfx('bad'); cust.p -= cust.max * .18; shake = .7; cust.mood = -1; pop('Not that one!', x, 380, '#ffb3a8'); }
  };
  return { tune: 'rush', get state() { return { served, earn, tips, cust, time0 }; }, add,
    async enter() {
      girlId = await chooseGirl('Lablebi rush', 'لبلابي', ['Follow the order card from left to right and tap each ingredient.', 'Bread and chickpeas always go first. Serve fast for bigger tips!', touch ? '' : 'You can also press the keys 1 to 8.'], { lina: 'Charms customers: +1 DT tip on every bowl', salma: 'Born to cook: customers wait much longer', nour: 'Reads twice: one mistake forgiven per bowl' });
      wait = [randNpc(), randNpc(), randNpc()]; next(); on = true;
    },
    update(dt) {
      for (const a of anim) a.t += dt * 4; anim = anim.filter(a => a.t < 1); if (!on) return;
      time0 -= dt; if (time0 <= 0 && !cust.left) { cust.left = 1; }
      if (cust.left) { gap += dt; if (gap > .7) { gap = 0; saved = false; if (time0 <= 0) return finish(); next(); } } else { cust.x = Math.min(0, cust.x + dt * 420); if (cust.x === 0) cust.p -= dt; if (cust.p <= 0) { cust.left = 1; cust.mood = -1; miss++; sfx('bad'); pop('Too slow...', 480, 190, '#ffb3a8'); } }
      K8.forEach((k, i) => hit(String(i + 1)) && add(k));
    },
    draw() {
      c.fillStyle = '#f0c987'; c.fillRect(0, 0, W, H); for (let y = 0; y < 5; y++) { tiles(0, y * 30 + 150, W, 30); } c.fillStyle = 'rgba(255,240,205,.5)'; c.fillRect(0, 150, W, 150);
      c.fillStyle = '#7a3b26'; c.fillRect(0, 0, W, 150); box(-5, 142, 970, 12, 0, '#a3714a', INK, 3);
      for (let i = 0; i < 8; i++) { const x = 30 + i * 36; pth(`M${x} 70v8q-9 26 2 46q10-20 4-46z`, COL.red, INK, 2); } pth('M10 70H320', null, INK, 3); for (const x of [650, 704, 758, 812]) { box(x, 94, 40, 48, 8, ['#efc877', '#9a6a2c', '#6f9440', '#d6352b'][(x - 650) / 54], INK, 3); box(x + 3, 84, 34, 12, 3, '#e9edf2', INK, 2.5); }
      if (cust) { wait.slice(0, 2).forEach((q, i) => npc(700 + i * 95, 470, 1.05, { ...q, walk: 0 }, time + i)); npc(230 + cust.x - (cust.left ? gap * 380 : 0), 478, 1.45, { ...cust.who, walk: 0 }, time, cust.mood > 0); if (cust.mood < 0) emote('anger', 290, 170); if (cust.mood > 0) emote('heart', 290, 170); }
      box(-10, 350, 980, 210, 0, '#fdf4dd', INK, 3); tiles(0, 352, W, 22); box(-10, 338, 980, 16, 0, '#c98a4b', INK, 3);
      if (cust && !cust.left) { // order card
        const n = cust.need.length, w = n * 58 + 26, x = 480 - w / 2 + 60; box(x, 62, w, 92, 14, '#fff', INK, 3); poly([x + 14, 150, x + 40, 150, x - 8, 178], '#fff', INK, 3); c.fillStyle = '#fff'; c.fillRect(x + 15, 145, 24, 7);
        cust.need.forEach((k, i) => { const X = x + 42 + i * 58; if (i === cust.i) box(X - 27, 70, 54, 56, 10, COL.sun, INK, 2.5); c.globalAlpha = i < cust.i ? .28 : 1; food(k, X, 98, .74); c.globalAlpha = 1; if (i < cust.i) pth(`M${X - 10} 98l8 9l14-19`, null, '#2f8f5b', 6); }); bar(x + 14, 132, w - 28, 14, cust.p / cust.max, cust.p / cust.max > .4 ? '#59b368' : COL.red);
      }
      // bowl
      const X = 480, Y = 316; ell(X, Y + 30, 100, 14, 'rgba(60,30,20,.25)', 0); pth('M380 296C384 350 430 362 480 362C530 362 576 350 580 296Z', '#c5732d', INK, 3.5); pth('M392 322Q480 356 568 322', null, '#ffe2a0', 5); ell(X, 296, 100, 25, '#a85a20', INK, 3.5); ell(X, 297, 88, 19, '#5e2f16', 0);
      if (cust) { const got = cust.need.slice(0, cust.i), has = k => got.includes(k); c.save(); c.beginPath(); c.ellipse(X, 293, 88, 26, 0, 0, TAU); c.clip();
        if (has('bread')) for (const [a, b] of [[-55, 2], [-20, -4], [18, 4], [54, 0], [-36, 10], [36, 10]]) box(X + a - 16, 286 + b, 32, 16, 6, '#e9bd76', INK, 2);
        if (has('chick')) { ell(X, 297, 88, 19, 'rgba(226,164,74,.9)', 0); for (let i = 0; i < 26; i++) { const a = i * 2.4, d = Math.sqrt(i / 26); ell(X + Math.cos(a) * d * 78, 297 + Math.sin(a) * d * 14, 7, 5.5, '#efc877', '#9a6a2c', 1.5); } }
        if (has('cumin')) for (let i = 0; i < 34; i++) ell(X - 40 + Math.cos(i * 2.4) * i * .8, 294 + Math.sin(i * 2.4) * i * .22, 1.8, 1.4, '#7a4a18', 0);
        if (has('harissa')) pth('M508 296q8-14 24-8q16 4 8 14q-20 8-32-6z', COL.red, INK, 2); if (has('oil')) for (const [a, b, q] of [[-14, 3, 16], [30, 10, 11], [-52, 6, 10]]) ell(X + a, 295 + b, q, q * .32, 'rgba(210,205,40,.75)', 0);
        c.restore(); if (has('tuna')) food('tuna', X - 44, 288, .5); if (has('egg')) food('egg', X + 2, 286, .72); if (has('caper')) food('caper', X + 56, 288, .42);
        for (const q of [-30, 5, 36]) if (has('chick') && !calm) { c.globalAlpha = .5; pth(`M${X + q} ${262 - (time * 20 + q) % 14}q-9-10 0-19t0-19`, null, '#fff', 4); c.globalAlpha = 1; } }
      for (const a of anim) food(a.k, lerp(a.x, 480, a.t), lerp(430, 280, a.t) - Math.sin(a.t * Math.PI) * 70, 1);
      K8.forEach((k, i) => { const x = 34 + i * 112.5, b = { x, y: 388, w: 104, h: 126 }, hot = inside(mouse, b); box(x, 394, 104, 120, 14, INK, 0); box(x, 388, 104, 120, 14, hot ? '#ffe9a8' : '#fff', INK, 3); food(k, x + 52, 436, 1.05); T(FOOD[k][0], x + 52, 492, 18, INK, { al: 'center', w: 700 }); if (!touch) { ell(x + 14, 400, 11, 11, COL.blue, INK, 2); T(i + 1, x + 14, 406, 16, '#fff', { big: 1, al: 'center' }); } btns.push({ ...b, fn: () => add(k) }); });
      box(12, 10, 120, 38, 19, '#fff', INK, 2.5); T(`${Math.max(0, Math.ceil(time0))} s`, 72, 38, 26, time0 < 10 ? COL.red : INK, { big: 1, al: 'center' }); chip((x, y) => dinar(x, y), earn + tips, 142, 12); T(`${served} served`, 250, 38, 24, '#fff', { big: 1, line: INK, lw: 5 }); muteBtn();
    } };
};
