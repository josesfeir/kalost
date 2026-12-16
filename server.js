'use strict';
// Kalost: sirve la web app y hace de intermediario con la API de NextDNS.
// Sin dependencias externas. Requiere Node 20 o superior (usa fetch nativo).

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 3000;
const API_KEY = process.env.NEXTDNS_API_KEY || '';
const PROFILE = (process.env.NEXTDNS_PROFILE || '').trim();
const PIN = process.env.KALOST_PIN || '';
const DELAY_MIN = Math.max(0, Number(process.env.UNLOCK_DELAY_MINUTES ?? 20));
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');
const PENDING_FILE = path.join(DATA_DIR, 'pending.json');

// Lo que la app deja activar. Los id son los de NextDNS.
const CATALOG = {
  categories: [
    { id: 'porn', label: 'Contenido para adultos' },
    { id: 'social-networks', label: 'Redes sociales (todas)' },
    { id: 'gambling', label: 'Apuestas' },
    { id: 'dating', label: 'Apps de citas' },
    { id: 'gaming', label: 'Videojuegos online' },
    { id: 'video-streaming', label: 'Vídeo en streaming' }
  ],
  services: [
    { id: 'tiktok', label: 'TikTok' },
    { id: 'instagram', label: 'Instagram' },
    { id: 'facebook', label: 'Facebook' },
    { id: 'twitter', label: 'X (Twitter)' },
    { id: 'youtube', label: 'YouTube' },
    { id: 'reddit', label: 'Reddit' },
    { id: 'snapchat', label: 'Snapchat' },
    { id: 'twitch', label: 'Twitch' },
    { id: 'discord', label: 'Discord' },
    { id: 'netflix', label: 'Netflix' }
  ],
  flags: [
    { id: 'safeSearch', label: 'Búsqueda segura en Google y Bing' },
    { id: 'youtubeRestrictedMode', label: 'Modo restringido de YouTube' },
    { id: 'blockBypass', label: 'Bloquear VPN y proxies que saltan el filtro' }
  ]
};

const configured = () => Boolean(API_KEY && PROFILE);

// ---------- Recordatorios (Web Push) ----------
try { fs.mkdirSync(DATA_DIR, { recursive: true }); } catch {}
const reminders = require('./push').create({ dataDir: DATA_DIR, subject: process.env.VAPID_SUBJECT || 'mailto:avisos@kalost.app', newsFile: path.join(__dirname, 'public', 'novedades.json') });

// ---------- Desactivaciones pendientes (regla de los 20 minutos) ----------
let pending = [];
try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  pending = JSON.parse(fs.readFileSync(PENDING_FILE, 'utf8'));
  if (!Array.isArray(pending)) pending = [];
} catch { pending = []; }
function savePending() {
  try { fs.writeFileSync(PENDING_FILE, JSON.stringify(pending)); } catch (e) { console.error('No se pudo guardar pending.json:', e.message); }
}

// ---------- NextDNS ----------
async function nd(method, sub, body) {
  const res = await fetch(`https://api.nextdns.io/profiles/${encodeURIComponent(PROFILE)}${sub}`, {
    method,
    headers: {
      'X-Api-Key': API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'User-Agent': 'Mozilla/5.0 (compatible; Kalost/1.0; self-hosted)'
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  let json = null;
  const text = await res.text();
  try { json = text ? JSON.parse(text) : null; } catch { json = null; }
  return { status: res.status, ok: res.ok && !(json && json.errors), json };
}

async function readState() {
  const r = await nd('GET', '');
  if (!r.ok) {
    const err = new Error(r.status === 403 || r.status === 401 ? 'NextDNS rechazó la clave de API o el id del perfil.' : `NextDNS respondió ${r.status}.`);
    err.status = 502;
    throw err;
  }
  const pc = (r.json && r.json.data && r.json.data.parentalControl) || {};
  const isOn = (list, id) => Array.isArray(list) && list.some(x => x.id === id && x.active !== false);
  const pend = (kind, id) => {
    const p = pending.find(x => x.kind === kind && x.id === id);
    return p ? p.at : null;
  };
  const map = (kind, list) => CATALOG[kind].map(it => ({ ...it, kind, active: isOn(list, it.id), offAt: pend(kind, it.id) }));
  return {
    delayMinutes: DELAY_MIN,
    categories: map('categories', pc.categories),
    services: map('services', pc.services),
    flags: CATALOG.flags.map(it => ({ ...it, kind: 'flags', active: pc[it.id] === true, offAt: pend('flags', it.id) }))
  };
}

async function apply(kind, id, active) {
  if (kind === 'flags') {
    const r = await nd('PATCH', '/parentalControl', { [id]: active });
    if (!r.ok) throw new Error(`NextDNS no aceptó el cambio (${r.status}).`);
    return;
  }
  const patch = await nd('PATCH', `/parentalControl/${kind}/${encodeURIComponent(id)}`, { active });
  if (patch.ok) return;
  if (!active) return; // si no existía, ya está desactivado
  const post = await nd('POST', `/parentalControl/${kind}`, { id, active: true });
  if (!post.ok) throw new Error(`NextDNS no aceptó el cambio (${post.status}).`);
}

async function processPending() {
  const now = Date.now();
  const due = pending.filter(p => p.at <= now);
  for (const p of due) {
    try {
      await apply(p.kind, p.id, false);
      pending = pending.filter(x => x !== p);
      savePending();
      console.log(`Desactivado ${p.kind}/${p.id}`);
    } catch (e) {
      console.error(`Fallo al desactivar ${p.kind}/${p.id}:`, e.message);
    }
  }
}
setInterval(() => { if (configured() && pending.length) processPending(); }, 15000);

// ---------- PIN y protección contra fuerza bruta ----------
const fails = new Map();
const hash = s => crypto.createHash('sha256').update(String(s)).digest();
function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  return (typeof fwd === 'string' && fwd.split(',')[0].trim()) || req.socket.remoteAddress || '?';
}
const LOCK_MIN = [15, 60, 240];
function checkPin(req, given) {
  const ip = clientIp(req), now = Date.now();
  const f = fails.get(ip) || { count: 0, since: now, strikes: 0, until: 0 };
  if (now < f.until) return 'locked';
  const ok = PIN && typeof given === 'string' && crypto.timingSafeEqual(hash(given), hash(PIN));
  if (ok) { fails.delete(ip); return 'ok'; }
  if (now - f.since >= 15 * 60000) { f.count = 0; f.since = now; } // los fallos sueltos caducan a los 15 min
  f.count += 1;
  if (f.count >= 5) { f.until = now + LOCK_MIN[Math.min(f.strikes, LOCK_MIN.length - 1)] * 60000; f.strikes += 1; f.count = 0; f.since = now; }
  fails.set(ip, f);
  return f.until > now ? 'locked' : 'bad';
}
function lockLeftMin(req) { const f = fails.get(clientIp(req)); return f ? Math.max(1, Math.ceil((f.until - Date.now()) / 60000)) : 15; }

// ---------- HTTP ----------
function send(res, status, body, headers = {}) {
  const isJson = typeof body !== 'string' && !Buffer.isBuffer(body);
  res.writeHead(status, {
    'Content-Type': isJson ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers
  });
  res.end(isJson ? JSON.stringify(body) : body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > 10240) { reject(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch { reject(new Error('bad json')); } });
    req.on('error', reject);
  });
}
function findItem(kind, id) {
  return CATALOG[kind] && CATALOG[kind].find(x => x.id === id);
}

function mobileconfig(host) {
  const u1 = crypto.randomUUID().toUpperCase(), u2 = crypto.randomUUID().toUpperCase();
  const device = 'Kalost-iPhone';
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>DNSSettings</key>
      <dict>
        <key>DNSProtocol</key><string>HTTPS</string>
        <key>ServerURL</key><string>https://dns.nextdns.io/${PROFILE}/${device}</string>
      </dict>
      <key>PayloadDescription</key><string>Filtro DNS de Kalost</string>
      <key>PayloadDisplayName</key><string>Kalost Escudos</string>
      <key>PayloadIdentifier</key><string>com.apple.dnsSettings.managed.${u1}</string>
      <key>PayloadType</key><string>com.apple.dnsSettings.managed</string>
      <key>PayloadUUID</key><string>${u1}</string>
      <key>PayloadVersion</key><integer>1</integer>
    </dict>
  </array>
  <key>PayloadDescription</key><string>Activa los escudos de Kalost en este iPhone.</string>
  <key>PayloadDisplayName</key><string>Kalost Escudos</string>
  <key>PayloadIdentifier</key><string>${(host || 'kalost').replace(/[^a-zA-Z0-9.-]/g, '')}.kalost.${u2}</string>
  <key>PayloadRemovalDisallowed</key><false/>
  <key>PayloadType</key><string>Configuration</string>
  <key>PayloadUUID</key><string>${u2}</string>
  <key>PayloadVersion</key><integer>1</integer>
</dict>
</plist>
`;
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};
function serveStatic(req, res, urlPath) {
  let rel;
  try { rel = decodeURIComponent(urlPath); } catch { return send(res, 400, 'Ruta no válida'); }
  if (rel === '/' || rel === '') rel = '/index.html';
  const file = path.resolve(PUBLIC_DIR, '.' + path.sep + rel);
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return send(res, 403, 'Prohibido');
  fs.stat(file, (err, st) => {
    const target = !err && st.isFile() ? file : path.join(PUBLIC_DIR, 'index.html');
    const ext = path.extname(target);
    const noCache = ext === '.html' || target.endsWith('sw.js') || ext === '.webmanifest';
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': noCache ? 'no-cache' : 'public, max-age=604800',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer'
    });
    fs.createReadStream(target).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  try {
    if (p === '/api/config' && req.method === 'GET') {
      return send(res, 200, {
        configured: configured(),
        pinSet: Boolean(PIN),
        delayMinutes: DELAY_MIN,
        androidHost: PROFILE ? `${PROFILE}.dns.nextdns.io` : null
      });
    }
    if (p === '/kalost.mobileconfig' && req.method === 'GET') {
      if (!PROFILE) return send(res, 404, 'Falta NEXTDNS_PROFILE en el servidor.');
      return send(res, 200, mobileconfig(req.headers.host), {
        'Content-Type': 'application/x-apple-aspen-config',
        'Content-Disposition': 'attachment; filename="kalost.mobileconfig"'
      });
    }
    // Recordatorios push: no dependen de NextDNS ni del PIN de los escudos.
    if (p.startsWith('/api/push/')) {
      if (p === '/api/push/key' && req.method === 'GET') return send(res, 200, { publicKey: reminders.publicKey });
      if (req.method !== 'POST') return send(res, 405, { error: 'Método no permitido.' });
      const body = await readBody(req);
      if (p === '/api/push/sync') return send(res, 200, reminders.sync(body));
      if (p === '/api/push/test') return send(res, 200, await reminders.test(body.id, body.token));
      if (p === '/api/push/unsubscribe') return send(res, 200, { ok: reminders.remove(body.id, body.token) });
      return send(res, 404, { error: 'No existe.' });
    }
    if (p.startsWith('/api/')) {
      if (!configured()) return send(res, 503, { error: 'Faltan NEXTDNS_API_KEY o NEXTDNS_PROFILE en el servidor.' });
      if (!PIN) return send(res, 503, { error: 'Falta KALOST_PIN en el servidor. Sin PIN, cualquiera podría quitar tus escudos.' });
      const pinState = checkPin(req, req.headers['x-kalost-pin']);
      if (pinState === 'locked') { const m = lockLeftMin(req); return send(res, 429, { error: 'Demasiados intentos. Espera ' + (m >= 60 ? Math.round(m / 60) + (m >= 90 ? ' horas.' : ' hora.') : m + ' minutos.') }); }
      if (pinState === 'bad') return send(res, 401, { error: 'PIN incorrecto.' });

      if (p === '/api/shields' && req.method === 'GET') return send(res, 200, await readState());

      if (p === '/api/shields' && req.method === 'POST') {
        const { kind, id, active } = await readBody(req);
        if (!findItem(kind, id) || typeof active !== 'boolean') return send(res, 400, { error: 'Escudo desconocido.' });
        pending = pending.filter(x => !(x.kind === kind && x.id === id));
        if (active || DELAY_MIN === 0) {
          await apply(kind, id, active);
        } else {
          pending.push({ kind, id, at: Date.now() + DELAY_MIN * 60000 });
        }
        savePending();
        return send(res, 200, await readState());
      }

      if (p === '/api/shields/pending' && req.method === 'DELETE') {
        const { kind, id } = await readBody(req);
        pending = pending.filter(x => !(x.kind === kind && x.id === id));
        savePending();
        return send(res, 200, await readState());
      }
      return send(res, 404, { error: 'No existe.' });
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Método no permitido');
    return serveStatic(req, res, p);
  } catch (e) {
    console.error(e);
    return send(res, e.status || 500, { error: e.message === 'bad json' ? 'Petición mal formada.' : (e.message || 'Error interno.') });
  }
});

server.listen(PORT, () => {
  console.log(`Kalost escuchando en el puerto ${PORT}`);
  if (!configured()) console.log('Aviso: sin NEXTDNS_API_KEY o NEXTDNS_PROFILE, los escudos estarán desactivados.');
  if (!PIN) console.log('Aviso: sin KALOST_PIN, la API de escudos no se abrirá.');
});
