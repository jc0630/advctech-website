import { writeFileSync } from 'fs';
import { head, header, footer, cta, banner, head2, fig, ic, src, S, flow, deck, fico, shw } from './layout.mjs';

/* ============ 關於前行科技 ============
   每則理念各配一個圖示。原本五張卡共用同一個盾牌、只換編號，
   圖示等於沒有作用；這裡各自對應該句話的意思。 */
const values = [
  ['focus', '專注本業', '資源集中在射出成型與品質管理，不做超出能力範圍的承諾。'],
  ['talk', '如實溝通', '可行與不可行都先說清楚，減少專案中段的來回修正。'],
  ['trace', '製程可追溯', '成型參數與檢驗紀錄留存，問題能回溯到批次與條件。'],
  ['flex', '彈性配合', '少量多樣與量產並行，排程依專案需求調整。'],
  ['bond', '長期合作', '以穩定供貨與一致品質建立長期的代工關係。'],
];

const plant = [['plant-1', '廠區外觀'], ['plant-2', '成型產線'], ['plant-3', '原料與成品倉儲'], ['plant-4', '檢驗區'], ['plant-5', '辦公環境']];

const future = [
  { img: 'hero-3', t: '航太應用', d: '持續關注耐高溫、輕量化零件的材料與製程需求，技術投入中。' },
  { img: 'plant-4', t: '醫療相關', d: '評估耐滅菌材料（如 PPSU）的成型條件與潔淨度管理，布局中。' },
  { img: 'special', t: '半導體設備', d: '延伸氟樹脂與高潔淨度製程經驗，持續與設備端客戶交流需求。' },
];

const aboutBody = `
<section class="sec"><div class="wrap split">
<div class="split__tx rv-l">${head2({ eyebrow: 'Company', title: '以製造服務為本的射出成型專業廠' })}
<p class="lead">${S.name}（Advctech）專注於射出成型製造服務，提供 OEM／ODM 客製化代工。我們不經營品牌產品，而是把資源放在成型技術、設備維護與品質管理上，成為客戶穩定的製造後盾。</p>
<p>公司核心能力涵蓋大型機台射出、氟樹脂（PFA／FEP）射出與特殊材料射出三大方向，服務對象以有射出代工需求的企業採購、研發與工程人員為主。</p>
<a class="btn" style="margin-top:14px" href="products.html">查看三大產品分類${ic.ar}</a>
</div>
<div class="split__im rv-r">${fig('plant-1', '4x3', '廠區外觀｜替換實拍照')}<span class="accent"></span></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
<div class="sec-head center"><div class="eyebrow en">Philosophy</div>
<h2 class="sec-title" style="font-size:clamp(28px,4vw,44px);letter-spacing:.14em">品質　專業　效率　誠信</h2>
<p class="sec-desc">四項理念對應到日常的五個做法。</p></div>
<div class="grid g-3 duo" data-stag>${values.map(([k, t, d], i) => `<div class="ic">
<div class="ic__n en">0${i + 1}</div><div class="ic__ico">${fico(k)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
<div class="ic" style="display:flex;flex-direction:column;justify-content:center;background:var(--navy)">
<h3 style="color:#fff;font-size:20px">想了解我們怎麼做？</h3>
<p style="color:#A9BCC6;margin-bottom:18px">從品質管理制度看起最直接。</p>
<a class="tlink" style="color:#68A6CE" href="quality.html"><span class="ul">品質管理</span>${ic.ar}</a></div>
</div></div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Facility', title: '廠區環境', desc: '點擊可放大檢視。', center: true })}
<div class="wallg rv">${plant.map(([f, c]) => `<div class="it" data-lb="${src(f)}" data-cap="${c}">
<div class="ph" style="background-image:url(${src(f)})"></div>
<div class="zi">${ic.zoom}</div><div class="cp">${c}</div></div>`).join('')}</div>
</div></section>

<section class="sec sec--navy"><div class="wrap">
${head2({ eyebrow: 'Roadmap', title: '未來發展方向', desc: '以下為持續布局與技術投入中的方向，非現階段已承接之業務。點選右側項目可切換說明。', center: true })}
${shw(future)}
</div></section>`;

writeFileSync('about.html', head({ title: '關於前行科技', desc: '前行科技專注射出成型代工服務，核心能力涵蓋大型機台射出、氟樹脂射出與特殊材料射出，提供 OEM／ODM 客製化製造。' })
  + header('about.html')
  + banner({ title: '關於前行科技', en: 'About Advctech', img: 'about', crumbs: [{ t: '關於前行科技' }] })
  + aboutBody + cta() + footer());

/* ============ 品質管理 ============ */
const qcFlow = [
  { ico: 'clip', t: 'IQC 進料檢驗', d: '材料批號、外觀與規格文件查核，確認與指定材料一致；每批進料留存檢驗紀錄，批號可回溯至對應的成型批次。' },
  { ico: 'gear', t: 'IPQC 製程檢驗', d: '首件確認與巡檢，監控成型參數與關鍵尺寸變化；參數異動與巡檢結果逐筆記錄，發現偏移即停機檢討。' },
  { ico: 'scope', t: 'FQC 最終檢驗', d: '成品尺寸、外觀與功能查核；檢驗項目依圖面標註的關鍵尺寸設定，異常品另區存放避免混料。' },
  { ico: 'box', t: 'OQC 出貨檢驗', d: '依出貨規範抽檢並確認包裝與標示；出貨前再次核對品名、數量與批號，隨貨附上檢驗紀錄。' },
];

const devices = [
  { t: '投影量測儀', img: 'shot-4', d: '量測外形輪廓與關鍵尺寸，適合薄件與複雜外形。' },
  { t: '高度規與卡規', img: 'shot-1', d: '日常尺寸查核與製程巡檢使用。' },
  { t: '硬度與重量檢測', img: 'shot-2', d: '確認材料狀態與成型充填是否一致。' },
];

const certs = [['cert-1', 'ISO 9001 品質管理系統'], ['cert-2', 'ISO 14001 環境管理系統'], ['cert-3', '製程稽核紀錄'], ['cert-4', '材料檢驗報告']];

const qBody = `
<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Policy', title: '品質政策與認證', desc: '以可重現的製程與完整紀錄確保批次間品質一致；僅列出已實際取得的認證，申請中項目不列入。', center: true })}
<div class="rv" style="max-width:860px;margin:0 auto 56px;text-align:center;padding:36px;background:var(--gray-bg);border-radius:var(--radius)">
<p style="font-size:19px;color:var(--navy);line-height:1.9;margin:0">「以穩定的製程參數與完整的檢驗紀錄，<br>讓客戶每一批零件都得到相同的品質。」</p></div>
<div class="certgrid swipe" data-stag>${certs.map(([f, n]) => `<div class="certcard" data-lb="${src(f)}" data-cap="${n}">
<div class="figure figure--3x4"><div class="ph" style="background-image:url(${src(f)})"></div></div>
<div class="nm">${n}</div></div>`).join('')}</div>
<p class="sec-desc" style="text-align:center;margin-top:24px;font-size:14px">※ 目前四格使用的是證書樣版圖（assets/img/證書.jpg），上線前請替換為各項實際證書掃描檔。</p>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'QC Process', title: '品管流程', desc: '四階段檢驗，每階段的檢驗重點與紀錄方式皆已標準化。', center: true })}
${flow(qcFlow)}
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Equipment', title: '檢測設備', center: true })}
${deck(devices, { overlay: true })}
</div></section>`;

writeFileSync('quality.html', head({ title: '品質管理', desc: '前行科技品質管理：IQC、IPQC、FQC、OQC 四階段檢驗流程，搭配檢測設備與完整批次紀錄，確保射出成型品質一致。' })
  + header('quality.html')
  + banner({ title: '品質管理', en: 'Quality Management', img: 'quality', crumbs: [{ t: '品質管理' }] })
  + qBody + cta() + footer());

console.log('about.html, quality.html');
