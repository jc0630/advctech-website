// 共用元件：Header / 內頁 Banner / 詢價 CTA / Footer
import { src } from './photo.mjs';
export { src };
export const S = {
  name: '前行科技股份有限公司',
  en: 'Advancing Technology',
  slogan: '精準製造，驅動未來',
  sub: '持續精進製造技術與品質管理，提供專業、穩定且具彈性的 OEM／ODM 服務。',
  tel: '03-000-0000',
  telHref: 'tel:+886300000000',
  mail: 'sales@advctech.com.tw',
  addr: '桃園市○○區○○路 000 號',
  hours: '週一至週五 08:30–17:30',
};

export const NAV = [
  { t: '首頁', h: 'index.html' },
  { t: '關於前行科技', h: 'about.html' },
  {
    t: '產品項目', h: 'products.html', sub: [
      { t: '大型機台射出', h: 'products-large.html' },
      { t: '鐵氟龍射出', h: 'products-teflon.html' },
      { t: '特殊材料射出', h: 'products-special.html' },
    ]
  },
  { t: '專業服務', h: 'services-material.html', sub: [{ t: '材料代工', h: 'services-material.html' }] },
  { t: '品質管理', h: 'quality.html' },
  { t: '實績案例', h: 'cases.html' },
  { t: '最新消息', h: 'news.html' },
  { t: '聯絡我們', h: 'contact.html' },
];

export const ic = {
  ar: '<svg class="ar" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 8h11M9 4l4 4-4 4"/></svg>',
  arL: '<svg class="ar" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 8H3M7 4L3 8l4 4"/></svg>',
  cv: '<svg class="cv" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 2l5 4 5-4"/></svg>',
  tel: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 2h3l1.5 3.5L5.8 7a9 9 0 004 4l1.5-1.7L15 11v3a1 1 0 01-1 1A12 12 0 012 3a1 1 0 011-1z"/></svg>',
  mail: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="3" width="13" height="10" rx="1"/><path d="M2 4l6 4.5L14 4"/></svg>',
  pin: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 15s5-4.6 5-8.5A5 5 0 003 6.5C3 10.4 8 15 8 15z"/><circle cx="8" cy="6.5" r="1.9"/></svg>',
  clock: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.3"/><path d="M8 4.4V8l2.6 1.6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z"/><path d="M8.5 12l2.4 2.4L16 9.3"/></svg>',
  zoom: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="7" cy="7" r="5"/><path d="M11 11l4 4M5 7h4M7 5v4"/></svg>',
  up: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 13V3M4 7l4-4 4 4"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/><path d="M14 2v6h6"/></svg>',
  lock: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="7" width="10" height="7" rx="1.2"/><path d="M5.5 7V5a2.5 2.5 0 015 0v2"/></svg>',
};

/* 流程圖示：取代原本的 01–05 數字。線條規格與上面的 ic 一致（24 格、stroke 1.4），
   四個頁面的流程各自挑用不同組合，順序感改由 STEP 標籤承擔。 */
const fi = {
  chat: '<path d="M21 11.5a8.4 8.4 0 01-9 8.4 9.3 9.3 0 01-3.2-.6L3 21l1.8-5A8.1 8.1 0 013 11.5 8.4 8.4 0 0112 3a8.4 8.4 0 019 8.5z"/>',
  draw: '<rect x="3" y="3.5" width="18" height="17" rx="1.6"/><path d="M3 8.6h18M8.4 8.6v11.9M11.6 12.2h6M11.6 16h3.6"/>',
  tag: '<path d="M20.6 12.3l-8.2 8.2a2 2 0 01-2.9 0l-6-6a2 2 0 010-2.9l8.2-8.2a2 2 0 011.4-.6h5.1A2.4 2.4 0 0120.6 5v5.1a2 2 0 01-.6 1.4z"/><circle cx="16.2" cy="7.8" r="1.25"/>',
  mold: '<rect x="2.8" y="4" width="18.4" height="6.6" rx="1.3"/><rect x="2.8" y="13.4" width="18.4" height="6.6" rx="1.3"/><path d="M9.2 10.6V9a2.8 2.8 0 015.6 0v1.6M9.2 13.4V15a2.8 2.8 0 005.6 0v-1.6"/>',
  gear: '<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v2.5M12 18.5V21M21 12h-2.5M5.5 12H3M18.36 5.64l-1.77 1.77M7.41 16.59l-1.77 1.77M18.36 18.36l-1.77-1.77M7.41 7.41L5.64 5.64"/>',
  scope: '<circle cx="10.6" cy="10.6" r="6.4"/><path d="M15.2 15.2L21 21"/><path d="M7.9 10.7l1.9 1.9 3.5-3.6"/>',
  box: '<path d="M21 8.2v7.6a1.6 1.6 0 01-.85 1.42l-7.4 4a1.6 1.6 0 01-1.5 0l-7.4-4A1.6 1.6 0 013 15.8V8.2a1.6 1.6 0 01.85-1.42l7.4-4a1.6 1.6 0 011.5 0l7.4 4A1.6 1.6 0 0121 8.2z"/><path d="M3.35 7.3L12 12l8.65-4.7M12 21.3V12"/>',
  clip: '<path d="M9.2 4.6H6.9A1.8 1.8 0 005.1 6.4v13.3a1.8 1.8 0 001.8 1.8h10.2a1.8 1.8 0 001.8-1.8V6.4a1.8 1.8 0 00-1.8-1.8h-2.3"/><rect x="9.2" y="2.7" width="5.6" height="3.7" rx="1.1"/><path d="M9 13.3l2.2 2.2 4.1-4.2"/>',
  /* 經營理念五張卡各自的圖示。原本五張共用同一個盾牌，只是換個號碼，
     等於沒有圖示；這五個各自對應一句話的意思，不是同一形狀換色。 */
  focus: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="3.1"/><path d="M12 1.6v3.1M12 19.3v3.1M22.4 12h-3.1M4.7 12H1.6"/>',
  talk: '<path d="M14.6 4.2H5.3A2.3 2.3 0 003 6.5v5.3a2.3 2.3 0 002.3 2.3h.8v3.3l3.7-3.3h4.8a2.3 2.3 0 002.3-2.3V6.5a2.3 2.3 0 00-2.3-2.3z"/><path d="M19.1 9.1A2.3 2.3 0 0121 11.4v4.4a2.3 2.3 0 01-1.6 2.2v2.6l-3-2.4"/>',
  trace: '<path d="M20.6 12a8.6 8.6 0 11-2.7-6.2"/><path d="M21 3.3v4.4h-4.4"/><path d="M12 7.5V12l3.1 1.9"/>',
  flex: '<path d="M3.4 7h5.9M15.1 7H20.6M3.4 17h4.2M13.4 17h7.2"/><circle cx="12.2" cy="7" r="2.6"/><circle cx="10.5" cy="17" r="2.6"/>',
  bond: '<circle cx="8.8" cy="12" r="5.4"/><circle cx="15.2" cy="12" r="5.4"/>',
  /* 以下為各頁卡片用的圖示。原本「分類特色」「製程重點」「應用領域」「服務項目」
     整排都掛同一個盾牌或文件框，一排四張看起來像同一張卡複製四次。
     下面每個圖示對應一類語意（溫度、化學、尺寸、纖維…），由各頁資料逐筆指定。 */
  shield: '<path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z"/><path d="M8.5 12l2.4 2.4L16 9.3"/>',
  expand: '<path d="M9.2 3.6H3.6v5.6M14.8 3.6h5.6v5.6M20.4 14.8v5.6h-5.6M3.6 14.8v5.6h5.6"/><rect x="8.6" y="8.6" width="6.8" height="6.8" rx="1"/>',
  layers: '<path d="M12 2.9l9.1 4.7-9.1 4.7-9.1-4.7 9.1-4.7z"/><path d="M2.9 12.3l9.1 4.7 9.1-4.7M2.9 16.9l9.1 4.7 9.1-4.7"/>',
  calendar: '<rect x="3.2" y="4.9" width="17.6" height="15.9" rx="1.7"/><path d="M3.2 9.8h17.6M8.2 2.9v4M15.8 2.9v4M7.6 13.6h2.4M14 13.6h2.4M7.6 17.2h2.4M14 17.2h2.4"/>',
  flask: '<path d="M9.4 2.9v6.5l-5 8.4a2 2 0 001.7 3h11.8a2 2 0 001.7-3l-5-8.4V2.9"/><path d="M8.1 2.9h7.8M6.6 14.6h10.8"/>',
  temp: '<path d="M14.2 14.4V5.2a2.6 2.6 0 10-5.2 0v9.2a4.5 4.5 0 105.2 0z"/><path d="M11.6 9.3v5.9"/>',
  drop: '<path d="M12 3.1s6.2 6.4 6.2 10.6a6.2 6.2 0 11-12.4 0C5.8 9.5 12 3.1 12 3.1z"/><path d="M9.3 14.4a2.7 2.7 0 002.7 2.7"/>',
  flame: '<path d="M12 21.6a6.4 6.4 0 006.4-6.4c0-5.3-6.4-12.8-6.4-12.8S5.6 9.9 5.6 15.2A6.4 6.4 0 0012 21.6z"/><path d="M12 21.6a2.9 2.9 0 002.9-2.9c0-2.4-2.9-5.8-2.9-5.8s-2.9 3.4-2.9 5.8a2.9 2.9 0 002.9 2.9z"/>',
  dry: '<path d="M12 3.4s5.6 5.8 5.6 9.6a5.6 5.6 0 11-11.2 0C6.4 9.2 12 3.4 12 3.4z"/><path d="M4.2 3.6l15.6 16.8"/>',
  fiber: '<path d="M3.4 20.6C8.2 20.6 8.2 3.4 13 3.4M7.4 20.6c4.8 0 4.8-17.2 9.6-17.2M11.4 20.6c4.8 0 4.8-17.2 9.6-17.2"/>',
  nut: '<path d="M12 2.7l8.1 4.7v9.2L12 21.3 3.9 16.6V7.4L12 2.7z"/><circle cx="12" cy="12" r="3.5"/>',
  chip: '<rect x="7.2" y="7.2" width="9.6" height="9.6" rx="1.4"/><path d="M10.2 2.9v4.3M13.8 2.9v4.3M10.2 16.8v4.3M13.8 16.8v4.3M2.9 10.2h4.3M2.9 13.8h4.3M16.8 10.2h4.3M16.8 13.8h4.3"/>',
  bolt: '<path d="M13.4 2.4L4.8 13.6h6.2l-1.4 8 8.6-11.2h-6.2z"/>',
  tool: '<path d="M15.6 3.4a4.9 4.9 0 00-4.3 7.3L3.4 18.6a1.9 1.9 0 002.7 2.7l7.9-7.9a4.9 4.9 0 006.6-5.6l-3 3-2.8-.7-.7-2.8 3-3a4.9 4.9 0 00-1.5-.2z"/>',
  leaf: '<path d="M11 20.4C6.3 20.4 3.6 17 3.6 12.7 3.6 7 8.6 3.6 20.4 3.6c0 10.2-4 16.8-9.4 16.8z"/><path d="M7.2 20.4c0-5.6 3.5-10.1 8.8-12.4"/>',
  link: '<path d="M9.6 14.4a3.9 3.9 0 005.9.4l3-3a3.9 3.9 0 00-5.5-5.5l-1.7 1.7"/><path d="M14.4 9.6a3.9 3.9 0 00-5.9-.4l-3 3a3.9 3.9 0 005.5 5.5l1.7-1.7"/>',
  wave: '<path d="M2.8 7.6q2.3-3 4.6 0t4.6 0 4.6 0 4.6 0M2.8 13.2q2.3-3 4.6 0t4.6 0 4.6 0 4.6 0M2.8 18.8q2.3-3 4.6 0t4.6 0 4.6 0 4.6 0"/>',
  cycle: '<path d="M20.6 12a8.6 8.6 0 01-14.7 6.1L3.4 15.6M3.4 12a8.6 8.6 0 0114.7-6.1l2.5 2.5"/><path d="M20.6 3.9v4.5h-4.5M3.4 20.1v-4.5h4.5"/>',
  grid: '<rect x="3.2" y="3.2" width="7.4" height="7.4" rx="1.3"/><rect x="13.4" y="3.2" width="7.4" height="7.4" rx="1.3"/><rect x="3.2" y="13.4" width="7.4" height="7.4" rx="1.3"/><rect x="13.4" y="13.4" width="7.4" height="7.4" rx="1.3"/>',
  flat: '<path d="M2.8 19.4h18.4"/><rect x="4.6" y="9.6" width="14.8" height="5" rx="1.2"/><circle cx="12" cy="12.1" r="1.5"/>',
  weight: '<path d="M7.6 7.6h8.8l2.6 11.6a1.8 1.8 0 01-1.8 2.2H6.8a1.8 1.8 0 01-1.8-2.2L7.6 7.6z"/><circle cx="12" cy="4.9" r="2.3"/>',
  seal: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="4.4"/><path d="M12 3.4v3M12 17.6v3M3.4 12h3M17.6 12h3"/>',
  pipe: '<path d="M5.4 4.4v7.8a6.4 6.4 0 006.4 6.4h7.8"/><path d="M2.6 4.4h5.6M19.6 15.8v5.6"/>',
  micro: '<circle cx="12" cy="12" r="8.8"/><circle cx="9.6" cy="10.2" r="1.3"/><circle cx="14.4" cy="9.6" r="1"/><circle cx="12.4" cy="14.6" r="1.6"/>',
  clamp: '<path d="M7.2 3.2v17.6M16.8 3.2v17.6"/><rect x="9.4" y="8.2" width="5.2" height="7.6" rx="1"/><path d="M3.8 7.4h3.4M16.8 7.4h3.4M3.8 16.6h3.4M16.8 16.6h3.4"/>',
  ruler: '<rect x="2" y="8.4" width="20" height="7.2" rx="1.4"/><path d="M6.4 8.4v3M10.2 8.4v4.4M14 8.4v3M17.8 8.4v4.4"/>',
};
export const fico = (k) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${fi[k]}</svg>`;

const two = (n) => (n < 10 ? '0' : '') + n;

/**
 * 流程圖（圖示分頁）。上排是圖示分頁，點選後下方說明面板滑入。
 * 面板全部疊在同一個 grid 格內，容器高度取最高的一張，切換時版面不會跳動。
 * steps: [{ ico, t, d, meta? }]
 */
export const flow = (steps) => `<div class="flow" data-flow style="--n:${steps.length}">
<div class="flow__tabs" role="tablist">${steps.map((s, i) => `<button class="fstep" type="button" role="tab" id="ft-${s.ico}-${i}" aria-selected="${i === 0}" aria-controls="fp-${s.ico}-${i}" tabindex="${i === 0 ? 0 : -1}">
<span class="fstep__d">${fico(s.ico)}</span><span class="fstep__n en">STEP ${two(i + 1)}</span>
<span class="fstep__t">${s.t}</span></button>`).join('')}</div>
<div class="flow__panels">${steps.map((s, i) => `<div class="flow__p${i === 0 ? ' is-on' : ''}" role="tabpanel" id="fp-${s.ico}-${i}" aria-labelledby="ft-${s.ico}-${i}"${i === 0 ? '' : ' hidden'}>
<span class="flow__wm" aria-hidden="true">${fico(s.ico)}</span>
<span class="flow__pn en">STEP ${two(i + 1)}</span><h4>${s.t}</h4><p>${s.d}</p>${s.meta ? `<div class="flow__meta"><span>${s.meta}</span></div>` : ''}</div>`).join('')}</div>
</div>`;

/**
 * 堆疊切換卡片。左側一張大卡，右側清單點選即可切換。
 * 卡片沿用全站既有的 .card（首頁走 .mt-card__* 變體），這裡只負責堆疊與切換。
 * items: [{ img, t, d, href?, tag?, en? }]；mt=true 時輸出首頁主題的卡片內部結構。
 *
 * overlay=true 改用實績案例頁那張 .ccard：照片滿版、文字直接疊在圖上。
 * 上圖下白底的版本一張卡就將近 700px 高，側欄被壓到只剩 352px，
 * 整塊讀起來是「一張大圖配三條小列」而不是一個案例輪播。
 */
export const deck = (items, { mt = false, link = '查看內容', overlay = false } = {}) => {
  const im = mt ? 'mt-card__im' : 'card__im';
  const bd = mt ? 'mt-card__bd' : 'card__bd';
  const en = mt ? 'mt-card__en' : 'card__en en';
  const body = (o, i) => overlay
    ? `${o.href ? `<a class="ccard" href="${o.href}">` : '<div class="ccard">'}
<div class="ph" style="background-image:url(${src(o.img)})"></div>
${o.tag ? `<span class="ccard__tag">${o.tag}</span>` : ''}
<div class="ccard__bd"><span class="ccard__en">${o.en || `${two(i + 1)} / ${two(items.length)}`}</span>
<h3>${o.t}</h3><p>${o.d}</p>
${o.href ? `<span class="ccard__go">${link}${ic.ar}</span>` : ''}</div>
${o.href ? '</a>' : '</div>'}`
    : `${o.href ? `<a class="card" href="${o.href}">` : '<div class="card">'}
<div class="${im}">${o.tag ? `<span class="mt-card__tag">${o.tag}</span>` : ''}<div class="ph" style="background-image:url(${src(o.img)})"></div></div>
<div class="${bd}"><span class="${en}">${o.en || `${two(i + 1)} / ${two(items.length)}`}</span><h3>${o.t}</h3><p>${o.d}</p>
${o.href ? `<span class="${mt ? 'mt-link' : 'tlink'}"><span class="ul">${link}</span>${ic.ar}</span>` : ''}</div>
${o.href ? '</a>' : '</div>'}`;
  return `<div class="deck${overlay ? ' deck--ov' : ''}" data-deck>
<div class="deck__stage">${items.map((o, i) => `<div class="deck__s${i === 0 ? ' is-on' : ''}"${i === 0 ? '' : ' hidden'}>
${body(o, i)}</div>`).join('')}</div>
<div class="deck__nav" role="tablist">${items.map((o, i) => `<button class="deck__i" type="button" role="tab" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
<span class="deck__th"><span class="ph" style="background-image:url(${src(o.img)})"></span></span>
<span class="deck__tx"><span class="deck__n en">${two(i + 1)}</span><b>${o.t}</b><span class="deck__d">${o.d}</span></span></button>`).join('')}</div>
</div>`;
};

/**
 * 最新消息卡片牆。原本首頁與消息頁都是橫向長列（.nrow／.mt-nrow），
 * 一行一則、左側大量留白，看起來像表格而不是內容。
 * 消息沒有配圖，所以卡片頭用「日期＋分類」當識別，靠留白與 hover 的頂邊撐層次。
 * items: [[date, cat, title, summary]]；filter=true 時加上消息頁篩選要用的屬性。
 */
export const ncards = (items, { filter = false } = {}) =>
  `<div class="ncards" data-stag>${items.map(([d, c, t, s]) => `<a class="ncard${filter ? ' fitem' : ''}"${filter ? ` data-cat="${c}"` : ''} href="news-detail.html">
<div class="ncard__hd"><time class="en">${d.replace(/-/g, '.')}</time><span class="ncat">${c}</span></div>
<h3>${t}</h3><p>${s}</p>
<span class="ncard__go"><span class="ul">閱讀內容</span>${ic.ar}</span></a>`).join('\n')}</div>`;

/* --- 以下兩個元件共用 main.js 的 syncSwitch()：
   根節點標 data-sync，每一組要同步切換的內容標 data-sync-g（子元素即各張），
   data-sync-b 是切換鈕、data-sync-p／n 是上下張、data-sync-i 是「01 / 04」計數。
   各張一律疊在同一個 grid 格內以 .is-on 切換，容器高度取最高的一張，
   切換時版面不會上下跳動 —— 與 flow()／deck() 同一套作法。 */

/**
 * 圖片輪播：上方一張大圖，下方一排等尺寸縮圖。
 * 點縮圖切換主圖，主圖左右兩側有上一張／下一張，主圖本身仍可點開燈箱。
 * items: [{ img, cap }]
 */
export const gal = (items) => `<div class="gal" data-sync>
<div class="gal__main">
<div class="gal__ims" data-sync-g>${items.map((o, i) => `<div class="gal__im${i === 0 ? ' is-on' : ''}" data-lb="${src(o.img)}" data-cap="${o.cap}"${i === 0 ? '' : ' hidden'}>
<div class="ph" style="background-image:url(${src(o.img)})"></div><div class="gal__cp">${o.cap}</div></div>`).join('')}</div>
<span class="gal__i en" data-sync-i>01 / ${two(items.length)}</span>
<button class="gal__nav pv" type="button" data-sync-p aria-label="上一張">${ic.arL}</button>
<button class="gal__nav nx" type="button" data-sync-n aria-label="下一張">${ic.ar}</button>
</div>
<div class="gal__ths" role="tablist">${items.map((o, i) => `<button class="gal__th" type="button" role="tab" data-sync-b
aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-label="${o.cap}"><span class="ph" style="background-image:url(${src(o.img)})"></span></button>`).join('')}</div>
</div>`;

/**
 * 圖文輪播：左側圖片、右側文字，切換時標題與說明同步更新。
 * 右側的清單本身就是切換鈕，讓「這張圖對應這段文字」一眼看得出來。
 * items: [{ img, t, d }]
 */
export const shw = (items) => `<div class="shw" data-sync>
<div class="shw__media">
<div class="shw__ims" data-sync-g>${items.map((o, i) => `<div class="shw__im${i === 0 ? ' is-on' : ''}"${i === 0 ? '' : ' hidden'}><div class="ph" style="background-image:url(${src(o.img)})"></div></div>`).join('')}</div>
<div class="shw__ctl">
<button class="shw__nav" type="button" data-sync-p aria-label="上一項">${ic.arL}</button>
<span class="shw__i en" data-sync-i>01 / ${two(items.length)}</span>
<button class="shw__nav" type="button" data-sync-n aria-label="下一項">${ic.ar}</button>
</div></div>
<div class="shw__tx">
<div class="shw__ps" data-sync-g>${items.map((o, i) => `<div class="shw__p${i === 0 ? ' is-on' : ''}"${i === 0 ? '' : ' hidden'}><h3>${o.t}</h3><p>${o.d}</p></div>`).join('')}</div>
<div class="shw__tabs" role="tablist">${items.map((o, i) => `<button class="shw__tab" type="button" role="tab" data-sync-b
aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="shw__tn en">${two(i + 1)}</span>${o.t}</button>`).join('')}</div>
</div></div>`;

// 標誌圖檔由 build/logo.mjs 從「assets/前行 logo.png」裁切產生
export const logo = (dark) =>
  `<img class="brand__mark" src="assets/img/logo-mark${dark ? '-w' : ''}.png" alt="" width="52" height="35" aria-hidden="true">`;

const brand = (dark) => `<a class="brand" href="index.html" aria-label="${S.name}">
${logo(dark)}
<span class="brand__tx"><b>前行科技</b><span>${S.en}</span></span></a>`;

export function head(p) {
  return `<!DOCTYPE html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.title}｜${S.name}</title>
<meta name="description" content="${p.desc}">
<meta property="og:title" content="${p.title}｜${S.name}">
<meta property="og:description" content="${p.desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="${p.mt ? '#0A1F2E' : '#173547'}">
<link rel="icon" type="image/png" href="assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/main.css">${p.mt ? '\n<link rel="stylesheet" href="assets/css/modern-theme.css">' : ''}
</head>
<body${p.mt ? ' class="mt"' : ''}>
<div class="load"><div class="load__m">
<img class="load__lg" src="assets/img/logo-mark-w.png" alt="" width="104" height="70">
<div class="load__bar"><i></i></div><div class="load__tx">${S.en}</div></div></div>
<div class="prog"></div>`;
}

export function header(active) {
  const nav = NAV.map(n => {
    const on = n.h === active || (n.sub || []).some(s => s.h === active) ? ' is-active' : '';
    const sub = n.sub ? `<div class="sub">${n.sub.map(s =>
      `<a href="${s.h}">${s.t}<span>${ic.ar}</span></a>`).join('')}</div>` : '';
    return `<div class="nav__i${on}">
<a class="nav__l" href="${n.h}">${n.t}${n.sub ? ic.cv : ''}</a>${sub}</div>`;
  }).join('');

  const mnav = NAV.map((n, i) => n.sub
    ? `<div class="mnav__i" style="--i:${i}"><div class="mnav__t">${n.t}<svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 2l5 4 5-4"/></svg></div>
<div class="mnav__s"><a href="${n.h}">${n.t}總覽</a>${n.sub.map(s => `<a href="${s.h}">${s.t}</a>`).join('')}</div></div>`
    : `<div class="mnav__i" style="--i:${i}"><a class="mnav__t" href="${n.h}">${n.t}</a></div>`).join('');

  return `<header class="hdr"><div class="wrap hdr__in">
${brand(false)}
<nav class="nav">${nav}</nav>
<div class="hdr__cta">
<a class="hdr__tel" href="${S.telHref}">${ic.tel}<span class="en">${S.tel}</span></a>
<a class="btn btn--sm" href="contact.html#inquiry">立即詢價${ic.ar}</a>
<button class="burger" aria-label="選單"><i></i><i></i><i></i></button>
</div></div></header>
<div class="mnav">${mnav}
<div class="mnav__cta"><a class="btn" href="contact.html#inquiry">立即詢價${ic.ar}</a>
<a class="btn btn--ghost" href="${S.telHref}">${ic.tel}${S.tel}</a></div></div>`;
}

export function banner({ title, en, img, crumbs }) {
  const bc = crumbs.map((c, i) => i === crumbs.length - 1
    ? `<span>${c.t}</span>` : `<a href="${c.h}">${c.t}</a><i>／</i>`).join('');
  return `<section class="pbn">
<div class="pbn__im" data-px=".08" style="background-image:url(${src(img)})"></div>
<div class="pbn__grid"></div>
<div class="wrap">
<div class="bread"><a href="index.html">首頁</a><i>／</i>${bc}</div>
<h1>${title}</h1><div class="pbn__en en">${en}</div>
</div></section>`;
}

export function cta(opt = {}) {
  const t = opt.title || '有代工需求？歡迎提供圖面詢價';
  const d = opt.desc || '提供 2D／3D 圖面與材料、數量需求，我們會在 2 個工作天內回覆初步評估。';
  const q = opt.type ? `?type=${opt.type}` : '';
  const act = `<a class="${opt.mt ? 'mt-cta__tel' : 'cta__tel'} en" href="${S.telHref}">${ic.tel}${S.tel}</a>
<a class="btn btn--light" href="contact.html${q}#inquiry" data-mag>立即詢價${ic.ar}</a>`;
  // 現代化主題：改為淺色浮起式面板，與深色 Footer 拉開層次
  if (opt.mt) return `<section class="cta">
<div class="mt-wrap">
<div class="mt-cta__panel rv">
<div class="cta__dec"></div>
<div><h2>${t}</h2><p>${d}</p></div>
<div class="mt-cta__act">${act}</div>
</div></div></section>`;
  return `<section class="cta"><div class="cta__grid"></div><div class="cta__dec"></div>
<div class="wrap">
<div><h2>${t}</h2><p>${d}</p></div>
<div class="cta__act">${act}</div>
</div></section>`;
}

export function footer() {
  const col = (h, items) => `<div><h4>${h}</h4><ul class="ftr__nav">${items.map(i => `<li><a href="${i.h}">${i.t}</a></li>`).join('')}</ul></div>`;
  return `<footer class="ftr"><div class="wrap">
<div class="ftr__top">
<div class="ftr__brand">${brand(true)}
<p>${S.name}專注於精密零組件製造，提供 OEM／ODM 客製化服務，從產品開發、製造加工至品質管理，提供穩定可靠的產品與專業製造服務。</p>
</div>
${col('產品項目', NAV[2].sub.concat([{ t: '產品總覽', h: 'products.html' }]))}
${col('網站地圖', [NAV[1], { t: '材料代工', h: 'services-material.html' }, NAV[4], NAV[5], NAV[6], NAV[7]])}
<div><h4>聯絡資訊</h4><ul class="ftr__ct">
<li>${ic.pin}<span>${S.addr}</span></li>
<li>${ic.tel}<a class="en" href="${S.telHref}">${S.tel}</a></li>
<li>${ic.mail}<a class="en" href="mailto:${S.mail}">${S.mail}</a></li>
<li>${ic.clock}<span>${S.hours}</span></li>
</ul></div>
</div>
<div class="ftr__bt"><span>© ${new Date().getFullYear()} ${S.name}　Advancing Technology. All rights reserved.</span>
<span class="lk"><a href="#">隱私權政策</a><a href="contact.html">聯絡我們</a></span></div>
</div></footer>
<button class="top" aria-label="回到頂端">
<svg class="top__ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24"/></svg>${ic.up}</button>
<script src="assets/js/main.js"></script>
</body></html>`;
}

// 小工具
export const fig = (img, ratio = '4x3', cap = '') =>
  `<div class="figure figure--${ratio} mask"><div class="ph" style="background-image:url(${src(img)})"></div>${cap ? `<div class="figcap">${cap}</div>` : ''}</div>`;

export const head2 = ({ eyebrow, title, desc, center }) =>
  `<div class="sec-head${center ? ' center' : ''}"><div class="eyebrow en">${eyebrow}</div>
<h2 class="sec-title">${title}</h2>${desc ? `<p class="sec-desc">${desc}</p>` : ''}</div>`;
