/* يحوّل صفحات الأقسام القديمة للتصميم الجديد ويحفظ utm. Prepared by Ahmed Mostafa El-Tayar · Performance Marketing & Growth */
(function () {
  try {
    var m = location.pathname.match(/\/pages\/lp\d+\/(\d+)/), M = { 779528439: 'exp', 1637917795: 'studio', 1457503259: 'occ', 1282283878: 'corp', 1174234721: 'school', 864928620: 'visit' }, k = m && M[m[1]];
    if (!k || window.top !== window || !/beehive-art\.com$/.test(location.hostname) || sessionStorage.getItem('bh') === '0') return;
    var q = new URLSearchParams(location.search); q.set('bhp', k);
    document.documentElement.style.visibility = 'hidden';
    location.replace('/ar?' + q + location.hash);
  } catch (e) { document.documentElement.style.visibility = ''; }
})();
