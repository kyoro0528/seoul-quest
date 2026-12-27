/* Daily marquee words: picks 20 words from the site's vocab data (window.V,
   built by vocab.js + vocab-extra.js + vocab-level2.js) with a date seed, so
   the band shows the same words all day and changes the next day.
   Static HTML words (with readings) remain as the no-JS / error fallback. */
(function () {
  'use strict';
  var band = document.querySelector('.ko-marquee');
  if (!band) return;
  var track = band.querySelector('.mq-track');
  if (!track) return;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  try {
    if (window.V) {
      var pool = [];
      var seen = {};
      Object.keys(window.V).forEach(function (cat) {
        (window.V[cat] || []).forEach(function (w) {
          if (!w || !w[0] || !w[1] || !w[2]) return;
          var ko = String(w[0]).trim();
          // Band-friendly words only: short, no spaces or punctuation.
          if (ko.length < 1 || ko.length > 6) return;
          if (!/^[\uAC00-\uD7A3]+$/.test(ko)) return;
          if (seen[ko]) return;
          seen[ko] = true;
          pool.push([ko, String(w[1]).trim(), String(w[2]).trim()]);
        });
      });
      if (pool.length >= 20) {
        var now = new Date();
        var seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
        var rand = mulberry32(seed);
        for (var i = pool.length - 1; i > 0; i--) {
          var j = Math.floor(rand() * (i + 1));
          var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
        }
        var picked = pool.slice(0, 20);
        var buildSet = function () {
          var set = document.createElement('div');
          set.className = 'mq-set';
          picked.forEach(function (w) {
            var item = document.createElement('span');
            item.className = 'mq-item';
            var b = document.createElement('b');
            b.lang = 'ko';
            b.textContent = w[0];
            var em = document.createElement('em');
            em.textContent = w[1];
            var it = document.createElement('i');
            it.textContent = w[2];
            item.appendChild(b);
            item.appendChild(em);
            item.appendChild(it);
            set.appendChild(item);
          });
          return set;
        };
        track.textContent = '';
        track.appendChild(buildSet());
        track.appendChild(buildSet());
      }
    }
  } catch (e) { /* keep static fallback words */ }

  // Pause while the tab is hidden or the band is off-screen (saves battery).
  var visible = true;
  var onScreen = true;
  var update = function () {
    band.classList.toggle('mq-paused', !(visible && onScreen));
  };
  document.addEventListener('visibilitychange', function () {
    visible = !document.hidden;
    update();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      update();
    }).observe(band);
  }
  update();
})();
