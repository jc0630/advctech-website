import { writeFileSync } from 'fs';
import { head, header, footer, cta, head2, fig, ic, S } from './layout.mjs';

const slides = [
  ['hero-1', 'PRECISION MOLDING'], ['hero-2', 'PRODUCTION LINE'], ['hero-3', 'FLUOROPOLYMER'],
];

const hero = `<section class="hero">
<div class="hero__bg">
${slides.map(([f], i) => `<div class="hero__sl${i === 0 ? ' on' : ''}"><div class="im" style="background-image:url(assets/img/${f}.svg)"></div></div>`).join('')}
</div>
<div class="hero__grid"></div><div class="hero__scan"></div>
<div class="hero__dots">${slides.map((_, i) => `<button class="${i === 0 ? 'on' : ''}" aria-label="第 ${i + 1} 張"></button>`).join('')}</div>
<div class="scrolldown"></div>
<div class="wrap hero__in">
<div class="hero__tag"><span class="dot"></span>OEM ／ ODM 射出成型製造服務</div>
<h1>${['精準製造，', '驅動未來'].map((t, i) => `<span class="ln" style="--i:${i}"><i>${t}</i></span>`).join('')}</h1>
<p class="hero__sub">${S.sub}核心能力涵蓋大型機台射出、氟樹脂（PFA／FEP）射出與特殊材料射出應用。</p>
<div class="hero__btns">
<a class="btn" href="contact.html#inquiry" data-mag>立即詢價${ic.ar}</a>
<a class="btn btn--light" href="products.html">了解製造能力${ic.ar}</a>
</div>
</div>
<div class="hero__bar"><div class="wrap">
<div class="hstat"><b><span class="stat-num" data-count="3" style="display:inline">3</span><em>大</em></b><span>核心射出能力</span></div>
<div class="hstat"><b><span data-count="1200">0</span><em>T</em></b><span>最大鎖模噸數</span></div>
<div class="hstat"><b><span data-count="15">0</span><em>+</em></b><span>年製造經驗</span></div>
<div class="hstat"><b>ISO<em> 9001</em></b><span>品質管理系統</span></div>
</div></div>
</section>`;

const about = `<section class="sec" id="about">
<div class="wrap split">
<div class="split__tx rv-l">
${head2({ eyebrow: 'About Advctech', title: '專注代工本業的射出成型製造夥伴' })}
<p class="lead">前行科技以射出成型 OEM／ODM 代工為本業，不經營品牌產品。我們把資源集中在成型技術與品質管理，讓客戶的產品從圖面、試模到量產，都有穩定的製造後盾。</p>
<ul class="ticks" style="margin:26px 0 32px">
<li>長期承接客製化代工，製程經驗完整</li>
<li>少量多樣與量產並行，排程具彈性</li>
<li>從試模打樣到出貨的一貫化流程</li>
</ul>
<a class="tlink" href="about.html"><span class="ul">了解更多</span>${ic.ar}</a>
</div>
<div class="split__im rv-r">${fig('about', '4x3')}<span class="accent"></span></div>
</div></section>`;

const prods = [
  ['大型機台射出', 'Large Tonnage', 'large', '大型鎖模設備與大件成型經驗，適合結構件、箱體與大面積零件。', 'products-large.html'],
  ['鐵弗龍射出', 'Fluoropolymer', 'teflon', '可熔融加工的氟樹脂（PFA、FEP）射出，耐化學、耐高溫、高潔淨。', 'products-teflon.html'],
  ['特殊材料射出', 'Engineering Plastics', 'special', 'PEEK、PPS、PEI 等工程塑膠與改質材料成型，依特性調整製程。', 'products-special.html'],
];
const products = `<section class="sec sec--gray" id="products">
<div class="wrap">
${head2({ eyebrow: 'Capabilities', title: '三大射出能力', desc: '依材料特性與零件尺寸選擇對應產線，先確認需求可行性，再進入打樣與量產。', center: true })}
<div class="grid g-3" data-stag>
${prods.map(([t, en, img, d, h]) => `<a class="card" href="${h}">
<div class="card__im"><div class="ph" style="background-image:url(assets/img/${img}.svg)"></div></div>
<div class="card__bd"><span class="card__en">${en}</span><h3>${t}</h3><p>${d}</p>
<span class="tlink"><span class="ul">查看能力</span>${ic.ar}</span></div></a>`).join('')}
</div></div></section>`;

const steps = [
  ['需求諮詢', '確認用途、材料與數量'], ['圖面評估', '可成型性與模具方案'],
  ['模具與試模', '開模、試модель修正'], ['量產製造', '製程參數固定後生產'], ['品檢出貨', '檢驗合格後包裝交付'],
].map(([a, b]) => [a, b.replace('試модель', '試模')]);

const service = `<section class="sec" id="service">
<div class="wrap">
${head2({ eyebrow: 'Services', title: '材料代工服務', desc: '客戶提供圖面與材料需求，前行負責成型製造與品質管理；合作方式可依專案調整為來料加工、OEM 或 ODM。', center: true })}
<div class="flow flow--5">
${steps.map(([t, d], i) => `<div class="fstep"><div class="fstep__d en">${i + 1}</div>
<div><h4>${t}</h4><p>${d}</p></div></div>`).join('')}
</div>
<div style="text-align:center;margin-top:52px"><a class="btn btn--ghost" href="services-material.html">了解合作方式${ic.ar}</a></div>
</div></section>`;

const certs = [['ISO 9001', '品質管理系統'], ['ISO 14001', '環境管理系統'], ['進料檢驗 IQC', '材料批次管控'], ['出貨檢驗 OQC', '全檢／抽檢紀錄']];
const quality = `<section class="sec sec--navy sec--tight" id="quality">
<div class="wrap certbar">
<div class="rv-l"><div class="eyebrow en">Quality</div>
<h2 class="sec-title" style="margin-bottom:12px">品質管理</h2>
<p class="sec-desc">IQC → IPQC → FQC → OQC 四階段檢驗，每批次保留量測紀錄。</p>
<a class="tlink" style="color:#5E9BD6;margin-top:18px" href="quality.html"><span class="ul">品質制度說明</span>${ic.ar}</a></div>
<div class="certs" data-stag>${certs.map(([a, b]) => `<div class="cert">${ic.shield}<div><b>${a}</b><span>${b}</span></div></div>`).join('')}</div>
</div></section>`;

const cases = [
  ['半導體設備廠', '大型載具結構件', 'shot-2', '大型機台'],
  ['化工製程設備商', 'PFA 管件與內襯零件', 'shot-3', '鐵弗龍'],
  ['精密儀器製造商', 'PEEK 耐磨傳動件', 'shot-1', '特殊材料'],
];
const caseSec = `<section class="sec" id="cases">
<div class="wrap">
<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap">
${head2({ eyebrow: 'Case Studies', title: '實績案例', desc: '案例依客戶保密需求匿名呈現。' })}
<a class="btn btn--ghost btn--sm" href="cases.html" style="margin-bottom:56px">查看全部${ic.ar}</a>
</div>
<div class="grid g-3" data-stag>
${cases.map(([ind, t, img, tag]) => `<a class="card" href="cases.html">
<div class="card__im"><span class="tagp">${tag}</span><div class="ph" style="background-image:url(assets/img/${img}.svg)"></div></div>
<div class="card__bd"><span class="card__en">${ind}</span><h3>${t}</h3>
<p>依客戶圖面進行模具評估與試模，確認尺寸與外觀條件後轉入量產。</p></div></a>`).join('')}
</div></div></section>`;

export const NEWS = [
  ['2026-09-18', '公司消息', '新增一台大型射出機，擴充大件成型產能', '新增設備已完成安裝與試車，可承接更大尺寸結構件的成型需求。'],
  ['2026-08-05', '技術專欄', '氟樹脂射出成型：PFA 與 FEP 的製程差異', '從流動性、成型溫度到模具設計重點，說明兩種可熔融氟樹脂的選用考量。'],
  ['2026-06-24', '展覽活動', '參與台北國際塑橡膠工業展，展出代工製程實例', '現場展示大型件與氟樹脂成型樣品，歡迎帶圖面至攤位洽談。'],
  ['2026-05-12', '公司消息', '通過 ISO 9001 年度監督查核', '品質管理系統維持有效運作，持續依標準進行內部稽核與改善。'],
  ['2026-03-30', '技術專欄', '詢價前要準備什麼？一次說清圖面與規格需求', '提供完整資訊可縮短評估時間，本文整理最常需要補充的四項資料。'],
];
const news = `<section class="sec sec--gray" id="news">
<div class="wrap">
<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap">
${head2({ eyebrow: 'News', title: '最新消息' })}
<a class="btn btn--ghost btn--sm" href="news.html" style="margin-bottom:56px">查看全部${ic.ar}</a>
</div>
<div class="nlist" data-stag>
${NEWS.slice(0, 3).map(([d, c, t, s]) => `<a class="nrow" href="news-detail.html">
<time class="en">${d.replace(/-/g, '.')}</time><span class="ncat">${c}</span>
<div><h3>${t}</h3><p>${s}</p></div>${ic.ar}</a>`).join('')}
</div></div></section>`;

writeFileSync('index.html',
  head({ title: '大型射出｜氟樹脂射出｜特殊材料射出代工', desc: `${S.name}專注於精密零組件製造，提供 OEM／ODM 客製化服務，從產品開發、製造加工至品質管理，致力於提供穩定可靠的產品與專業製造服務。` })
  + header('index.html') + hero + about + products + service + quality + caseSec + news + cta() + footer());
console.log('index.html');
