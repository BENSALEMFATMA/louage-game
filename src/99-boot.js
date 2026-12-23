// Start-up and the frame loop.
{
  const d = document.getElementById('names');
  d.addEventListener('close', () => { for (const k in S.names) { const v = d.querySelector('#n-' + k).value.trim(); if (v) S.names[k] = v; } save(); cv.focus(); });
  let last = 0;
  const frame = t => { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (!window.PAUSE) { step(dt); render(); } music(); requestAnimationFrame(frame); };
  const start = async saved => {
    if (saved?.S) S = { ...S, ...saved.S };
    const fonts = Promise.all(['40px Lalezar', '600 20px "Baloo Bhaijaan 2"', '700 20px "Baloo Bhaijaan 2"'].flatMap(f => [document.fonts.load(f, 'A'), document.fonts.load(f, 'ل')])).catch(() => {});
    await loadArt(); await Promise.race([fonts, new Promise(r => setTimeout(r, 1500))]);
    window.BOOTED = Math.round(performance.now()); document.getElementById('wait').remove(); setScene('title'); requestAnimationFrame(frame);
  };
  const hot = window.claude?.hot; hot?.snapshot?.(() => ({ S }));
  if (hot?.ready) hot.ready(start); else start(hot?.data);
}
