// 共用元件：Header / 內頁 Banner / 詢價 CTA / Footer
export const S = {
  name: '前行科技股份有限公司',
  en: 'ADVCTECH',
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
      { t: '鐵弗龍射出', h: 'products-teflon.html' },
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

export const logo = (c1 = '#0F2C4C', c2 = '#1E5A96') =>
  `<svg class="brand__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
<path class="m1" d="M20 3L35 11v8l-15-8-15 8v-8L20 3z" fill="${c1}"/>
<path class="m2" d="M20 21l15-8v16l-15 8-15-8V13l15 8z" fill="${c2}" fill-opacity=".92"/></svg>`;

const brand = (dark) => `<a class="brand" href="index.html" aria-label="${S.name}">
${logo(dark ? '#FFFFFF' : '#0F2C4C', dark ? '#3B7EBF' : '#1E5A96')}
<span class="brand__tx"><b>前行科技</b><span>ADVCTECH</span></span></a>`;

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
<meta name="theme-color" content="#0F2C4C">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M20 3L35 11v8l-15-8-15 8v-8L20 3z' fill='%230F2C4C'/%3E%3Cpath d='M20 21l15-8v16l-15 8-15-8V13l15 8z' fill='%231E5A96'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/main.css">
</head>
<body>
<div class="load"><div class="load__m">${logo('#FFFFFF', '#3B7EBF').replace('class="brand__mark"', 'class="brand__mark" style="width:52px;height:52px"').replace('class="m1"', 'class="m1 ld1"').replace('class="m2"', 'class="m2 ld2"')}
<div class="load__bar"><i></i></div><div class="load__tx">ADVCTECH</div></div></div>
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
<div class="pbn__im" data-px=".08" style="background-image:url(assets/img/${img}.svg)"></div>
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
  return `<section class="cta"><div class="cta__grid"></div><div class="cta__dec"></div>
<div class="wrap">
<div><h2>${t}</h2><p>${d}</p></div>
<div class="cta__act">
<a class="cta__tel en" href="${S.telHref}">${ic.tel}${S.tel}</a>
<a class="btn btn--light" href="contact.html${q}#inquiry" data-mag>立即詢價${ic.ar}</a>
</div></div></section>`;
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
<div class="ftr__bt"><span>© ${new Date().getFullYear()} ${S.name} ADVCTECH. All rights reserved.</span>
<span class="lk"><a href="#">隱私權政策</a><a href="contact.html">聯絡我們</a></span></div>
</div></footer>
<button class="top" aria-label="回到頂端">
<svg class="top__ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24"/></svg>${ic.up}</button>
<script src="assets/js/main.js"></script>
</body></html>`;
}

// 小工具
export const fig = (img, ratio = '4x3', cap = '') =>
  `<div class="figure figure--${ratio} mask"><div class="ph" style="background-image:url(assets/img/${img}.svg)"></div>${cap ? `<div class="figcap">${cap}</div>` : ''}</div>`;

export const head2 = ({ eyebrow, title, desc, center }) =>
  `<div class="sec-head${center ? ' center' : ''}"><div class="eyebrow en">${eyebrow}</div>
<h2 class="sec-title">${title}</h2>${desc ? `<p class="sec-desc">${desc}</p>` : ''}</div>`;
