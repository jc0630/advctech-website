// 實拍照設定：assets/ 內的照片 → assets/img/photo-*.jpg，再對應到各版位
// 未列入 PHOTO 的版位仍使用 build/img.mjs 產生的 SVG 佔位圖
export const FILES = {
  machine: 'factory-with-large-machine-middle.jpg',
  engineer: 'male-asian-caucasian-engineer-professional-having-discussion-standing-consult-machine-factory-two-expert-coworker-brainstorm-explaining-solves-process-cnc-operate-machine.jpg',
  plastic: 'close-up-perforated-fabric.jpg',
  plant: 'agricultural-silos-building-exterior.jpg',
  pcb: 'close-up-technological-background.jpg',
  robot: 'robotic-arm-placing-chip-circuit-board.jpg',
  holdpart: 'close-up-researcher-holding-chip.jpg',
  inspect: 'close-up-woman-looking-chip.jpg',
  clean: 'close-up-doctors-completing-medical-form.jpg',
  drawing: 'architectural-blueprints.jpg',
};

// 不經 img.mjs 壓縮、直接沿用原檔名的圖（客戶自行放進 assets/img/ 的素材）
// 路徑先 percent-encode，避免中文檔名進到 CSS 的 url() 與 HTML 屬性裡。
const RAW = { cert: `assets/img/${encodeURIComponent('證書.jpg')}` };

// 版位 → 照片（可重複使用同一張）
// 每個版位都必須列在這裡。沒列到的會掉進 src() 的 .svg 退路，
// 而佔位 SVG 已經移除 —— 那會變成一塊空白，不是退而求其次的圖。
export const PHOTO = {
  // 首頁輪播
  'hero-1': 'machine', 'hero-2': 'engineer', 'hero-3': 'plastic',
  // 內頁 Banner
  'about': 'plant', 'large': 'machine', 'teflon': 'plastic', 'special': 'pcb',
  'oem': 'drawing', 'quality': 'holdpart', 'cases': 'drawing', 'news': 'pcb',
  'contact': 'plant',
  // 廠區／製程
  'plant-1': 'plant', 'plant-2': 'machine', 'plant-3': 'plastic',
  'plant-4': 'clean', 'plant-5': 'engineer',
  'shot-1': 'drawing', 'shot-2': 'plastic', 'shot-3': 'robot', 'shot-4': 'inspect',
  'shot-5': 'machine', 'shot-6': 'pcb',
  // 認證／紀錄：四格都指向客戶提供的證書掃描檔
  'cert-1': 'cert', 'cert-2': 'cert', 'cert-3': 'cert', 'cert-4': 'cert',
  // 產品：同一分類內的四項要用不同照片，否則相關產品卡片會整排重複
  'p-large-housing': 'machine', 'p-large-crate': 'plant',
  'p-large-panel': 'plastic', 'p-large-frame': 'engineer',
  'p-teflon-fitting': 'holdpart', 'p-teflon-valve': 'robot',
  'p-teflon-fluid': 'clean', 'p-teflon-thin': 'plastic',
  'p-special-peek': 'drawing', 'p-special-pps': 'pcb',
  'p-special-pei': 'robot', 'p-special-fiber': 'inspect',
};

export const src = (n) => {
  if (!PHOTO[n]) throw new Error(`photo.mjs：版位「${n}」沒有對應照片，請在 PHOTO 補上`);
  return RAW[PHOTO[n]] || `assets/img/photo-${PHOTO[n]}.jpg`;
};
