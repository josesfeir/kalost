'use strict';
// Lectura y escritura de PNG sin dependencias (solo zlib de Node).
// Soporta PNG de 8 bits sin entrelazar: escala de grises, RGB, RGBA, gris+alfa y paleta.
// Las imágenes en memoria son { width, height, data } con data = Uint8Array RGBA.

const zlib = require('zlib');
const fs = require('fs');

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function decode(buf) {
  if (!buf.subarray(0, 8).equals(SIG)) throw new Error('No es un PNG');
  let pos = 8, ihdr = null, palette = null, trns = null;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const body = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') ihdr = { width: body.readUInt32BE(0), height: body.readUInt32BE(4), depth: body[8], color: body[9], interlace: body[12] };
    else if (type === 'PLTE') palette = body;
    else if (type === 'tRNS') trns = body;
    else if (type === 'IDAT') idat.push(body);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  if (!ihdr) throw new Error('PNG sin IHDR');
  const { width, height, depth, color, interlace } = ihdr;
  if (depth !== 8) throw new Error('Solo se admite profundidad de 8 bits (es ' + depth + ')');
  if (interlace) throw new Error('No se admite PNG entrelazado');
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[color];
  if (!channels) throw new Error('Tipo de color no admitido: ' + color);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const px = new Uint8Array(stride * height);
  let prev = new Uint8Array(stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const out = px.subarray(y * stride, (y + 1) * stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= channels ? out[i - channels] : 0;
      const b = prev[i];
      const c = i >= channels ? prev[i - channels] : 0;
      let v = line[i];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      out[i] = v & 0xff;
    }
    prev = out;
  }
  const data = new Uint8Array(width * height * 4);
  for (let i = 0, j = 0; i < width * height; i++) {
    if (color === 6) { data[j++] = px[i * 4]; data[j++] = px[i * 4 + 1]; data[j++] = px[i * 4 + 2]; data[j++] = px[i * 4 + 3]; }
    else if (color === 2) { data[j++] = px[i * 3]; data[j++] = px[i * 3 + 1]; data[j++] = px[i * 3 + 2]; data[j++] = 255; }
    else if (color === 0) { const g = px[i]; data[j++] = g; data[j++] = g; data[j++] = g; data[j++] = 255; }
    else if (color === 4) { const g = px[i * 2]; data[j++] = g; data[j++] = g; data[j++] = g; data[j++] = px[i * 2 + 1]; }
    else { const k = px[i]; data[j++] = palette[k * 3]; data[j++] = palette[k * 3 + 1]; data[j++] = palette[k * 3 + 2]; data[j++] = trns && k < trns.length ? trns[k] : 255; }
  }
  return { width, height, data, sourceColorType: color };
}

function chunk(type, body) {
  const len = Buffer.alloc(4); len.writeUInt32BE(body.length);
  const tb = Buffer.concat([Buffer.from(type, 'ascii'), body]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(tb));
  return Buffer.concat([len, tb, crc]);
}

// Siempre escribe RGBA de 8 bits (color 6). Filtro "Sub" por fila: simple y compacto para pixel art.
function encode(img) {
  const { width, height, data } = img;
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const o = y * (stride + 1);
    raw[o] = 1;
    for (let i = 0; i < stride; i++) {
      const v = data[y * stride + i], a = i >= 4 ? data[y * stride + i - 4] : 0;
      raw[o + 1 + i] = (v - a) & 0xff;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([SIG, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const read = file => decode(fs.readFileSync(file));
const write = (file, img) => fs.writeFileSync(file, encode(img));

function create(width, height, rgba = [0, 0, 0, 0]) {
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) data.set(rgba, i * 4);
  return { width, height, data };
}

function crop(img, x, y, w, h) {
  const out = create(w, h);
  for (let j = 0; j < h; j++) {
    const sy = y + j;
    if (sy < 0 || sy >= img.height) continue;
    for (let i = 0; i < w; i++) {
      const sx = x + i;
      if (sx < 0 || sx >= img.width) continue;
      out.data.set(img.data.subarray((sy * img.width + sx) * 4, (sy * img.width + sx) * 4 + 4), (j * w + i) * 4);
    }
  }
  return out;
}

// Reducción por promedio de área (para ilustraciones como el icono, no para pixel art).
function resizeArea(img, w, h) {
  const out = create(w, h);
  const sx = img.width / w, sy = img.height / h;
  for (let y = 0; y < h; y++) {
    const y0 = y * sy, y1 = y0 + sy;
    for (let x = 0; x < w; x++) {
      const x0 = x * sx, x1 = x0 + sx;
      let r = 0, g = 0, b = 0, a = 0, wsum = 0;
      for (let yy = Math.floor(y0); yy < Math.ceil(y1); yy++) {
        const wy = Math.min(yy + 1, y1) - Math.max(yy, y0);
        for (let xx = Math.floor(x0); xx < Math.ceil(x1); xx++) {
          const wx = Math.min(xx + 1, x1) - Math.max(xx, x0);
          const k = (yy * img.width + xx) * 4, wt = wx * wy, al = img.data[k + 3] / 255;
          r += img.data[k] * wt * al; g += img.data[k + 1] * wt * al; b += img.data[k + 2] * wt * al; a += al * wt; wsum += wt;
        }
      }
      const o = (y * w + x) * 4;
      if (a > 0) { out.data[o] = Math.round(r / a); out.data[o + 1] = Math.round(g / a); out.data[o + 2] = Math.round(b / a); }
      out.data[o + 3] = Math.round((a / wsum) * 255);
    }
  }
  return out;
}

// Escalado entero con vecino más cercano (para previsualizar pixel art).
function scaleNearest(img, k) {
  const out = create(img.width * k, img.height * k);
  for (let y = 0; y < out.height; y++)
    for (let x = 0; x < out.width; x++) {
      const s = (Math.floor(y / k) * img.width + Math.floor(x / k)) * 4;
      out.data.set(img.data.subarray(s, s + 4), (y * out.width + x) * 4);
    }
  return out;
}

// Pega src sobre dst en (x, y) con mezcla alfa.
function blit(dst, src, x, y) {
  for (let j = 0; j < src.height; j++) {
    const dy = y + j; if (dy < 0 || dy >= dst.height) continue;
    for (let i = 0; i < src.width; i++) {
      const dx = x + i; if (dx < 0 || dx >= dst.width) continue;
      const s = (j * src.width + i) * 4, d = (dy * dst.width + dx) * 4;
      const sa = src.data[s + 3] / 255, da = dst.data[d + 3] / 255, oa = sa + da * (1 - sa);
      if (oa === 0) continue;
      for (let c = 0; c < 3; c++) dst.data[d + c] = Math.round((src.data[s + c] * sa + dst.data[d + c] * da * (1 - sa)) / oa);
      dst.data[d + 3] = Math.round(oa * 255);
    }
  }
}

module.exports = { decode, encode, read, write, create, crop, resizeArea, scaleNearest, blit, crc32 };
