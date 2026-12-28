/* Visitor counting: Cloudflare Web Analytics */
(function () {
  var s = document.createElement('script');
  s.type = 'module';
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "23a3ab46eda24aeb9f98de29cdb00d2f"}');
  document.body.appendChild(s);
  /* First time a resort is saved in this browser: count it once as /saved/resort */
  window.addEventListener('bsd-save', function (e) {
    var id = String(e.detail || ''), k = 'bsd-counted', a = [];
    if (!/^[a-z0-9]{2,24}$/.test(id)) return;
    try { a = JSON.parse(localStorage.getItem(k)) || []; } catch (x) {}
    if (a.indexOf(id) >= 0) return;
    a.push(id);
    try { localStorage.setItem(k, JSON.stringify(a)); } catch (x) {}
    var f = document.createElement('iframe');
    f.hidden = true;
    f.title = 'counter';
    f.src = '/saved.html#' + id;
    document.body.appendChild(f);
    setTimeout(function () { f.remove(); }, 15000);
  });
})();
