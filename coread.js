/* 落實321 · 一起共讀（帶領者翻到哪一課、哪一頁、捲到哪裡，加入者的手機就跟到哪裡）
   頁面＝App 的 hash 路由（#/course/<課號>/<模式>…，語言無關）；捲動＝比例 f；點句／朗讀＝.cr-pt 標記。
   傳輸：peerjs.min.js（Cloudflare 中繼站，相容 PeerJS 介面）。ES5。 */
(function () {
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var VER = (SRC.match(/[?&]v=([^&]+)/) || [0, '1'])[1];
  var PEER_JS = ['peerjs.min.js?v=' + VER];
  var QR_JS = ['https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js', 'https://unpkg.com/qrcode-generator@1.4.4/qrcode.js', 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'];
  var PFX = 'l321-', FOLLOW_COOL = 8000;
  var TX = {
    zh: { title: '一起共讀', desc: '開一個共讀房間，把共讀碼或連結傳給弟兄姊妹。他們打開後，手機畫面會跟著你翻到同一課、同一頁、同一個捲動位置；你朗讀或點一句，大家的畫面也會一起亮起來。', host: '開共讀房間（我來帶領）', join: '加入', codePH: '輸入 6 位數共讀碼', orJoin: '或加入別人的共讀', code: '共讀碼', people: '已有 {0} 人加入', waiting: '等待弟兄姊妹加入…', invite: '傳送邀請', copyLink: '複製連結', end: '結束共讀', leave: '離開共讀', inviteMsg: '📡 一起來共讀《落實321》！\n點連結加入：{0}\n或打開 App 按右上角「📡」輸入共讀碼：{1}', following: '跟著帶領共讀', paused: '你自己瀏覽中 · 點這裡回到帶領者', away: '帶領者在其他頁面（此頁不同步）', connecting: '連線中…', hostChip: '共讀 {0} · {1} 人', hostAway: '共讀 {0} · {1} 人 · 此頁不同步', ended: '共讀已結束', joined: '已加入共讀，畫面會跟著帶領者', loadErr: '共讀功能載入失敗，請確認網路後再試', badCode: '請輸入 6 位數共讀碼', notFound: '找不到這個共讀房間，請確認共讀碼，或請帶領者重新開房間', followOnly: '你正在跟著共讀', back2: '回到帶領者', tip: '提示：帶領者的手機請保持 App 開著、螢幕不要關，大家才會一直同步。設定、我的、陪讀、操練簿等個人頁面不會同步。', qrTip: '用手機相機掃描加入', btn: '共讀', joinedOne: '有一位弟兄姊妹加入共讀', hostLeft: '帶領者暫時離線，正在重新連線…', scrT: '🖥 投影螢幕', scrD: '在連接投影機或電視的電腦／平板瀏覽器打開這個連結，會變成大字、沒有按鈕、自動跟著你翻頁的投影畫面。', scrB: '複製投影連結', copied: '已複製連結' },
    zs: { title: '一起共读', desc: '开一个共读房间，把共读码或链接传给弟兄姊妹。他们打开后，手机画面会跟着你翻到同一课、同一页、同一个滚动位置；你朗读或点一句，大家的画面也会一起亮起来。', host: '开共读房间（我来带领）', join: '加入', codePH: '输入 6 位数共读码', orJoin: '或加入别人的共读', code: '共读码', people: '已有 {0} 人加入', waiting: '等待弟兄姊妹加入…', invite: '发送邀请', copyLink: '复制链接', end: '结束共读', leave: '离开共读', inviteMsg: '📡 一起来共读《落实321》！\n点链接加入：{0}\n或打开 App 按右上角「📡」输入共读码：{1}', following: '跟着带领共读', paused: '你自己浏览中 · 点这里回到带领者', away: '带领者在其他页面（此页不同步）', connecting: '连线中…', hostChip: '共读 {0} · {1} 人', hostAway: '共读 {0} · {1} 人 · 此页不同步', ended: '共读已结束', joined: '已加入共读，画面会跟着带领者', loadErr: '共读功能载入失败，请确认网络后再试', badCode: '请输入 6 位数共读码', notFound: '找不到这个共读房间，请确认共读码，或请带领者重新开房间', followOnly: '你正在跟着共读', back2: '回到带领者', tip: '提示：带领者的手机请保持 App 开着、屏幕不要关，大家才会一直同步。设置、我的、陪读、操练簿等个人页面不会同步。', qrTip: '用手机相机扫描加入', btn: '共读', joinedOne: '有一位弟兄姊妹加入共读', hostLeft: '带领者暂时离线，正在重新连线…', scrT: '🖥 投影荧幕', scrD: '在连接投影机或电视的电脑／平板浏览器打开这个链接，会变成大字、没有按钮、自动跟着你翻页的投影画面。', scrB: '复制投影链接', copied: '已复制链接' },
    en: { title: 'Read together', desc: 'Open a reading room and send the room code or link to others. When they open it, their phones follow you to the same lesson, page and scroll position; when you read aloud or tap a sentence, it lights up on everyone’s screen.', host: 'Open a room (I’ll lead)', join: 'Join', codePH: 'Enter the 6-digit room code', orJoin: 'Or join someone else’s room', code: 'Room code', people: '{0} joined', waiting: 'Waiting for others to join…', invite: 'Send invite', copyLink: 'Copy link', end: 'End session', leave: 'Leave', inviteMsg: '📡 Come read Living Out 321 with me!\nTap to join: {0}\nOr open the app, tap “📡” at the top and enter code {1}', following: 'Following the leader', paused: 'Browsing on your own · tap to return to the leader', away: 'The leader is on another page (not synced)', connecting: 'Connecting…', hostChip: 'Room {0} · {1}', hostAway: 'Room {0} · {1} · page not synced', ended: 'Reading session ended', joined: 'Joined — your screen will follow the leader', loadErr: 'Could not load reading-together. Check your connection and try again.', badCode: 'Please enter the 6-digit room code', notFound: 'Room not found. Check the code, or ask the leader to open a new room.', followOnly: 'You are following', back2: 'Back to leader', tip: 'Tip: the leader should keep the app open with the screen on. Personal pages (Settings, Me, Companion, practice log) are not synced.', qrTip: 'Scan with a phone camera to join', btn: 'Together', joinedOne: 'Someone joined the room', hostLeft: 'The leader is offline for a moment — reconnecting…', scrT: '🖥 Projector screen', scrD: 'Open this link in the browser of the computer or tablet connected to the projector or TV: it becomes a big-text screen with no buttons that follows you page by page.', scrB: 'Copy projector link', copied: 'Link copied' }
  };
  function LG() { var l = document.documentElement.getAttribute('data-lang'); return l === 'en' || l === 'zs' ? l : 'zh'; }
  function X(k) { var s = (TX[LG()] || TX.zh)[k] || TX.zh[k] || k; for (var i = 1; i < arguments.length; i++) s = s.replace('{' + (i - 1) + '}', arguments[i]); return s; }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ss(k, v) { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k) || 'null'); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function $(s) { return document.querySelector(s); }
  function toast(msg) { try { var el = document.createElement('div'); el.className = 'uitoast'; el.textContent = msg; document.body.appendChild(el); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600); } catch (e) { } }
  function appUrl() { return location.origin + location.pathname; }
  function copyText(t, ok) {
    function done() { toast(ok || X('copied')); }
    try { navigator.clipboard.writeText(t).then(done, fb); } catch (e) { fb(); }
    function fb() { try { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.parentNode.removeChild(a); done(); } catch (e) { } }
  }
  function shareText(t) { if (navigator.share) { navigator.share({ text: t }).catch(function () { }); } else copyText(t); }

  var loaded = {};
  function loadJs(urls, test, cb) {
    if (test()) { cb(true); return; } var i = 0;
    (function nx() {
      if (i >= urls.length) { cb(false); return; } var u = urls[i++];
      if (loaded[u]) { setTimeout(function () { cb(test()); }, 0); return; }
      var s = document.createElement('script'); s.src = u; s.async = true;
      s.onload = function () { loaded[u] = 1; if (test()) cb(true); else nx(); }; s.onerror = function () { nx(); };
      document.head.appendChild(s);
    })();
  }

  /* ---------- 狀態 ---------- */
  var C = { role: '', code: '', peer: null, conns: [], host: null, last: null, retry: 0, rt: null, manualAt: 0, status: '', want: null, free: false, lastH: null, away: false, mark: null, byApply: false, ptEl: null, tries: 0 };
  function joinUrl(code) { return appUrl() + '?join=' + code; }
  function newCode() { var c = ''; for (var i = 0; i < 6; i++) c += Math.floor(Math.random() * 10); return c.charAt(0) === '0' ? '1' + c.slice(1) : c; }
  function live() { var o = []; for (var i = 0; i < C.conns.length; i++) if (C.conns[i].open) o.push(C.conns[i]); return o; }

  /* ---------- 頁面識別（語言無關）：個人性頁面回 null＝不同步 ---------- */
  function pageHash() {
    if ($('.hlsheet-mask') || $('.gxsmask.on') || $('#gxuBox.on') || $('#gxuPanel.on') || $('#prompter:not([hidden])')) return null;
    var p = (location.hash || '#/today').replace(/^#\//, '').split('/').filter(Boolean), r = p[0] || 'today';
    if (r === 'today' || r === 'me' || r === 'companion' || r === 'join') return null;
    if (r === 'tools' && (p[1] === '920' || p[1] === 'checklist' || p[1] === 'journey' || p[1] === 'prompter')) return null;
    return '#/' + p.join('/');
  }
  function maxScroll() { return Math.max(0, document.documentElement.scrollHeight - (window.innerHeight || 600)); }

  /* ---------- 帶領者 ---------- */
  function host(code, quiet) {
    loadJs(PEER_JS, function () { return !!window.Peer; }, function (ok) {
      if (!ok) { toast(X('loadErr')); return; }
      teardown(); C.role = 'host'; C.code = code || newCode(); C.status = 'connecting'; ss('cr321', { r: 'host', c: C.code }); chip();
      var p = C.peer = new Peer(PFX + C.code, { debug: 0 });
      p.on('open', function () { C.retry = 0; C.status = 'ok'; chip(); if (!quiet) sheet(); snap(); });
      p.on('connection', function (c) {
        C.conns.push(c);
        c.on('open', function () { chip(); toast(X('joinedOne')); paintCount(); if (C.last) try { c.send(C.last); } catch (e) { } });
        c.on('close', function () { drop(c); }); c.on('error', function () { drop(c); });
      });
      p.on('disconnected', function () { if (C.role === 'host' && !p.destroyed) setTimeout(function () { try { p.reconnect(); } catch (e) { } }, 1500); });
      p.on('error', function (e) {
        if (C.role !== 'host') return;
        if (e && e.type === 'unavailable-id') { if (C.retry++ < 25) { C.status = 'connecting'; chip(); clearTimeout(C.rt); C.rt = setTimeout(function () { host(C.code, true); }, 3000); } else { toast(X('loadErr')); end(); } return; }
        if (e && (e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error' || e.type === 'socket-closed')) { clearTimeout(C.rt); C.rt = setTimeout(function () { if (C.role === 'host') host(C.code, true); }, 4000); }
      });
    });
  }
  function drop(c) { var o = []; for (var i = 0; i < C.conns.length; i++) if (C.conns[i] !== c) o.push(C.conns[i]); C.conns = o; chip(); paintCount(); }
  function bcast(m) { if (C.role !== 'host') return; m.t = 'st'; m.ts = Date.now(); C.last = m; var cs = live(); for (var i = 0; i < cs.length; i++) try { cs[i].send(m); } catch (e) { } }
  function snap() {
    if (C.role !== 'host') return;
    var h = pageHash(); if (h === null) { bcast({ ns: 1 }); chip(); return; }
    var mx = maxScroll(), m = { h: h, f: mx > 0 ? Math.round(window.scrollY / mx * 1000) / 1000 : 0 };
    if (C.mark && C.mark.h === h) m.m = C.mark;
    bcast(m); chip();
  }
  var scT = null;
  window.addEventListener('scroll', function () { if (C.role === 'host') { clearTimeout(scT); scT = setTimeout(snap, 220); } }, { passive: true });
  window.addEventListener('hashchange', function () {
    if (C.role === 'host') { setTimeout(snap, 300); }
    else if (C.role === 'follow') {
      if (!C.byApply) { C.free = true; chip(); }   // 自己點去別頁：暫停跟隨，直到帶領者再換頁或按「回到帶領者」
      C.byApply = false;
    }
  });
  function userMove() { if (C.role === 'follow') { C.manualAt = Date.now(); chip(); } }
  window.addEventListener('touchmove', userMove, { passive: true }); window.addEventListener('wheel', userMove, { passive: true });

  /* 句子標記：點句、朗讀走到的句子（.sent[data-sec][data-pidx][data-idx]） */
  function sentOf(n) { while (n && n !== document) { if (n.className && /(^|\s)sent(\s|$)/.test(String(n.className)) && n.getAttribute('data-sec') != null) return n; n = n.parentNode; } return null; }
  function markEl(e, hl) {
    if (C.role !== 'host' || !e) return; var h = pageHash(); if (h === null) return;
    var sec = e.getAttribute('data-sec'), pi = e.getAttribute('data-pidx'), ix = parseInt(e.getAttribute('data-idx'), 10) || 0;
    var sib = document.querySelectorAll('.sent[data-sec="' + sec + '"][data-pidx="' + pi + '"]');
    C.mark = { h: h, sec: sec, pidx: pi, idx: ix, k: sib.length, hl: hl ? 1 : 0 }; snap();
  }
  document.addEventListener('click', function (ev) { if (C.role === 'host') { var s = sentOf(ev.target); if (s) markEl(s, true); } }, true);
  var obsTts = null;
  function watchTts() {
    var v = $('#view'); if (!v || obsTts || !window.MutationObserver) return;
    obsTts = new MutationObserver(function (list) {
      if (C.role !== 'host') return;
      for (var i = 0; i < list.length; i++) { var t = list[i].target; if (t && t.classList && t.classList.contains('tts-reading') && t.getAttribute && t.getAttribute('data-sec') != null) { markEl(t, true); return; } }
    });
    obsTts.observe(v, { attributes: true, attributeFilter: ['class'], subtree: true });
  }

  /* ---------- 跟隨者 ---------- */
  function join(code, scr) {
    code = String(code || '').replace(/\D/g, ''); if (code.length !== 6) { toast(X('badCode')); return; }
    loadJs(PEER_JS, function () { return !!window.Peer; }, function (ok) {
      if (!ok) { toast(X('loadErr')); return; }
      teardown(); C.role = 'follow'; C.code = code; C.status = 'connecting'; C.first = true; C.misses = 0; C.free = false; C.lastH = null; ss('cr321', { r: 'follow', c: code }); chip(); closeSheet();
      var p = C.peer = new Peer({ debug: 0 });
      p.on('open', function () { dial(); });
      p.on('disconnected', function () { if (C.role === 'follow' && !p.destroyed) setTimeout(function () { try { p.reconnect(); } catch (e) { } }, 1500); });
      p.on('error', function (e) {
        if (C.role !== 'follow') return;
        if (e && e.type === 'peer-unavailable') { C.misses++; if (C.first && C.misses >= 3) { toast(X('notFound')); leave(true); return; } C.status = 'connecting'; chip(); redial(4000); return; }
        redial(4000);
      });
    });
  }
  function redial(ms) { clearTimeout(C.rt); C.rt = setTimeout(function () { if (C.role === 'follow') dial(); }, ms || 3000); }
  function dial() {
    var p = C.peer; if (!p || p.destroyed || C.role !== 'follow') return;
    if (p.disconnected) { try { p.reconnect(); } catch (e) { } redial(3000); return; }
    try { if (C.host) C.host.close(); } catch (e) { }
    var c = C.host = p.connect(PFX + C.code, { reliable: true });
    var to = setTimeout(function () { if (!c.open && C.role === 'follow' && C.host === c) { try { c.close(); } catch (e) { } redial(1000); } }, 12000);
    c.on('open', function () { clearTimeout(to); C.misses = 0; C.lastRx = Date.now(); C.status = 'ok'; if (C.first) { C.first = false; toast(X('joined')); } chip(); });
    c.on('data', function (m) { C.lastRx = Date.now(); if (C.status !== 'ok') { C.status = 'ok'; chip(); } if (!m) return; if (m.t === 'st') apply(m); else if (m.t === 'end') leave(); });
    c.on('close', function () { clearTimeout(to); if (C.role === 'follow' && C.host === c) { C.status = 'lost'; chip(); redial(2500); } });
    c.on('error', function () { });
  }
  function contentReady() { var v = $('#view'); return !!(v && v.children.length && !v.querySelector('.empty') && !$('#boot')); }
  function apply(m, force) {
    if (!m) return; C.want = m;
    if (m.ns) { C.away = true; chip(); return; }
    C.away = false;
    if (m.h !== C.lastH) { C.lastH = m.h; C.free = false; }   // 帶領者換頁：把自己瀏覽的人也帶回來
    if (force) { C.free = false; C.manualAt = 0; }
    if (C.free) { chip(); return; }
    if ((location.hash || '#/today') !== m.h) { C.byApply = true; setTimeout(function () { C.byApply = false; }, 1500); C.tries = 0; location.hash = m.h; return; }
    settle(force);
  }
  function findSent(m) {
    if (!m || m.sec == null) return null;
    var l = document.querySelectorAll('.sent[data-sec="' + m.sec + '"][data-pidx="' + m.pidx + '"]'); if (!l.length) return null;
    if (l.length === m.k) return l[Math.min(m.idx, l.length - 1)];
    return l[Math.min(l.length - 1, Math.round(m.k > 1 ? m.idx / (m.k - 1) * (l.length - 1) : 0))];
  }
  function clearPt() { var o = document.querySelectorAll('.cr-pt'); for (var i = 0; i < o.length; i++) o[i].classList.remove('cr-pt'); C.ptEl = null; }
  /* 套用：資料未就緒（課文要非同步載入 json）就稍後重試 */
  function settle(force) {
    var m = C.want; if (C.role !== 'follow' || !m || m.ns || C.free) return;
    if (!contentReady() || (location.hash || '#/today') !== m.h) { if (C.tries++ < 40) { clearTimeout(C.st); C.st = setTimeout(function () { settle(force); }, 300); } return; }
    var e = m.m ? findSent(m.m) : null; clearPt();
    if (e && m.m.hl) { e.classList.add('cr-pt'); C.ptEl = e; }
    var free = force || Date.now() - C.manualAt > FOLLOW_COOL;
    if (free) {
      C.manualAt = 0; C.autoScroll = true;
      window.scrollTo(0, Math.round((m.f || 0) * maxScroll()));
      clearTimeout(C.asT); C.asT = setTimeout(function () { C.autoScroll = false; }, 400);
      if (!C.settled2) { C.settled2 = setTimeout(function () { C.settled2 = 0; if (C.role === 'follow' && C.want === m && Date.now() - C.manualAt > FOLLOW_COOL ) window.scrollTo(0, Math.round((m.f || 0) * maxScroll())); }, 900); }
    }
    chip();
  }

  /* 心跳：帶領者每 5 秒報平安；跟隨者 15 秒沒收到就重新連線 */
  setInterval(function () {
    if (C.role === 'host') { var cs = live(); for (var i = 0; i < cs.length; i++) try { cs[i].send({ t: 'hb' }); } catch (e) { } }
    else if (C.role === 'follow' && C.host && C.lastRx && Date.now() - C.lastRx > 15000) { C.lastRx = 0; C.status = 'lost'; chip(); dial(); }
  }, 5000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && C.role === 'follow' && C.status !== 'ok') dial(); if (!document.hidden && C.role === 'host' && C.peer && C.peer.disconnected) try { C.peer.reconnect(); } catch (e) { } });

  /* ---------- 結束 ---------- */
  function teardown() { clearTimeout(C.rt); clearTimeout(C.st); try { if (C.peer) C.peer.destroy(); } catch (e) { } C.peer = null; C.conns = []; C.host = null; C.want = null; C.mark = null; C.free = false; clearPt(); }
  function end() { var cs = live(); for (var i = 0; i < cs.length; i++) try { cs[i].send({ t: 'end' }); } catch (e) { } setTimeout(endNow, cs.length ? 300 : 0); }
  function endNow() { teardown(); C.role = ''; C.code = ''; C.last = null; ss('cr321', null); chip(); closeSheet(); toast(X('ended')); }
  function leave(quiet) { teardown(); C.role = ''; C.code = ''; ss('cr321', null); chip(); closeSheet(); if (!quiet) toast(X('ended')); }

  /* ---------- 畫面 ---------- */
  function chip() {
    var el = document.getElementById('crchip'), tb = document.getElementById('crTop');
    if (tb) tb.classList.toggle('on', !!C.role);
    if (!C.role) { if (el) el.parentNode.removeChild(el); return; }
    if (!el) { el = document.createElement('button'); el.id = 'crchip'; el.className = 'crchip'; el.onclick = function () { if (C.role === 'follow' && (C.manualAt || C.free) && C.want) { apply(C.want, true); chip(); return; } sheet(); }; document.body.appendChild(el); }
    var t, cls = 'crchip';
    if (C.role === 'host') t = C.status === 'ok' ? X(C.last && C.last.ns ? 'hostAway' : 'hostChip', C.code, live().length) : X('connecting');
    else if (C.status !== 'ok') { t = C.status === 'lost' ? X('hostLeft') : X('connecting'); cls += ' wait'; }
    else if (C.free || C.manualAt) { t = X('paused'); cls += ' off'; }
    else if (C.away) { t = X('away'); cls += ' wait'; }
    else t = X('following');
    el.className = cls + (C.role === 'host' ? ' host' : ''); el.innerHTML = '<span class="dot"></span>📡 ' + E(t);
  }
  function qrInto(id, text) {
    loadJs(QR_JS, function () { return typeof window.qrcode === 'function'; }, function (ok) {
      var box = document.getElementById(id); if (!box || !ok) { if (box) box.style.display = 'none'; return; }
      try { var q = qrcode(0, 'M'); q.addData(text); q.make(); box.innerHTML = q.createImgTag(5, 10); } catch (e) { box.style.display = 'none'; }
    });
  }
  function paintCount() { var e = document.getElementById('crcount'); if (e) { var n = live().length; e.textContent = n ? X('people', n) : X('waiting'); } }
  function closeSheet() { var m = document.getElementById('crsheet'); if (m && m.parentNode) m.parentNode.removeChild(m); }
  function openSheet(h) {
    closeSheet(); var m = document.createElement('div'); m.id = 'crsheet'; m.className = 'crmask';
    m.innerHTML = '<div class="crcard">' + h + '</div>'; m.addEventListener('click', function (e) { if (e.target === m) closeSheet(); });
    document.body.appendChild(m); return m;
  }
  function sheet() {
    var h = '<div class="crst">📡 ' + E(X('title')) + '</div>', cl = '<button class="btn" data-cr="close">' + E(LG() === 'en' ? 'Close' : (LG() === 'zs' ? '关闭' : '關閉')) + '</button>';
    if (C.role === 'host') {
      var u = joinUrl(C.code);
      h += '<div class="crk">' + E(X('code')) + '</div><div class="crcode">' + E(C.code.slice(0, 3) + ' ' + C.code.slice(3)) + '</div>' +
        '<div class="crqr" id="crqr"></div><div class="crxs center">' + E(X('qrTip')) + '</div><div class="crcount" id="crcount"></div>' +
        '<div class="cracts"><button class="btn pri" data-cr="invite">↗ ' + E(X('invite')) + '</button><button class="btn" data-cr="copy">⧉ ' + E(X('copyLink')) + '</button></div>' +
        '<div class="crscr"><b>' + E(X('scrT')) + '</b><p class="crxs">' + E(X('scrD')) + '</p><button class="btn block" data-cr="scr">' + E(X('scrB')) + '</button></div>' +
        '<div class="crxs crtip">' + E(X('tip')) + '</div><div class="cracts"><button class="btn" data-cr="end">■ ' + E(X('end')) + '</button>' + cl + '</div>';
      openSheet(h); paintCount(); qrInto('crqr', u); return;
    }
    if (C.role === 'follow') {
      h += '<div class="crk">' + E(X('followOnly')) + '</div><div class="crcode">' + E(C.code.slice(0, 3) + ' ' + C.code.slice(3)) + '</div>' +
        '<div class="cracts"><button class="btn pri" data-cr="back">' + E(X('back2')) + '</button><button class="btn" data-cr="leave">' + E(X('leave')) + '</button></div><div class="cracts">' + cl + '</div>';
      openSheet(h); return;
    }
    h += '<div class="crtip">' + E(X('desc')) + '</div><button class="btn pri block big" data-cr="host">📡 ' + E(X('host')) + '</button>' +
      '<div class="crk" style="margin-top:16px">' + E(X('orJoin')) + '</div>' +
      '<div class="crjoin"><input id="crin" type="tel" inputmode="numeric" maxlength="7" autocomplete="off" placeholder="' + E(X('codePH')) + '"><button class="btn pri" data-cr="join">' + E(X('join')) + '</button></div><div class="cracts">' + cl + '</div>';
    openSheet(h); var inp = document.getElementById('crin'); if (inp) inp.onkeydown = function (e) { if (e.keyCode === 13) join(inp.value); };
  }
  document.addEventListener('click', function (e) {
    var n = e.target; while (n && n !== document && !(n.getAttribute && (n.getAttribute('data-cr') || n.id === 'crTop'))) n = n.parentNode; if (!n || n === document) return;
    var a = n.getAttribute('data-cr');
    if (n.id === 'crTop') sheet();
    else if (a === 'close') closeSheet();
    else if (a === 'host') { closeSheet(); host(); }
    else if (a === 'join') { var i = document.getElementById('crin'); join(i ? i.value : ''); }
    else if (a === 'invite') shareText(X('inviteMsg', joinUrl(C.code), C.code));
    else if (a === 'copy') copyText(joinUrl(C.code));
    else if (a === 'scr') copyText(joinUrl(C.code) + '&screen=1');
    else if (a === 'end') end();
    else if (a === 'leave') leave();
    else if (a === 'back') { closeSheet(); if (C.want) apply(C.want, true); }
  }, false);

  /* ---------- 畫面重畫鉤子：#view 內容被換掉之後（含課文非同步載入完成） ---------- */
  var rt = null;
  function rendered() {
    clearTimeout(rt); rt = setTimeout(function () {
      if (C.role === 'host') setTimeout(snap, 80);
      else if (C.role === 'follow' && C.want && !C.free) { C.tries = 0; settle(); }
      chip();
    }, 80);
  }
  function boot() {
    var v = $('#view'); if (!v) { setTimeout(boot, 200); return; }
    if (window.MutationObserver) new MutationObserver(rendered).observe(v, { childList: true });
    watchTts();
    var tb = document.getElementById('crTop'); if (tb) tb.setAttribute('aria-label', X('title'));
    chip();
    /* 邀請連結 ?join=CODE（&screen=1）或 #/join/CODE：載入後自動加入；網址清乾淨 */
    var q = location.search, jm = q.match(/[?&]join=(\d{6})/), hm = (location.hash || '').match(/^#\/join\/(\d{6})/), jo = null;
    try { jo = ss('cr_j'); } catch (e) { }
    var code = (jm && jm[1]) || (hm && hm[1]) || (jo && jo.j && /^\d{6}$/.test(jo.j) && Date.now() - jo.t < 20000 ? jo.j : '');
    if (code) {
      try { history.replaceState(null, '', location.pathname + (hm ? '#/course' : location.hash)); } catch (e) { }
      setTimeout(function () { join(code); }, 600); return;
    }
    var keep = ss('cr321');
    if (keep && keep.c) setTimeout(function () { if (keep.r === 'host') host(keep.c, true); else join(keep.c); }, 600);
  }
  window.CR = { on: function () { return !!C.role; }, role: function () { return C.role; }, sheet: sheet, host: host, join: join, end: end, leave: leave, page: pageHash };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
