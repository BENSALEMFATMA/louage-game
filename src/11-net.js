// Online rooms. Browsers find each other through the public PeerJS server, then talk directly (WebRTC). No library needed.
const Net = (() => {
  const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ', PRE = 'louage-fsegt-', GUESTS = 2;
  const ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }] };
  const word = n => Array.from(crypto.getRandomValues(new Uint32Array(n)), v => LETTERS[v % LETTERS.length]).join('');
  let run = null;                                  // the room we are in: { peers, ws, timers }

  function signal(r, id, on) {
    const ws = r.ws = new WebSocket(`wss://0.peerjs.com/peerjs?key=peerjs&id=${id}&token=${r.token}&version=1.5.4`);
    ws.onmessage = e => { if (run !== r || r.ws !== ws) return; let m; try { m = JSON.parse(e.data); } catch { return; } on(m); };
    ws.onclose = () => { if (run === r && r.ws === ws) on({ type: 'CLOSED' }); };
  }
  const post = (r, type, dst, payload) => { if (r.ws?.readyState === 1) r.ws.send(JSON.stringify({ type, dst, payload })); };

  // The server only relays complete PeerJS messages, so each one carries the connection's id and kind
  const about = p => ({ type: 'data', connectionId: p.link });
  function peer(r, id, link, cb) {
    const pc = new RTCPeerConnection(ICE), p = { id, link, pc, dc: null, early: [], ready: false }; r.peers.set(id, p);
    pc.onicecandidate = e => { if (e.candidate) post(r, 'CANDIDATE', id, { candidate: e.candidate.toJSON(), ...about(p) }); };
    const drop = p.drop = () => { if (r.peers.get(id) !== p) return; r.peers.delete(id); try { pc.close(); } catch {} if (run === r && !p.quiet) cb.leave?.(id, p.open); };
    pc.onconnectionstatechange = () => { if (['failed', 'closed'].includes(pc.connectionState)) drop(); };
    p.use = dc => { p.dc = dc; dc.onopen = () => { p.open = true; if (run === r) cb.open?.(id); }; dc.onclose = drop;
      dc.onmessage = e => { if (run !== r || typeof e.data !== 'string' || e.data.length > 2e4) return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m && typeof m === 'object') cb.msg(id, m); }; };
    return p;
  }
  async function ice(p, m) { const k = m?.candidate; if (!k) return; if (!p.ready) { if (p.early.length < 60) p.early.push(m); return; } try { await p.pc.addIceCandidate(k); } catch {} }
  async function ready(p) { p.ready = true; for (const m of p.early.splice(0)) await ice(p, m); }
  function begin() { close(); return run = { peers: new Map(), token: word(12), timers: [] }; }

  function host(cb) {
    const r = begin(); let tries = 0, code = word(4), opened = false;
    const listen = () => signal(r, PRE + code, async m => {
      if (m.type === 'OPEN') { tries = 0; opened = true; cb.code(code); }
      else if (m.type === 'ID-TAKEN' && !opened && tries++ < 5) { r.ws = null; code = word(4); listen(); }
      else if (m.type === 'CLOSED') { if (tries++ < 6) r.timers.push(setTimeout(() => run === r && listen(), 2500)); else if (!opened) { close(); cb.fail('No connection to the room server. Check your internet.'); } }
      else if (m.type === 'OFFER' && typeof m.src === 'string') {
        r.peers.get(m.src)?.drop(); if (r.peers.size > GUESTS + 2) return;
        const p = peer(r, m.src, String(m.payload?.connectionId), cb); p.pc.ondatachannel = e => p.use(e.channel); setTimeout(() => p.open || p.drop(), 25000);
        try { await p.pc.setRemoteDescription(m.payload.sdp); await p.pc.setLocalDescription(); post(r, 'ANSWER', m.src, { sdp: p.pc.localDescription, ...about(p) }); await ready(p); } catch { p.drop(); }
      } else if (m.type === 'CANDIDATE' && r.peers.has(m.src)) ice(r.peers.get(m.src), m.payload);
    });
    listen(); r.timers.push(setInterval(() => post(r, 'HEARTBEAT'), 5000));
  }
  function join(code, cb) {
    const r = begin(), to = PRE + code; let done = false; const fail = s => { if (done || run !== r) return; done = true; close(); cb.fail(s); };
    r.timers.push(setTimeout(() => fail('Could not reach the room. Try again, or try another network.'), 20000));
    signal(r, PRE + 'guest-' + word(12), async m => {
      if (m.type === 'OPEN') {
        const p = peer(r, to, 'dc_' + word(12), { ...cb, open: id => { done = true; r.ws?.close(); cb.open(id); }, leave: () => done ? cb.leave() : fail('Could not reach the room. Try again, or try another network.') });
        p.use(p.pc.createDataChannel('exam')); try { await p.pc.setLocalDescription(); post(r, 'OFFER', to, { sdp: p.pc.localDescription, ...about(p), label: 'exam', reliable: true, serialization: 'json' }); } catch { fail('This browser cannot play online.'); }
      } else if (m.type === 'ANSWER' && m.src === to) { const p = r.peers.get(to); try { await p.pc.setRemoteDescription(m.payload.sdp); await ready(p); } catch { fail('Could not reach the room.'); } }
      else if (m.type === 'CANDIDATE' && m.src === to) ice(r.peers.get(to), m.payload);
      else if (m.type === 'EXPIRE') fail(`There is no room ${code}. Check the letters.`);
      else if (m.type === 'CLOSED' || m.type === 'ERROR') fail('No connection to the room server. Check your internet.');
    });
  }
  function send(m, id) { if (!run) return; const s = JSON.stringify(m, (k, v) => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v); for (const p of run.peers.values()) if ((!id || p.id === id) && p.dc?.readyState === 'open' && p.dc.bufferedAmount < 6e4) p.dc.send(s); }
  function kick(id) { const p = run?.peers.get(id); if (p) { p.quiet = true; setTimeout(p.drop, 400); } }
  function close() { const r = run; run = null; if (!r) return; r.timers.forEach(t => { clearTimeout(t); clearInterval(t); }); try { r.ws?.close(); } catch {} for (const p of r.peers.values()) try { p.pc.close(); } catch {} }
  addEventListener('pagehide', close);
  return { host, join, send, kick, close, GUESTS };
})();
