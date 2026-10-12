import { writeFileSync } from 'fs';
import { head, header, footer, cta, banner, head2, fig, ic, S } from './layout.mjs';

/* ============ 關於前行科技 ============ */
const values = [
  ['專注本業', '資源集中在射出成型與品質管理，不做超出能力範圍的承諾。'],
  ['如實溝通', '可行與不可行都先說清楚，減少專案中段的來回修正。'],
  ['製程可追溯', '成型參數與檢驗紀錄留存，問題能回溯到批次與條件。'],
  ['彈性配合', '少量多樣與量產並行，排程依專案需求調整。'],
  ['長期合作', '以穩定供貨與一致品質建立長期的代工關係。'],
];

const plant = [['plant-1', '廠區外觀'], ['plant-2', '成型產線'], ['plant-3', '原料與成品倉儲'], ['plant-4', '檢驗區'], ['plant-5', '辦公環境']];

const future = [
  ['航太應用', '持續關注耐高溫、輕量化零件的材料與製程需求，技術投入中。'],
  ['醫療相關', '評估耐滅菌材料（如 PPSU）的成型條件與潔淨度管理，布局中。'],
  ['半導體設備', '延伸氟樹脂與高潔淨度製程經驗，持續與設備端客戶交流需求。'],
];

const aboutBody = `
<section class="sec"><div class="wrap split">
<div class="split__tx rv-l">${head2({ eyebrow: 'Company', title: '以製造服務為本的射出成型專業廠' })}
<p class="lead">${S.name}（Advctech）專注於射出成型製造服務，提供 OEM／ODM 客製化代工。我們不經營品牌產品，而是把資源放在成型技術、設備維護與品質管理上，成為客戶穩定的製造後盾。</p>
<p>公司核心能力涵蓋大型機台射出、氟樹脂（PFA／FEP）射出與特殊材料射出三大方向，服務對象以有射出代工需求的企業採購、研發與工程人員為主。</p>
<a class="ftr__parent" style="border-color:var(--line);color:var(--text);margin-top:10px" href="products.html">查看三大製造能力${ic.ar}</a>
</div>
<div class="split__im rv-r">${fig('plant-1', '4x3', '廠區外觀｜替換實拍照')}<span class="accent"></span></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
<div class="sec-head center"><div class="eyebrow en">Philosophy</div>
<h2 class="sec-title" style="font-size:clamp(28px,4vw,44px);letter-spacing:.14em">品質　專業　效率　誠信</h2>
<p class="sec-desc">四項理念對應到日常的五個做法。</p></div>
<div class="grid g-3" data-stag>${values.map(([t, d], i) => `<div class="ic">
<div class="ic__n en">0${i + 1}</div><div class="ic__ico">${ic.shield}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
<div class="ic" style="display:flex;flex-direction:column;justify-content:center;background:var(--navy)">
<h3 style="color:#fff;font-size:20px">想了解我們怎麼做？</h3>
<p style="color:#AEC2DA;margin-bottom:18px">從品質管理制度看起最直接。</p>
<a class="tlink" style="color:#5E9BD6" href="quality.html"><span class="ul">品質管理</span>${ic.ar}</a></div>
</div></div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Facility', title: '廠區環境', desc: '點擊可放大檢視。', center: true })}
<div class="wallg rv">${plant.map(([f, c]) => `<div class="it" data-lb="assets/img/${f}.svg" data-cap="${c}">
<div class="ph" style="background-image:url(assets/img/${f}.svg)"></div>
<div class="zi">${ic.zoom}</div><div class="cp">${c}</div></div>`).join('')}</div>
</div></section>

<section class="sec sec--navy"><div class="wrap">
${head2({ eyebrow: 'Roadmap', title: '未來發展方向', desc: '以下為持續布局與技術投入中的方向，非現階段已承接之業務。', center: true })}
<div class="grid g-3" data-stag>${future.map(([t, d], i) => `<div class="ic">
<div class="ic__n en">0${i + 1}</div><div class="ic__ico">${ic.file}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>`;

writeFileSync('about.html', head({ title: '關於前行科技', desc: '前行科技專注射出成型代工服務，核心能力涵蓋大型機台射出、氟樹脂射出與特殊材料射出，提供 OEM／ODM 客製化製造。' })
  + header('about.html')
  + banner({ title: '關於前行科技', en: 'About Advctech', img: 'about', crumbs: [{ t: '關於前行科技' }] })
  + aboutBody + cta() + footer());

/* ============ 品質管理 ============ */
const qcFlow = [
  ['IQC 進料檢驗', '材料批號、外觀與規格文件查核，確認與指定材料一致。'],
  ['IPQC 製程檢驗', '首件確認與巡檢，監控成型參數與關鍵尺寸變化。'],
  ['FQC 最終檢驗', '成品尺寸、外觀與功能查核，異常品隔離處理。'],
  ['OQC 出貨檢驗', '依出貨規範抽檢並附檢驗紀錄，確認包裝與標示。'],
];

const devices = [
  ['投影量測儀', '量測外形輪廓與關鍵尺寸，適合薄件與複雜外形。', 'shot-4'],
  ['高度規與卡規', '日常尺寸查核與製程巡檢使用。', 'shot-1'],
  ['硬度與重量檢測', '確認材料狀態與成型充填是否一致。', 'shot-2'],
];

const certs = [['cert-1', 'ISO 9001 品質管理系統'], ['cert-2', 'ISO 14001 環境管理系統'], ['cert-3', '製程稽核紀錄'], ['cert-4', '材料檢驗報告']];

const qBody = `
<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Policy', title: '品質政策與認證', desc: '以可重現的製程與完整紀錄確保批次間品質一致；僅列出已實際取得的認證，申請中項目不列入。', center: true })}
<div class="rv" style="max-width:860px;margin:0 auto 56px;text-align:center;padding:36px;background:var(--gray-bg);border-radius:var(--radius)">
<p style="font-size:19px;color:var(--navy);line-height:1.9;margin:0">「以穩定的製程參數與完整的檢驗紀錄，<br>讓客戶每一批零件都得到相同的品質。」</p></div>
<div class="certgrid" data-stag>${certs.map(([f, n]) => `<div class="certcard" data-lb="assets/img/${f}.svg" data-cap="${n}">
<div class="figure figure--3x4"><div class="ph" style="background-image:url(assets/img/${f}.svg)"></div></div>
<div class="nm">${n}</div></div>`).join('')}</div>
<p class="sec-desc" style="text-align:center;margin-top:24px;font-size:14px">※ 證書圖示為版面示意，上線前請替換為實際證書掃描檔。</p>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'QC Process', title: '品管流程', desc: '四階段檢驗，每階段的檢驗重點與紀錄方式皆已標準化。', center: true })}
<div class="flow flow--4">${qcFlow.map(([t, d], i) => `<div class="fstep">
<div class="fstep__d en">${i + 1}</div><div><h4>${t}</h4><p>${d}</p></div></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Equipment', title: '檢測設備', center: true })}
<div class="grid g-3" data-stag>${devices.map(([t, d, f]) => `<div class="card">
<div class="card__im"><div class="ph" style="background-image:url(assets/img/${f}.svg)"></div></div>
<div class="card__bd"><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div>
</div></section>`;

writeFileSync('quality.html', head({ title: '品質管理', desc: '前行科技品質管理：IQC、IPQC、FQC、OQC 四階段檢驗流程，搭配檢測設備與完整批次紀錄，確保射出成型品質一致。' })
  + header('quality.html')
  + banner({ title: '品質管理', en: 'Quality Management', img: 'quality', crumbs: [{ t: '品質管理' }] })
  + qBody + cta() + footer());

console.log('about.html, quality.html');
