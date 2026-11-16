'use strict';
// Recordatorios de Kalost con Web Push (VAPID + cifrado aes128gcm, RFC 8291/8292).
// Sin dependencias: solo el módulo crypto de Node.
//
// Cada dispositivo suscrito elige hasta tres avisos diarios (mañana, tarde y noche) en su zona horaria.
// Los avisos nunca mencionan el reto privado: se ven en la pantalla de bloqueo.
// Además, cuando cambia la versión de public/novedades.json, manda un aviso de novedades
// a quien lo tenga activado (una sola vez por versión).

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const b64u = buf => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64');

const MAX_SUBS = 20;
const SLOTS = ['morning', 'afternoon', 'evening'];
const DEFAULT_PREFS = {
  morning: { on: true, t: '09:00' },
  afternoon: { on: true, t: '15:00' },
  evening: { on: true, t: '20:30' }
};

// Frases para personas con TDAH: concretas, sin culpa y sin rachas que se pierden.
const PHRASES = [
  'Empezar pequeño también es empezar.',
  'Cinco minutos cuentan. Siempre.',
  'No tienes que tener ganas para dar el primer paso.',
  'Lo que caminaste no se borra.',
  'Una cosa a la vez. Solo la siguiente.',
  'Hecho es mejor que perfecto.',
  'Tu cerebro no es vago: necesita una puerta pequeña para entrar.',
  'Si te cuesta empezar, ponte un temporizador de 5 minutos.',
  'Hoy no compites con nadie. Solo con el sofá.',
  'Bebe agua. Tu foco te lo agradecerá.',
  'Un paso torpe sigue siendo un paso.',
  'Las misiones pequeñas también suben de nivel.',
  'No hace falta motivación. Hace falta empezar.',
  'Si te dispersaste, vuelve. Volver también es avanzar.',
  'Divide la misión hasta que dé risa lo fácil que es.',
  'Cada km cuenta, aunque sea uno.',
  'El camino a la Torre se hace a ratos, no de golpe.',
  'Descansar también es parte de la expedición.',
  'Lo difícil es empezar. Lo demás viene solo.',
  'Hoy basta con hacerlo un poco mejor que nada.',
  'Elige la misión más fácil y empieza por ahí.',
  'Tu yo de esta noche te agradecerá lo que hagas ahora.',
  'Aleja el móvil un momento y haz una sola cosa.',
  'Respira lento tres veces. Luego, la siguiente acción.',
  'No necesitas un día perfecto, solo uno un poco tuyo.',
  'Moverte diez minutos cambia más de lo que crees.',
  'Si hoy fue raro, mañana el camino sigue ahí.',
  'Avanzar despacio sigue siendo avanzar.',
  'Ponle nombre a lo siguiente y hazlo.',
  'Eres el héroe de esta historia, también en los días lentos.'
];

function create({ dataDir, subject, newsFile }) {
  const VAPID_FILE = path.join(dataDir, 'vapid.json');
  const NEWS_STATE = path.join(dataDir, 'push-news.json');
  const SUBS_FILE = path.join(dataDir, 'push.json');

  // ---------- Claves VAPID ----------
  let jwk;
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
    const pub = unb64u(process.env.VAPID_PUBLIC_KEY);
    jwk = { kty: 'EC', crv: 'P-256', x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33, 65)), d: process.env.VAPID_PRIVATE_KEY };
  } else {
    try { jwk = JSON.parse(fs.readFileSync(VAPID_FILE, 'utf8')); } catch { jwk = null; }
    if (!jwk || !jwk.d) {
      const { privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
      jwk = privateKey.export({ format: 'jwk' });
      try { fs.writeFileSync(VAPID_FILE, JSON.stringify(jwk), { mode: 0o600 }); } catch (e) { console.error('No se pudo guardar vapid.json:', e.message); }
    }
  }
  const privateKey = crypto.createPrivateKey({ key: jwk, format: 'jwk' });
  const publicKeyRaw = Buffer.concat([Buffer.from([4]), unb64u(jwk.x), unb64u(jwk.y)]);
  const publicKey = b64u(publicKeyRaw);

  function vapidAuth(endpoint) {
    const aud = new URL(endpoint).origin;
    const header = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
    const claims = b64u(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: subject }));
    const sig = crypto.sign('sha256', Buffer.from(header + '.' + claims), { key: privateKey, dsaEncoding: 'ieee-p1363' });
    return `vapid t=${header}.${claims}.${b64u(sig)}, k=${publicKey}`;
  }

  // ---------- Cifrado del mensaje (RFC 8291, aes128gcm) ----------
  function encrypt(sub, payload) {
    const uaPublic = unb64u(sub.keys.p256dh);
    const authSecret = unb64u(sub.keys.auth);
    const ecdh = crypto.createECDH('prime256v1');
    const asPublic = ecdh.generateKeys();
    const shared = ecdh.computeSecret(uaPublic);
    const keyInfo = Buffer.concat([Buffer.from('WebPush: info\0'), uaPublic, asPublic]);
    const ikm = Buffer.from(crypto.hkdfSync('sha256', shared, authSecret, keyInfo, 32));
    const salt = crypto.randomBytes(16);
    const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
    const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
    const cipher = crypto.createCipheriv('aes-128-gcm', cek, nonce);
    const body = Buffer.concat([cipher.update(Buffer.concat([Buffer.from(payload), Buffer.from([2])])), cipher.final(), cipher.getAuthTag()]);
    const rs = Buffer.alloc(4); rs.writeUInt32BE(4096);
    return Buffer.concat([salt, rs, Buffer.from([asPublic.length]), asPublic, body]);
  }

  async function sendPush(sub, message) {
    const res = await fetch(sub.endpoint, {
      method: 'POST',
      headers: {
        'Authorization': vapidAuth(sub.endpoint),
        'Content-Encoding': 'aes128gcm',
        'Content-Type': 'application/octet-stream',
        'TTL': '14400',
        'Urgency': 'normal'
      },
      body: encrypt(sub, JSON.stringify(message))
    });
    if (res.status >= 400) {
      const why = (await res.text().catch(() => '')).slice(0, 200).replace(/s+/g, ' ');
      console.error('Servicio de push', new URL(sub.endpoint).host, 'respondió', res.status, why);
    }
    return res.status;
  }

  // ---------- Suscripciones ----------
  let subs = [];
  try { subs = JSON.parse(fs.readFileSync(SUBS_FILE, 'utf8')); if (!Array.isArray(subs)) subs = []; } catch { subs = []; }
  const saveSubs = () => { try { fs.writeFileSync(SUBS_FILE, JSON.stringify(subs)); } catch (e) { console.error('No se pudo guardar push.json:', e.message); } };
  const tokenHash = t => crypto.createHash('sha256').update(String(t)).digest('hex');
  const find = (id, token) => subs.find(s => s.id === id && typeof token === 'string' && crypto.timingSafeEqual(Buffer.from(s.tokenHash), Buffer.from(tokenHash(token))));

  const validTz = tz => { try { new Intl.DateTimeFormat('es', { timeZone: tz }); return true; } catch { return false; } };
  const validTime = t => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
  function cleanPrefs(p) {
    const out = {};
    for (const k of SLOTS) {
      const v = p && p[k];
      out[k] = { on: v ? v.on !== false : DEFAULT_PREFS[k].on, t: v && validTime(v.t) ? v.t : DEFAULT_PREFS[k].t };
    }
    return out;
  }
  function cleanSummary(s) {
    s = s || {};
    const n = x => Math.max(0, Math.min(999, Math.floor(Number(x) || 0)));
    return {
      day: typeof s.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s.day) ? s.day : null,
      main: typeof s.main === 'string' ? s.main.slice(0, 80) : '',
      total: n(s.total),
      done: n(s.done)
    };
  }
  function validSubscription(sub) {
    if (!sub || typeof sub.endpoint !== 'string' || !sub.keys) return false;
    let u; try { u = new URL(sub.endpoint); } catch { return false; }
    if (u.protocol !== 'https:') return false;
    try { return unb64u(sub.keys.p256dh).length === 65 && unb64u(sub.keys.auth).length === 16; } catch { return false; }
  }

  // Crea o actualiza la suscripción de un dispositivo. Devuelve { id, token } o lanza un error con status.
  function sync(body) {
    const err = (status, msg) => Object.assign(new Error(msg), { status });
    let rec = body.id ? find(body.id, body.token) : null;
    let token = body.token;
    if (!rec) {
      if (!validSubscription(body.subscription)) throw err(400, 'Suscripción no válida.');
      subs = subs.filter(s => s.sub.endpoint !== body.subscription.endpoint);
      if (subs.length >= MAX_SUBS) throw err(429, 'Hay demasiados dispositivos suscritos en este servidor.');
      token = crypto.randomBytes(24).toString('hex');
      rec = { id: crypto.randomUUID(), tokenHash: tokenHash(token), lastSent: {}, phrase: crypto.randomInt(PHRASES.length) };
      subs.push(rec);
    } else if (body.subscription) {
      if (!validSubscription(body.subscription)) throw err(400, 'Suscripción no válida.');
      rec.sub = body.subscription;
    }
    if (body.subscription) rec.sub = { endpoint: body.subscription.endpoint, keys: { p256dh: body.subscription.keys.p256dh, auth: body.subscription.keys.auth } };
    if (body.tz !== undefined) rec.tz = validTz(body.tz) ? body.tz : 'UTC';
    if (!rec.tz) rec.tz = 'UTC';
    if (body.prefs !== undefined || !rec.prefs) rec.prefs = cleanPrefs(body.prefs);
    if (body.showMission !== undefined || rec.showMission === undefined) rec.showMission = body.showMission !== false;
    if (body.summary !== undefined) rec.summary = cleanSummary(body.summary);
    if (body.updates !== undefined || rec.updates === undefined) rec.updates = body.updates !== false;
    saveSubs();
    return { id: rec.id, token };
  }

  function remove(id, token) {
    const rec = find(id, token);
    if (!rec) return false;
    subs = subs.filter(s => s !== rec);
    saveSubs();
    return true;
  }

  // ---------- Contenido de cada aviso ----------
  function nextPhrase(rec) {
    rec.phrase = ((rec.phrase || 0) + 1) % PHRASES.length;
    return PHRASES[rec.phrase];
  }
  function compose(rec, slot, localDay) {
    const s = rec.summary || {};
    const fresh = s.day === localDay; // si no abrió la app hoy, las misiones se reinician al abrirla
    const main = rec.showMission && s.main ? s.main.trim() : '';
    const phrase = nextPhrase(rec);
    if (slot === 'morning') {
      return main
        ? { title: 'Buenos días en Magnar', body: `Misión principal: ${main}. ${phrase}` }
        : { title: 'Buenos días en Magnar', body: `Tu misión principal de hoy te espera. ${phrase}` };
    }
    if (slot === 'afternoon') {
      if (fresh && s.total > 0 && s.done >= s.total) return null; // todo hecho: no molestar
      const left = fresh ? s.total - s.done : 0;
      if (left > 0) return { title: left === 1 ? 'Te queda 1 misión' : `Te quedan ${left} misiones`, body: `+${left * 10} XP y ${left} km esperando. Basta con empezar por una.` };
      return { title: 'Tus misiones de hoy te esperan', body: main ? `Empieza por algo pequeño o por «${main}». ${phrase}` : `Empieza por la más pequeña. ${phrase}` };
    }
    if (fresh && s.done > 0) return { title: 'Cierre del día', body: `Hoy avanzaste ${s.done} ${s.done === 1 ? 'misión' : 'misiones'}. ${phrase}` };
    return { title: 'Cierre del día', body: `Aún cabe una cosa pequeña: cinco minutos cuentan. ${phrase}` };
  }

  function localNow(tz) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map(p => [p.type, p.value]));
    return { day: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
  }

  async function deliver(rec, msg) {
    try {
      const status = await sendPush(rec.sub, msg);
      if (status === 404 || status === 410) { subs = subs.filter(s => s !== rec); console.log('Suscripción caducada, eliminada.'); }
      return status;
    } catch (e) { console.error('Fallo al enviar un aviso:', e.message); return 0; }
  }

  let ticking = false;
  async function tick() {
    if (ticking) return;
    ticking = true;
    try {
      let changed = false;
      for (const rec of subs.slice()) {
        const { day, minutes } = localNow(rec.tz || 'UTC');
        for (const slot of SLOTS) {
          const p = rec.prefs && rec.prefs[slot];
          if (!p || !p.on || rec.lastSent[slot] === day) continue;
          const [h, m] = p.t.split(':').map(Number);
          const diff = minutes - (h * 60 + m);
          if (diff < 0) continue;
          rec.lastSent[slot] = day; changed = true;
          if (diff > 90) continue; // el servidor estuvo apagado: no mandar avisos viejos
          const body = compose(rec, slot, day);
          if (body) await deliver(rec, { ...body, tag: 'kalost-' + slot, url: '/#hoy' });
        }
      }
      if (changed) saveSubs();
    } finally { ticking = false; }
  }
  setInterval(tick, 30000).unref();

  // ---------- Novedades: un aviso por versión nueva de public/novedades.json ----------
  async function announce() {
    let news;
    try { news = JSON.parse(fs.readFileSync(newsFile, 'utf8')); } catch { return; }
    if (!news || !news.version || !news.push) return;
    let state = {};
    try { state = JSON.parse(fs.readFileSync(NEWS_STATE, 'utf8')) || {}; } catch { state = {}; }
    if (state.announced === news.version) return;
    let sent = 0;
    for (const rec of subs.slice()) {
      if (rec.updates === false || !rec.sub) continue;
      const status = await deliver(rec, { title: String(news.title || 'Kalost se actualizó').slice(0, 60), body: String(news.push).slice(0, 180), tag: 'kalost-news', url: '/#hoy' });
      if (status >= 200 && status < 300) sent++;
    }
    try { fs.writeFileSync(NEWS_STATE, JSON.stringify({ announced: news.version, at: new Date().toISOString(), sent })); } catch (e) { console.error('No se pudo guardar push-news.json:', e.message); }
    saveSubs();
    console.log(`Novedades ${news.version}: aviso enviado a ${sent} dispositivo(s).`);
  }
  if (newsFile) setTimeout(() => { announce().catch(e => console.error('Fallo al anunciar novedades:', e.message)); }, 45000).unref();

  async function test(id, token) {
    const rec = find(id, token);
    if (!rec) throw Object.assign(new Error('Este dispositivo no está suscrito.'), { status: 404 });
    const status = await deliver(rec, { title: 'Lumen te saluda', body: 'Así se verán tus recordatorios. ' + nextPhrase(rec), tag: 'kalost-test', url: '/#hoy' });
    saveSubs();
    if (!(status >= 200 && status < 300)) {
      const msg = status === 401 || status === 403
        ? 'El servicio de avisos no reconoció la firma de este servidor (' + status + '). Desactiva y vuelve a activar los recordatorios.'
        : status === 404 || status === 410
          ? 'La suscripción de este dispositivo caducó. Desactiva y vuelve a activar los recordatorios.'
          : status === 0 ? 'No se pudo conectar con el servicio de avisos.' : 'El servicio de avisos rechazó el envío (' + status + ').';
      throw Object.assign(new Error(msg), { status: 502 });
    }
    return { ok: true };
  }

  return { publicKey, sync, remove, test, tick, announce, _compose: compose };
}

module.exports = { create, PHRASES };
