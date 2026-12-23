// Side-scrolling places: walking, jumping, switching girls, talking to people.
const GROUND = 486;
function hud(goal) {
  chip((x, y) => dinar(x, y), S.money, 12, 10); chip((x, y) => S.ch === 2 ? nesri(x, y, .8) : blossom(x, y, .8), S.jasmine, 112, 10); chip((x, y) => star(x, y, 12, COL.pink), S.baraka, 212, 10);
  if (goal) { c.font = font(18, 0, 700); const w = Math.min(500, c.measureText(goal).width + 34); box(320, 10, w, 34, 17, COL.deep, INK, 2.5); T(goal, 337, 33, 18, '#fff', { w: 700, max: 470 }); }
  muteBtn();
}
function pad(a, x, y, r, d, label) { const on = [...ptrs.values()].some(p => inside(p, { x: x - r, y: y - r, w: 2 * r, h: 2 * r })); ell(x, y, r, r, on ? 'rgba(255,201,60,.95)' : 'rgba(255,255,255,.72)', INK, 3); c.save(); c.translate(x, y); if (d) pth(d, null, INK, 6); if (label) T(label, 0, 2, 18, INK, { al: 'center', base: 'middle', w: 700 }); c.restore(); pads.push({ a, x: x - r - 6, y: y - r - 6, w: 2 * r + 12, h: 2 * r + 12 }); }
const LEFT = 'M7-13L-8 0L7 13', RIGHT = 'M-7-13L8 0L-7 13', UP = 'M-13 7L0-8L13 7', DOWN = 'M-13-7L0 8L13-7';

function walkScene(o) {
  let px = o.start || 160, py = 0, vy = 0, dir = 1, ph = 0, moving = false, goal = null, near = null, busy = false, pals = [];
  let L = null, k = 0; const ids = () => [S.who, ...['lina', 'salma', 'nour'].filter(i => i !== S.who)];
  const swap = id => { if (id !== S.who) { S.who = id; sfx('jump'); pop(nameOf(id), 480, 250, COL.sun); } };
  const talk = async t => { if (busy) return; busy = true; goal = null; moving = false; dir = t.x > px ? 1 : -1; try { await t.act(); } finally { busy = false; save(); } };
  const s = {
    tune: o.tune, get px() { return px; }, set px(v) { px = v; pals = []; }, things: o.things,
    enter: () => o.enter && talk({ x: px + 1, act: o.enter }),
    update(dt) {
      if (busy) return;
      let d = (down('right') ? 1 : 0) - (down('left') ? 1 : 0);
      if (d) goal = null; else if (goal != null) { d = Math.sign(goal - px); if (Math.abs(goal - px) < 8) { d = 0; goal = null; } }
      moving = !!d; if (d) { dir = d; px = clamp(px + d * 265 * dt, 50, o.w - 50); ph += dt * 10.5; }
      if ((hit('jump') || hit('up')) && py === 0) { vy = -640; sfx('jump'); }
      vy += 1700 * dt; py = Math.min(0, py + vy * dt); if (py === 0) vy = 0;
      [1, 2].forEach(i => { // friends keep a steady gap behind whoever leads
        const q = pals[i] ||= { x: clamp(px - i * 62, 20, o.w), y: 0, vy: 0, dir: 1, ph: i * 2 }, want = clamp(px - dir * i * 62, 20, o.w - 20), g = want - q.x;
        q.mv = Math.abs(g) > 6; if (q.mv) { const v = Math.sign(g) * Math.min(Math.abs(g) / dt, 265 * (Math.abs(g) > 90 ? 1.5 : 1)); q.x += v * dt; q.dir = Math.sign(g); q.ph += dt * 10.5; } else if (!d) q.dir = Math.sign(px - q.x) || 1;
      });
      ['lina', 'salma', 'nour'].forEach((id, i) => hit(String(i + 1)) && swap(id));
      if (hit('swap')) swap({ lina: 'salma', salma: 'nour', nour: 'lina' }[S.who]);
      near = null; for (const t of o.things) if (!t.hide?.() && Math.abs(t.x - px) < (t.r || 85) && (!near || Math.abs(t.x - px) < Math.abs(near.x - px))) near = t;
      if (near && hit('act')) talk(near);
      o.update?.(dt, px, GROUND + py);
    },
    tap(p) { if (busy) return; const x = p.x + s.cam, t = o.things.find(t => !t.hide?.() && Math.abs(t.x - x) < 60 && p.y > 200); if (t && t === near) return talk(t); goal = clamp(x, 50, o.w - 50); },
    cam: 0,
    draw() {
      if (!L || k !== K) { k = K; L = { far: o.far && prerender(o.farW || W, H, o.far), main: prerender(o.w, H, o.main) }; }
      const cam = s.cam = clamp(px - W / 2, 0, o.w - W); o.sky(cam); if (L.far) blit(L.far, cam * ((o.farW || W) - W) / (o.w - W)); o.mid?.(cam); blit(L.main, cam);
      c.save(); c.translate(-cam, 0);
      for (const t of o.things) if (!t.hide?.() && t.x > cam - 200 && t.x < cam + W + 200) t.draw?.(t.x, GROUND - 8);
      o.behind?.(cam);
      const g = ids(), pose = (id, x, y, dd, mv, p) => { shadow(x, GROUND + 4, 34); mv ? girlWalk(id, x, y, 206, dd, p) : girl(id, 'q', x, y + (calm ? 0 : Math.sin(time * 2 + p) * .8), 206, (id === 'salma' ? 1 : -1) !== dd); };
      [2, 1].forEach(i => { const q = pals[i]; if (q) pose(g[i], q.x, GROUND - i * 3, q.dir, q.mv, q.ph); });
      pose(g[0], px, GROUND + 3 + py, dir, moving && py === 0, ph);
      if (near && !busy) { const y = GROUND - (near.h || 235) + (calm ? 0 : Math.sin(time * 5) * 4), l = near.label + (touch ? '' : '  [E]'); c.font = font(19, 0, 700); const w = c.measureText(l).width + 30; box(near.x - w / 2, y - 34, w, 34, 12, '#fff', INK, 2.5); poly([near.x - 8, y - 1, near.x + 8, y - 1, near.x, y + 10], '#fff', INK, 2.5); c.fillStyle = '#fff'; c.fillRect(near.x - 8, y - 5, 16, 4); T(l, near.x, y - 10, 19, INK, { al: 'center', w: 700 }); btns.push({ x: near.x - w / 2 - cam, y: y - 36, w, h: 44, fn: () => talk(near) }); }
      o.front?.(cam); c.restore();
      if (modal) return;
      hud(o.goal());
      ['lina', 'salma', 'nour'].forEach((id, i) => { const x = 40 + i * 62, y = 84, on = S.who === id; ell(x, y, on ? 28 : 23, on ? 28 : 23, on ? COL.sun : '#fff', INK, 3); c.save(); c.beginPath(); c.arc(x, y, on ? 26 : 21, 0, TAU); c.clip(); girl(id, 'front', x, y + (on ? 238 : 196), on ? 268 : 220); c.restore(); btns.push({ x: x - 28, y: y - 28, w: 56, h: 56, fn: () => swap(id) }); });
      if (touch) { pad('left', 56, 478, 36, LEFT); pad('right', 142, 478, 36, RIGHT); pad('up', 900, 478, 36, UP); if (near) pad('act', 812, 478, 36, null, 'Talk'); }
      else if (px < 700 && o.hint) T(o.hint, W / 2, 530, 17, '#fff', { al: 'center', line: INK, lw: 4 });
    }
  };
  return s;
}
const CATS = ['#e8a14b', '#f3efe6', '#5b5560', '#c98a5c', '#2f2b35', '#d9cdb8', '#b5672f'];
const catThing = (n, x) => ({ x, r: 60, h: 95, label: S.cats.includes(n) ? 'Pet again' : 'Pet the cat', draw: (a, b) => cat(a, b + 4, 1.05, CATS[n], time + n), async act() { sfx('meow'); burst(x - (scene.cam || 0), GROUND - 60, [COL.pink, '#fff'], 8); if (!S.cats.includes(n)) { S.cats.push(n); S.baraka += 3; pop('+3 baraka', x - (scene.cam || 0), GROUND - 90, COL.pink); this.label = 'Pet again'; } } });
