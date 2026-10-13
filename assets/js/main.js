/* Advctech 前行科技｜互動腳本（無相依套件） */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. 載入轉場 ---------- */
  function loader() {
    var el = $('.load'); if (!el) return;
    var bar = $('.load__bar i', el), p = 0;
    var t = setInterval(function () {
      p = Math.min(100, p + Math.random() * 26 + 8);
      if (bar) bar.style.width = p + '%';
      if (p >= 100) clearInterval(t);
    }, 120);
    function done() {
      setTimeout(function () {
        if (bar) bar.style.width = '100%';
        el.classList.add('off');
        document.body.classList.add('loaded');
        var h = $('.hero'); if (h) h.classList.add('ready');
        var b = $('.pbn'); if (b) b.classList.add('ready');
      }, reduce ? 0 : 520);
    }
    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done);
  }

  /* ---------- 2. Header 行為 ---------- */
  function header() {
    var hdr = $('.hdr'), prog = $('.prog'), top = $('.top'), ring = $('.top__ring circle');
    var len = ring ? 2 * Math.PI * 24 : 0;
    function on() {
      var y = window.pageYOffset;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? y / max : 0;
      // 主選單全程置頂，只在捲動後縮高加陰影，不做向下捲動自動隱藏
      if (hdr) hdr.classList.toggle('is-stuck', y > 24);
      if (prog) prog.style.width = (pct * 100) + '%';
      if (top) {
        top.classList.toggle('on', y > window.innerHeight * 0.85);
        if (ring) ring.style.strokeDasharray = (pct * len) + ' 999';
      }
    }
    window.addEventListener('scroll', on, { passive: true });
    on();
    var t = $('.top');
    if (t) t.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  }

  /* ---------- 3. 行動選單 ---------- */
  function mobileNav() {
    var b = $('.burger'), m = $('.mnav');
    if (!b || !m) return;
    b.addEventListener('click', function () {
      var on = m.classList.toggle('on');
      b.classList.toggle('on', on);
      document.body.style.overflow = on ? 'hidden' : '';
    });
    $$('.mnav__t', m).forEach(function (t) {
      var it = t.parentNode;
      if (!$('.mnav__s', it)) return;
      t.addEventListener('click', function (e) {
        if (t.tagName === 'A' && !$('.mnav__s', it)) return;
        e.preventDefault(); it.classList.toggle('open');
      });
    });
  }

  /* ---------- 3.5 視覺增強：高光目標與標題逐字（不改動原始 HTML 檔） ---------- */
  function enhance() {
    $$('.card,.ic,.certcard,.chk li,.cert').forEach(function (e) {
      if (!e.hasAttribute('data-tilt')) e.setAttribute('data-tilt', '');
    });
    // 補上捲動揭示的區塊（原本沒有 .rv 的長內容）
    $$('.tbl-wrap,.nlist,.faq,.filters,.form,.cinfo,.map').forEach(function (e) {
      if (!e.classList.contains('rv')) e.classList.add('rv');
    });
    if (reduce) return;
    $$('h2.sec-title,.cap h3,.cta h2').forEach(function (h) {
      if (h.children.length || !h.textContent.trim()) return;
      h.classList.add('rv-t');
      h.innerHTML = h.textContent.trim().split('').map(function (c, i) {
        if (c === ' ') return ' ';
        c = c.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return '<span class="sp-w" style="--i:' + i + '"><i>' + c + '</i></span>';
      }).join('');
    });
  }

  /* ---------- 4. 捲動揭示 ---------- */
  function reveal() {
    var els = $$('.rv,.rv-l,.rv-r,.rv-s,.rv-t,.mask,[data-stag],.flow,.sec-head,.cap__im,[data-count]');
    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (e) { e.classList.add('is-in'); });
      $$('[data-count]').forEach(function (e) { e.textContent = e.getAttribute('data-count'); });
      return;
    }
    $$('[data-stag]').forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', (i * 0.09) + 's'); });
    });
    $$('.flow').forEach(function (g) {
      $$('.fstep', g).forEach(function (c, i) { c.style.setProperty('--i', i); });
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        if (e.target.hasAttribute('data-count')) count(e.target);
        $$('[data-count]', e.target).forEach(count);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
    // 區塊層級觀察（用於 .is-in 連動子元素）
    $$('.sec,.cta').forEach(function (e) { io.observe(e); });
  }

  /* ---------- 5. 數字遞增 ---------- */
  function count(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var to = parseFloat(el.getAttribute('data-count')) || 0;
    var dec = (el.getAttribute('data-dec') | 0);
    var dur = 1500, st = null;
    function step(ts) {
      if (!st) st = ts;
      var p = Math.min(1, (ts - st) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- 6. Hero 輪播 ---------- */
  function hero() {
    var sl = $$('.hero__sl'), dots = $$('.hero__dots button');
    if (sl.length < 2) return;
    var i = 0, timer;
    function go(n) {
      sl[i].classList.remove('on'); if (dots[i]) dots[i].classList.remove('on');
      i = (n + sl.length) % sl.length;
      sl[i].classList.add('on'); if (dots[i]) dots[i].classList.add('on');
    }
    function play() { timer = setInterval(function () { go(i + 1); }, 6500); }
    dots.forEach(function (d, n) {
      d.addEventListener('click', function () { clearInterval(timer); go(n); play(); });
    });
    if (!reduce) play();
  }

  /* ---------- 7. FAQ ---------- */
  function faq() {
    $$('.fq__q').forEach(function (q) {
      q.addEventListener('click', function () {
        var it = q.parentNode, a = $('.fq__a', it), open = it.classList.contains('on');
        $$('.fq.on').forEach(function (o) { o.classList.remove('on'); $('.fq__a', o).style.maxHeight = null; });
        if (!open) { it.classList.add('on'); a.style.maxHeight = a.scrollHeight + 'px'; }
      });
    });
  }

  /* ---------- 7.5 流程圖示分頁 ----------
     面板全疊在同一個 grid 格內，所以切換只需要換 class；hidden 屬性是
     給未載入 JS 的狀態用的，接管後要移除，否則 CSS 的淡入會被瀏覽器預設蓋掉。 */
  function flowTabs() {
    $$('[data-flow]').forEach(function (f) {
      var tabs = $$('.fstep', f), ps = $$('.flow__p', f);
      if (tabs.length < 2) return;
      ps.forEach(function (p) { p.removeAttribute('hidden'); });
      var cur = 0, timer;
      function go(n) {
        n = (n + tabs.length) % tabs.length;
        if (n === cur) return;
        tabs[cur].setAttribute('aria-selected', 'false');
        tabs[cur].tabIndex = -1;
        ps[cur].classList.remove('is-on');
        cur = n;
        tabs[cur].setAttribute('aria-selected', 'true');
        tabs[cur].tabIndex = 0;
        ps[cur].classList.add('is-on');
      }
      tabs.forEach(function (b, n) {
        b.addEventListener('click', function () { stop(); go(n); });
        b.addEventListener('keydown', function (e) {
          var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (!d) return;
          e.preventDefault(); stop(); go(cur + d); tabs[cur].focus();
        });
      });
      function stop() { clearInterval(timer); timer = 0; }
      function play() { if (!reduce && !timer) timer = setInterval(function () { go(cur + 1); }, 5200); }
      f.addEventListener('mouseenter', stop);
      f.addEventListener('mouseleave', play);
      f.addEventListener('focusin', stop);
      // 只在捲到畫面內才自動輪播，看不到的區塊不要空轉
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) { e.isIntersecting ? play() : stop(); });
        }, { threshold: 0.25 }).observe(f);
      } else { play(); }
    });
  }

  /* ---------- 7.6 堆疊切換卡片 ---------- */
  function decks() {
    $$('[data-deck]').forEach(function (d) {
      var ss = $$('.deck__s', d), bs = $$('.deck__i', d);
      if (bs.length < 2) return;
      ss.forEach(function (s) { s.removeAttribute('hidden'); });
      var cur = 0;
      function go(n) {
        if (n === cur) return;
        ss[cur].classList.remove('is-on');
        bs[cur].setAttribute('aria-selected', 'false');
        bs[cur].tabIndex = -1;
        cur = n;
        ss[cur].classList.add('is-on');
        bs[cur].setAttribute('aria-selected', 'true');
        bs[cur].tabIndex = 0;
      }
      bs.forEach(function (b, n) {
        b.addEventListener('click', function () { go(n); });
        b.addEventListener('keydown', function (e) {
          var k = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
          if (!k) return;
          e.preventDefault();
          go((cur + k + bs.length) % bs.length); bs[cur].focus();
        });
      });
    });
  }

  /* ---------- 7.7 同步切換器（圖片輪播 gal／圖文輪播 shw） ----------
     一個根節點（data-sync）底下可以有好幾組要同步切換的內容（data-sync-g），
     例如 shw 的「圖片」與「文字」各一組，切換時一起換到同一個索引，
     圖與文才不會對不上。hidden 屬性是給未載入 JS 的狀態用的，接管後移除。 */
  function syncSwitch() {
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    $$('[data-sync]').forEach(function (r) {
      var gs = $$('[data-sync-g]', r).map(function (g) {
        return Array.prototype.slice.call(g.children);
      });
      if (!gs.length || gs[0].length < 2) return;
      var n = gs[0].length;
      var bs = $$('[data-sync-b]', r), idx = $('[data-sync-i]', r), cur = 0;
      gs.forEach(function (g) { g.forEach(function (s) { s.removeAttribute('hidden'); }); });
      function go(k) {
        k = (k + n) % n;
        if (k === cur) return;
        gs.forEach(function (g) {
          if (g[cur]) g[cur].classList.remove('is-on');
          if (g[k]) g[k].classList.add('is-on');
        });
        if (bs[cur]) { bs[cur].setAttribute('aria-selected', 'false'); bs[cur].tabIndex = -1; }
        if (bs[k]) { bs[k].setAttribute('aria-selected', 'true'); bs[k].tabIndex = 0; }
        cur = k;
        if (idx) idx.textContent = two(cur + 1) + ' / ' + two(n);
      }
      bs.forEach(function (b, k) {
        b.addEventListener('click', function () { go(k); });
        b.addEventListener('keydown', function (e) {
          var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1
            : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
          if (!d) return;
          e.preventDefault(); go(cur + d); bs[cur].focus();
        });
      });
      var p = $('[data-sync-p]', r), nx = $('[data-sync-n]', r);
      if (p) p.addEventListener('click', function () { go(cur - 1); });
      if (nx) nx.addEventListener('click', function () { go(cur + 1); });
    });
  }

  /* ---------- 8. 篩選 ---------- */
  function filters() {
    $$('[data-filter-group]').forEach(function (g) {
      var btns = $$('.fbtn', g), items = $$('.fitem', g.parentNode);
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          var k = b.getAttribute('data-f');
          items.forEach(function (it, n) {
            var hit = k === 'all' || (it.getAttribute('data-cat') || '').indexOf(k) > -1;
            if (hit) {
              it.classList.remove('hide'); it.classList.add('anim');
              setTimeout(function () { it.classList.remove('anim'); }, 30 + n * 55);
            } else { it.classList.add('hide'); }
          });
        });
      });
    });
  }

  /* ---------- 9. 燈箱 ---------- */
  function lightbox() {
    var items = $$('[data-lb]');
    if (!items.length) return;
    var lb = document.createElement('div');
    lb.className = 'lb';
    lb.innerHTML = '<button class="lb__x" aria-label="關閉"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 1l14 14M15 1L1 15"/></svg></button>' +
      '<button class="lb__nav pv" aria-label="上一張"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 2L4 8l6 6"/></svg></button>' +
      '<div class="lb__im"></div>' +
      '<button class="lb__nav nx" aria-label="下一張"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2l6 6-6 6"/></svg></button>' +
      '<div class="lb__cp"></div>';
    document.body.appendChild(lb);
    var im = $('.lb__im', lb), cp = $('.lb__cp', lb), cur = 0;
    function show(n) {
      cur = (n + items.length) % items.length;
      var t = items[cur];
      var src = t.getAttribute('data-lb') || '';
      var ph = $('.ph', t);
      im.style.backgroundImage = src ? 'url(' + src + ')' : (ph ? getComputedStyle(ph).backgroundImage : '');
      cp.textContent = t.getAttribute('data-cap') || '';
    }
    function open(n) { show(n); lb.classList.add('on'); document.body.style.overflow = 'hidden'; }
    function close() { lb.classList.remove('on'); document.body.style.overflow = ''; }
    items.forEach(function (t, n) { t.addEventListener('click', function () { open(n); }); });
    $('.lb__x', lb).addEventListener('click', close);
    $('.lb__nav.pv', lb).addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
    $('.lb__nav.nx', lb).addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  /* ---------- 10. 表單 ---------- */
  function form() {
    var f = $('form[data-inquiry]');
    if (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var b = $('button[type=submit]', f);
        b.disabled = true;
        var o = b.innerHTML;
        b.innerHTML = '傳送中…';
        setTimeout(function () {
          b.innerHTML = '已送出，我們將盡快與您聯繫';
          setTimeout(function () { b.innerHTML = o; b.disabled = false; f.reset(); }, 2600);
        }, 900);
      });
      // 由 URL 帶入能力類別
      var q = new URLSearchParams(location.search).get('type');
      if (q) { var s = f.querySelector('select[name=need]'); if (s) { Array.prototype.forEach.call(s.options, function (o) { if (o.value === q) s.value = q; }); } }
    }
  }

  /* ---------- 11. 按鈕磁吸微動（桌機） ---------- */
  function magnetic() {
    if (reduce || window.matchMedia('(hover:none)').matches) return;
    $$('[data-mag]').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.14;
        var y = (e.clientY - r.top - r.height / 2) * 0.22;
        b.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- 12. 卡片光影跟隨 ---------- */
  function tilt() {
    if (reduce || window.matchMedia('(hover:none)').matches) return;
    $$('[data-tilt]').forEach(function (c) {
      var raf = 0, mx = 50, my = 50;
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        mx = (e.clientX - r.left) / r.width * 100;
        my = (e.clientY - r.top) / r.height * 100;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          c.style.setProperty('--mx', mx + '%');
          c.style.setProperty('--my', my + '%');
        });
      }, { passive: true });
    });
  }

  /* ---------- 13. 錨點平滑捲動（避開 Header） ---------- */
  function anchors() {
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var t = document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        var y = t.getBoundingClientRect().top + window.pageYOffset - 84;
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
        var m = $('.mnav'); if (m && m.classList.contains('on')) { $('.burger').click(); }
      });
    });
  }

  /* ---------- 14. 輕量視差（僅內頁 Banner 背景） ---------- */
  function parallax() {
    if (reduce) return;
    var els = $$('[data-px]');
    if (!els.length) return;
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        var y = window.pageYOffset;
        els.forEach(function (e) {
          var s = parseFloat(e.getAttribute('data-px')) || 0.12;
          var r = e.parentNode.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          e.style.transform = 'translate3d(0,' + (y * s) + 'px,0) scale(1.06)';
        });
        tick = false;
      });
    }, { passive: true });
  }

  loader(); header(); mobileNav(); enhance(); reveal(); hero(); faq();
  flowTabs(); decks(); syncSwitch(); filters(); lightbox(); form(); magnetic(); tilt(); anchors(); parallax();
})();
