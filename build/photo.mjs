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

// 版位 → 照片（可重複使用同一張）
export const PHOTO = {
  // 首頁輪播
  'hero-1': 'machine', 'hero-2': 'engineer', 'hero-3': 'plastic',
  // 內頁 Banner
  'about': 'plant', 'large': 'machine', 'teflon': 'plastic', 'special': 'pcb',
  'oem': 'drawing', 'quality': 'holdpart', 'cases': 'drawing', 'news': 'pcb',
  // 廠區／製程
  'plant-1': 'plant', 'plant-2': 'machine', 'plant-4': 'clean',
  'shot-1': 'drawing', 'shot-2': 'plastic', 'shot-3': 'robot', 'shot-4': 'inspect',
  // 產品
  'p-large-housing': 'machine', 'p-large-panel': 'plastic', 'p-large-frame': 'engineer',
  'p-teflon-fluid': 'clean', 'p-teflon-thin': 'plastic',
  'p-special-peek': 'drawing', 'p-special-pps': 'pcb', 'p-special-pei': 'robot',
};

export const src = (n) => `assets/img/${PHOTO[n] ? `photo-${PHOTO[n]}.jpg` : `${n}.svg`}`;
