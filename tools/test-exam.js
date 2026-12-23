// Checks the FSEGT exam rules: node tools/test-exam.js
const assert = require('assert'), E = require('../src/10-exam.js');
const seeded = n => () => ((n = Math.imul(n ^ n >>> 15, 1 | n) + 0x6D2B79F5 | 0, n ^ n >>> 14) >>> 0) / 4294967296;
const make = () => { const x = E.create(seeded(7)); for (const g of E.IDS) x.g[g].power = 0; freeze(x, 480, 1); return x; };
// Park the prof in one place, looking one way
const freeze = (x, at, dir) => { x.prof = { x: at, dir, mode: 'look', left: 1e9, to: at }; };
const run = (x, s) => { for (let i = 0; i < Math.round(s * 30); i++) E.step(x, 1 / 30, Math.random); };
const tests = {
  'every answer is known by exactly one girl'() { const x = make(); for (let q = 0; q < 10; q++) assert.equal(E.IDS.filter(g => x.g[g].ans[q] === 1).length, 1); },
  'writing a known answer is safe in front of the prof'() { const x = make(); freeze(x, 480, 1); x.g.nour.hold = true; run(x, 5.2); assert.equal(x.g.nour.ans.filter(a => a === 3).length, 1); assert.equal(x.g.nour.sus, 0); },
  'letting go stops the writing'() { const x = make(); run(x, 5); assert.equal(x.g.lina.ans.filter(a => a === 3).length, 0); },
  'a passed note arrives and can be copied'() { const x = make(); freeze(x, 940, 1); assert(E.act(x, 'lina', 'pass', 'salma')); run(x, 1.2); assert.equal(x.g.salma.ans.filter(a => a === 2).length, 1); },
  'the same answer is not sent twice at once'() { const x = make(); freeze(x, 940, 1); E.act(x, 'lina', 'pass', 'salma'); E.act(x, 'lina', 'pass', 'salma'); assert.equal(x.balls.length, 1); },
  'copying in view earns a warning, out of view does not'() {
    for (const [dir, w] of [[1, 1], [-1, 0]]) { const x = make(); freeze(x, 480, dir); x.g.nour.ans = Array(10).fill(2); x.g.nour.hold = true; run(x, 1.2); assert.equal(x.g.nour.warn, w); } },
  'three warnings take the paper, and she can still distract'() {
    const x = make(); x.g.nour.warn = 2; x.g.nour.ans = Array(10).fill(2); x.g.nour.hold = true; run(x, 1.2); assert(x.g.nour.out);
    const n = x.g.nour.ans.filter(a => a === 3).length; run(x, 6); assert.equal(x.g.nour.ans.filter(a => a === 3).length, n);
    assert(!E.act(x, 'nour', 'pass', 'lina')); assert(E.act(x, 'nour', 'power')); assert.equal(x.prof.mode, 'lured'); assert(!E.sees(x, 'lina')); },
  'Fatma keeps the prof busy'() { const x = make(); assert(E.sees(x, 'nour')); E.act(x, 'lina', 'power'); assert(!E.sees(x, 'nour')); assert(!E.act(x, 'lina', 'power')); run(x, 6); assert.notEqual(x.prof.mode, 'busy'); },
  'Wafa clears suspicion and protects'() { const x = make(); x.g.nour.sus = .9; E.act(x, 'salma', 'power'); assert.equal(x.g.nour.sus, 0); x.g.nour.ans = Array(10).fill(2); x.g.nour.hold = true; run(x, 3); assert.equal(x.g.nour.warn, 0); },
  'Emna reads two answers'() { const x = make(), n = x.g.nour.ans.filter(Boolean).length; E.act(x, 'nour', 'power'); assert.equal(x.g.nour.ans.filter(Boolean).length, n + 2); assert(x.xray > 0); run(x, .1); assert(x.plan.length >= 2); },
  'nonsense from a friend is ignored'() { const x = make(); for (const a of [['lina', 'pass', 'lina'], ['lina', 'pass', 'constructor'], ['lina', 'pass'], ['nobody', 'power'], ['__proto__', 'power'], ['lina', 'fly']]) assert(!E.act(x, ...a)); },
  'marks and endings'() { const x = make(); const set = n => { let k = n; for (const g of E.IDS) x.g[g].ans = x.g[g].ans.map(() => k-- > 0 ? 3 : 0); };
    set(30); assert.equal(E.mark(x), 20); assert.equal(E.ending(x), 'tresbien'); set(15); assert.equal(E.ending(x), 'passable'); set(6); assert.equal(E.ending(x), 'rattrapage'); set(30); x.g.lina.out = x.g.nour.out = true; assert.equal(E.ending(x), 'conseil'); },
  'ends early when everybody is done, and at time up'() { const x = make(); for (const g of E.IDS) x.g[g].ans.fill(3); run(x, .1); assert(x.over); const y = make(); run(y, 181); assert(y.over); assert.equal(y.t, 180); },
  'three computers always finish an exam, with varied marks'() {
    const marks = [], ends = {}; for (let s = 1; s <= 200; s++) { const r = seeded(s * 7919), x = E.create(r); for (const g of E.IDS) x.g[g].bot = true; let i = 0; while (!x.over && i++ < 6000) E.step(x, 1 / 30, r); assert(x.over); marks.push(E.mark(x)); ends[E.ending(x)] = (ends[E.ending(x)] || 0) + 1; }
    marks.sort((a, b) => a - b); console.log('   computers: median', marks[100], 'range', marks[0], '-', marks[199], ends); assert(marks[100] >= 9 && marks[100] <= 18); },
  'the state survives being sent'() { const x = make(); E.act(x, 'lina', 'pass', 'nour'); assert.deepEqual(JSON.parse(JSON.stringify(x)), x); },
};
let bad = 0; for (const [n, f] of Object.entries(tests)) try { f(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + e.message.split('\n')[0]); }
process.exit(bad ? 1 : 0);
