/* CPAR321 落實321 版（2026-11-09）：課程頁逐句中英並讀
   繁／简並讀英文（data.en.uN.json），英文並讀繁體中文（data.zh.uN.json）。
   課程「讀」（金句、課文、操練、信心宣告、禱告、討論）、「享」（部落格文章）、「講」（投影片、講解重點、逐字稿）、
   「帶」（討論、操練）每一句下面附上另一種語言的對應句子（.cps）。
   主要句子已包成畫線／朗讀單位（.sent）的，插在整個單位後面，不切開；其他段落在句尾切文字節點。
   另一語言切句後依長度比例對齊（1:1、1:2、2:1…）。小標題、信心宣告的對照放在元素外面，朗讀（只收 h2 與 .sent）
   和畫線、宣告收藏都不會收到並讀文字。設定存 localStorage cpar321。 */
(function () {
  if (window.CPAR321) return;
  var L = window.LS321; if (!L || !L.state) return;
  var S = L.state;
  function lang() { return S.lang || 'zh'; }
  function EN() { return lang() === 'en'; }
  function altLang() { return EN() ? 'zh' : 'en'; }
  function ALT_LANG() { return EN() ? 'zh-Hant' : 'en'; }
  var STR = {
    zh: { btn: '中英並讀', on: '開', off: '關', loading: '英文內容載入中…', fail: '英文內容載入失敗，請檢查網路' },
    zs: { btn: '中英并读', on: '开', off: '关', loading: '英文内容载入中…', fail: '英文内容载入失败，请检查网络' },
    en: { btn: 'Chinese parallel', on: 'On', off: 'Off', loading: 'Loading the Chinese text…', fail: 'Couldn’t load the Chinese text — check your connection' }
  };
  function T(k) { return (STR[lang()] || STR.zh)[k]; }
  function isOn() { try { return localStorage.getItem('cpar321') === '1'; } catch (e) { return false; } }
  function setOn(v) { try { localStorage.setItem('cpar321', v ? '1' : ''); } catch (e) {} }

  /* ── 另一語言的單元資料 ── */
  var CACHE = {}, INFL = {}, FAILED = {};
  function unitNo(chId) {
    var idx = S.index; if (!idx || !idx.units) return 0;
    for (var i = 0; i < idx.units.length; i++) { var u = idx.units[i]; for (var j = 0; j < u.lessons.length; j++) if (u.lessons[j].id === chId) return u.n; }
    return 0;
  }
  function altChapter(chId) { var k = altLang() + unitNo(chId), u = CACHE[k]; return u && u.lessons ? u.lessons[chId] : null; }
  function load(chId, cb) {
    var n = unitNo(chId), k = altLang() + n;
    if (!n) return cb(false);
    if (CACHE[k]) return cb(true);
    if (INFL[k]) { INFL[k].push(cb); return; }
    INFL[k] = [cb];
    fetch('data.' + altLang() + '.u' + n + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (u) { CACHE[k] = u; FAILED[k] = 0; }, function () { FAILED[k] = 1; })
      .then(function () { var w = INFL[k]; delete INFL[k]; w.forEach(function (f) { try { f(!!CACHE[k]); } catch (e) {} }); });
  }

  /* ── 切句與對齊（與聖經講義版同一套演算法） ── */
  function splitSents(t, zh) {
    t = String(t || '').replace(/\s+/g, ' ').trim(); if (!t) return [];
    var re = zh ? /[^。！？；!?]+(?:[。！？；!?]+[」』”’）)】〕]*)?/g : /[^.!?;]+(?:[.!?;]+["”’)\]]*)?(?=\s|$)|[^.!?;]+$/g;
    var out = (t.match(re) || [t]).map(function (x) { return x.trim(); }).filter(Boolean), merged = [];
    out.forEach(function (x) {
      if (merged.length && (x.replace(/[\s\p{P}]/gu, '').length < (zh ? 3 : 6))) merged[merged.length - 1] += (zh ? '' : ' ') + x;
      else merged.push(x);
    });
    return merged;
  }
  function plen(t, zh) { return Math.max(1, zh ? t.replace(/[\s\p{P}]/gu, '').length : t.replace(/\s+/g, ' ').length); }
  function align(ma, al) {
    var en = EN(), M = ma.map(function (t) { return plen(t, !en); }), A2 = al.map(function (t) { return plen(t, en); });
    var sm = M.reduce(function (a, b) { return a + b; }, 0), sa = A2.reduce(function (a, b) { return a + b; }, 0), r = sa / sm;
    var m = M.length, n = A2.length, INF = 1e9, C = [], B = [], i, j;
    for (i = 0; i <= m; i++) { C.push(new Float64Array(n + 1).fill(INF)); B.push(new Array(n + 1)); }
    C[0][0] = 0;
    var moves = [[1, 1, 0], [1, 2, .6], [2, 1, .6], [1, 3, 1.4], [3, 1, 1.4], [2, 2, 1], [1, 0, 3], [0, 1, 3]];
    for (i = 0; i <= m; i++) for (j = 0; j <= n; j++) {
      if (C[i][j] >= INF) continue;
      for (var q = 0; q < moves.length; q++) {
        var mv = moves[q], a = i + mv[0], b = j + mv[1]; if (a > m || b > n) continue;
        var x = 0, y = 0, k; for (k = i; k < a; k++) x += M[k]; for (k = j; k < b; k++) y += A2[k];
        var c = C[i][j] + mv[2] + Math.abs(y - r * x) / Math.sqrt(r * x + y + 1);
        if (c < C[a][b]) { C[a][b] = c; B[a][b] = [i, j]; }
      }
    }
    var groups = []; i = m; j = n;
    while (i > 0 || j > 0) { var p = B[i][j]; if (!p) break; groups.unshift([p[0], i, p[1], j]); i = p[0]; j = p[1]; }
    return groups;
  }
  function mkSpan(t) { var d = document.createElement('span'); d.className = 'cps'; d.setAttribute('lang', ALT_LANG()); d.textContent = t; return d; }
  var ZH_END = /[。！？；!?]+(?:[」』”’）)】〕]*)/g, EN_END = /[.!?;](?:["”’)\]]*)(?=\s|$)/g;
  function mainBounds(block) {
    var re = EN() ? EN_END : ZH_END, w = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null), node, out = [], acc = '';
    while ((node = w.nextNode())) {
      var pe = node.parentElement;
      if (pe && pe.closest('.cps,button,input,svg')) continue;
      var tx = node.nodeValue, m, pos = 0, unit = pe && pe.closest('.sent');
      if (unit && !block.contains(unit)) unit = null;
      re.lastIndex = 0;
      while ((m = re.exec(tx))) {
        var end = m.index + m[0].length;
        acc += tx.slice(pos, end); pos = end;
        out.push({ node: node, off: end, unit: unit, text: acc }); acc = '';
      }
      acc += tx.slice(pos);
      if (unit && acc.replace(/\s/g, '') && unit.lastChild && (unit.lastChild === node || unit.lastChild.contains && unit.lastChild.contains(node))) {
        out.push({ node: null, off: 0, unit: unit, text: acc }); acc = '';   // 單位結尾沒有句號：也算一句
      }
    }
    if (acc.replace(/\s/g, '')) out.push({ node: null, off: 0, unit: null, text: acc, tail: true });
    var res = [];
    out.forEach(function (b) {
      var last = res[res.length - 1];
      if (last && b.unit && last.unit === b.unit) { last.text += b.text; return; }
      if (b.tail && last && !last.unit && !last.node) { last.text += b.text; return; }
      res.push(b);
    });
    return res;
  }
  function sentPair(me, altText) {
    var bounds = mainBounds(me), alts = splitSents(altText, EN());
    if (!bounds.length || !alts.length) return 0;
    var groups = bounds.length === 1 ? [[0, 1, 0, alts.length]] : align(bounds.map(function (b) { return b.text; }), alts);
    var ins = [], en = EN();
    groups.forEach(function (g) {
      var t = alts.slice(g[2], g[3]).join(en ? '' : ' ');
      if (!t) return;
      var at = g[1] > g[0] ? g[1] - 1 : Math.max(0, g[0] - 1);
      if (ins.length && ins[ins.length - 1][0] === at) ins[ins.length - 1][1] += (en ? '' : ' ') + t; else ins.push([at, t]);
    });
    for (var k = ins.length - 1; k >= 0; k--) {
      var b = bounds[ins[k][0]], sp = mkSpan(ins[k][1]);
      if (b.unit) b.unit.parentNode.insertBefore(sp, b.unit.nextSibling);
      else if (b.node) { var rest = b.node.splitText(b.off); rest.parentNode.insertBefore(sp, rest); }
      else me.appendChild(sp);
    }
    return ins.length;
  }
  function txt(e) { return (e && e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function inside(el, t) {                              // 段落裡逐句並讀
    t = String(t || '').replace(/\s+/g, ' ').trim();
    if (!el || !t || txt(el) === t) return 0;
    return sentPair(el, t);
  }
  function after(el, t) {                               // 小標題、宣告：整段放在元素後面
    t = String(t || '').replace(/\s+/g, ' ').trim();
    if (!el || !t || txt(el) === t) return 0;
    var sp = mkSpan(t); sp.className = 'cps cps-o'; el.parentNode.insertBefore(sp, el.nextSibling); return 1;
  }
  function list(els, arr, fn) { var n = 0; for (var i = 0; i < els.length && i < (arr || []).length; i++) n += fn(els[i], arr[i]); return n; }
  function htmlParas(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return [].map.call(d.querySelectorAll('p'), function (p) { return p.textContent; }); }
  function qa(root, s) { return root ? root.querySelectorAll(s) : []; }

  /* ── 各模式配對 ── */
  function pairChapter(view, chId, mode, sub) {
    var a = altChapter(chId); if (!a) return 0;
    var n = 0, head = view.querySelector('.chhead');
    if (head) { n += after(head.querySelector('h1'), a.numFull + (EN() ? '　' : ' — ') + a.title); n += after(head.querySelector('h2'), a.subtitle); }
    if (mode === 'share' && a.blog) {
      var rd = view.querySelector('.reader'); if (!rd) return n;
      n += after(rd.querySelector('h2'), a.blog.title);
      var bl = qa(rd, ':scope > h3, :scope > p:not(:last-child)'), ab = a.blog.blocks || [];
      for (var i = 0; i < bl.length && i < ab.length; i++) n += /^H/.test(bl[i].tagName) ? after(bl[i], ab[i].x) : inside(bl[i], ab[i].x);
      return n;
    }
    if (mode === 'teach') {
      var len = sub || '12', SL = a['slides' + len] || [], BR = a['brief' + len] || [], SC = a['script' + len] || [];
      var cards = [].filter.call(qa(view, '.card'), function (c) { return c.querySelector('.sl-head'); });
      cards.forEach(function (c, ci) {
        var s = SL[ci]; if (!s) return;
        n += after(c.querySelector('.sl-head'), s.n + '　' + s.title);
        n += list(qa(c, '.sl-line'), s.lines, inside);
        n += list(qa(c, '.sl-notes li'), (BR[ci] || {}).notes, inside);
        n += list(qa(c, '.sl-script p'), (SC[ci] || {}).script, inside);
      });
      return n;
    }
    if (mode === 'lead') {
      var cs = qa(view, '.card');
      cs.forEach(function (c) {
        if (c.querySelector('p.q')) n += list(qa(c, 'p.q'), (a.discussion || []).map(function (q, k) { return (k + 1) + '. ' + q; }), inside);
        if (c.querySelector('ol li')) n += list(qa(c, 'ol li'), a.practices, inside);
      });
      return n;
    }
    /* 讀 */
    var r = view.querySelector('.reader'); if (!r) return n;
    n += list(qa(r, 'p.warn'), a.keyVerses, inside);
    n += list(qa(r, 'p[data-sec="intro"]'), htmlParas(a.intro), inside);
    var h2 = qa(r, ':scope > h2');
    (a.sections || []).forEach(function (s, si) {
      if (h2[si]) n += after(h2[si], s.heading);
      n += list(qa(r, 'p[data-sec="' + s.no + '"]'), htmlParas(s.html), inside);
    });
    n += list(qa(view, '.clitem > span'), a.practices, inside);
    n += list(qa(view, 'p.decl'), a.declarations, after);
    n += list(qa(view, '.plist p'), a.prayer, inside);
    var dc = [].filter.call(qa(view, '.card'), function (c) { return c.querySelector('p.q'); })[0];
    if (dc) n += list(qa(dc, 'p.q'), (a.discussion || []).map(function (q, k) { return (k + 1) + '. ' + q; }), inside);
    return n;
  }

  function css() {
    if (document.getElementById('cparCss')) return;
    var st = document.createElement('style'); st.id = 'cparCss';
    st.textContent = '.cps{display:block;margin:2px 0 8px;padding:1px 0 1px 9px;border-left:3px solid color-mix(in srgb,var(--accent,#2f6b5a) 45%,transparent);font-size:.88em;line-height:1.65;color:var(--ink-soft,inherit);opacity:.9;font-weight:400;font-style:normal;letter-spacing:0;text-transform:none;text-align:left}'
      + '.cps-o{margin:-2px 0 10px}.chhead .cps{font-size:.8em}.sl-head+.cps{margin:6px 14px 0}'
      + '.cparbar{display:flex;justify-content:flex-end;margin:4px 0 6px}.cparbtn{border:1px solid var(--border-strong,#ccc);background:var(--surface,transparent);color:var(--ink,inherit);border-radius:999px;padding:6px 14px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}'
      + '.cparbtn.on{border-color:var(--accent,#2f6b5a);color:var(--accent,#2f6b5a)}.cpar-st{font-size:12.5px;opacity:.75;margin:0 0 6px;text-align:right}';
    document.head.appendChild(st);
  }
  function route() { return (location.hash || '').replace(/^#\/?/, '').split('/'); }
  var busy = false;
  function apply() {
    var p = route(), view = document.getElementById('view');
    if (!view || p[0] !== 'course' || !p[1]) return;
    var head = view.querySelector('.chhead'); if (!head) return;
    var chId = p[1], mode = p[2] || 'read', sub = p[3];
    if (EN() && !(S.d && S.d.chapters && S.d.chapters[chId] && S.d.chapters[chId].blog)) mode = 'read';
    busy = true;
    try {
      css();
      var old = view.querySelectorAll('.cps,.cpar-st,.cparbar'); for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
      var on = isOn(), bar = document.createElement('div'); bar.className = 'cparbar';
      bar.innerHTML = '<button type="button" class="cparbtn' + (on ? ' on' : '') + '">🌐 ' + T('btn') + (EN() ? ': ' : '：') + (on ? T('on') : T('off')) + '</button>';
      bar.firstChild.onclick = function () { window.CPAR321.toggle(); };
      head.parentNode.insertBefore(bar, head.nextSibling);
      if (on) {
        if (altChapter(chId)) pairChapter(view, chId, mode, sub);
        else {
          var st = document.createElement('div'); st.className = 'cpar-st'; st.textContent = FAILED[altLang() + unitNo(chId)] ? T('fail') : T('loading');
          bar.parentNode.insertBefore(st, bar.nextSibling);
          var key = location.hash;
          load(chId, function (ok) { if (location.hash !== key) return; if (ok) apply(); else { st.textContent = T('fail'); } });
        }
      }
    } catch (e) {}
    busy = false;
  }
  var tmr = 0;
  function schedule() { clearTimeout(tmr); tmr = setTimeout(apply, 0); }
  function watch() {
    var v = document.getElementById('view'); if (!v) return setTimeout(watch, 200);
    new MutationObserver(function () { if (!busy) schedule(); }).observe(v, { childList: true });
    schedule();
  }
  window.CPAR321 = {
    toggle: function () { setOn(!isOn()); var y = window.scrollY || 0; apply(); window.scrollTo(0, y); },
    apply: apply
  };
  watch();
})();
