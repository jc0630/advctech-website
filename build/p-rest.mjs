import { writeFileSync } from 'fs';
import { head, header, footer, cta, banner, head2, fig, ic, S } from './layout.mjs';
import { NEWS } from './p-home.mjs';

/* ============ 實績案例 ============ */
const CASES = [
  ['large', '大型機台', '半導體設備廠', '大型載具結構件', 'shot-2', '單件投影面積大、需整件成型以避免接合面。'],
  ['teflon', '鐵弗龍', '化工製程設備商', 'PFA 管件與內襯零件', 'shot-3', '長期接觸強酸環境，要求低析出與耐溫穩定。'],
  ['special', '特殊材料', '精密儀器製造商', 'PEEK 耐磨傳動件', 'shot-1', '高速運轉下的耐磨耗與尺寸穩定需求。'],
  ['large', '大型機台', '物流設備商', '週轉箱與托盤類大件', 'shot-5', '需兼顧強度與重量，批量需求穩定。'],
  ['teflon', '鐵弗龍', '分析儀器廠', 'FEP 流體接頭', 'shot-4', '需耐藥品並維持內壁潔淨度。'],
  ['special', '特殊材料', '電子零組件廠', 'PPS 高溫絕緣件', 'shot-2', '須承受迴焊高溫且尺寸不得變形。'],
];
const FT = [['all', '全部案例'], ['large', '大型機台'], ['teflon', '鐵弗龍'], ['special', '特殊材料']];

const caseBody = `<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Case Studies', title: '實際承接的零件類型', desc: '案例依客戶保密需求以產業別匿名呈現，照片已避開客戶識別資訊。', center: true })}
<div class="filters" data-filter-group style="justify-content:center">
${FT.map(([k, t], i) => `<button class="fbtn${i === 0 ? ' on' : ''}" data-f="${k}">${t}</button>`).join('')}</div>
<div class="grid g-3" data-stag>
${CASES.map(([k, tag, ind, t, f, d]) => `<a class="card fitem" data-cat="${k}" href="case-detail.html">
<div class="card__im"><span class="tagp">${tag}</span><div class="ph" style="background-image:url(assets/img/${f}.svg)"></div></div>
<div class="card__bd"><span class="card__en">${ind}</span><h3>${t}</h3><p>${d}</p>
<span class="tlink"><span class="ul">查看案例</span>${ic.ar}</span></div></a>`).join('')}
</div></div></section>`;

writeFileSync('cases.html', head({ title: '實績案例', desc: '前行科技射出代工實績案例：大型機台射出、氟樹脂射出與特殊材料射出的實際零件類型與製程說明。' })
  + header('cases.html')
  + banner({ title: '實績案例', en: 'Case Studies', img: 'cases', crumbs: [{ t: '實績案例' }] })
  + caseBody + cta() + footer());

/* ============ 案例內頁 ============ */
const info = [['產業別', '半導體設備'], ['材料', 'PP（玻纖強化）'], ['製程', '大型機台射出成型'], ['後加工', '去毛邊、尺寸全檢'], ['數量級距', '中量多批次']];
const detailBody = `<section class="sec"><div class="wrap">
<div class="grid" style="grid-template-columns:1.25fr 1fr;gap:56px;align-items:start">
<div class="rv-l">${fig('shot-2', '4x3')}
<div class="wallg rv" style="grid-template-columns:repeat(3,1fr);margin-top:16px">
${['shot-1', 'shot-3', 'shot-4'].map((f, i) => `<div class="it" data-lb="assets/img/${f}.svg" data-cap="製程照片 ${i + 1}"><div class="ph" style="background-image:url(assets/img/${f}.svg)"></div><div class="zi">${ic.zoom}</div></div>`).join('')}
</div></div>
<div class="rv-r" style="position:sticky;top:110px">
<span class="card__en">半導體設備廠</span>
<h2 class="sec-title" style="font-size:28px">大型載具結構件</h2>
<table class="tbl" style="margin-top:24px"><tbody>
${info.map(([k, v]) => `<tr><td style="width:110px;background:var(--gray-bg)"><strong>${k}</strong></td><td>${v}</td></tr>`).join('')}
</tbody></table>
<a class="btn" style="width:100%;margin-top:24px" href="contact.html?type=large#inquiry">類似需求詢價${ic.ar}</a>
</div></div>
<div class="rv" style="max-width:860px;margin:72px auto 0">
${[['需求', '客戶原本以多件組裝的方式製作載具框架，接合處易產生段差，且組裝工時偏高。希望改為整件成型，同時維持結構剛性。'],
  ['做法', '先以圖面檢討成型可行性，調整肋條配置與脫模角，並重新規劃澆口位置以降低翹曲。試模後以實測尺寸修正保壓與冷卻條件，確認變形量落在公差內。'],
  ['成果', '改為整件成型後取消組裝工序，平面度較原設計改善，批次間尺寸差異穩定收斂於公差範圍內。後續以固定參數量產，並保留每批成型條件紀錄。']]
    .map(([t, d]) => `<h3 style="font-size:21px;margin-top:32px">${t}</h3><p>${d}</p>`).join('')}
<div style="display:flex;justify-content:space-between;gap:16px;margin-top:48px;padding-top:28px;border-top:1px solid var(--line)">
<a class="tlink" href="cases.html">${ic.ar.replace('M2 8h11M9 4l4 4-4 4', 'M14 8H3M7 4L3 8l4 4')}<span class="ul">回列表</span></a>
<a class="tlink" href="case-detail.html"><span class="ul">下一則案例</span>${ic.ar}</a></div>
</div></div></section>`;

writeFileSync('case-detail.html', head({ title: '大型載具結構件｜實績案例', desc: '半導體設備廠大型載具結構件射出成型案例：從多件組裝改為整件成型的需求、做法與成果。' })
  + header('cases.html')
  + banner({ title: '大型載具結構件', en: 'Case Study', img: 'shot-2', crumbs: [{ t: '實績案例', h: 'cases.html' }, { t: '案例內頁' }] })
  + detailBody + cta() + footer());

/* ============ 最新消息 ============ */
const NF = [['all', '全部'], ['公司消息', '公司消息'], ['展覽活動', '展覽活動'], ['技術專欄', '技術專欄']];
const newsBody = `<section class="sec"><div class="wrap" style="max-width:1000px">
<div class="filters" data-filter-group>${NF.map(([k, t], i) => `<button class="fbtn${i === 0 ? ' on' : ''}" data-f="${k}">${t}</button>`).join('')}</div>
<div class="nlist" data-stag>
${NEWS.map(([d, c, t, s]) => `<a class="nrow fitem" data-cat="${c}" href="news-detail.html">
<time class="en">${d.replace(/-/g, '.')}</time><span class="ncat">${c}</span>
<div><h3>${t}</h3><p>${s}</p></div>${ic.ar}</a>`).join('')}
</div>
<div style="display:flex;justify-content:center;gap:10px;margin-top:48px">
<button class="fbtn on">1</button><button class="fbtn">2</button><button class="fbtn">下一頁 ›</button></div>
</div></section>`;

writeFileSync('news.html', head({ title: '最新消息', desc: '前行科技最新消息、展覽活動與射出成型技術專欄。' })
  + header('news.html')
  + banner({ title: '最新消息', en: 'News & Updates', img: 'news', crumbs: [{ t: '最新消息' }] })
  + newsBody + cta() + footer());

/* ============ 消息內頁 ============ */
const nd = `<section class="sec"><div class="wrap" style="max-width:800px">
<div class="rv" style="display:flex;gap:14px;align-items:center;margin-bottom:22px">
<time class="en" style="color:var(--muted)">2026.08.05</time><span class="ncat">技術專欄</span></div>
<h1 class="rv" style="font-size:clamp(26px,3.4vw,34px);margin-bottom:32px">氟樹脂射出成型：PFA 與 FEP 的製程差異</h1>
${fig('teflon', '16x9')}
<div class="rv" style="margin-top:40px">
<p>「鐵弗龍」是氟樹脂的通稱，實務上常見的材料包含 PTFE、PFA、FEP、ETFE 等。其中 PTFE 熔融黏度極高，無法以一般射出成型加工，必須採壓製燒結；可用於射出成型的，主要是 PFA 與 FEP。</p>
<h3 style="margin-top:34px">流動性與成型溫度</h3>
<p>FEP 的熔點與加工溫度較 PFA 低，流動性相對好，適合薄件與細部結構；PFA 則在耐溫與機械強度上較具優勢，長期使用溫度更高，常見於需要耐溫又要求潔淨度的流體零件。</p>
<h3 style="margin-top:34px">模具與設備考量</h3>
<p>氟樹脂在高溫下具腐蝕性，料管、螺桿與模具需採耐腐蝕材質；換料時也需要完整的清機程序，避免殘留影響後續批次。前行將氟樹脂產線與一般工程塑膠分開管理，降低交叉污染風險。</p>
<h3 style="margin-top:34px">選用建議</h3>
<p>若零件以耐化學與潔淨度為主要需求，且使用溫度較高，建議優先評估 PFA；若零件偏薄、結構細且對成本較敏感，可評估 FEP。實際選用仍需依使用環境的藥品種類、溫度與機械負載判斷，歡迎提供使用條件由我們協助評估。</p>
</div>
<div style="display:flex;justify-content:space-between;gap:16px;margin-top:56px;padding-top:28px;border-top:1px solid var(--line)">
<a class="tlink" href="news.html"><span class="ul">回列表</span></a>
<a class="tlink" href="news-detail.html"><span class="ul">下一則</span>${ic.ar}</a></div>
</div></section>`;

writeFileSync('news-detail.html', head({ title: '氟樹脂射出成型：PFA 與 FEP 的製程差異', desc: '從流動性、成型溫度到模具設計重點，說明 PFA 與 FEP 兩種可熔融氟樹脂的選用考量，以及 PTFE 無法射出成型的原因。' })
  + header('news.html')
  + banner({ title: '最新消息', en: 'News', img: 'news', crumbs: [{ t: '最新消息', h: 'news.html' }, { t: '內容' }] })
  + nd + cta() + footer());

/* ============ 聯絡我們 ============ */
const cinfo = [[ic.pin, '公司地址', S.addr], [ic.tel, '聯絡電話', S.tel], [ic.mail, '電子信箱', S.mail], [ic.clock, '營業時間', S.hours]];
const sel = (n, label, opts, req) => `<div class="fld"><label for="${n}">${label}${req ? '<span class="req">*</span>' : ''}</label>
<select id="${n}" name="${n}"${req ? ' required' : ''}>${opts.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`;
const txt = (n, label, ph, req, type = 'text') => `<div class="fld"><label for="${n}">${label}${req ? '<span class="req">*</span>' : ''}</label>
<input id="${n}" name="${n}" type="${type}" placeholder="${ph}"${req ? ' required' : ''}></div>`;

const contactBody = `
<section class="sec"><div class="wrap split" style="align-items:start">
<div class="rv-l">${head2({ eyebrow: 'Contact', title: '聯絡資訊' })}
<ul class="cinfo">${cinfo.map(([i, k, v]) => `<li><span class="ico">${i}</span><div><b>${k}</b><p>${v}</p></div></li>`).join('')}</ul>
<p class="sec-desc" style="margin-top:24px">交通方式：國道下交流道後約 10 分鐘車程，廠區備有訪客停車位。來訪前請先來電確認，以便安排接待人員。</p></div>
<div class="rv-r"><div class="map"><div class="ph" style="background-image:url(assets/img/contact.svg)"></div>
<div class="figcap">Google 地圖嵌入位置｜上線時替換為實際地址的 iframe</div></div></div>
</div></section>

<section class="sec sec--gray" id="inquiry"><div class="wrap" style="max-width:960px">
${head2({ eyebrow: 'Inquiry', title: '詢價表單', desc: '請盡量填寫完整資訊，我們會在 2 個工作天內回覆初步評估。', center: true })}
<form class="form rv" data-inquiry novalidate>
${txt('company', '公司名稱', '例：○○股份有限公司', true)}
${txt('name', '聯絡人', '姓名', true)}
${txt('tel', '聯絡電話', '含分機', true, 'tel')}
${txt('email', 'Email', 'name@company.com', true, 'email')}
${sel('industry', '產業別', [['', '請選擇'], ['semi', '半導體／設備'], ['chem', '化工／製程設備'], ['elec', '電子零組件'], ['machine', '機械／工業設備'], ['other', '其他']])}
${sel('need', '需求類型', [['', '請選擇'], ['large', '大型機台射出'], ['teflon', '鐵弗龍（PFA／FEP）射出'], ['special', '特殊材料射出'], ['oem', '材料代工／OEM／ODM'], ['other', '其他或尚未確定']], true)}
${txt('material', '材料', '例：PFA、PEEK，或說明使用環境')}
${txt('qty', '預估數量', '例：試作 50 件、年需求 5,000 件')}
<div class="fld fld--full"><label>圖面上傳</label>
<label class="drop">${ic.file.replace('<svg', '<svg width="34" height="34"')}
<b>點擊選擇檔案，或將檔案拖曳至此</b>
<span>支援 STEP、IGES、DWG、PDF、ZIP，單檔 20MB 以內</span>
<input type="file" name="file" multiple accept=".step,.stp,.igs,.iges,.dwg,.dxf,.pdf,.zip"></label></div>
<div class="fld fld--full"><label for="msg">需求說明</label>
<textarea id="msg" name="msg" placeholder="請說明零件用途、使用環境（溫度／藥品／負載）、關鍵尺寸或外觀要求，以及希望的交期。"></textarea></div>
<div class="formnote">${ic.lock}<span>您提供的圖面與規格資料僅供內部評估與報價使用，不會對外揭露。如需簽署保密協議（NDA），請於需求說明中註明。</span></div>
<div class="fld fld--full"><button class="btn" type="submit" style="width:100%" data-mag>送出詢價${ic.ar}</button></div>
</form>
<p class="sec-desc" style="text-align:center;margin-top:20px;font-size:14px">※ 此表單為前端示範，上線前需串接後端收件程式或表單服務。</p>
</div></section>`;

writeFileSync('contact.html', head({ title: '聯絡我們', desc: '前行科技聯絡資訊與線上詢價表單，提供圖面、材料與數量需求，我們將於 2 個工作天內回覆初步評估。' })
  + header('contact.html')
  + banner({ title: '聯絡我們', en: 'Contact Us', img: 'contact', crumbs: [{ t: '聯絡我們' }] })
  + contactBody + footer());

console.log('cases.html, case-detail.html, news.html, news-detail.html, contact.html');
