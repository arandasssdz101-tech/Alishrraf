// Boot fallback: shows a reload card if the app bundle fails to mount.
// External file (not inline) so the CSP can keep script-src 'self'.
(function () {
  if (typeof window === 'undefined') return;
  window.__APP_MOUNTED__ = false;
  var shown = false;
  function showBootFallback(reason) {
    if (window.__APP_MOUNTED__ || shown) return;
    shown = true;
    var root = document.getElementById('root');
    if (!root || root.childNodes.length > 0) return;
    var box = document.createElement('div');
    box.setAttribute('dir', 'rtl');
    box.style.cssText =
      'min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#f8fafc;font-family:system-ui,-apple-system,sans-serif;color:#0f172a;';
    var card = document.createElement('div');
    card.style.cssText =
      'max-width:420px;width:100%;background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:28px;text-align:center;box-shadow:0 4px 20px rgba(15,23,42,0.06);';
    var title = document.createElement('h1');
    title.textContent = 'تعذر تحميل التطبيق';
    title.style.cssText = 'margin:0 0 8px;font-size:20px;font-weight:700;';
    var msg = document.createElement('p');
    msg.textContent = 'حدث خطأ أثناء تشغيل الصفحة. اضغط على إعادة المحاولة لتحديث الملفات المؤقتة.';
    msg.style.cssText = 'margin:0 0 18px;font-size:14px;color:#475569;line-height:1.6;';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'إعادة التحميل وتحديث الكاش';
    btn.style.cssText =
      'width:100%;padding:12px 16px;border:0;border-radius:12px;background:#0d9488;color:#fff;font-size:15px;font-weight:600;cursor:pointer;';
    btn.onclick = function () {
      var p = [];
      if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
        p.push(
          navigator.serviceWorker.getRegistrations().then(function (regs) {
            return Promise.all(regs.map(function (r) { return r.unregister(); }));
          })
        );
      }
      if ('caches' in window && caches.keys) {
        p.push(
          caches.keys().then(function (keys) {
            return Promise.all(keys.map(function (k) { return caches.delete(k); }));
          })
        );
      }
      Promise.all(p).finally(function () {
        window.location.reload();
      });
    };
    card.appendChild(title);
    card.appendChild(msg);
    if (reason) {
      var details = document.createElement('pre');
      details.textContent = String(reason).slice(0, 240);
      details.style.cssText =
        'margin:0 0 16px;padding:10px;border-radius:10px;background:#f1f5f9;color:#b91c1c;font-size:11px;text-align:left;direction:ltr;white-space:pre-wrap;word-break:break-word;';
      card.appendChild(details);
    }
    card.appendChild(btn);
    box.appendChild(card);
    root.appendChild(box);
  }
  window.addEventListener(
    'error',
    function (ev) {
      if (window.__APP_MOUNTED__) return;
      var msg = (ev && ev.message) || (ev && ev.target && ev.target.src) || 'Script load error';
      showBootFallback(msg);
    },
    true
  );
  window.addEventListener('unhandledrejection', function (ev) {
    if (window.__APP_MOUNTED__) return;
    var r = ev && ev.reason;
    showBootFallback((r && r.message) || r || 'Unhandled startup error');
  });
})();
