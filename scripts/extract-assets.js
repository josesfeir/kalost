'use strict';
// Extrae los recursos gráficos de Kalost desde las láminas oficiales de references/.
// Uso: node scripts/extract-assets.js
//
// Método (documentado en docs/ASSET_INVENTORY.md):
//  1. Recorte manual de una caja medida con rejilla sobre la lámina de origen.
//  2. Sprites: se quita el fondo de la ficha con un relleno desde los bordes. Solo los píxeles
//     conectados con el borde y parecidos al color de fondo pasan a transparentes; a esos se les
//     "desmezcla" el fondo para que los brillos queden semitransparentes y sin halo.
//     El interior del personaje nunca se toca, aunque tenga tonos oscuros.
//  3. Recorte al contenido con 1 px de margen transparente.
//  4. Escenas (landmarks) y retratos: recorte opaco dentro del marco, sin quitar fondo.
// No se reescala, no se redibuja y no se inventan píxeles: cada PNG conserva los píxeles de origen.

const fs = require('fs');
const path = require('path');
const PNG = require('./lib/png');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'assets');
const REFS = {
  'REF-14': 'references/REF-14_gu-a-pixel-art-de-kalost-rpg-8.webp'
};

// Las láminas están en WebP sin pérdida; se pasan a un PNG temporal con ffmpeg para leerlas.
function readRef(p) {
  if (!p.endsWith('.webp')) return PNG.read(p);
  const tmp = path.join(require('os').tmpdir(), path.basename(p, '.webp') + '.png');
  require('child_process').execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', p, tmp]);
  return PNG.read(tmp);
}

// box = [x, y, ancho, alto] en píxeles de la lámina. tol = tolerancia de color del fondo.
const S = (id, dir, ref, box, extra = {}) => ({ id, dir, ref, box, mode: 'sprite', ...extra });
const O = (id, dir, ref, box, extra = {}) => ({ id, dir, ref, box, mode: 'opaque', ...extra });

const ASSETS = [
  // Personajes
  S('brasa-idle', 'characters/brasa-errante/sprites', 'REF-14', [588, 566, 76, 75], { type: 'sprite', confidence: 'high', notes: 'Brasa Errante (Pequeño Monstruo) de la ficha "Brasa Errante (32x32)". Incluye sus chispas.' }),
  S('brasa-neutral', 'characters/brasa-errante/sprites', 'REF-14', [697, 590, 56, 62], { confidence: 'high', notes: 'Fila "Animaciones / Estados", 1.ª pose: ojos de punto.' }),
  S('brasa-happy', 'characters/brasa-errante/sprites', 'REF-14', [762, 590, 56, 62], { confidence: 'high', notes: 'Fila "Animaciones / Estados", 2.ª pose: ojos ^ ^.' }),
  S('brasa-calm', 'characters/brasa-errante/sprites', 'REF-14', [827, 590, 58, 62], { confidence: 'high', notes: 'Fila "Animaciones / Estados", 3.ª pose: ojos cerrados y sonrisa.' }),
  S('brasa-sleep', 'characters/brasa-errante/sprites', 'REF-14', [893, 583, 64, 69], { confidence: 'high', notes: 'Fila "Animaciones / Estados", 4.ª pose: dormida con "z Z".' }),
  S('brasa-eat', 'characters/brasa-errante/sprites', 'REF-14', [962, 590, 60, 62], { confidence: 'medium', notes: 'Fila "Animaciones / Estados", 5.ª pose: comiendo. El borde inferior roza la ficha.' }),
  S('lumen-idle', 'characters/lumen/sprites', 'REF-14', [702, 425, 46, 43], { confidence: 'medium', notes: 'Fila "Vuelo / Flotación (8f)", 1.ª pose. La lámina muestra 6 poses, no 8: no se crea animación.' }),
  O('hero-portrait', 'characters/hero/portraits', 'REF-14', [46, 426, 112, 166], { type: 'sprite', confidence: 'high', notes: 'Ficha "Héroe (64x64)": busto con el fondo de la ficha (no se puede aislar sin inventar el contorno del pelo).' }),

  // Iconos de navegación y funciones (fila "Iconos de Funcionalidad (32x32)")
  S('nav-hoy', 'icons/navigation', 'REF-14', [1012, 853, 46, 41], { type: 'icon', confidence: 'high', notes: 'Casa.' }),
  S('nav-enfoque', 'icons/navigation', 'REF-14', [1066, 853, 44, 41], { type: 'icon', confidence: 'high', notes: 'Diana / mira.' }),
  S('nav-magnar', 'icons/navigation', 'REF-14', [1118, 853, 44, 41], { type: 'icon', confidence: 'high', notes: 'Castillo.' }),
  S('nav-diario', 'icons/navigation', 'REF-14', [1168, 853, 46, 41], { type: 'icon', confidence: 'high', notes: 'Libro abierto.' }),
  S('nav-escudos', 'icons/navigation', 'REF-14', [1220, 853, 44, 41], { type: 'icon', confidence: 'high', notes: 'Escudo.' }),
  S('icon-gear', 'icons/actions', 'REF-14', [1268, 853, 42, 41], { type: 'icon', holes: true, confidence: 'high', notes: 'Engranaje.' }),
  S('icon-bolt', 'icons/actions', 'REF-14', [1320, 853, 38, 41], { type: 'icon', confidence: 'high', notes: 'Rayo.' }),
  S('icon-dumbbell', 'icons/actions', 'REF-14', [1364, 853, 48, 41], { type: 'icon', confidence: 'high', notes: 'Pesa.' }),
  S('icon-mountain', 'icons/actions', 'REF-14', [1416, 853, 52, 41], { type: 'icon', confidence: 'high', notes: 'Montaña.' }),
  S('icon-trophy', 'icons/actions', 'REF-14', [1468, 853, 46, 41], { type: 'icon', confidence: 'high', notes: 'Trofeo.' }),

  // Objetos y recompensas
  S('potion-red', 'objects/rewards', 'REF-14', [465, 234, 42, 52], { confidence: 'high', notes: 'Poción roja.' }),
  S('potion-blue', 'objects/rewards', 'REF-14', [506, 234, 42, 52], { confidence: 'high', notes: 'Poción azul.' }),
  S('potion-teal', 'objects/rewards', 'REF-14', [548, 234, 40, 52], { confidence: 'high', notes: 'Poción turquesa.' }),
  S('coin', 'objects/rewards', 'REF-14', [590, 234, 40, 52], { confidence: 'high', notes: 'Moneda.' }),
  S('gem', 'objects/rewards', 'REF-14', [637, 234, 42, 52], { confidence: 'high', notes: 'Gema morada.' }),
  S('key', 'objects/rewards', 'REF-14', [675, 234, 40, 52], { holes: true, confidence: 'high', notes: 'Llave.' }),
  S('chest', 'objects/rewards', 'REF-14', [718, 234, 46, 52], { confidence: 'high', notes: 'Cofre.' }),

  // Lugares de Magnar (miniaturas de "Escenarios y Componentes 3/3"), opacos
  O('bosque-de-bruma', 'environments/magnar/landmarks', 'REF-14', [60, 761, 140, 85], { type: 'background', confidence: 'medium', notes: 'Miniatura recortada dentro del marco.' }),
  O('lago-quieto', 'environments/magnar/landmarks', 'REF-14', [245, 761, 135, 85], { type: 'background', confidence: 'medium', notes: 'Miniatura recortada dentro del marco.' }),
  O('ruinas-antiguas', 'environments/magnar/landmarks', 'REF-14', [430, 761, 140, 85], { type: 'background', confidence: 'medium', notes: 'Miniatura recortada dentro del marco.' }),
  O('puente-de-piedra', 'environments/magnar/landmarks', 'REF-14', [60, 893, 140, 85], { type: 'background', confidence: 'medium', notes: 'Miniatura recortada dentro del marco.' }),
  O('campamento', 'environments/magnar/landmarks', 'REF-14', [245, 893, 135, 85], { type: 'background', confidence: 'medium', notes: 'Miniatura recortada dentro del marco.' }),
  O('torre-de-magnar', 'environments/magnar/landmarks', 'REF-14', [430, 893, 140, 85], { type: 'background', confidence: 'medium', notes: 'Miniatura recortada dentro del marco.' })
];

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function median(values) { const v = values.slice().sort((a, b) => a - b); return v[v.length >> 1]; }

function removeBackground(img, tol, holes) {
  const { width: w, height: h, data } = img;
  const border = [];
  for (let x = 0; x < w; x++) border.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) border.push(y * w, y * w + w - 1);
  const bg = [0, 1, 2].map(c => median(border.map(i => data[i * 4 + c])));
  const inBg = new Uint8Array(w * h);
  const stack = border.slice();
  if (holes) for (let i = 0; i < w * h; i++) stack.push(i); // huecos interiores con el color de la ficha
  while (stack.length) {
    const i = stack.pop();
    if (inBg[i]) continue;
    const k = i * 4;
    if (dist([data[k], data[k + 1], data[k + 2]], bg) > tol) continue;
    inBg[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  // Desmezcla: alfa mínima que explica el color como "brillo sobre el fondo".
  // Los píxeles del fondo más oscuros que la ficha son ruido de la imagen, no brillo: pasan a transparentes.
  const luma = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;
  const bgL = luma(bg[0], bg[1], bg[2]);
  for (let i = 0; i < w * h; i++) {
    if (!inBg[i]) continue;
    const k = i * 4;
    if (luma(data[k], data[k + 1], data[k + 2]) <= bgL + 2) { data[k + 3] = 0; continue; }
    let a = 0;
    for (let c = 0; c < 3; c++) {
      const v = data[k + c], B = bg[c];
      if (v > B) a = Math.max(a, (v - B) / (255 - B));
    }
    if (a < 0.12) { data[k + 3] = 0; continue; }
    for (let c = 0; c < 3; c++) data[k + c] = Math.max(0, Math.min(255, Math.round((data[k + c] - (1 - a) * bg[c]) / a)));
    data[k + 3] = Math.round(a * 255);
  }
  removeSpecks(img, bgL);
  return bg;
}

// Quita islas sueltas de ruido: se queda con la figura principal y con los detalles pequeños
// claramente brillantes (chispas, "z Z"), que forman parte del diseño.
function removeSpecks(img, bgL) {
  const { width: w, height: h, data } = img;
  const comp = new Int32Array(w * h).fill(-1);
  const comps = [];
  for (let s = 0; s < w * h; s++) {
    if (comp[s] >= 0 || data[s * 4 + 3] === 0) continue;
    const id = comps.length, list = [];
    const stack = [s]; comp[s] = id;
    while (stack.length) {
      const i = stack.pop(); list.push(i);
      const x = i % w, y = (i / w) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const j = ny * w + nx;
        if (comp[j] < 0 && data[j * 4 + 3] > 0) { comp[j] = id; stack.push(j); }
      }
    }
    let L = 0, A = 0;
    for (const i of list) { const k = i * 4; L += (0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2]) * data[k + 3] / 255; A += data[k + 3] / 255; }
    comps.push({ list, size: list.length, bright: A ? L / A : 0 });
  }
  if (!comps.length) return;
  const main = comps.reduce((a, b) => (b.size > a.size ? b : a));
  for (const c of comps) {
    if (c === main) continue;
    const keep = c.size >= 6 && c.bright > bgL + 90;
    if (!keep) for (const i of c.list) data[i * 4 + 3] = 0;
  }
}

function trim(img, pad = 1) {
  let x0 = img.width, y0 = img.height, x1 = -1, y1 = -1;
  for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
    if (img.data[(y * img.width + x) * 4 + 3] > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) throw new Error('El recorte quedó vacío');
  return { img: PNG.crop(img, x0 - pad, y0 - pad, x1 - x0 + 1 + 2 * pad, y1 - y0 + 1 + 2 * pad), offset: [x0 - pad, y0 - pad] };
}

const cache = {};
const manifest = { version: 1, project: 'Kalost', world: 'Magnar', generatedBy: 'scripts/extract-assets.js', assets: [] };
for (const a of ASSETS) {
  const ref = cache[a.ref] || (cache[a.ref] = readRef(path.join(ROOT, REFS[a.ref])));
  const [x, y, w, h] = a.box;
  let img = PNG.crop(ref, x, y, w, h);
  let bg = null, finalBox = a.box;
  if (a.mode === 'sprite') {
    bg = removeBackground(img, a.tol || 34, a.holes);
    const t = trim(img);
    img = t.img;
    finalBox = [x + t.offset[0], y + t.offset[1], img.width, img.height];
  }
  const rel = `${a.dir}/${a.id}.png`;
  fs.mkdirSync(path.join(OUT, a.dir), { recursive: true });
  PNG.write(path.join(OUT, rel), img);
  manifest.assets.push({
    id: a.id,
    path: `/assets/${rel}`,
    type: a.type || 'sprite',
    width: img.width,
    height: img.height,
    sourceReferences: [a.ref],
    sourceBox: finalBox,
    extractionMethod: 'crop',
    confidence: a.confidence || 'medium',
    transparentBackground: a.mode === 'sprite',
    notes: a.notes + (bg ? ` Fondo quitado (color de ficha rgb(${bg.join(',')}), tolerancia ${a.tol || 34}).` : ' Opaco, sin quitar fondo.') + (a.holes ? ' También se vaciaron los huecos interiores con el color de la ficha.' : '') +
      ' Las láminas son pixel art generado por IA sin cuadrícula exacta: se conservan los píxeles de origen, sin reescalar.'
  });
  console.log(`${a.id.padEnd(18)} ${String(img.width).padStart(3)}x${String(img.height).padEnd(3)} ${rel}`);
}
fs.writeFileSync(path.join(OUT, 'asset-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

// Hoja de contacto: cada recurso a 2x sobre tres fondos (oscuro de la app, claro y magenta para ver halos).
const K = 2, CELL = 180, cols = 6, rows = Math.ceil(ASSETS.length / cols);
const sheet = PNG.create(cols * CELL, rows * CELL * 1, [20, 18, 43, 255]);
manifest.assets.forEach((m, n) => {
  const img = PNG.read(path.join(OUT, m.path.replace('/assets/', '')));
  const cx = (n % cols) * CELL, cy = Math.floor(n / cols) * CELL;
  const bgs = [[20, 18, 43, 255], [241, 238, 255, 255], [255, 0, 200, 255]];
  const third = Math.floor(CELL / 3);
  for (let b = 0; b < 3; b++) { const p = PNG.create(third, CELL, bgs[b]); PNG.blit(sheet, p, cx + b * third, cy); }
  let s = PNG.scaleNearest(img, K);
  if (s.width > CELL - 8 || s.height > CELL - 8) s = img;
  PNG.blit(sheet, s, cx + ((CELL - s.width) >> 1), cy + ((CELL - s.height) >> 1));
});
fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
PNG.write(path.join(ROOT, 'docs', 'asset-contact-sheet.png'), sheet);
console.log(`\n${manifest.assets.length} recursos. Manifest y docs/asset-contact-sheet.png generados.`);
