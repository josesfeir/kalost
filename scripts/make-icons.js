'use strict';
// Genera los iconos PNG y SVG del Portal de Kalost sin dependencias.
// Uso: node scripts/make-icons.js
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// El mismo portal que dibuja la app (public/index.html, constante PORTAL).
const PORTAL = [
  '..........y..........',
  '.........yyy.........',
  '..........y..........',
  '.......LLLLLLL.......',
  '.....LLSSLLLSSLL.....',
  '....LSSDkkkkkDSSL....',
  '...vLSDkkkwkkkDSLv...',
  '...LSDkkkkkkkkkDSL...',
  '..vLSDkwkkkkkkkDSLv..',
  '..LSSDkkkkkMkkkDSSL..',
  '..LgSDkkkkMMMkkDSgL..',
  '..LSSDkkkMMmMMkDSSL..',
  '..LgSDkkMMmmmMMDSgL..',
  '.vLSSDkMMmmmmmMDSSLv.',
  '.VLSSDMmmmmmmmmDSSLV.',
  'vVLSSDDDDDDDDDDDSSLVv',
  'VvLLL.ggggggggg.LLLvV',
  '.vVv.LLLLLLLLLLL.vVv.',
  '....LLLLLLLLLLLLL....'
];
const PAL = { y: '#FFD166', L: '#4B3F8F', S: '#7466C2', D: '#2F2A68', k: '#1B1840', w: '#F1EEFF', M: '#3C9C86', m: '#7CF0C8', g: '#FFD166', v: '#3C7A5A', V: '#7CC47F' };
const BG = '#14122B';
const COLS = PORTAL[0].length, ROWS = PORTAL.length;
const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
// scale: fracción del lienzo que ocupa el dibujo (más pequeño para iconos "maskable")
function png(size, scale) {
  const px = Math.floor((size * scale) / Math.max(COLS, ROWS));
  const offX = Math.floor((size - px * COLS) / 2), offY = Math.floor((size - px * ROWS) / 2);
  const raw = Buffer.alloc((size * 3 + 1) * size);
  const bg = rgb(BG);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      let c = bg;
      const gx = Math.floor((x - offX) / px), gy = Math.floor((y - offY) / px);
      if (x >= offX && y >= offY && gx < COLS && gy < ROWS) {
        const ch = PORTAL[gy][gx];
        if (ch !== '.') c = rgb(PAL[ch]);
      }
      const i = y * (size * 3 + 1) + 1 + x * 3;
      raw[i] = c[0]; raw[i + 1] = c[1]; raw[i + 2] = c[2];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))
  ]);
}
function svg() {
  let r = '';
  PORTAL.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.') { x++; continue; }
      const s = x; while (x < row.length && row[x] === ch) x++;
      r += `<rect x="${s + 2}" y="${y + 3}" width="${x - s}" height="1" fill="${PAL[ch]}"/>`;
    }
  });
  const n = COLS + 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" rx="5" fill="${BG}"/>${r}</svg>\n`;
}

const out = path.join(__dirname, '..', 'public', 'icons');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'icon-192.png'), png(192, 0.75));
fs.writeFileSync(path.join(out, 'icon-512.png'), png(512, 0.75));
fs.writeFileSync(path.join(out, 'icon-maskable-512.png'), png(512, 0.6));
fs.writeFileSync(path.join(out, 'apple-touch-icon.png'), png(180, 0.75));
fs.writeFileSync(path.join(out, 'icon.svg'), svg());
console.log('Iconos generados en', out);
