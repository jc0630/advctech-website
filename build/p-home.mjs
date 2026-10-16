// 首頁：套用 assets/css/modern-theme.css 的現代化版面（.mt 命名空間）
import { writeFileSync } from 'fs';
import { head, header, footer, cta, ic, src, S, flow, deck, ncards, fico } from './layout.mjs';

const slides = [
  ['hero-1', 'PRECISION MOLDING'], ['hero-2', 'PRODUCTION LINE'], ['hero-3', 'FLUOROPOLYMER'],
];

// 區塊標題（現代化主題版）
const mhead = ({ eyebrow, title, desc, mod = '' }) =>
  `<div class="mt-head${mod}"><div class="eyebrow en">${eyebrow}</div>
<h2 class="sec-title">${title}</h2>${desc ? `<p class="mt-desc">${desc}</p>` : ''}</div>`;

const shortcuts = [
  ['大型機台射出', 'products-large.html'],
  ['鐵氟龍射出', 'products-teflon.html'],
  ['特殊材料射出', 'products-special.html'],
];

/* 四大數據：原本壓在 Hero 底部的毛玻璃長條，只有數字與一行標籤。
   獨立成區塊後每筆補一句說明，數字／標題／說明三層各自有字級。 */
const stats = [
  ['<span class="en" data-count="3">0</span><em>大</em>', '核心射出能力',
    '大型機台、鐵氟龍與特殊材料三條產線並行。'],
  ['<span class="en" data-count="1200">0</span><em>T</em>', '最大鎖模噸數',
    '可承接大投影面積與厚肉結構件的成型需求。'],
  ['<span class="en" data-count="15">0</span><em>年+</em>', '製造經驗',
    '累積各類工程塑膠的成型條件與試模數據。'],
  ['ISO<em>9001</em>', '品質管理系統',
    '四階段檢驗，每批次留存量測與成型紀錄。'],
];

const hero = `<section class="hero">
<div class="hero__bg">
${slides.map(([f], i) => `<div class="hero__sl${i === 0 ? ' on' : ''}"><div class="im" style="background-image:url(${src(f)})"></div></div>`).join('')}
</div>
<div class="mt-hero__veil"></div>
<div class="hero__grid"></div><div class="hero__scan"></div>
<div class="hero__dots">${slides.map((_, i) => `<button class="${i === 0 ? 'on' : ''}" aria-label="第 ${i + 1} 張"></button>`).join('')}</div>
<div class="scrolldown"></div>

<div class="mt-wrap mt-hero__in">
<div class="mt-hero__tx">
<div class="hero__tag"><span class="dot"></span>OEM ／ ODM 射出成型製造服務</div>
<h1>${['精準製造，', '驅動未來'].map((t, i) => `<span class="ln" style="--i:${i}"><i>${t}</i></span>`).join('')}</h1>
<p class="mt-hero__sub">${S.sub}核心能力涵蓋大型機台射出、氟樹脂（PFA／FEP）射出與特殊材料射出應用。</p>
<div class="mt-hero__btns">
<a class="btn" href="contact.html#inquiry" data-mag>立即詢價${ic.ar}</a>
<a class="btn btn--light" href="products.html">了解產品項目${ic.ar}</a>
</div>
</div>
<nav class="mt-hero__idx" aria-label="產品分類捷徑">
<span class="mt-hero__idx-t en">Capabilities</span>
${shortcuts.map(([t, h]) => `<a href="${h}">${t}${ic.ar}</a>`).join('\n')}
</nav>
</div>

</section>`;

const nums = `<section class="mt-sec mt-sec--sm" id="numbers">
<div class="mt-wrap">
${mhead({ eyebrow: 'By the Numbers', title: '以數據說明製造條件', desc: '以下為現階段的設備與制度現況，實際可承接範圍以圖面評估結果為準。', mod: ' mt-head--center' })}
<div class="mt-nums rv">
${stats.map(([n, t, d], i) => `<div class="mt-num" style="--i:${i}"><b>${n}</b><strong>${t}</strong><span>${d}</span></div>`).join('\n')}
</div>
</div></section>`;

const about = `<section class="mt-sec" id="about">
<div class="mt-wrap mt-split">
<div class="rv-l">
${mhead({ eyebrow: 'About Advctech', title: '專注代工本業的射出成型製造夥伴' })}
<p class="mt-lead">前行科技以射出成型 OEM／ODM 代工為本業，不經營品牌產品。我們把資源集中在成型技術與品質管理，讓客戶的產品從圖面、試模到量產，都有穩定的製造後盾。</p>
<ul class="mt-ticks">
<li>長期承接客製化代工，製程經驗完整</li>
<li>少量多樣與量產並行，排程具彈性</li>
<li>從試模打樣到出貨的一貫化流程</li>
</ul>
<a class="mt-link" href="about.html"><span class="ul">了解更多</span>${ic.ar}</a>
</div>
<div class="mt-figure rv-r">
<figure class="mt-media mt-media--4x3 mask"><div class="ph" style="background-image:url(${src('about')})"></div></figure>
<span class="mt-figure__spark"></span>
</div>
</div>
</section>`;

const prods = [
  ['大型機台射出', 'Large Tonnage', 'large', '大型鎖模設備與大件成型經驗，適合結構件、箱體與大面積零件。', 'products-large.html'],
  ['鐵氟龍射出', 'Fluoropolymer', 'teflon', '可熔融加工的氟樹脂（PFA、FEP）射出，耐化學、耐高溫、高潔淨。', 'products-teflon.html'],
  ['特殊材料射出', 'Engineering Plastics', 'special', 'PEEK、PPS、PEI 等工程塑膠與改質材料成型，依特性調整製程。', 'products-special.html'],
];
const products = `<section class="mt-sec mt-sec--paper" id="products">
<div class="mt-wrap">
${mhead({ eyebrow: 'Capabilities', title: '三大產品分類', desc: '依材料特性與零件尺寸選擇對應產線，先確認需求可行性，再進入打樣與量產。', mod: ' mt-head--center' })}
<div class="mt-grid mt-g3 swipe" data-stag>
${prods.map(([t, en, img, d, h], i) => `<a class="card" href="${h}">
<div class="mt-card__im"><span class="mt-card__n en">0${i + 1}</span><div class="ph" style="background-image:url(${src(img)})"></div></div>
<div class="mt-card__bd"><span class="mt-card__en en">${en}</span><h3>${t}</h3><p>${d}</p>
<span class="mt-link"><span class="ul">查看分類</span>${ic.ar}</span></div></a>`).join('\n')}
</div>
</div>
</section>`;

const steps = [
  { ico: 'chat', t: '需求諮詢', d: '確認零件用途、使用環境、指定材料與數量，並初步討論交期與合作方式。' },
  { ico: 'draw', t: '圖面評估', d: '依圖面檢討成型可行性，確認分模、澆口與頂出配置，必要時回饋設計調整建議。' },
  { ico: 'mold', t: '模具與試模', d: '模具製作完成後進行試模，量測實際尺寸並修正模具與成型參數。' },
  { ico: 'gear', t: '量產製造', d: '成型參數固定後排入量產，製程中依規範巡檢並記錄關鍵尺寸。' },
  { ico: 'scope', t: '品檢出貨', d: '依檢驗規範查核尺寸與外觀，合格後依客戶指定方式包裝、標示並出貨。' },
];
const service = `<section class="mt-sec" id="service">
<div class="mt-wrap">
${mhead({ eyebrow: 'Services', title: '材料代工服務', desc: '客戶提供圖面與材料需求，前行負責成型製造與品質管理；合作方式可依專案調整為來料加工、OEM 或 ODM。', mod: ' mt-head--center' })}
${flow(steps)}
<div class="rv" style="text-align:center;margin-top:clamp(44px,5vw,64px)"><a class="btn btn--ghost" href="services-material.html">了解合作方式${ic.ar}</a></div>
</div>
</section>`;

const certs = [['shield', 'ISO 9001', '品質管理系統'], ['leaf', 'ISO 14001', '環境管理系統'],
  ['clip', '進料檢驗 IQC', '材料批次管控'], ['box', '出貨檢驗 OQC', '全檢／抽檢紀錄']];
const quality = `<section class="mt-sec mt-sec--dark" id="quality">
<div class="mt-wrap mt-split mt-split--top">
<div class="rv-l mt-sticky">
<div class="mt-head mt-head--flush"><div class="eyebrow en">Quality</div>
<h2 class="sec-title">品質管理</h2>
<p class="mt-desc">IQC → IPQC → FQC → OQC 四階段檢驗，每批次保留量測紀錄。</p>
<a class="mt-link" style="margin-top:24px" href="quality.html"><span class="ul">品質制度說明</span>${ic.ar}</a></div>
</div>
<div class="mt-certs" data-stag>${certs.map(([k, a, b]) => `<div class="mt-cert">${fico(k)}<div><b>${a}</b><span>${b}</span></div></div>`).join('\n')}</div>
</div>
</section>`;

const cases = [
  { en: '半導體設備廠', t: '大型載具結構件', img: 'shot-2', tag: '大型機台', href: 'cases.html',
    d: '依客戶圖面進行模具評估與試模，確認尺寸與外觀條件後轉入量產。' },
  { en: '化工製程設備商', t: 'PFA 管件與內襯零件', img: 'shot-3', tag: '鐵氟龍', href: 'cases.html',
    d: '可熔融氟樹脂成型，耐化性與尺寸條件依客戶使用環境確認後量產。' },
  { en: '精密儀器製造商', t: 'PEEK 耐磨傳動件', img: 'shot-1', tag: '特殊材料', href: 'cases.html',
    d: '高溫工程塑膠成型，關鍵尺寸逐批量測並附檢驗紀錄交付。' },
];
const caseSec = `<section class="mt-sec" id="cases">
<div class="mt-wrap">
<div class="mt-row" style="margin-bottom:var(--mt-head-mb)">
${mhead({ eyebrow: 'Case Studies', title: '實績案例', desc: '案例依客戶保密需求匿名呈現。', mod: ' mt-head--flush' })}
<a class="btn btn--ghost btn--sm" href="cases.html">查看全部${ic.ar}</a>
</div>
${deck(cases, { mt: true, overlay: true, link: '查看案例' })}
</div>
</section>`;

export const NEWS = [
  ['2026-09-18', '公司消息', '新增一台大型射出機，擴充大件成型產能', '新增設備已完成安裝與試車，可承接更大尺寸結構件的成型需求。'],
  ['2026-08-05', '技術專欄', '氟樹脂射出成型：PFA 與 FEP 的製程差異', '從流動性、成型溫度到模具設計重點，說明兩種可熔融氟樹脂的選用考量。'],
  ['2026-06-24', '展覽活動', '參與台北國際塑橡膠工業展，展出代工製程實例', '現場展示大型件與氟樹脂成型樣品，歡迎帶圖面至攤位洽談。'],
  ['2026-05-12', '公司消息', '通過 ISO 9001 年度監督查核', '品質管理系統維持有效運作，持續依標準進行內部稽核與改善。'],
  ['2026-03-30', '技術專欄', '詢價前要準備什麼？一次說清圖面與規格需求', '提供完整資訊可縮短評估時間，本文整理最常需要補充的四項資料。'],
];
const news = `<section class="mt-sec mt-sec--paper" id="news">
<div class="mt-wrap">
<div class="mt-row" style="margin-bottom:var(--mt-head-mb)">
${mhead({ eyebrow: 'News', title: '最新消息', mod: ' mt-head--flush' })}
<a class="btn btn--ghost btn--sm" href="news.html">查看全部${ic.ar}</a>
</div>
${ncards(NEWS.slice(0, 3))}
</div>
</section>`;

writeFileSync('index.html',
  head({
    mt: true,
    full: '前行科技股份有限公司｜Advctech 晶圓載具｜客製化晶舟盒',
    desc: `${S.name}專注於精密零組件製造，提供 OEM／ODM 客製化服務，從產品開發、製造加工至品質管理，致力於提供穩定可靠的產品與專業製造服務。`,
  })
  + header('index.html')
  + '\n<main>\n'
  + [hero, nums, about, products, service, quality, caseSec, news, cta({ mt: true })].join('\n\n')
  + '\n</main>\n'
  + footer());
console.log('index.html');
