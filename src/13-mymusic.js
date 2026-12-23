// The player's own song for the louage rides. The file is kept in this browser only: never uploaded, never part of the game.
const Mine = (() => {
  let file = null, buf = null, busy = null, node = null, level = 1; const MAX = 40e6;
  const db = (mode, fn) => new Promise((ok, no) => { const r = indexedDB.open('louage-music', 1); r.onupgradeneeded = () => r.result.createObjectStore('song'); r.onerror = () => no(r.error);
    r.onsuccess = () => { const t = r.result.transaction('song', mode), q = fn(t.objectStore('song')); t.oncomplete = () => { r.result.close(); ok(q.result); }; t.onabort = t.onerror = () => { r.result.close(); no(t.error); }; }; });
  async function decode(f) {
    const b = await ac.decodeAudioData(await f.arrayBuffer()); let s = 0, n = 0;
    const d = b.getChannelData(0); for (let i = 0; i < d.length; i += 97) { s += d[i] * d[i]; n++; }
    return { b, level: clamp(.09 / (Math.sqrt(s / n) || 1), .1, 1.5) }; // loud songs come down so the bumps and coins stay audible
  }
  function stop() { if (!node) return; try { node.stop(); } catch {} node.disconnect(); node = null; }
  async function choose(f) {
    if (f.size > MAX) throw Error('This file is too big. Choose one under 40 MB.'); wake(); if (!ac) throw Error('This browser cannot play music.');
    let d; try { d = await decode(f); } catch { throw Error('This file cannot be played. Try an MP3.'); }
    stop(); file = f; buf = d.b; level = d.level; try { await db('readwrite', s => s.put({ blob: f, name: f.name }, 'mine')); } catch { return false; } return true;
  }
  async function clear() { stop(); file = buf = null; try { await db('readwrite', s => s.delete('mine')); } catch {} }
  // Called every frame by music(); true means the player's song has the ride, so the mezwed stays quiet
  function ride(on) {
    if (!on || !file) { stop(); return false; }
    if (!buf) { const f = file; busy ||= decode(f).then(d => { if (file === f) { buf = d.b; level = d.level; } }, () => { if (file === f) file = null; }).finally(() => { busy = null; }); return true; }
    if (!node) { const g = ac.createGain(); g.gain.value = level; node = ac.createBufferSource(); node.buffer = buf; node.loop = true; node.connect(g).connect(out); node.start(); }
    return true;
  }
  const ready = db('readonly', s => s.get('mine')).then(r => { if (r?.blob && !file) file = new File([r.blob], r.name || 'My song'); }).catch(() => {});
  return { choose, clear, ride, ready, get name() { return file?.name || ''; }, get playing() { return !!node; } };
})();
{ const d = document.getElementById('music'), pickSong = d.querySelector('input'), note = d.querySelector('output'), none = d.querySelector('#m-none');
  const show = s => { note.textContent = s || (Mine.name ? 'Now: ' + Mine.name : 'Now: the game\'s own mezwed'); none.hidden = !Mine.name; };
  pickSong.addEventListener('change', async () => { const f = pickSong.files[0]; if (!f) return; pickSong.disabled = true; show('Opening your song...');
    try { const kept = await Mine.choose(f); show(kept ? '' : `Now: ${f.name} (until you close the game)`); } catch (e) { show(e.message); } pickSong.disabled = false; pickSong.value = ''; });
  none.addEventListener('click', async () => { await Mine.clear(); show(); });
  d.addEventListener('close', () => cv.focus());
  var openMusic = () => { held.clear(); show(); d.showModal(); };
}
