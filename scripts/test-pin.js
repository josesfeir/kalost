'use strict';
// Prueba del bloqueo del PIN: tras cada tanda de 5 fallos, el bloqueo crece (15 min, 1 h y 4 h).
// Uso: node scripts/test-pin.js  (levanta el servidor en el puerto 5200 con claves falsas y adelanta el reloj).
const os = require('os'), path = require('path'), http = require('http'), assert = require('assert');
Object.assign(process.env, { PORT: '5200', DATA_DIR: path.join(os.tmpdir(), 'kalost-test-pin'), NEXTDNS_API_KEY: 'x', NEXTDNS_PROFILE: 'abc123', KALOST_PIN: '4321' });
let off = 0; const real = Date.now; Date.now = () => real() + off;
require('../server.js');
const get = pin => new Promise(r => http.get({ port: 5200, path: '/api/shields', headers: { 'x-kalost-pin': pin } }, res => {
  let d = ''; res.on('data', c => d += c); res.on('end', () => r(JSON.parse(d).error));
}));
(async () => {
  await new Promise(r => setTimeout(r, 300));
  const want = ['15 minutos', '1 hora', '4 horas', '4 horas'];
  for (const [i, wait] of [0, 16, 61, 241].entries()) {
    off += wait * 60000;
    for (let k = 0; k < 4; k++) assert.strictEqual(await get('0000'), 'PIN incorrecto.');
    assert.ok((await get('0000')).includes(want[i]), 'tanda ' + (i + 1) + ': esperaba ' + want[i]);
  }
  console.log('Bloqueo del PIN: 15 min, 1 h y 4 h. Correcto.');
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
