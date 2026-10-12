/* 由 assets/前行 logo.png 產生網站用的標誌檔。
   來源為白底方圖（上：圖標 / 中：前行科技 / 下：Advancing Technology），
   這裡裁出圖標區並去白底，另產生深色底用的白色剪影與 favicon。 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { deflateSync, inflateSync } from 'zlib';

const SRC = 'assets/前行 logo.png';

/* ---------- 最小 PNG 解碼（8-bit RGBA） ---------- */
function decode(buf) {
  let p = 8, w = 0, h = 0, ct = 0, idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString('ascii', p + 4, p + 8);
    const d = buf.slice(p + 8, p + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    if (type === 'IDAT') idat.push(d);
    if (type === 'IEND') break;
    p += len + 12;
  }
  if (ct !== 6) throw new Error('只支援 8-bit RGBA 來源');
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = 4, stride = w * bpp, out = Buffer.alloc(h * stride);
  let o = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[o++], line = raw.slice(o, o + stride); o += stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = (x >= bpp && y > 0) ? out[(y - 1) * stride + x - bpp] : 0;
      let v = line[x];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) {
        const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c);
        v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
      }
      out[y * stride + x] = v & 255;
    }
  }
  return { w, h, px: out };
}
/* ---------- 最小 PNG 編碼 ---------- */
const CRC = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c; }
  return (buf) => { let c = -1; for (let i = 0; i < buf.length; i++) c = t[(c ^ buf[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
})();
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(CRC(td));
  return Buffer.concat([len, td, crc]);
}
function encode(w, h, px) {
  const stride = w * 4, raw = Buffer.alloc(h * (stride + 1));
  for (let y = 0; y < h; y++) { raw[y * (stride + 1)] = 0; px.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ---------- 影像處理 ----------
   原始標誌檔不隨版控散佈；缺檔時沿用 assets/img/ 下既有的產出。
   這裡必須是「跳過本模組」而非 process.exit —— all.mjs 以 import 串接各模組，
   中途結束行程會讓後面的頁面模組完全不執行。
   要重新產生請先還原：git checkout b50061e -- "assets/前行 logo.png" */
if (!existsSync(SRC)) {
  console.warn(`略過標誌產生：找不到 ${SRC}，沿用 assets/img/logo-mark*.png 與 favicon.png`);
} else {
const src = decode(readFileSync(SRC));
const S = src.w * 4;
const at = (x, y) => { const i = y * S + x * 4; return [src.px[i], src.px[i + 1], src.px[i + 2], src.px[i + 3]]; };

// 圖標區：取最上方那一條內容帶（swoosh＋圓環），不含中英文字
function markBox() {
  let y0 = -1, y1 = -1;
  for (let y = 0; y < src.h; y++) {
    let n = 0;
    for (let x = 0; x < src.w; x++) { const [r, g, b, a] = at(x, y); if (a > 40 && Math.min(r, g, b) < 200) n++; }
    if (n > 2) { if (y0 < 0) y0 = y; y1 = y; }
    else if (y0 >= 0 && y - y1 > 6) break;      // 離開第一條內容帶
  }
  let x0 = src.w, x1 = 0;
  for (let y = y0; y <= y1; y++) for (let x = 0; x < src.w; x++) {
    const [r, g, b, a] = at(x, y);
    if (a > 40 && Math.min(r, g, b) < 200) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
  }
  return { x0, y0, x1, y1 };
}

// 去白底：純白 → 全透明，接近白 → 漸進透明，其餘保留原色
function crop(box, pad = 4) {
  const x0 = Math.max(0, box.x0 - pad), y0 = Math.max(0, box.y0 - pad);
  const w = Math.min(src.w, box.x1 + pad) - x0 + 1, h = Math.min(src.h, box.y1 + pad) - y0 + 1;
  const px = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b] = at(x0 + x, y0 + y), i = (y * w + x) * 4;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    // 僅對「低彩度且很亮」的像素做透明處理，銀色環與藍色筆畫不受影響
    let a = 255;
    if (mx - mn < 16 && mn > 236) a = Math.round(Math.max(0, (252 - mn)) / 16 * 255);
    px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a;
  }
  return { w, h, px };
}

// 白色剪影（深色底使用）：以「離白的程度」當作不透明度
function knockout(img) {
  const px = Buffer.alloc(img.px.length);
  for (let i = 0; i < img.px.length; i += 4) {
    const lum = (img.px[i] * .299 + img.px[i + 1] * .587 + img.px[i + 2] * .114);
    const a = Math.min(255, Math.round((255 - lum) * 1.75)) * img.px[i + 3] / 255;
    px[i] = px[i + 1] = px[i + 2] = 255; px[i + 3] = Math.round(a);
  }
  return { w: img.w, h: img.h, px };
}

// 盒狀縮圖（面積平均），來源已含 alpha，採預乘避免邊緣發白
function resize(img, tw) {
  const th = Math.max(1, Math.round(img.h * tw / img.w));
  const px = Buffer.alloc(tw * th * 4);
  for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
    const sx0 = Math.floor(x * img.w / tw), sx1 = Math.max(sx0 + 1, Math.floor((x + 1) * img.w / tw));
    const sy0 = Math.floor(y * img.h / th), sy1 = Math.max(sy0 + 1, Math.floor((y + 1) * img.h / th));
    let r = 0, g = 0, b = 0, a = 0, n = 0;
    for (let sy = sy0; sy < sy1; sy++) for (let sx = sx0; sx < sx1; sx++) {
      const i = (sy * img.w + sx) * 4, al = img.px[i + 3] / 255;
      r += img.px[i] * al; g += img.px[i + 1] * al; b += img.px[i + 2] * al; a += img.px[i + 3]; n++;
    }
    const i = (y * tw + x) * 4, av = a / n;
    px[i + 3] = Math.round(av);
    const d = av > 0 ? (av / 255) * n : 1;
    px[i] = Math.round(r / d); px[i + 1] = Math.round(g / d); px[i + 2] = Math.round(b / d);
  }
  return { w: tw, h: th, px };
}

const mark = crop(markBox());
const markS = resize(mark, 160);
writeFileSync('assets/img/logo-mark.png', encode(markS.w, markS.h, markS.px));

const ko = resize(knockout(mark), 160);
writeFileSync('assets/img/logo-mark-w.png', encode(ko.w, ko.h, ko.px));

// favicon：正方畫布置中
const fav = resize(mark, 64);
const side = 64, fpx = Buffer.alloc(side * side * 4);
const oy = Math.floor((side - fav.h) / 2);
fav.px.copy(fpx, oy * side * 4);
writeFileSync('assets/img/favicon.png', encode(side, side, fpx));

console.log(`logo-mark.png ${markS.w}x${markS.h}, logo-mark-w.png, favicon.png`);
}
