'use strict';
// Genera los iconos de la app a partir de la ilustración oficial (K dorada con espada y Lumen).
// Uso: node scripts/make-icons-from-art.js design/icon-kalost.png
// La fuente es un PNG cuadrado (1254 px) con marco morado redondeado y esquinas negras.
// - icon-192 / icon-512: imagen completa con las esquinas negras convertidas en transparentes.
// - icon-maskable-512 / apple-touch-icon: recorte dentro del marco y esquinas rellenas con el
//   fondo de la ilustración, porque Android e iOS aplican su propia máscara redondeada.
// Los iconos anteriores (el Portal) quedan en public/icons/legacy/.

const fs = require('fs');
const path = require('path');
const PNG = require('./lib/png');

const src = process.argv[2] || path.join(__dirname, '..', 'design', 'icon-kalost.png');
const out = path.join(__dirname, '..', 'public', 'icons');
const img = PNG.read(src);
if (img.width !== img.height) throw new Error('La fuente debe ser cuadrada');

// Relleno por inundación desde las cuatro esquinas sobre los píxeles que cumplan la condición.
function floodCorners(im, test, paint, limit) {
  const { width: w, height: h, data } = im;
  const seen = new Uint8Array(w * h);
  const stack = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]];
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const i = y * w + x;
    if (seen[i]) continue;
    seen[i] = 1;
    // Solo en las zonas de esquina: nunca tocar el interior de la ilustración.
    const dx = Math.min(x, w - 1 - x), dy = Math.min(y, h - 1 - y);
    if (dx > limit && dy > limit) continue;
    if (Math.min(dx, dy) > limit) continue;
    const k = i * 4;
    if (!test(data[k], data[k + 1], data[k + 2])) continue;
    paint(data, k);
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
}

const nearBlack = (r, g, b) => r + g + b < 40;

// 1) Iconos "any": esquinas negras -> transparentes.
const any = { width: img.width, height: img.height, data: new Uint8Array(img.data) };
floodCorners(any, nearBlack, (d, k) => { d[k + 3] = 0; }, img.width * 0.2);

// 2) Iconos a sangre: recorte dentro del marco (unos 17 px de grosor en la fuente).
const inset = Math.round(img.width * 0.0145) + 1;
const bleed = PNG.crop(img, inset, inset, img.width - 2 * inset, img.height - 2 * inset);
// Restos de marco (morado saturado) y negro de las esquinas -> color de fondo de la ilustración.
const BG = [20, 5, 42];
const frameOrBlack = (r, g, b) => nearBlack(r, g, b) || (b > 90 && g < 40 && r < 100 && b > r * 1.6);
floodCorners(bleed, frameOrBlack, (d, k) => { d[k] = BG[0]; d[k + 1] = BG[1]; d[k + 2] = BG[2]; d[k + 3] = 255; }, bleed.width * 0.16);

fs.mkdirSync(path.join(out, 'legacy'), { recursive: true });
for (const f of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'icon.svg']) {
  const from = path.join(out, f), to = path.join(out, 'legacy', f);
  if (fs.existsSync(from) && !fs.existsSync(to)) fs.copyFileSync(from, to);
}

PNG.write(path.join(out, 'icon-192.png'), PNG.resizeArea(any, 192, 192));
PNG.write(path.join(out, 'icon-512.png'), PNG.resizeArea(any, 512, 512));
PNG.write(path.join(out, 'icon-64.png'), PNG.resizeArea(any, 64, 64));
PNG.write(path.join(out, 'icon-maskable-512.png'), PNG.resizeArea(bleed, 512, 512));
PNG.write(path.join(out, 'apple-touch-icon.png'), PNG.resizeArea(bleed, 180, 180));
console.log('Iconos generados en', out);
