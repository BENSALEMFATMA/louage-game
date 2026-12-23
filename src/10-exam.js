// Chapter 3 rules: the FSEGT exam. No drawing here, so the room's creator can run it for everybody and tools/test-exam.js can check it.
const Exam = (() => {
  const IDS = ['lina', 'salma', 'nour'], SEAT = { lina: 180, salma: 480, nour: 780 }, TIME = 180, DOOR = 985, RANGE = 420;
  const WRITE = 5, COPY = 9, ARM = .9, FLY = 1, SEEN = .65, COOL = { lina: 38, salma: 38, nour: 32 };
  // Answers: 0 missing, 1 known, 2 a friend's note, 3 written on the sheet
  const create = rnd => {
    const order = Array.from({ length: 10 }, (_, i) => i), g = {};
    for (let i = 9; i; i--) { const j = rnd() * (i + 1) | 0; [order[i], order[j]] = [order[j], order[i]]; }
    const first = rnd() * 3 | 0;
    for (const id of IDS) g[id] = { ans: Array(10).fill(0), hold: false, bot: false, prog: 0, arm: 0, cool: 0, power: 6, sus: 0, warn: 0, out: false, think: 1 };
    order.forEach((q, i) => { g[IDS[(i + first) % 3]].ans[q] = 1; });
    return { t: 0, over: false, prof: { x: 480, dir: 1, mode: 'look', left: 2.5, to: 480 }, plan: [], g, balls: [], bag: 0, xray: 0, ev: [], n: 0 };
  };
  const has = id => IDS.includes(id);
  const say = (x, k, id) => { x.ev.push({ n: ++x.n, k, id }); if (x.ev.length > 6) x.ev.shift(); };
  const next = g => { const k = g.ans.indexOf(1); return k >= 0 ? k : g.ans.indexOf(2); };
  const risky = g => !g.out && (g.arm > 0 || g.hold && g.ans[next(g)] === 2);
  const sees = (x, id) => { const p = x.prof, d = SEAT[id] - p.x; return !['busy', 'lured', 'door'].includes(p.mode) && Math.abs(d) <= RANGE && (d * p.dir >= 0 || Math.abs(d) < 40); };
  const canPass = (x, from, to) => x.g[from].ans.findIndex((a, q) => a && !x.g[to].ans[q] && !x.balls.some(b => b.to === to && b.q === q));

  function act(x, id, what, to) {
    if (!has(id) || x.over) return false; const g = x.g[id];
    if (what === 'pass') {
      if (!has(to) || to === id || g.out || x.g[to].out || g.cool > 0) return false;
      const q = canPass(x, id, to); if (q < 0) return false;
      g.arm = ARM; g.cool = 5; x.balls.push({ from: id, to, q, t: 0 }); say(x, 'pass', id); return true;
    }
    if (what !== 'power' || g.power > 0) return false;
    const hush = (mode, left) => { x.prof = { ...x.prof, mode, left, to: Math.max(70, Math.min(890, SEAT[id] + (x.prof.x < SEAT[id] ? -95 : 95))) }; };
    if (g.out) { g.power = 14; hush('lured', 3); say(x, 'cough', id); return true; }
    g.power = COOL[id];
    if (id === 'lina') hush('busy', 5);
    if (id === 'salma') { x.bag = 4.5; for (const i of IDS) x.g[i].sus = 0; }
    if (id === 'nour') { x.xray = 9; let n = 2; g.ans.forEach((a, q) => { if (!a && n && IDS.some(i => i !== id && x.g[i].ans[q])) { g.ans[q] = 2; n--; } }); x.balls = x.balls.filter(b => b.to !== id || !g.ans[b.q]); }
    say(x, 'power', id); return true;
  }

  // The prof always knows the next two moves, so Emna's glasses can show them
  function think(x, rnd) {
    while (x.plan.length < 3) { const r = rnd();
      if (r < .5) x.plan.push({ m: 'walk', to: 90 + rnd() * 780 }); else if (r < .7) x.plan.push({ m: 'look', dir: rnd() < .5 ? -1 : 1, left: 1 + rnd() * 1.4 });
      else if (r < .88) x.plan.push({ m: 'spin', left: .45 }); else x.plan.push({ m: 'leave', to: DOOR }); }
  }
  function prof(x, dt, rnd) {
    const p = x.prof, v = 125 * (1 + .6 * x.t / TIME) * dt; think(x, rnd);
    const reach = s => { const d = p.to - p.x; if (Math.abs(d) <= s) { p.x = p.to; return true; } p.x += Math.sign(d) * s; p.dir = Math.sign(d); return false; };
    if (p.mode === 'walk' && !reach(v)) return;
    if (p.mode === 'leave') { if (reach(v)) { p.mode = 'door'; p.left = 1.4 + rnd() * 2.2; } return; }
    if (p.mode === 'busy' || p.mode === 'lured') reach(v * 2.2);
    if ((p.left -= dt) > 0) return;
    if (p.mode === 'spin') { p.dir *= -1; p.mode = 'look'; p.left = 1.1; return; }
    if (p.mode === 'door') { p.dir = -1; p.mode = 'walk'; p.to = 620 + rnd() * 200; p.left = 0; return; }
    const n = x.plan.shift(); think(x, rnd); p.mode = n.m; p.left = n.left || 0; if (n.dir) p.dir = n.dir; p.to = n.to ?? p.x;
  }

  // The computer plays an empty seat: careful, but slow to react
  function bot(x, id, dt, rnd) {
    const g = x.g[id]; if ((g.think -= dt) > 0) return; g.think = .25 + rnd() * .35;
    const seen = sees(x, id) && !x.bag, near = Math.abs(SEAT[id] - x.prof.x) < RANGE + 60 && !['busy', 'lured', 'door'].includes(x.prof.mode);
    const shy = g.warn > 0; // once warned, she only cheats when the prof is far away
    const helped = IDS.some(i => i !== id && !x.g[i].out && risky(x.g[i]) && sees(x, i));
    if (!g.power && (g.out ? helped || rnd() < .1 : id === 'nour' ? g.ans.includes(0) : (helped || g.sus > .3 || rnd() < .04))) { act(x, id, 'power'); return; }
    if (g.out) return;
    g.hold = next(g) >= 0 && (g.ans[next(g)] === 1 || !seen && (!near || !shy && rnd() < .8));
    if (!seen && !(shy && near) && rnd() < .2) { const to = IDS.filter(i => i !== id && !x.g[i].out && canPass(x, id, i) >= 0).sort((a, b) => x.g[a].ans.filter(Boolean).length - x.g[b].ans.filter(Boolean).length)[0]; if (to) act(x, id, 'pass', to); }
  }

  function step(x, dt, rnd) {
    if (x.over) return; x.t = Math.min(TIME, x.t + dt); prof(x, dt, rnd); x.bag = Math.max(0, x.bag - dt); x.xray = Math.max(0, x.xray - dt);
    for (const b of x.balls) if ((b.t += dt / FLY) >= 1 && !x.g[b.to].ans[b.q]) x.g[b.to].ans[b.q] = 2;
    x.balls = x.balls.filter(b => b.t < 1);
    for (const id of IDS) { const g = x.g[id];
      if (g.bot) bot(x, id, dt, rnd);
      for (const k of ['arm', 'cool', 'power']) g[k] = Math.max(0, g[k] - dt);
      if (g.out) { g.hold = false; continue; }
      if (risky(g) && sees(x, id) && !x.bag) { if ((g.sus += dt / SEEN) >= 1) {
        g.sus = 0; g.hold = false; g.arm = 0; g.prog = 0; g.warn++; x.prof = { ...x.prof, dir: Math.sign(SEAT[id] - x.prof.x) || 1, mode: 'scold', left: 1.6, to: x.prof.x }; if (g.warn >= 3) g.out = true; say(x, g.out ? 'taken' : 'warn', id); } }
      else g.sus = Math.max(0, g.sus - dt * .16);
      const q = next(g); if (g.hold && q >= 0) { if ((g.prog += dt / (g.ans[q] === 1 ? WRITE : COPY) * (g.bot ? .5 : 1)) >= 1) { g.ans[q] = 3; g.prog = 0; say(x, 'wrote', id); } }
    }
    if (x.t >= TIME || IDS.every(i => x.g[i].out || x.g[i].ans.every(a => a === 3))) x.over = true;
  }
  const mark = x => Math.round(IDS.reduce((n, i) => n + x.g[i].ans.filter(a => a === 3).length, 0) / 30 * 40) / 2;
  const ending = x => IDS.filter(i => x.g[i].out).length > 1 ? 'conseil' : mark(x) >= 14 ? 'tresbien' : mark(x) >= 10 ? 'passable' : 'rattrapage';
  return { IDS, SEAT, TIME, RANGE, create, step, act, sees, risky, next, canPass, mark, ending };
})();
if (typeof module !== 'undefined') module.exports = Exam;
