// Chapter 3: the FSEGT exam. Menu, online room, the amphi and the results. The rules are in 10-exam.js.
CAST.prof = { name: 'The prof', skin: '#dba67c', shirt: '#53617a', pants: '#39404f', hair: '#8d8580', must: '#8d8580' };
const TOPICS = ['PIB = C + I + G + X - M', 'Actif = Passif', 'Multiplicateur = 1 / (1 - c)', 'Profit max: Rm = Cm', 'Intérêt simple = C x t x n', 'Inflation: les prix montent', 'Équilibre: offre = demande', 'VAN = flux actualisés - I', 'Marge = prix - coût', 'Épargne = revenu - conso'];
const POWERS = { lina: ['Klem 7low', 'Talks to the prof: they see nobody for 5 seconds'], salma: ['Sac magique', 'Hides every paper: nobody can be caught for a moment'], nour: ['X-ray glasses', 'Reads 2 answers and sees what the prof does next'] };
const ENDS = { tresbien: ['Mention très bien!', 'Three sheets, one spelling mistake. The prof is still thinking about it.', 3], passable: ['Nej7ou! Passable', 'Ten is ten. Mabrouk, the coffee is on {lina}.', 2], rattrapage: ['Rattrapage!', 'See you in June. At least the lablebi is still good.', 1], conseil: ['Conseil de discipline!', 'Two papers taken. Time to practise the innocent face.', 0] };

// ---------- The room: who sits where. The creator decides, friends only send what they press ----------
const Room = { mode: 'solo', me: 'lina', phase: 'room', code: '', note: '', seats: {}, names: {}, x: null, heard: 0, state: 0, seen: {}, hold: false, timer: 0 };
const free = () => Exam.IDS.find(g => !Room.seats[g]), nm = g => Room.mode === 'join' && Room.names[g] || S.names[g];
const seatOf = id => Exam.IDS.find(g => Room.seats[g] === id);
function tellRoom() { for (const id of Object.keys(Room.seen)) Net.send({ t: 'room', phase: Room.phase, me: seatOf(id), taken: Exam.IDS.filter(g => Room.seats[g]), names: S.names }, id); }
function sit(id, g) { // move someone to a free seat
  if (!Exam.IDS.includes(g) || Room.seats[g]) return; const old = seatOf(id); if (old && Room.phase !== 'room') return;
  if (old) Room.seats[old] = null; Room.seats[g] = id; if (id === 'host') Room.me = g; seatBots(); tellRoom();
}
function seatBots() { if (Room.x) for (const g of Exam.IDS) { const b = !Room.seats[g]; if (Room.x.g[g].bot !== b) { Room.x.g[g].bot = b; Room.x.g[g].hold = false; } } }
function gone(id) { delete Room.seen[id]; const g = seatOf(id); if (g) { Room.seats[g] = null; Room.note = `${nm(g)} left. The computer plays her.`; seatBots(); } tellRoom(); }
function leaveRoom(note = '') { Net.close(); clearInterval(Room.timer); Object.assign(Room, { mode: 'solo', phase: 'room', code: '', note, seats: {}, x: null, seen: {}, hold: false }); }
function hostRoom() {
  leaveRoom(); Object.assign(Room, { mode: 'host', me: 'lina', seats: { lina: 'host' }, note: 'Creating the room...' }); go('room');
  Net.host({
    code(k) { Room.code = k; Room.note = 'Send these 4 letters to your friends.'; live.textContent = 'Room code ' + k.split('').join(' '); },
    fail(s) { leaveRoom(s); go('fsegt'); },
    open(id) { if (!free()) { Net.send({ t: 'full' }, id); Net.kick(id); return; } Room.seen[id] = performance.now(); const g = free(); sit(id, g); Room.note = `${nm(g)} is here!`; sfx('coin'); },
    leave(id, was) { if (was && Room.seen[id]) gone(id); },
    msg(id, m) {
      if (!Room.seen[id]) return; Room.seen[id] = performance.now(); const g = seatOf(id); if (!g) return;
      if (m.t === 'in' && Room.x) Room.x.g[g].hold = m.hold === true && !Room.x.g[g].out;
      if (m.t === 'do' && Room.x) Exam.act(Room.x, g, m.a, m.to);
      if (m.t === 'sit') sit(id, m.g);
    } });
  Room.timer = setInterval(() => { for (const id in Room.seen) if (performance.now() - Room.seen[id] > 5000) { Net.kick(id); gone(id); } tellRoom(); }, 1000);
}
function joinRoom(code) {
  leaveRoom(); Object.assign(Room, { mode: 'join', code, me: null, note: `Looking for room ${code}...`, heard: performance.now() + 25000 }); go('room');
  const out = s => { leaveRoom(s); go('fsegt'); };
  Net.join(code, { fail: out, leave: () => out('The room is closed.'), open() { Room.heard = performance.now(); Room.note = 'Connected!'; },
    msg(_, m) {
      Room.heard = performance.now();
      if (m.t === 'full') return out('This room already has three players.');
      if (m.t === 'st' && m.x?.g && m.x.prof && Room.phase !== 'room') { Room.x = m.x; Room.state = Room.heard; }
      if (m.t === 'room') {
        Room.me = Exam.IDS.includes(m.me) ? m.me : null; Room.seats = {}; for (const g of Exam.IDS) { if (m.taken?.includes(g)) Room.seats[g] = g === m.me ? 'me' : 'friend'; Room.names[g] = String(m.names?.[g] || S.names[g]).slice(0, 12); }
        Room.phase = m.phase === 'play' ? 'play' : 'room'; if (Room.phase === 'room') { Room.x = null; Room.note = 'Pick a girl. The room\'s creator starts the exam.'; }
        const want = Room.phase === 'play' ? 'exam' : 'room'; if (scene.name !== want) go(want);
      }
    } });
  Room.timer = setInterval(() => { Net.send({ t: 'in', hold: Room.hold }); if (performance.now() - Room.heard > 15000) out('The room stopped answering.'); }, 500);
}
function startExam() { Room.x = Exam.create(Math.random); Room.phase = 'play'; seatBots(); tellRoom(); go('exam'); }
function doAct(a, to) { if (Room.mode === 'join') Net.send({ t: 'do', a, to }); else Exam.act(Room.x, Room.me, a, to); }

// ---------- Drawing ----------
function amphi() {
  c.fillStyle = grad(0, 400, '#f7ecd2', '#ead7ae'); c.fillRect(0, 0, W, 400); c.fillStyle = '#b98a5a'; c.fillRect(0, 392, W, 148);
  c.fillStyle = 'rgba(90,60,30,.12)'; for (let i = 0; i < 9; i++) c.fillRect(i * 120, 52, 3, 340);
  box(196, 62, 560, 168, 8, '#8a5a2b', INK, 3); box(206, 72, 540, 148, 4, '#24493f', INK, 2);
  T('FSEGT', 476, 122, 46, '#fff', { big: 1, al: 'center' }); T('كلية العلوم الاقتصادية والتصرف بتونس', 476, 154, 24, '#ffe9a8', { al: 'center', max: 500 });
  T("Examen d'économie. Durée: 3 minutes. Documents interdits!", 476, 186, 19, '#dff1e6', { al: 'center', max: 510 });
  box(40, 78, 108, 130, 4, '#9fdcf0', INK, 3); pth('M94 78V208M40 143H148', null, INK, 2.5); palm(94, 208, .55);
  box(884, 118, 70, 274, 4, '#1557b0', INK, 3); ell(896, 262, 5, 5, COL.sun, INK, 1.5); T('خروج', 919, 108, 20, COL.red, { big: 1, al: 'center' });
}
const CELL = ['#fff', '#8fc3f2', '#ffd84d', '#58b46b'];
function sheet(g, x, y, mine) { const s = Room.x.g[g]; box(x - 96, y, 192, 30, 5, s.out ? '#d9cfbd' : '#fffdf5', mine ? COL.red : INK, mine ? 3.5 : 2.5); s.ans.forEach((a, i) => box(x - 90 + i * 18, y + 7, 16, 16, 3, CELL[a], INK, 1.5)); if (s.out) T('Paper taken', x, y + 22, 18, COL.red, { big: 1, al: 'center', line: '#fff', lw: 4 }); }
function big(label, sub, x, w, o) { // bottom control, with a cooldown that fills up
  const y = 470, off = o.off || o.wait > 0, on = o.on;
  box(x, y + 4, w, 58, 12, INK, 0); box(x, y + (on ? 3 : 0), w, 58, 12, off ? '#cfc6b4' : on ? COL.sun : o.col || '#fff', INK, 3);
  if (o.wait > 0) { c.save(); c.beginPath(); c.roundRect(x + 2, y + 2, w - 4, 54, 10); c.clip(); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(x, y, w * (1 - clamp(o.wait / o.full, 0, 1)), 58); c.restore(); }
  const ink = off || on ? INK : o.ink || INK; T(label, x + w / 2, y + 27 + (on ? 3 : 0), 22, ink, { big: 1, al: 'center', max: w - 14 }); T(sub, x + w / 2, y + 48 + (on ? 3 : 0), 15, ink, { al: 'center', max: w - 14 });
  if (o.pad) pads.push({ a: o.pad, x, y: y - 4, w, h: 70 }); else if (!off) btns.push({ x, y: y - 4, w, h: 70, fn: o.fn });
}
const MOVE = (m, x) => m.m === 'walk' ? (m.to > x ? 'walks right' : 'walks left') : m.m === 'look' ? (m.dir > 0 ? 'stares right' : 'stares left') : m.m === 'spin' ? 'TURNS suddenly' : 'pretends to leave';

SCENES.exam = () => {
  let vx = Room.x?.prof.x ?? 480, last = Room.x ? Room.x.n : -1, sent = 0, held1 = false, end = 0, kept = false;
  const mates = () => Exam.IDS.filter(g => g !== Room.me), seatX = g => Exam.SEAT[g];
  const again = () => { if (Room.mode === 'solo') startExam(); else if (Room.mode === 'host') { Room.phase = 'room'; Room.x = null; tellRoom(); go('room'); } };
  const quit = () => { leaveRoom(); go('fsegt'); };
  return { tune: 'rush',
    update(dt) {
      const x = Room.x, me = Room.me; if (!x && Room.mode === 'solo') return go('fsegt'); if (!x || !me) return;
      if (!x.over) {
        Room.hold = down('jump') && !x.g[me].out;
        if (Room.mode === 'join') { if (Room.hold !== held1) Net.send({ t: 'in', hold: Room.hold }); } else x.g[me].hold = Room.hold;
        held1 = Room.hold; if (hit('1')) doAct('pass', mates()[0]); if (hit('2')) doAct('pass', mates()[1]); if (hit('act')) doAct('power');
      } else { Room.hold = false; end += dt; if (!kept) { kept = true; S.best3 = Math.max(S.best3, Exam.mark(x)); save(); const e = ENDS[Exam.ending(x)]; live.textContent = `${e[0]} ${Exam.mark(x)} out of 20. ${fill(e[1])}`; sfx(e[2] > 1 ? 'win' : 'bad'); } if (end > 1.5 && hit('act')) again(); }
    },
    always(dt) {
      const x = Room.x; if (!x) return; if (Room.mode !== 'join' && Room.phase === 'play' && !fade.to) { Exam.step(x, dt, Math.random); if ((sent += dt) > 1 / 12) { sent = 0; if (Room.mode === 'host') Net.send({ t: 'st', x }); } }
      vx += (x.prof.x - vx) * Math.min(1, dt * 14); if (last < 0) last = x.n;
      for (const e of x.ev) if (e.n > last && Exam.IDS.includes(e.id)) { const X = seatX(e.id);
        if (e.k === 'warn' || e.k === 'taken') { sfx('bad'); shake = .5; pop(e.k === 'warn' ? 'CAUGHT! Warning' : 'Paper taken!', X, 250, '#ff8f86'); }
        if (e.k === 'power') { sfx('win'); pop(POWERS[e.id][0] + '!', X, 240, COL.sun); burst(X, 300, [COL.sun, '#fff', COL.pink], 14); }
        if (e.k === 'pass') sfx('jump'); if (e.k === 'wrote' && e.id === Room.me) sfx('coin'); if (e.k === 'cough') { sfx('horn'); pop('Kohhh! Kohhh!', X, 240); } }
      last = Math.max(last, x.n);
    },
    draw() {
      amphi(); const x = Room.x, me = Room.me; if (!x || !me) { T('Waiting for the room...', W / 2, 300, 34, COL.blue, { big: 1, al: 'center', line: '#fff', lw: 6 }); button('Leave', 14, 10, 90, 34, quit, { size: 16 }); return; }
      const p = x.prof, blind = ['busy', 'lured', 'door'].includes(p.mode), danger = Exam.sees(x, me) && !x.bag;
      if (!blind && !x.bag) { const f = vx + p.dir * Exam.RANGE; c.globalAlpha = danger ? .4 : .24; poly([vx + p.dir * 10, 172, vx - p.dir * 40, 446, f, 446], danger ? '#ff4a3d' : '#ffb000', 0); c.globalAlpha = 1; }
      if (p.mode !== 'door') { npc(vx, 402, 1.25, { ...CAST.prof, walk: ['walk', 'leave'].includes(p.mode), flip: p.dir < 0 }, time, ['busy', 'scold'].includes(p.mode)); poly([vx + p.dir * 34, 176, vx + p.dir * 52, 184, vx + p.dir * 34, 192], COL.red, INK, 2); }
      if (p.mode === 'spin') emote('!', vx, 124); if (p.mode === 'scold') emote('anger', vx + 40, 140); if (p.mode === 'busy') emote('dots', vx, 130); if (p.mode === 'lured') T('?', vx, 130, 44, COL.red, { big: 1, al: 'center', line: '#fff', lw: 6 });
      if (p.mode === 'door') T('Gone... or not?', 800, 244, 20, COL.red, { big: 1, al: 'center', line: '#fff', lw: 5 });
      c.save(); c.beginPath(); c.rect(0, 0, W, 436); c.clip(); for (const g of Exam.IDS) girl(g, 'front', seatX(g), 650 + (calm ? 0 : Math.sin(time * 2 + seatX(g)) * 1.5) + (x.g[g].hold ? 5 : 0), 390); c.restore();
      box(-10, 418, W + 20, 46, 4, '#8a5a2b', INK, 3); box(-10, 412, W + 20, 12, 4, '#b57a42', INK, 3);
      for (const g of Exam.IDS) { const s = x.g[g], X = seatX(g), mine = g === me; sheet(g, X, 428, mine);
        const tag = `${nm(g)}${mine ? ' (you)' : s.bot ? ' (computer)' : ''}`; c.font = font(17, 0, 700); const w = Math.min(190, c.measureText(tag).width + 20); box(X - w / 2, 390, w, 24, 10, COL[g], INK, 2); T(tag, X, 408, 17, '#fff', { al: 'center', w: 700, max: 176 });
        for (let i = 0; i < 3; i++) box(X + 62 + i * 13, 300, 10, 15, 2, i < s.warn ? COL.red : '#fff', INK, 1.5);
        if (s.sus > .02) bar(X - 50, 252, 100, 13, s.sus, COL.red); if (Exam.risky(s)) T(s.arm > 0 ? 'passing' : 'copying', X - 78, 318, 16, COL.red, { al: 'center', w: 700, line: '#fff', lw: 4 }); if (x.bag > 0) emote('spark', X + 60, 280); }
      for (const b of x.balls) { const a = seatX(b.from), z = seatX(b.to), t = clamp(b.t, 0, 1); ell(lerp(a, z, t), 360 - Math.sin(t * Math.PI) * 90, 10, 9, '#fff8c9', INK, 2.5); }
      if (me === 'nour' && x.xray > 0 && x.plan.length > 1) { box(240, 238, 480, 34, 12, COL.nour, INK, 2.5); T(`Next: ${MOVE(x.plan[0], p.x)}, then ${MOVE(x.plan[1], x.plan[0].to ?? p.x)}`, 480, 261, 19, '#fff', { al: 'center', w: 700, max: 460 }); }
      // top bar
      const left = Math.ceil(Exam.TIME - x.t); button('Leave', 14, 10, 90, 34, quit, { size: 16 }); box(116, 10, 92, 34, 17, left < 30 ? COL.red : '#fff', INK, 2.5); T(`${left / 60 | 0}:${String(left % 60).padStart(2, '0')}`, 162, 35, 23, left < 30 ? '#fff' : INK, { big: 1, al: 'center' });
      box(220, 10, 128, 34, 17, '#fff', INK, 2.5); T(`Team ${Exam.mark(x)}/20`, 284, 34, 20, INK, { big: 1, al: 'center', max: 116 });
      const m = x.g[me], q = Exam.next(m), note = m.ans[q] === 2, late = Room.mode === 'join' && performance.now() - Room.state > 2000;
      const msg = late ? 'Waiting for the room\'s creator...' : m.out ? 'Your paper is gone. Distract the prof for the others!' : q < 0 ? m.ans.every(a => a === 3) ? 'Your sheet is full. Help the others!' : 'You need answers from your friends!' : `Question ${q + 1}: ${TOPICS[q]}`;
      box(360, 10, 474, 34, 17, danger && Exam.risky(m) ? COL.red : COL.deep, INK, 2.5); T(msg, 597, 33, 18, '#fff', { al: 'center', w: 700, max: 450 }); muteBtn();
      if (x.over) return this.results(x);
      const k = s => touch ? '' : `  [${s}]`;
      if (m.out) big('Kohh kohh!' + k('E'), 'Make the prof look only at you', 280, 400, { wait: m.power, full: 14, col: COL.red, ink: '#fff', fn: () => doAct('power') });
      else {
        big((note ? 'Copy the note' : 'Write') + k('Space'), q < 0 ? 'nothing to write' : note ? 'hold - RISKY if the prof looks' : 'hold - safe, you know this one', 14, 262, { off: q < 0, on: m.hold, pad: 'jump', col: note ? '#ffe27a' : '#cfe8c9' }); if (q >= 0) bar(26, 460, 238, 9, m.prog, '#58b46b');
        mates().forEach((g, i) => { const can = !x.g[g].out && Exam.canPass(x, me, g) >= 0; big(`To ${nm(g)}` + k(i + 1), x.g[g].out ? 'paper taken' : can ? 'pass an answer - risky' : 'nothing new for her', 288 + i * 206, 194, { off: !can, wait: m.cool, full: 5, fn: () => doAct('pass', g) }); });
        big(POWERS[me][0] + k('E'), m.power > 0 ? Math.ceil(m.power) + ' s' : 'superpower ready!', 700, 246, { wait: m.power, full: 38, col: COL.pink, ink: '#fff', fn: () => doAct('power') });
      }
    },
    results(x) {
      const e = ENDS[Exam.ending(x)]; dim(.55); box(200, 66, 560, 408, 24, INK, 0); box(200, 60, 560, 408, 24, COL.cream, INK, 3); c.save(); c.beginPath(); c.roundRect(202, 62, 556, 404, 22); c.clip(); tiles(202, 62, 556, 20); c.restore(); btns = []; pads = [];
      T(e[0], 480, 134, 44, COL.blue, { big: 1, al: 'center', max: 520 }); para(fill(e[1]), 480, 164, 500, 19, INK, { al: 'center' }); T(`${Exam.mark(x)}/20`, 480, 262, 58, COL.red, { big: 1, al: 'center' });
      for (let i = 0; i < 3; i++) star(420 + i * 60, 290, 20, i < e[2] ? COL.sun : '#d9cfbd');
      Exam.IDS.forEach((g, i) => { const X = 300 + i * 180; T(nm(g), X, 342, 22, COL[g], { big: 1, al: 'center' }); T(`${x.g[g].ans.filter(a => a === 3).length} of 10 written`, X, 364, 17, INK, { al: 'center' }); T(x.g[g].out ? 'paper taken' : `${x.g[g].warn} warning${x.g[g].warn === 1 ? '' : 's'}`, X, 385, 17, x.g[g].warn ? COL.red : '#2f7d46', { al: 'center' }); });
      if (Room.mode === 'join') T('Waiting for the next exam...', 392, 440, 19, INK, { al: 'center' }); else button('Play again', 270, 410, 200, 44, again, { col: COL.red, ink: '#fff' }); button('Leave', 540, 410, 150, 44, quit);
    } };
};

function board(title, ar) { amphi(); dim(.45); box(70, 26, 820, 494, 24, INK, 0); box(70, 20, 820, 494, 24, COL.cream, INK, 3); c.save(); c.beginPath(); c.roundRect(72, 22, 816, 490, 22); c.clip(); tiles(72, 22, 816, 20); c.restore(); T(title, 104, 90, 40, COL.blue, { big: 1 }); T(ar, 856, 90, 34, COL.red, { big: 1, al: 'right' }); }
const RULES = () => ['Hold Write to fill your 10 answers. Blue ones you know: always safe.', 'Pass answers to your friends. Passing and copying are RISKY if the prof looks!', 'Three warnings and your paper is taken. Every sheet counts for the team mark.'];
async function solo() {
  leaveRoom(); await say('nour', 'Ten questions, three minutes. I know four answers. FOUR!', 'sweat'); await say('lina', 'And I know some of the others. We share, and I handle the prof.', 'spark'); await say('salma', 'My bag is very big, and nobody ever looks inside it.', 'heart');
  Room.me = await chooseGirl('The FSEGT exam', 'الامتحان', RULES(), Object.fromEntries(Exam.IDS.map(g => [g, POWERS[g].join(': ')]))); Room.seats = { [Room.me]: 'host' }; startExam();
}
SCENES.fsegt = () => {
  let sel = 0; const opts = [['Play alone', 'the computer plays the other two', solo], ['Create a room', 'you get 4 letters to send to your friends', hostRoom], ['Join a room', 'a friend sent you 4 letters', openJoin], ['Back', 'to the title screen', () => go('title')]];
  return { tune: 'title', update() { if (hit('down')) sel = (sel + 1) % 4; if (hit('up')) sel = (sel + 3) % 4; if (hit('act') || hit('jump')) opts[sel][2](); },
    draw() { board('The FSEGT exam', 'امتحان'); RULES().forEach((l, i) => T(l, 104, 124 + i * 26, 19, INK, { max: 750 }));
      opts.forEach(([l, s, f], i) => { button(l, 104, 206 + i * 66, 250, 50, f, { on: sel === i && !touch, big: 1, size: 25, col: i === 1 ? COL.red : '#fff', ink: i === 1 ? '#fff' : INK }); T(s, 374, 238 + i * 66, 19, INK, { max: 270 }); });
      Exam.IDS.forEach((g, i) => { c.save(); c.beginPath(); c.roundRect(650, 196, 220, 280, 16); c.clip(); girl(g, 'front', 700 + i * 62, 500, 270); c.restore(); }); if (Room.note) T(Room.note, 104, 492, 20, COL.red, { w: 700, max: 740 }); } };
};
SCENES.room = () => {
  const pickGirl = g => { if (Room.seats[g]) return; if (Room.mode === 'host') sit('host', g); else Net.send({ t: 'sit', g }); };
  const start = () => { if (Room.mode === 'host' && Room.code) startExam(); };
  return { tune: 'medina', update() { if (Room.mode === 'solo') return go('fsegt'); Exam.IDS.forEach((g, i) => hit(String(i + 1)) && pickGirl(g)); if (hit('act')) start(); },
    draw() {
      board('Exam room', Room.code || '....'); T(Room.note, 104, 122, 20, COL.red, { w: 700, max: 750 }); T('Empty seats are played by the computer. A friend can join or come back at any time.', 104, 148, 18, INK, { max: 750 });
      Exam.IDS.forEach((g, i) => { const x = 104 + i * 256, w = 240, who = Room.seats[g], mine = g === Room.me, on = mine || !who && inside(mouse, { x, y: 166, w, h: 262 }); box(x, 170, w, 262, 16, INK, 0); box(x, 166, w, 262, 16, on ? COL.sun : '#fff', INK, 3);
        c.save(); c.beginPath(); c.roundRect(x + 2, 168, w - 4, 138, 14); c.clip(); c.fillStyle = COL[g]; c.globalAlpha = .22; c.fillRect(x, 166, w, 142); c.globalAlpha = 1; girl(g, 'front', x + w / 2, 566, 390); c.restore();
        T(nm(g), x + w / 2, 336, 26, COL[g], { big: 1, al: 'center' }); T(mine ? 'You' : who ? 'A friend' : 'Free: tap to choose', x + w / 2, 358, 17, who ? '#2f7d46' : INK, { al: 'center', w: 700 }); wrap(POWERS[g].join(': '), w - 24, 16).forEach((l, j) => T(l, x + w / 2, 380 + j * 19, 16, INK, { al: 'center' }));
        if (!who) btns.push({ x, y: 166, w, h: 262, fn: () => { sfx('ok'); pickGirl(g); } }); });
      if (Room.mode === 'host') button(Room.code ? 'Start the exam' : 'Please wait...', 360, 446, 240, 48, start, { col: COL.red, ink: '#fff', big: 1, size: 25 }); else T('The creator starts the exam', 480, 476, 21, INK, { al: 'center' });
      button('Leave', 104, 446, 130, 48, () => { leaveRoom(); go('fsegt'); });
    } };
};
function openJoin() { const d = document.getElementById('join'); held.clear(); d.returnValue = ''; d.querySelector('input').value = ''; d.showModal(); }
{ const d = document.getElementById('join'), i = d.querySelector('input');
  i.addEventListener('input', () => { i.value = i.value.toUpperCase().replace(/[^A-Z]/g, ''); });
  d.addEventListener('close', () => { cv.focus(); if (d.returnValue === 'join' && /^[A-Z]{4}$/.test(i.value)) joinRoom(i.value); }); }
