// 產生 SVG 佔位視覺（深藍冷色調工業意象），日後直接以同名實拍照替換即可
import { writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'fs';
import { execFileSync } from 'child_process';
import { FILES, PHOTO } from './photo.mjs';
mkdirSync('assets/img', { recursive: true });

// 實拍照：壓縮後輸出成 assets/img/photo-*.jpg（同一張可供多個版位共用）
// 原圖為 5000px 以上的素材，直接上站過重；macOS 以 sips 縮至 1920px，其他平台退回原檔複製
// 原圖（assets/*.jpg，約 80MB）不隨版控散佈，缺檔時沿用既有產出；
// 要重新壓圖請先還原：git checkout b50061e -- assets/
for (const [k, f] of Object.entries(FILES)) {
  const out = `assets/img/photo-${k}.jpg`;
  if (!existsSync(`assets/${f}`)) {
    console.warn(`略過 photo-${k}.jpg：找不到原圖 assets/${f}${existsSync(out) ? '，沿用既有檔案' : '，且無既有產出'}`);
    continue;
  }
  try {
    execFileSync('sips', ['-Z', '1920', '-s', 'format', 'jpeg', '-s', 'formatOptions', '70',
      `assets/${f}`, '--out', out], { stdio: 'ignore' });
  } catch { copyFileSync(`assets/${f}`, out); }
}
// 清掉已被實拍照取代的舊佔位圖
for (const n of Object.keys(PHOTO)) rmSync(`assets/img/${n}.svg`, { force: true });

const rnd = (s) => () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;

function svg(name, { label = '', seed = 7, mode = 'machine' }) {
  const r = rnd(seed);
  const W = 1600, H = 1100;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#17436F"/><stop offset=".55" stop-color="#173547"/><stop offset="1" stop-color="#091D33"/>
</linearGradient>
<linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ffffff" stop-opacity=".10"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
</linearGradient>
<linearGradient id="f" x1="0" y1="1" x2="0" y2="0">
<stop offset="0" stop-color="#061524" stop-opacity=".85"/><stop offset="1" stop-color="#061524" stop-opacity="0"/>
</linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<g opacity=".3" stroke="#8FB7DE" stroke-width="1">`;
  for (let x = 0; x <= W; x += 80) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" opacity=".35"/>`;
  for (let y = 0; y <= H; y += 80) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" opacity=".2"/>`;
  s += `</g>`;
  // 斜向光束
  const bx = 200 + r() * 500;
  s += `<polygon points="${bx},0 ${bx + 320},0 ${bx - 180},${H} ${bx - 500},${H}" fill="url(#b)"/>`;

  if (mode === 'machine') {
    // 大型機台剪影：主機身 + 鎖模單元 + 管線
    const base = H - 120;
    s += `<g fill="#0A2238" stroke="#4487BC" stroke-opacity=".45" stroke-width="2">`;
    s += `<rect x="160" y="${base - 420}" width="520" height="420" rx="6"/>`;
    s += `<rect x="700" y="${base - 300}" width="340" height="300" rx="6"/>`;
    s += `<rect x="1060" y="${base - 500}" width="400" height="500" rx="6"/>`;
    s += `</g>`;
    s += `<g stroke="#68A6CE" stroke-opacity=".55" stroke-width="3" fill="none">`;
    s += `<circle cx="420" cy="${base - 260}" r="92"/><circle cx="420" cy="${base - 260}" r="44"/>`;
    s += `<path d="M680 ${base - 180} H700 M1040 ${base - 220} H1060"/>`;
    s += `<rect x="1120" y="${base - 440}" width="280" height="150" rx="4"/>`;
    s += `</g>`;
    s += `<g fill="#9FA4A9" opacity=".75">`;
    for (let i = 0; i < 6; i++) s += `<rect x="${1150 + i * 40}" y="${base - 240}" width="18" height="${18 + r() * 60}" rx="2"/>`;
    s += `</g>`;
  } else if (mode === 'factory') {
    const base = H - 90;
    s += `<g fill="#0A2238" stroke="#4487BC" stroke-opacity=".4" stroke-width="2">`;
    s += `<rect x="80" y="${base - 300}" width="1440" height="300"/>`;
    for (let i = 0; i < 6; i++) s += `<polygon points="${80 + i * 240},${base - 300} ${200 + i * 240},${base - 400} ${320 + i * 240},${base - 300}"/>`;
    s += `</g><g fill="#68A6CE" opacity=".28">`;
    for (let i = 0; i < 18; i++) s += `<rect x="${120 + i * 78}" y="${base - 230}" width="48" height="110"/>`;
    s += `</g>`;
  } else if (mode === 'parts') {
    s += `<g stroke="#68A6CE" stroke-opacity=".5" fill="#0A2238" stroke-width="2">`;
    for (let i = 0; i < 9; i++) {
      const cx = 240 + (i % 3) * 420, cy = 260 + Math.floor(i / 3) * 290, rr = 70 + r() * 50;
      s += `<circle cx="${cx}" cy="${cy}" r="${rr}"/><circle cx="${cx}" cy="${cy}" r="${rr * 0.45}" fill="#091D33"/>`;
    }
    s += `</g>`;
  } else if (mode === 'lab') {
    s += `<g stroke="#68A6CE" stroke-opacity=".5" stroke-width="2" fill="none">`;
    s += `<rect x="200" y="200" width="1200" height="700" rx="8" fill="#0A2238"/>`;
    s += `<path d="M200 560 H1400 M800 200 V900"/>`;
    s += `<circle cx="500" cy="380" r="110"/><circle cx="1100" cy="730" r="90"/>`;
    s += `<rect x="920" y="280" width="340" height="200" rx="4"/>`;
    s += `</g><g fill="#9FA4A9" opacity=".6"><circle cx="500" cy="380" r="16"/><circle cx="1100" cy="730" r="12"/></g>`;
  }
  s += `<rect width="${W}" height="${H}" fill="url(#f)"/>`;
  if (label) s += `<text x="64" y="${H - 54}" fill="#ffffff" fill-opacity=".34" font-family="Inter,sans-serif" font-size="30" letter-spacing="6">${label}</text>`;
  s += `</svg>`;
  if (PHOTO[name]) return; // 已有實拍照，不再產生佔位圖
  writeFileSync(`assets/img/${name}.svg`, s);
}

const list = [
  ['hero-1', 'PRECISION MOLDING', 3, 'machine'],
  ['hero-2', 'PRODUCTION LINE', 11, 'factory'],
  ['hero-3', 'FLUOROPOLYMER', 23, 'parts'],
  ['about', 'HEADQUARTERS', 31, 'factory'],
  ['large', 'LARGE TONNAGE', 41, 'machine'],
  ['teflon', 'PFA / FEP', 53, 'parts'],
  ['special', 'ENGINEERING PLASTICS', 67, 'parts'],
  ['oem', 'OEM / ODM SERVICE', 71, 'machine'],
  ['quality', 'QUALITY CONTROL', 83, 'lab'],
  ['cases', 'CASE STUDIES', 97, 'parts'],
  ['news', 'NEWS', 101, 'factory'],
  ['contact', 'CONTACT', 113, 'factory'],
  ['plant-1', 'EXTERIOR', 127, 'factory'],
  ['plant-2', 'MOLDING SHOP', 131, 'machine'],
  ['plant-3', 'WAREHOUSE', 137, 'factory'],
  ['plant-4', 'INSPECTION', 149, 'lab'],
  ['plant-5', 'OFFICE', 151, 'factory'],
  ['shot-1', 'TOOLING', 163, 'machine'],
  ['shot-2', 'MOLDED PART', 167, 'parts'],
  ['shot-3', 'ASSEMBLY', 173, 'parts'],
  ['shot-4', 'MEASUREMENT', 179, 'lab'],
  ['shot-5', 'PACKAGING', 181, 'factory'],
  ['cert-1', 'ISO 9001', 191, 'lab'],
  ['cert-2', 'ISO 14001', 193, 'lab'],
  ['cert-3', 'IATF', 197, 'lab'],
  ['cert-4', 'CERTIFICATE', 199, 'lab'],
];

// 產品頁視覺（12 項）
const prodImgs = [
  ['p-large-housing', 'EQUIPMENT HOUSING', 211, 'machine'],
  ['p-large-crate', 'CRATE / PALLET', 223, 'factory'],
  ['p-large-panel', 'LARGE PANEL', 227, 'parts'],
  ['p-large-frame', 'STRUCTURAL FRAME', 229, 'machine'],
  ['p-teflon-fitting', 'PFA FITTING', 233, 'parts'],
  ['p-teflon-valve', 'VALVE / LINING', 239, 'parts'],
  ['p-teflon-fluid', 'HIGH PURITY', 241, 'lab'],
  ['p-teflon-thin', 'FEP THIN WALL', 251, 'parts'],
  ['p-special-peek', 'PEEK WEAR PART', 257, 'parts'],
  ['p-special-pps', 'PPS STRUCTURAL', 263, 'parts'],
  ['p-special-pei', 'PEI HEAT RESIST', 269, 'lab'],
  ['p-special-fiber', 'FIBER REINFORCED', 271, 'parts'],
];
prodImgs.forEach(([n, l, s, m]) => svg(n, { label: l, seed: s, mode: m }));

list.forEach(([n, l, s, m]) => svg(n, { label: l, seed: s, mode: m }));
console.log('images:', list.length + prodImgs.length);
