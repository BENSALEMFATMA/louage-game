// Plays the whole game through the normal input paths. good=false plays as badly as possible.
window.bot = async (good, ch = 1, limit = 900) => {
  window.PAUSE = 1; const log = [], seen = []; let t = 0, last = ''; newGame(ch); setScene(ch === 2 ? 'intro2' : 'title'); if (ch === 1) hits.add('act');
  const YES = ['Sidi Bou Said', 'Carthage', 'La Marsa'], todo = { medina: good ? [575, 800, 1010, 1560, 1850, 2140, 2520, 575, 2850] : [2850, 1560, 2850], sidi: good ? [600, 990, 1450, 3130, 2395] : [1835, 2395, 990, 1450, 2110, 2690, 2395], zag: good ? [700, 1480, 2140, 2560, 1480, 990, 2640, 3050] : [3050, 990, 1480, 2560, 1480, 990, 3050, 2640, 3050] };
  const idx = { medina: 0, sidi: 0, zag: 0 }; let wait = 0, asks = 0, hopAt = 0;
  while (t < limit) {
    const s = scene.name; if (s !== last) { log.push(`${s}@${t | 0}s money=${S.money} baraka=${S.baraka} jas=${S.jasmine}`); last = s; held.clear(); }
    if (modal) { held.clear(); if (modal.kind === 'ask') { const x = Math.round(t * 30); if (x % 6 === 0) hits.add(s === 'medina' && idx.medina === 1 && good ? '3' : good ? (s === 'sidi' && S.done.rings && !S.done.posy && S.jasmine < 8 ? '2' : '1') : (s === 'sidi' && S.jasmine < 8 && S.done.rings && !S.done.posy ? '2' : '1')); } else if (modal.kind === 'card') hits.add(good ? '2' : '1'); else hits.add('act'); wait = .3; }
    else if (!fade.to && (wait -= 1 / 30) < 0) {
      if (todo[s]) { const g = todo[s][Math.min(idx[s], todo[s].length - 1)], dx = g - scene.px; held.clear(); if (Math.abs(dx) > 12) held.add(dx > 0 ? 'right' : 'left'); else { if (s === 'medina') S.who = { 575: 'lina', 1010: 'nour', 2140: 'salma' }[g] || S.who; hits.add('act'); idx[s]++; wait = .5; } if ((good && s === 'sidi' || s === 'zag') && (hopAt += 1 / 30) > .8) { hopAt = 0; hits.add('jump'); } }
      if (s === 'lablebi' && good) { const q = scene.state.cust; if (q && !q.left && q.x === 0) { hits.add(String(Object.keys(FOOD).indexOf(q.need[q.i]) + 1)); wait = .28; } }
      if (s === 'station') { const p = scene.state.ppl.find(p => !p.go && !p.no && p.x > 60 && p.x < 900 && YES.includes(p.to) === good); if (p) { scene.tap({ x: p.x, y: scene.top(p) + 60 }); wait = good ? .8 : 1.5; } }
      if (s === 'drive' && good) { held.clear(); const o = scene.state.stuff.filter(o => o.x > 80 && o.x < 640 && !o.hit), bad = l => o.some(q => ['hole', 'sheep', 'moto'].includes(q.k) && q.l === l); if (o.some(q => q.k === 'bump' && q.x < 460)) held.add('left'); const L = scene.state.lane; if (bad(L)) { const f = [1, 0, 2].find(l => !bad(l)); if (f != null && f !== L) { hits.add(f < L ? 'up' : 'down'); wait = .1; } } }
      if (s === 'rings' && good) { const o = scene.state.stuff.filter(o => o.vy > 0 && o.k !== 'oil' && o.y < 372).sort((a, b) => b.y - a.y)[0]; held.clear(); if (o && Math.abs(o.tx - scene.state.x) > 14) held.add(o.tx > scene.state.x ? 'right' : 'left'); }
    }
    if (!modal && s === 'distil' && good) { held.clear(); if (scene.state.h < scene.state.z) held.add('jump'); }
    if (!modal && s === 'aqueduct' && scene.state.B && (wait -= 1 / 30) < 0) { wait = .4; const { B, won } = scene.state; if (!won) { if (good) { const q = B.path.find(q => q.m !== q.goal); if (q) scene.tap({ x: (960 - B.w * 84) / 2 + (q.x + .5) * 84, y: 98 + (336 - B.h * 84) / 2 + (q.y + .5) * 84 }); } else hits.add('hint'); } }
    step(1 / 30); if (Math.round(t * 30) % 15 === 0) render(); for (let k = 0; k < 6; k++) await 0; t += 1 / 30;
    if (['wedding', 'temple'].includes(scene.name) && !modal && !S.at) { scene.finish(); render(); log.push(`END ${t | 0}s baraka=${S.baraka} best=${S.best} cats=${S.cats.length} money=${S.money}`); return log; }
  }
  return [...log, 'STUCK in ' + scene.name + ' ' + modal?.kind];
};
