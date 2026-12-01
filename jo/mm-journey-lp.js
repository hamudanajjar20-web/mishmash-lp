/* مشماش | تتبع رحلة العميلة برقم مجهول - نسخة صفحة الأردن (lp.mishmash-sa.com/jo/) */
(function () {
  try {
    var GA = ['G-6B5TZ8VMBK'], K = 'mm_j', MAX = 15;
    var ls = (function () { try { localStorage.setItem('mm_t', '1'); localStorage.removeItem('mm_t'); return localStorage; } catch (e) { return null; } })();
    function ck(n) { var m = document.cookie.match('(?:^|; )' + n + '=([^;]*)'); return m ? decodeURIComponent(m[1]) : null; }
    function setck(n, v) { try { document.cookie = n + '=' + encodeURIComponent(v) + ';path=/;domain=.mishmash-sa.com;max-age=34560000;SameSite=Lax;Secure'; } catch (e) {} }
    function load() { try { return JSON.parse((ls && ls.getItem(K)) || 'null'); } catch (e) { return null; } }
    function save(d) { try { ls && ls.setItem(K, JSON.stringify(d)); } catch (e) {} }
    function rid() { var s = ''; for (var i = 0; i < 10; i++) s += 'abcdefghjkmnpqrstuvwxyz23456789'.charAt(Math.floor(Math.random() * 31)); return 'v' + s; }

    var d = load() || {};
    d.v = d.v || ck('mm_vid') || rid();
    d.t = d.t || [];
    setck('mm_vid', d.v);

    var ua = navigator.userAgent || '';
    var dev = /iPhone|iPod/.test(ua) ? 'iphone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ipad' : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'android' : 'android_tablet') : /Windows|Macintosh|Linux/.test(ua) ? 'desktop' : 'other';
    var app = /Instagram/.test(ua) ? 'instagram' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'facebook' : /musical_ly|TikTok|BytedanceWebview/i.test(ua) ? 'tiktok' : /Snapchat/.test(ua) ? 'snapchat' : 'browser';

    var q = new URLSearchParams(location.search);
    function g(k) { var x = q.get(k); return x ? x.slice(0, 90) : ''; }
    var src = g('utm_source') || (q.get('fbclid') ? 'meta' : q.get('ttclid') ? 'tiktok' : q.get('ScCid') ? 'snap' : q.get('gclid') ? 'google' : '');
    var ad = g('utm_content') || g('ad_id') || g('utm_id');
    var isNew = false;
    if (src || ad) {
      var key = [src, g('utm_campaign'), ad].join('|');
      var last = d.t[d.t.length - 1];
      /* نفس الإعلان خلال 30 دقيقة = نفس الضغطة (تحديث صفحة) */
      if (!last || last.k !== key || Date.now() - last.ts > 1800000) {
        d.t.push({ k: key, s: src, c: g('utm_campaign'), a: ad || '(no-ad)', ts: Date.now(), dv: dev });
        if (d.t.length > MAX) d.t = [d.t[0]].concat(d.t.slice(-(MAX - 1)));
        d.n = (d.n || 0) + 1;
        isNew = true;
      }
    }
    save(d);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    var first = d.t[0], lastT = d.t[d.t.length - 1];
    var path = d.t.map(function (t) { return t.a; }).join(' > ');
    if (path.length > 100) path = '…' + path.slice(-99);
    var base = {
      send_to: GA, mm_vid: d.v, mm_device: dev, mm_app: app,
      mm_clicks: d.n || 0,
      mm_first_ad: first ? first.a : '(direct)', mm_last_ad: lastT ? lastT.a : '(direct)', mm_path: path || '(direct)'
    };
    gtag('set', 'user_properties', { mm_vid: d.v, mm_device: dev, mm_first_ad: base.mm_first_ad });
    if (isNew) gtag('event', 'mm_ad_click', base);

    /* Clarity: نفس الرقم عشان نقدر نشوف تسجيلات نفس العميلة */
    (function cl(n) { try { if (typeof window.clarity === 'function') { window.clarity('set', 'mm_vid', d.v); window.clarity('set', 'mm_last_ad', base.mm_last_ad); } else if (n < 10) setTimeout(function () { cl(n + 1); }, 1000); } catch (e) {} })(0);

    base.mm_market = 'jo';
    /* الطلب هنا = ضغطة واتساب */
    window.mmTrack = function (name, extra) {
      try { var p = {}; for (var k in base) p[k] = base[k]; for (var x in (extra || {})) p[x] = extra[x]; gtag('event', name, p); } catch (e) {}
    };
  } catch (err) { /* ما نكسر الصفحة أبداً */ }
})();
