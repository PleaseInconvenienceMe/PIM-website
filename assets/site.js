// Shared by every page: phone menu and the Try free button.
(function () {
  // Close the phone menu after a pick
  document.querySelectorAll('.menu-panel a').forEach(function (a) {
    a.addEventListener('click', function () { a.closest('details').open = false; });
  });

  // Try free: phones go straight to their store; computers get the download pop-up
  var t = document.querySelector('.site-nav a.try');
  if (!t) return;
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  if (ios) t.href = 'https://apps.apple.com/us/app/pim-please-inconvenience-me/id6761953470';
  else if (android) t.href = 'https://play.google.com/store/apps/details?id=com.pleaseinconvenienceme.pim';
  if (ios || android) { t.target = '_blank'; t.rel = 'noopener'; return; }
  var d = document.getElementById('download');
  if (!d) return;
  t.addEventListener('click', function (e) {
    if (typeof d.showModal !== 'function') return;
    e.preventDefault(); d.showModal();
  });
  d.querySelector('.dl-close').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  d.addEventListener('close', function () { t.focus(); });
})();
