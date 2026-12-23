/* Seoul photo slider (cache v162)
   Auto crossfade carousel under the hero. Pauses on hover, focus,
   hidden tab and when scrolled out of view. No autoplay when the
   user prefers reduced motion. Swipe + dots + arrows for manual
   control; vertical scrolling is never blocked. */
(function () {
  'use strict';
  var root = document.getElementById('seoulSlider');
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll('.ss-slide'));
  if (slides.length < 2) return;
  var dotsBox = root.querySelector('.ss-dots');
  var toggleBtn = root.querySelector('.ss-toggle');
  var prevBtn = root.querySelector('.ss-prev');
  var nextBtn = root.querySelector('.ss-next');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var index = 0;
  var timer = null;
  var hovering = false;
  var focused = false;
  var inView = false;
  var userPaused = reduceMotion.matches;
  var INTERVAL = 5500;

  var dots = slides.map(function (slide, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ss-dot';
    var name = slide.getAttribute('data-name') || ('写真' + (i + 1));
    b.setAttribute('aria-label', (i + 1) + '枚目：' + name);
    b.addEventListener('click', function () { go(i); restart(); });
    if (dotsBox) dotsBox.appendChild(b);
    return b;
  });

  function render() {
    slides.forEach(function (slide, i) {
      var active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === index);
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }
  function go(i) {
    index = (i + slides.length) % slides.length;
    render();
  }
  function canPlay() {
    return !userPaused && !hovering && !focused && inView && !document.hidden;
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function start() {
    stop();
    if (!canPlay()) return;
    timer = setInterval(function () { go(index + 1); }, INTERVAL);
  }
  function restart() { start(); }

  function syncToggle() {
    if (!toggleBtn) return;
    toggleBtn.classList.toggle('is-paused', userPaused);
    toggleBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', userPaused
      ? '写真の自動切り替えを再開' : '写真の自動切り替えを一時停止');
  }
  if (toggleBtn) toggleBtn.addEventListener('click', function () {
    userPaused = !userPaused;
    syncToggle();
    if (userPaused) stop(); else start();
  });
  syncToggle();
  if (prevBtn) prevBtn.addEventListener('click', function () { go(index - 1); restart(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { go(index + 1); restart(); });

  root.addEventListener('mouseenter', function () { hovering = true; stop(); });
  root.addEventListener('mouseleave', function () { hovering = false; start(); });
  root.addEventListener('focusin', function (e) {
    if (e.target === toggleBtn) return;
    focused = true; stop();
  });
  root.addEventListener('focusout', function (e) {
    if (!root.contains(e.relatedTarget)) { focused = false; start(); }
  });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { go(index - 1); restart(); }
    else if (e.key === 'ArrowRight') { go(index + 1); restart(); }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', function () {
    if (reduceMotion.matches) { userPaused = true; syncToggle(); stop(); }
  });

  /* Swipe: horizontal intent only, vertical scroll untouched. */
  var startX = null, startY = null;
  root.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    startX = e.clientX; startY = e.clientY;
  }, { passive: true });
  root.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    var dy = e.clientY - startY;
    startX = null; startY = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(index + (dx < 0 ? 1 : -1));
      restart();
    }
  }, { passive: true });
  root.addEventListener('pointercancel', function () { startX = null; startY = null; }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        inView = entry.isIntersecting;
        if (inView) start(); else stop();
      });
    }, { threshold: 0.25 }).observe(root);
  } else {
    inView = true;
  }

  render();
  start();
})();
