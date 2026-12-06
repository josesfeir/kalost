'use strict';
// Valida public/assets/asset-manifest.json sin dependencias (versión Node de validate_assets.py).
// Uso: node scripts/validate-assets.js [raiz_proyecto]
// Comprueba: PNG legible y RGBA, medidas iguales al manifest, transparencia real en sprites,
// spritesheets divisibles por el frame, rutas existentes, ids únicos, que no haya láminas de
// referencia completas dentro de public/assets/ y que cada recurso tenga origen y notas.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const PNG = require('./lib/png');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const manifestPath = path.join(root, 'public', 'assets', 'asset-manifest.json');
if (!fs.existsSync(manifestPath)) { console.log('[INFO] Aún no existe', manifestPath); process.exit(0); }

const data = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const assets = Array.isArray(data.assets) ? data.assets : [];
const errors = [], warnings = [];
const seen = new Set();
const TYPES = ['sprite', 'spritesheet', 'tileset', 'background', 'icon', 'ui', 'effect'];
const METHODS = ['crop', 'manual_reconstruction', 'existing_asset'];

// Huellas de las referencias para detectar láminas copiadas tal cual.
const refDir = path.join(root, 'references');
const refHashes = new Map();
if (fs.existsSync(refDir)) for (const f of fs.readdirSync(refDir)) {
  if (/\.(png|webp)$/.test(f)) refHashes.set(crypto.createHash('sha1').update(fs.readFileSync(path.join(refDir, f))).digest('hex'), f);
}
const REF_SIZES = new Set(['852x1846', '1536x1024']);

for (const it of assets) {
  const id = it.id;
  if (!id || seen.has(id)) errors.push(`id ausente o duplicado: ${JSON.stringify(id)}`);
  seen.add(id);
  if (!TYPES.includes(it.type)) errors.push(`${id}: type desconocido ${JSON.stringify(it.type)}`);
  if (!METHODS.includes(it.extractionMethod)) errors.push(`${id}: extractionMethod desconocido ${JSON.stringify(it.extractionMethod)}`);
  if (!['high', 'medium', 'low'].includes(it.confidence)) errors.push(`${id}: confidence debe ser high, medium o low`);
  if (!Array.isArray(it.sourceReferences) || !it.sourceReferences.length) warnings.push(`${id}: sin sourceReferences`);
  if (!it.notes) warnings.push(`${id}: sin notas`);

  const file = path.join(root, 'public', String(it.path || '').replace(/^\//, ''));
  if (!file.startsWith(path.join(root, 'public', 'assets') + path.sep)) { errors.push(`${id}: la ruta debe estar dentro de /assets/`); continue; }
  if (!fs.existsSync(file)) { errors.push(`${id}: no existe ${file}`); continue; }
  const buf = fs.readFileSync(file);
  const h = crypto.createHash('sha1').update(buf).digest('hex');
  if (refHashes.has(h)) errors.push(`${id}: es la referencia completa ${refHashes.get(h)}`);
  let img;
  if (file.endsWith('.webp')) {
    // WebP: se leen el tamaño y el indicador de transparencia de la cabecera (no hay decodificador sin dependencias).
    try { img = webpInfo(buf); } catch (e) { errors.push(`${id}: no se pudo leer como WebP (${e.message})`); continue; }
    if (it.transparentBackground && !img.alpha) errors.push(`${id}: se esperaba WebP con transparencia`);
  } else {
    try { img = PNG.decode(buf); } catch (e) { errors.push(`${id}: no se pudo leer como PNG (${e.message})`); continue; }
  }
  if (REF_SIZES.has(`${img.width}x${img.height}`)) errors.push(`${id}: tiene el tamaño de una lámina de referencia completa`);
  if (it.width !== img.width || it.height !== img.height) errors.push(`${id}: manifest ${it.width}x${it.height} != archivo ${img.width}x${img.height}`);
  if (it.transparentBackground && img.data) {
    if (img.sourceColorType !== 6) errors.push(`${id}: se esperaba PNG RGBA (tipo de color 6)`);
    let transparent = 0;
    for (let i = 3; i < img.data.length; i += 4) if (img.data[i] === 0) transparent++;
    if (!transparent) errors.push(`${id}: RGBA sin ningún píxel transparente`);
  }
  if (it.type === 'spritesheet') {
    const { frameWidth: fw, frameHeight: fh, frameCount: n } = it;
    if (![fw, fh, n].every(v => Number.isInteger(v) && v > 0)) errors.push(`${id}: spritesheet sin frameWidth/frameHeight/frameCount válidos`);
    else if (img.width % fw || img.height % fh) errors.push(`${id}: dimensiones no divisibles por el frame`);
    else if ((img.width / fw) * (img.height / fh) < n) errors.push(`${id}: frameCount supera las celdas disponibles`);
    for (const k of ['fps', 'loop', 'sourceReferences']) if (it[k] === undefined) errors.push(`${id}: animación sin ${k}`);
    if (!it.extractionNotes && !it.notes) errors.push(`${id}: animación sin notas de origen`);
  }
  if (it.extractionMethod === 'manual_reconstruction' && !it.notes) warnings.push(`${id}: reconstrucción manual sin notas`);
}

// Cabecera WebP: VP8X (extendido, con alfa), VP8L (sin pérdida) o VP8 (con pérdida, sin alfa).
function webpInfo(b) {
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') throw new Error('no es WebP');
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3), alpha: !!(b[20] & 0x10) };
  if (kind === 'VP8L') { const v = b.readUInt32LE(21); return { width: 1 + (v & 0x3fff), height: 1 + ((v >> 14) & 0x3fff), alpha: !!((v >> 28) & 1) }; }
  if (kind === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff, alpha: false };
  throw new Error('formato WebP desconocido ' + kind);
}

for (const m of warnings) console.log('[WARN]', m);
for (const m of errors) console.log('[ERROR]', m);
console.log(`Validación: ${assets.length} assets, ${errors.length} errores, ${warnings.length} advertencias.`);
process.exit(errors.length ? 1 : 0);
