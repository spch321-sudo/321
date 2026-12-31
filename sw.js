/* 落實321 Service Worker —— 自動更新版（網路優先）
   ‧ 每次發佈 VER 都不同 → 瀏覽器發現 sw.js 位元組改變就安裝新 SW（register 用 updateViaCache:'none'）
   ‧ install：skipWaiting；預載用 cache:'reload' 繞過 GitHub Pages 約 10 分鐘的 HTTP 快取
   ‧ activate：只刪自己前綴（ls321-）的舊快取——同一個 github.io 網域還有其他 321 App，共用 Cache Storage 不可全刪；
     clients.claim，通知所有頁面；背景中的舊頁面直接帶到新版
   ‧ fetch：HTML／JS／JSON／CSS 網路優先（no-cache），離線才用快取；圖片等快取優先；
     version.json 永遠 no-store；影音與 Range 請求不攔截；範圍外（其他 App）與跨網域不碰
   ‧ 1 秒競速（-rf1105）：網路超過 1 秒沒回就先用快取，網路那份繼續下載並更新快取；tts-audio 是朗讀音檔快取，不以 PFX 開頭，不會被清 */
var VER = '1.4.6-xz1103-xzm1103-rf1105-cs1109-lg1111-st1205-pn1220-bg1221h-sp1222-pn1222-xc1224-sh1226-eco1230-hub1230-td1230-pf1230-gp1230-tp1230-srch1231';
var PFX = 'ls321-';
var V = PFX + VER;
var SHELL = ["./", "./index.html", "./eco321.js", './bgm321.js', "./app.js", "./aud321.js", "./xz2.js", "./xzm.js", "./cpar.js", "./coread.js", "./peerjs.min.js", "./upd321.js", "./manifest.json", "./icon-72.png", "./icon-96.png", "./icon-128.png", "./icon-144.png", "./icon-152.png", "./icon-180.png", "./icon-192.png", "./icon-384.png", "./icon-512.png", "./icon-1024.png", "./data.zh.index.json"];
var HOME = 'index.html';

function mine(k) { return k.indexOf(PFX) === 0; }
function keyOf(href) {
  var u = new URL(href, self.location);
  var p = u.pathname; if (/\/$/.test(p)) p += HOME;
  return u.origin + p;
}

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return fetch(new Request(u, { cache: 'reload' })).then(function (r) { if (r && r.ok) return c.put(keyOf(u), r); })['catch'](function () { });
    }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return mine(k) && k !== V; }).map(function (k) { return caches['delete'](k); }));
  }).then(function () { return self.clients.claim(); }).then(function () {
    return self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  }).then(function (cs) {
    cs.forEach(function (c) {
      try { c.postMessage({ t: 'sw-updated', v: VER }); } catch (x) { }
      if (c.visibilityState === 'hidden' && c.navigate) { try { c.navigate(c.url); } catch (x) { } }
    });
  }));
});

self.addEventListener('message', function (e) {
  if (e.data === 'skip' || e.data === 'SKIP_WAITING' || (e.data && (e.data.type === 'SKIP_WAITING' || e.data.type === 'skip-waiting'))) self.skipWaiting();
});

self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u; try { u = new URL(r.url); } catch (x) { return; }
  if (u.origin !== self.location.origin) return;
  var p = u.pathname;
  var scope = new URL('./', self.location).pathname;
  if (p.indexOf(scope) !== 0) return;
  if (/\.(mp3|m4a|aac|wav|ogg|opus|mp4|mov|webm)$/i.test(p) || r.headers.get('range')) return;

  if (/version\.json$/.test(p)) {
    e.respondWith(fetch(u.origin + p + '?t=' + Date.now(), { cache: 'no-store' })['catch'](function () {
      return new Response('{}', { headers: { 'Content-Type': 'application/json' } });
    }));
    return;
  }

  var nav = r.mode === 'navigate' || /\.html$/.test(p) || /\/$/.test(p);
  if (nav || /\.(json|js|css|webmanifest)$/.test(p)) {
    var key = keyOf(u.href);
    e.respondWith(shellFetch(r, u, p, key, nav, scope));
    return;
  }

  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (h) {
    return h || fetch(r).then(function (resp) {
      if (resp && resp.ok) { var cp = resp.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
      return resp;
    });
  }));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ("focus" in list[i]) return list[i].focus(); }
    if (self.clients.openWindow) return self.clients.openWindow("./index.html#/today");
  }));
});

/* 網路優先，但最多等 SHELL_WAIT 毫秒：超過就先用「完全相同」的快取（沒有快取就繼續等網路）；網路那份回來後更新快取。
   只有導覽請求才可以退回首頁（程式檔退回 HTML 會被當 JS 執行而出錯）。 */
var SHELL_WAIT = 1000;
function cacheLookup(r, u, key, nav, scope) {
  return caches.match(key).then(function (h) {
    if (h) return h;
    return caches.match(r, { ignoreSearch: true }).then(function (h2) {
      return h2 || (nav ? caches.match(u.origin + scope + HOME) : undefined);
    });
  });
}
function shellFetch(r, u, p, key, nav, scope) {
  var net = fetch(u.origin + p + u.search, { cache: 'no-cache', credentials: 'same-origin' }).then(function (resp) {
    if (resp && resp.ok) { var cp = resp.clone(); caches.open(V).then(function (c) { c.put(key, cp); }); }
    return resp;
  });
  var netSafe = net['catch'](function () { return cacheLookup(r, u, key, nav, scope).then(function (h) { if (h) return h; return net; }); });
  var timer = new Promise(function (res) {
    setTimeout(function () { cacheLookup(r, u, key, nav, scope).then(function (h) { if (h) res(h); }); }, SHELL_WAIT);
  });
  return Promise.race([netSafe, timer]);
}
