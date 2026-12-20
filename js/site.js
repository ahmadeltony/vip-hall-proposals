(function () {
  'use strict';
  // One film plays at a time.
  document.addEventListener('play', function (e) {
    document.querySelectorAll('video').forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);

  // Lightbox for the gallery.
  var lb = document.getElementById('lb');
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-full]'));
  if (!lb || !items.length) return;
  var img = lb.querySelector('.lb-stage img');
  var cap = lb.querySelector('.lb-cap');
  var count = lb.querySelector('.lb-count');
  var idx = 0, opener = null;

  function show(i) {
    idx = (i + items.length) % items.length;
    var it = items[idx];
    img.src = it.getAttribute('data-full');
    img.alt = it.querySelector('img').alt;
    cap.textContent = it.getAttribute('data-cap') || '';
    count.textContent = (idx + 1) + ' من ' + items.length;
    var nxt = new Image(); nxt.src = items[(idx + 1) % items.length].getAttribute('data-full');
  }
  function open(i, btn) {
    opener = btn; show(i);
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    lb.querySelector('.close').focus();
  }
  function close() { if (lb.open) lb.close(); }
  lb.addEventListener('close', function () { img.removeAttribute('src'); if (opener) opener.focus(); });

  items.forEach(function (b, i) { b.addEventListener('click', function () { open(i, b); }); });
  lb.querySelector('.close').addEventListener('click', close);
  lb.querySelector('.next').addEventListener('click', function () { show(idx + 1); });
  lb.querySelector('.prev').addEventListener('click', function () { show(idx - 1); });
  lb.addEventListener('keydown', function (e) {
    // Right-to-left page: the left arrow moves forward.
    if (e.key === 'ArrowLeft') { show(idx + 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { show(idx - 1); e.preventDefault(); }
    else if (e.key === 'Home') { show(0); e.preventDefault(); }
    else if (e.key === 'End') { show(items.length - 1); e.preventDefault(); }
  });
  lb.querySelector('.lb-stage').addEventListener('click', function (e) { if (e.target === this) close(); });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(dx > 0 ? idx + 1 : idx - 1);
  });
})();
