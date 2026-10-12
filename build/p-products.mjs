import { writeFileSync } from 'fs';
import { head, header, footer, cta, banner, head2, fig, ic } from './layout.mjs';

/* ---------- 三大能力資料 ---------- */
export const CAPS = [
  {
    id: 'large', file: 'products-large.html', t: '大型機台射出', en: 'Large Tonnage Injection',
    img: 'large', type: 'large',
    desc: '大型鎖模設備與大件成型經驗，適合結構件、箱體與大面積零件。',
    badge: ['1200T', '最大鎖模噸數'],
    intro: '大型機台射出以高鎖模噸數設備承接大尺寸、厚肉或投影面積大的零件。這類零件在成型時容易出現翹曲、縮水與充填不足，需要在模具流道配置、保壓曲線與冷卻時間上逐步調整。前行以實際試模數據固定製程參數，再轉入量產，確保批次間尺寸穩定。',
    feats: [
      ['大投影面積成型', '適合箱體、面板、承載結構等大面積零件，降低分件與組裝成本。'],
      ['厚肉件製程控制', '以保壓與冷卻條件抑制縮水與內應力，維持尺寸精度。'],
      ['模具評估協助', '於開模前檢討澆口位置、脫模角與頂出方式，減少後續修模。'],
      ['量產排程彈性', '可依專案安排專機生產，配合交期調整產線。'],
    ],
    equip: ['大型臥式射出成型機，涵蓋中大噸數區間', '搭配吊掛與模具搬運設備，縮短換模時間', '模溫機與乾燥設備依材料需求配置'],
    equipNote: '設備清單與可成型尺寸範圍，歡迎於詢價時索取。',
    mats: [['PP', '耐化學、成本低'], ['PE', '韌性佳、耐衝擊'], ['ABS', '尺寸穩定、易加工'], ['PC', '高透明、耐衝擊'], ['PA', '耐磨、機械強度高'], ['玻纖強化料', '剛性與尺寸穩定性提升']],
    apps: [['設備機構件', '機台外殼、承載座與結構支架'], ['物流與載具', '週轉箱、托盤類大型件'], ['工業零組件', '需整件成型的大面積零件']],
  },
  {
    id: 'teflon', file: 'products-teflon.html', t: '鐵弗龍射出', en: 'Fluoropolymer Injection',
    img: 'teflon', type: 'teflon',
    desc: '可熔融加工的氟樹脂（PFA、FEP）射出，耐化學、耐高溫、高潔淨。',
    badge: ['260°C', 'PFA 連續使用溫度'],
    intro: '一般所稱的「鐵弗龍」為氟樹脂的通稱。其中 PTFE 熔融黏度極高，無法以一般射出成型加工，須採壓製燒結；可射出成型的為 PFA、FEP 等可熔融加工的氟樹脂。前行以專用料管與模具配置進行氟樹脂成型，並在換料與清機流程上管控，避免交叉污染。',
    feats: [
      ['耐化學腐蝕', '可接觸強酸、強鹼與有機溶劑，適用化工與製程設備。'],
      ['耐高溫穩定', 'PFA 可長期於高溫環境使用，材質不易劣化。'],
      ['高潔淨低析出', '表面不沾黏、析出量低，適合高潔淨度製程環境。'],
      ['專用製程管控', '氟樹脂與一般料分開管理，換料與清機有標準程序。'],
    ],
    equip: ['氟樹脂專用料管與螺桿配置', '高溫模溫控制設備', '換料清機標準作業，避免材料交叉污染'],
    equipNote: 'PTFE 無法熔融射出，若需求為 PTFE 件，建議改以壓製燒結加工評估。',
    mats: [['PFA', '耐高溫、耐化學，透明度佳'], ['FEP', '加工溫度較低，電氣性質優異'], ['ETFE', '機械強度較高、耐輻射'], ['PVDF', '剛性佳、耐磨耗'], ['PTFE', '無法熔融射出，須壓製燒結']],
    apps: [['化工製程設備', '管件、閥件、襯裡零件'], ['半導體相關設備', '高潔淨度流體件'], ['實驗與分析器材', '耐藥品容器與配件']],
  },
  {
    id: 'special', file: 'products-special.html', t: '特殊材料射出', en: 'Engineering Plastics Injection',
    img: 'special', type: 'special',
    desc: 'PEEK、PPS、PEI 等工程塑膠與改質材料成型，依特性調整製程。',
    badge: ['300°C+', '高溫料成型能力'],
    intro: '特殊材料射出處理的是高溫工程塑膠與改質材料。這類材料的成型溫度高、流動窗口窄，對乾燥條件、模溫與射速都較敏感。前行依材料供應商的建議條件為基準，透過試模收斂參數，並記錄每批材料的成型條件供後續追溯。',
    feats: [
      ['高溫工程塑膠成型', 'PEEK、PPS、PEI 等高熔點材料的成型經驗。'],
      ['材料乾燥管控', '依材料規格進行除濕乾燥，避免水解與銀紋。'],
      ['改質料加工', '玻纖、碳纖與導電填充料的成型與磨耗對策。'],
      ['參數可追溯', '每批次記錄成型條件，便於後續重現與檢討。'],
    ],
    equip: ['高溫料專用螺桿與加熱配置', '除濕乾燥機，依材料設定露點與時間', '高溫模溫機，維持模面溫度穩定'],
    equipNote: '新材料導入前會先進行小批試模，確認成型窗口後再報價。',
    mats: [['PEEK', '耐高溫、耐磨、機械強度高'], ['PPS', '尺寸穩定、耐化學'], ['PEI', '耐熱、阻燃、尺寸穩定'], ['PSU／PPSU', '耐蒸氣滅菌、韌性佳'], ['LCP', '流動性佳、適合薄件'], ['GF／CF 強化料', '剛性與耐磨耗提升']],
    apps: [['精密機構件', '耐磨、耐熱的傳動與定位件'], ['電子相關零件', '需耐焊接高溫與尺寸穩定之件'], ['工業設備零件', '長時間高溫運轉環境使用']],
  },
];

const photos = ['shot-1', 'shot-2', 'shot-3', 'shot-4', 'shot-5'];

/* ---------- 子頁共用版型 ---------- */
function sub(c) {
  const others = CAPS.filter(x => x.id !== c.id);
  const body = `
<section class="sec"><div class="wrap split">
<div class="split__tx rv-l">${head2({ eyebrow: 'Overview', title: '能力簡介' })}
<p class="lead">${c.intro}</p>
<a class="btn btn--ghost" style="margin-top:14px" href="contact.html?type=${c.type}#inquiry">就此能力詢價${ic.ar}</a></div>
<div class="split__im rv-r">${fig(c.img, '4x3')}<span class="accent"></span></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Features', title: '特色重點', center: true })}
<div class="grid g-4" data-stag>${c.feats.map(([t, d], i) => `<div class="ic">
<div class="ic__n en">0${i + 1}</div><div class="ic__ico">${ic.shield}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap split split--rev">
<div class="split__im rv-l">${fig('oem', '4x3', '生產現場｜替換實拍照')}</div>
<div class="split__tx rv-r">${head2({ eyebrow: 'Equipment', title: '主要設備' })}
<ul class="ticks">${c.equip.map(e => `<li>${e}</li>`).join('')}</ul>
<p class="sec-desc" style="margin-top:22px">${c.equipNote}</p></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Materials', title: '可加工材料', desc: '以下為常用材料，其他材料可提供規格書評估。' })}
<div class="tbl-wrap rv"><table class="tbl"><thead><tr><th style="width:200px">材料</th><th>特性與適用說明</th></tr></thead>
<tbody>${c.mats.map(([m, d]) => `<tr><td><strong class="en">${m}</strong></td><td>${d}</td></tr>`).join('')}</tbody></table></div>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Applications', title: '應用領域', desc: '以下為目前實際服務的產業與零件類型。', center: true })}
<div class="grid g-3" data-stag>${c.apps.map(([t, d]) => `<div class="ic">
<div class="ic__ico">${ic.file}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Gallery', title: '代表照片', desc: '點擊可放大檢視。', center: true })}
<div class="wallg rv">${photos.map((p, i) => `<div class="it" data-lb="assets/img/${p}.svg" data-cap="${c.t}｜製程照片 ${i + 1}">
<div class="ph" style="background-image:url(assets/img/${p}.svg)"></div>
<div class="zi">${ic.zoom}</div><div class="cp">${c.t}｜製程照片 ${i + 1}</div></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Other Capabilities', title: '其他能力', center: true })}
<div class="grid g-2" data-stag>${others.map(o => `<a class="card" href="${o.file}">
<div class="card__im" style="aspect-ratio:21/9"><div class="ph" style="background-image:url(assets/img/${o.img}.svg)"></div></div>
<div class="card__bd"><span class="card__en">${o.en}</span><h3>${o.t}</h3><p>${o.desc}</p>
<span class="tlink"><span class="ul">查看能力</span>${ic.ar}</span></div></a>`).join('')}</div>
</div></section>`;

  writeFileSync(c.file, head({ title: c.t, desc: `${c.t}｜${c.desc}前行科技提供 OEM／ODM 射出代工，歡迎提供圖面評估。` })
    + header('products.html')
    + banner({ title: c.t, en: c.en, img: c.img, crumbs: [{ t: '產品項目', h: 'products.html' }, { t: c.t }] })
    + body + cta({ title: `需要${c.t}的代工評估？`, type: c.type }) + footer());
}

/* ---------- 總覽頁 ---------- */
const overview = `<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Capabilities', title: '依零件尺寸與材料特性，選擇對應產線', desc: '前行科技的射出能力分為三大類。此頁為能力介紹，不提供標準品販售；所有零件皆依客戶圖面與規格客製製造。', center: true })}
${CAPS.map((c, i) => `<div class="cap">
<div class="cap__im ${i % 2 ? 'rv-r' : 'rv-l'}">${fig(c.img, '4x3')}
<div class="cap__badge"><b class="en">${c.badge[0]}</b><span>${c.badge[1]}</span></div></div>
<div class="cap__tx ${i % 2 ? 'rv-l' : 'rv-r'}">
<span class="cap__n en">0${i + 1}</span><h3>${c.t}</h3><div class="cap__en">${c.en}</div>
<p>${c.intro.slice(0, 110)}…</p>
<ul class="ticks" style="margin:20px 0 28px">${c.feats.slice(0, 3).map(f => `<li>${f[0]}</li>`).join('')}</ul>
<a class="btn btn--ghost" href="${c.file}">了解更多${ic.ar}</a></div>
</div>`).join('')}
</div></section>`;

writeFileSync('products.html', head({ title: '產品項目', desc: '前行科技三大射出能力：大型機台射出、氟樹脂（PFA／FEP）射出、特殊材料射出，提供 OEM／ODM 客製化代工。' })
  + header('products.html')
  + banner({ title: '產品項目', en: 'Capabilities', img: 'hero-1', crumbs: [{ t: '產品項目' }] })
  + overview + cta() + footer());

CAPS.forEach(sub);
console.log('products.html + ' + CAPS.length + ' subpages');
