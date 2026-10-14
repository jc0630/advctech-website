import { writeFileSync } from 'fs';
import { head, header, footer, cta, banner, head2, fig, ic, flow, fico } from './layout.mjs';

const modes = [
  ['來料加工', 'Toll Processing', '客戶提供材料與圖面', '前行負責成型、檢驗與包裝', ['材料由客戶指定並供應', '製程參數由前行確認', '依圖面進行尺寸檢驗']],
  ['OEM 代工', 'OEM', '客戶提供圖面與規格', '前行負責材料採購與製造', ['依圖面製造，規格由客戶定義', '可協助材料選用建議', '模具可由客戶提供或委託開發']],
  ['ODM 開發', 'ODM', '客戶提供功能與使用需求', '前行協助設計調整與製造', ['協助成型性檢討與結構調整', '模具開發與試模驗證', '量產後維持製程參數一致']],
];

const items = [
  ['mold', '模具開發協助', '檢討澆口、脫模與冷卻配置，模具可委外開發或由客戶提供。'],
  ['scope', '試模打樣', '小批試模驗證尺寸與外觀，確認後再進入量產。'],
  ['gear', '量產製造', '製程參數固定後穩定生產，保留批次紀錄。'],
  ['tool', '二次加工', '去毛邊、鑽孔、組裝等後加工依需求安排。'],
  ['clip', '品質檢驗', '依檢驗規範進行尺寸與外觀查核並出具紀錄。'],
  ['box', '包裝出貨', '依客戶指定包裝方式與標示出貨。'],
];

const coop = [
  { ico: 'chat', t: '需求諮詢', meta: '參考時程 1–2 天', d: '了解零件用途、使用環境與指定材料，確認數量與交期，並初步討論合作方式。' },
  { ico: 'draw', t: '圖面評估', meta: '參考時程 2–5 天', d: '依圖面檢討成型可行性與模具方案，確認分模、澆口與頂出配置，必要時回饋設計調整建議。' },
  { ico: 'tag', t: '報價確認', meta: '參考時程 2–3 天', d: '模具費用與單件價格分開列示，數量級距與交期一併確認。' },
  { ico: 'mold', t: '開模試模', meta: '依模具複雜度', d: '模具製作完成後試模，量測實際尺寸並修正模具與成型參數，直到符合圖面要求。' },
  { ico: 'box', t: '量產出貨', meta: '依訂單數量', d: '參數固定後依排程量產，製程巡檢與出貨檢驗完成後，依客戶指定方式包裝交付。' },
];

const adv = [
  '長期承接客製化代工，從圖面評估到量產的經驗完整',
  '少量多樣與量產並行，排程安排具彈性',
  '氟樹脂與高溫工程塑膠的成型經驗',
  '每批次保留成型條件與檢驗紀錄，便於追溯',
];

const chk = [
  ['2D／3D 圖面', 'STEP、IGES、DWG 或 PDF 皆可；含公差標註更佳'],
  ['材料需求', '指定材料或說明使用環境（溫度、藥品、負載）'],
  ['數量與交期', '試作量、首批量與年度預估量'],
  ['規格要求', '外觀等級、關鍵尺寸、表面處理或後加工需求'],
];

const faqs = [
  ['最低訂購量如何計算？', '依零件尺寸、材料與模具條件而異。小型件通常以單批次經濟量計算，大型件可依排程另行評估。建議提供圖面與預估年用量，我們會一併回覆建議批量。'],
  ['打樣需要多久時間？', '若使用現有模具，試作品約 3–7 個工作天；需新開模具時，時間以模具製作進度為準，開模前會先提供時程表。'],
  ['量產交期大約多久？', '製程參數確認後，一般訂單約 2–4 週。急單可先告知需求日期，我們依產線狀況評估是否可配合。'],
  ['可以簽保密協議（NDA）嗎？', '可以。圖面與規格資料僅供內部評估與製造使用，不對外揭露；網站與行銷素材若需使用相關照片，皆會事先取得同意或進行去識別處理。'],
  ['PTFE 可以射出成型嗎？', 'PTFE 熔融黏度極高，無法以一般射出成型加工，須採壓製燒結。若需求為耐化學、耐高溫的射出件，建議改以 PFA 或 FEP 評估。'],
];

const body = `
<section class="sec"><div class="wrap split">
<div class="split__tx rv-l">${head2({ eyebrow: 'Service', title: '材料代工服務說明' })}
<p class="lead">材料代工是指客戶提供材料或指定材料規格，由前行負責射出成型、檢驗與包裝的製造服務。服務範圍從圖面評估、模具協助、試模打樣到量產與出貨，客戶可依專案需求選擇合作深度。</p>
<p>我們不販售標準品，所有零件皆依客戶圖面製造。若材料為客戶指定但不便自行供應，也可由前行代為採購。</p>
<ul class="ticks" style="margin-top:22px"><li>客戶保有產品設計與規格決定權</li><li>製程參數與檢驗紀錄完整保留</li><li>可配合客戶端稽核與文件需求</li></ul></div>
<div class="split__im rv-r">${fig('oem', '4x3')}<span class="accent"></span></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Models', title: '三種合作模式', desc: '依客戶提供的資源與需求深度選擇，分工範圍可於專案中調整。', center: true })}
<div class="grid g-3" data-stag>${modes.map(([t, en, a, b, li], i) => `<div class="ic">
<div class="ic__n en">0${i + 1}</div><span class="card__en">${en}</span><h3>${t}</h3>
<div style="margin:16px 0;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
<p style="margin:0 0 8px"><strong style="color:var(--navy)">客戶提供：</strong>${a}</p>
<p style="margin:0"><strong style="color:var(--navy)">前行負責：</strong>${b}</p></div>
<ul class="ticks">${li.map(x => `<li style="font-size:14.5px">${x}</li>`).join('')}</ul></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Scope', title: '服務項目', desc: '以下為目前實際提供的項目，特殊需求可另行討論。', center: true })}
<div class="grid g-3" data-stag>${items.map(([k, t, d]) => `<div class="ic">
<div class="ic__ico">${fico(k)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Process', title: '合作流程', desc: '天數為一般情況的參考值，實際時程依專案複雜度調整。', center: true })}
${flow(coop)}
</div></section>

<section class="sec"><div class="wrap split split--rev">
<div class="split__im rv-l">${fig('plant-2', '4x3', '成型現場｜替換實拍照')}</div>
<div class="split__tx rv-r">${head2({ eyebrow: 'Advantages', title: '合作優勢' })}
<ul class="ticks">${adv.map(a => `<li>${a}</li>`).join('')}</ul>
<a class="tlink" style="margin-top:22px" href="quality.html"><span class="ul">查看品質管理制度</span>${ic.ar}</a></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Checklist', title: '詢價需準備的資料', desc: '資料越完整，評估與報價越快；缺少部分資料仍可先行諮詢。' })}
<ul class="chk" data-stag>${chk.map(([t, d]) => `<li><span class="bx"></span><div><b>${t}</b><span>${d}</span></div></li>`).join('')}</ul>
<div style="margin-top:36px"><a class="btn" href="contact.html#inquiry" data-mag>提供圖面詢價${ic.ar}</a></div>
</div></section>

<section class="sec"><div class="wrap" style="max-width:960px">
${head2({ eyebrow: 'FAQ', title: '常見問題', center: true })}
<div class="faq rv">${faqs.map(([q, a]) => `<div class="fq">
<button class="fq__q">${q}<span class="fq__ic"></span></button>
<div class="fq__a"><div>${a}</div></div></div>`).join('')}</div>
</div></section>`;

writeFileSync('services-material.html',
  head({ title: '材料代工', desc: '前行科技材料代工服務：來料加工、OEM、ODM 三種合作模式，從圖面評估、試模打樣到量產出貨的一貫化射出成型代工。' })
  + header('services-material.html')
  + banner({ title: '材料代工', en: 'Material Processing Service', img: 'oem', crumbs: [{ t: '專業服務', h: 'services-material.html' }, { t: '材料代工' }] })
  + body + cta({ title: '準備好圖面了嗎？填寫需求後我們會回覆初步評估', desc: '圖面可於送出表單後以 Email 補寄，支援 STEP、IGES、DWG、PDF 等格式，資料僅供內部評估使用。' }) + footer());
console.log('services-material.html');
