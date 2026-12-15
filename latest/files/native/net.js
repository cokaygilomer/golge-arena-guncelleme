// Gölge Arena ağ katmanı (Electron ana süreci). Oyun dosyalarıyla birlikte imzalı güncelleme olarak gelebilir
// (game/native/net.js), böylece ağ değişiklikleri için oyunu yeniden indirmek gerekmez.
// Yıldız yapısı: oda sahibi (host) herkesle konuşur; misafirler yalnızca oda sahibiyle. En fazla 3 misafir (4 oyuncu).
// Kanallar: net:lanHost, net:lanJoin, net:send, net:close, net:kick, steam:info, steam:host, steam:join, steam:invite,
//           steam:lobbies, steam:setData. Oyuna giden olaylar: net:msg {from,data}, net:status {ev,id}, steam:joinReq.
const net = require('net');
const os = require('os');

module.exports = function install({ ipcMain, steam, steamworks, steamErr, toR }) {
  const MAX_GUESTS = 3;
  let mode = null;          // 'tcp' | 'steam'
  let role = null;          // 'host' | 'guest'
  let server = null, lobby = null, pollT = null, nextId = 1;
  const peers = new Map();  // id → { id, sock?, rbuf, sid? }   (misafir tarafında oda sahibi id=0)

  const sidKey = s => String(s);
  function localIPs() {
    const out = [];
    for (const list of Object.values(os.networkInterfaces())) for (const a of list || []) if (a.family === 'IPv4' && !a.internal) out.push(a.address);
    return out;
  }
  function dropPeer(id, notify) {
    const p = peers.get(id); if (!p) return;
    peers.delete(id);
    try { if (p.sock) p.sock.destroy(); } catch (e) {}
    if (notify) toR('net:status', { ev: 'left', id });
  }
  function closeAll() {
    for (const id of [...peers.keys()]) dropPeer(id, false);
    try { if (server) server.close(); } catch (e) {}
    try { if (lobby) lobby.leave(); } catch (e) {}
    if (pollT) clearInterval(pollT);
    server = lobby = pollT = null; mode = role = null; nextId = 1;
  }

  /* ---------- TCP (IP ile) ---------- */
  function attachSock(p) {
    const s = p.sock; s.setNoDelay(true); p.rbuf = '';
    s.on('data', d => {
      p.rbuf += d.toString('utf8');
      if (p.rbuf.length > 4e6) p.rbuf = '';
      let i;
      while ((i = p.rbuf.indexOf('\n')) >= 0) {
        const line = p.rbuf.slice(0, i); p.rbuf = p.rbuf.slice(i + 1);
        if (line) toR('net:msg', { from: p.id, data: line });
      }
    });
    s.on('close', () => { if (peers.get(p.id) === p) { peers.delete(p.id); toR('net:status', { ev: 'left', id: p.id }); } });
    s.on('error', () => {});
  }
  ipcMain.handle('net:lanHost', (e, port) => new Promise(res => {
    closeAll();
    port = port || 7777;
    server = net.createServer(s => {
      if (peers.size >= MAX_GUESTS) { s.end('{"t":"full"}\n'); return; }
      const p = { id: nextId++, sock: s };
      peers.set(p.id, p); attachSock(p);
      toR('net:status', { ev: 'joined', id: p.id });
    });
    server.on('error', err => res({ ok: false, err: err.code || String(err) }));
    server.listen(port, '0.0.0.0', () => { mode = 'tcp'; role = 'host'; res({ ok: true, ips: localIPs(), port }); });
  }));
  ipcMain.handle('net:lanJoin', (e, ip, port) => new Promise(res => {
    closeAll();
    const s = net.connect({ host: String(ip), port: port || 7777 });
    const to = setTimeout(() => { s.destroy(); res({ ok: false, err: 'TIMEOUT' }); }, 7000);
    s.once('connect', () => {
      clearTimeout(to); mode = 'tcp'; role = 'guest';
      const p = { id: 0, sock: s }; peers.set(0, p); attachSock(p);
      res({ ok: true });
    });
    s.once('error', err => { clearTimeout(to); res({ ok: false, err: err.code || String(err) }); });
  }));

  /* ---------- gönderme ---------- */
  // to: boş = herkese (oda sahibi) / oda sahibine (misafir); sayı = yalnızca o oyuncuya
  ipcMain.on('net:send', (e, str, unreliable, to) => {
    const list = to == null ? [...peers.values()] : [peers.get(to)].filter(Boolean);
    if (!list.length) return;
    if (mode === 'tcp') { for (const p of list) { try { p.sock.write(str + '\n'); } catch (err) {} } return; }
    if (mode === 'steam' && steam) {
      const buf = Buffer.from(str, 'utf8');
      const type = unreliable && buf.length < 1150 ? 0 : 2;
      for (const p of list) { try { steam.networking.sendP2PPacket(p.sid, type, buf); } catch (err) {} }
    }
  });
  ipcMain.on('net:close', () => closeAll());
  ipcMain.on('net:kick', (e, id) => { if (role === 'host') dropPeer(id | 0, false); });

  /* ---------- Steam (lobi + P2P) ---------- */
  function peerBySid(sid) { for (const p of peers.values()) if (p.sid != null && sidKey(p.sid) === sidKey(sid)) return p; return null; }
  function isMember(sid) {
    try { return !!lobby && lobby.getMembers().some(m => sidKey(m.steamId64) === sidKey(sid)); } catch (e) { return false; }
  }
  function steamAddGuest(sid) { // oda sahibi: yeni misafir
    if (peerBySid(sid) || peers.size >= MAX_GUESTS) return peerBySid(sid);
    const p = { id: nextId++, sid };
    peers.set(p.id, p); toR('net:status', { ev: 'joined', id: p.id });
    return p;
  }
  // Lobiye yeni girenin paketleri, Steam üye listesini güncelleyene kadar bekletilir (en fazla 15 sn)
  const pending = new Map(); // sidKey → { sid, msgs:[], t }
  let lastPendCheck = 0;
  function flushPending(force) {
    if (!pending.size || role !== 'host') return;
    const now = Date.now();
    if (!force && now - lastPendCheck < 200) return;
    lastPendCheck = now;
    for (const [k, q] of [...pending]) {
      if (isMember(q.sid)) {
        pending.delete(k);
        const p = steamAddGuest(q.sid);
        if (p) for (const m of q.msgs) toR('net:msg', { from: p.id, data: m });
      } else if (now - q.t > 15000) pending.delete(k);
    }
  }
  function startSteamPoll() {
    if (pollT) clearInterval(pollT);
    pending.clear();
    pollT = setInterval(() => {
      if (!steam) return;
      let n;
      try {
        while ((n = steam.networking.isP2PPacketAvailable()) > 0) {
          const pk = steam.networking.readP2PPacket(n);
          const sid = pk.steamId.steamId64;
          const data = pk.data.toString('utf8');
          let p = peerBySid(sid);
          if (!p && role === 'host') {
            if (isMember(sid)) p = steamAddGuest(sid);
            else {
              const k = sidKey(sid);
              const q = pending.get(k) || { sid, msgs: [], t: Date.now() };
              if (q.msgs.length < 50) q.msgs.push(data);
              pending.set(k, q);
            }
          }
          if (p) toR('net:msg', { from: p.id, data });
        }
        flushPending(false);
      } catch (err) {}
    }, 4);
  }
  if (steam) {
    const C = steamworks.SteamCallback;
    steam.callback.register(C.P2PSessionRequest, v => {
      // Steam'deyken bağlantıyı kabul et; oyuna yalnızca lobi üyelerinin mesajları alınır (bkz. pending)
      if (mode === 'steam') { try { steam.networking.acceptP2PSession(v.remote); } catch (e) {} }
    });
    steam.callback.register(C.LobbyChatUpdate, v => {
      if (!lobby || sidKey(v.lobby) !== sidKey(lobby.id)) return;
      if (v.member_state_change === 0) { flushPending(true); return; }
      const p = peerBySid(v.user_changed);
      if (p) { peers.delete(p.id); toR('net:status', { ev: 'left', id: p.id }); }
    });
    steam.callback.register(C.GameLobbyJoinRequested, v => toR('steam:joinReq', String(v.lobby_steam_id)));
  }
  ipcMain.handle('steam:info', () => {
    if (!steam) return { ok: false, err: steamErr || 'Steam yok' };
    try { return { ok: true, name: steam.localplayer.getName(), appId: steam.utils.getAppId() }; } catch (e) { return { ok: false, err: String(e.message || e) }; }
  });
  // data: lobi bilgileri (ör. mode, n). isPublic: herkese açık mı (yoksa sadece arkadaşlar)
  ipcMain.handle('steam:host', async (e, isPublic, data) => {
    if (!steam) return { ok: false, err: steamErr };
    try {
      closeAll();
      lobby = await steam.matchmaking.createLobby(isPublic ? 2 : 1, 4);
      const d = Object.assign({ game: 'golge-arena', v: '2', name: steam.localplayer.getName() }, data || {});
      for (const k of Object.keys(d)) lobby.setData(String(k), String(d[k]));
      mode = 'steam'; role = 'host'; startSteamPoll();
      return { ok: true, id: String(lobby.id) };
    } catch (err) { return { ok: false, err: String(err.message || err) }; }
  });
  ipcMain.on('steam:setData', (e, data) => {
    try { if (lobby && role === 'host') for (const k of Object.keys(data || {})) lobby.setData(String(k), String(data[k])); } catch (err) {}
  });
  ipcMain.on('steam:invite', () => { try { if (lobby) lobby.openInviteDialog(); } catch (e) {} });
  ipcMain.handle('steam:lobbies', async () => {
    if (!steam) return [];
    try {
      const ls = await steam.matchmaking.getLobbies();
      return ls.filter(l => l.getData('game') === 'golge-arena').map(l => ({
        id: String(l.id), name: l.getData('name') || '?', n: Number(l.getMemberCount()), max: Number(l.getMemberLimit() || 4),
        v: l.getData('v') || '1', mode: l.getData('mode') || '', busy: l.getData('busy') === '1'
      }));
    } catch (e) { return []; }
  });
  ipcMain.handle('steam:join', async (e, id) => {
    if (!steam) return { ok: false, err: steamErr };
    try {
      closeAll();
      lobby = await steam.matchmaking.joinLobby(BigInt(id));
      const lv = lobby.getData('v') || '1';
      if (lv !== '2') { try { lobby.leave(); } catch (e) {} lobby = null; return { ok: false, err: 'VERSION', v: lv }; }
      mode = 'steam'; role = 'guest';
      const sid = lobby.getOwner().steamId64;
      peers.set(0, { id: 0, sid });
      startSteamPoll();
      steam.networking.sendP2PPacket(sid, 2, Buffer.from('{"t":"ping"}'));
      return { ok: true };
    } catch (err) { return { ok: false, err: String(err.message || err) }; }
  });

  // Oyun Steam davetiyle açıldıysa: +connect_lobby <id>
  let bootLobby = null;
  { const i = process.argv.indexOf('+connect_lobby'); if (i >= 0 && /^\d{5,25}$/.test(process.argv[i + 1] || '')) bootLobby = process.argv[i + 1]; }
  try { ipcMain.removeHandler('steam:bootJoin'); } catch (e) {}
  ipcMain.handle('steam:bootJoin', () => { const id = bootLobby; bootLobby = null; return id; });

  return { closeAll };
};
