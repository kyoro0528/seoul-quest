/* mascot-hoya.js v1 (cache v159)
   Mascot "Hoya" motion layer. Loaded only on pages that show the mascot.
   - Gentle float/breathing on every mascot <img> (CSS, staggered per image)
   - Tap/click: small hop + a short Korean phrase bubble (reading + Japanese)
   - Celebration hop when a result block (resultHoya / panelHoya /
     latestHoya / trialResult) becomes visible; cheering pose also gets a
     praise bubble
   Blinking lives inside mascot-hoya.svg itself, so it works everywhere the
   image is shown, even without this script.
   Safety: prefers-reduced-motion stops all motion (bubble still shows,
   static). No layout changes (transform only), nothing overlays study
   questions except the small bubble next to the mascot itself, which
   hides on scroll / resize / tab switch. If this script fails or is
   disabled, the mascot simply shows as before. */
(function () {
  'use strict';
  if (window.__hoyaMotion) return;
  window.__hoyaMotion = true;

  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var PHRASES = [
    ['안녕하세요!', 'アンニョンハセヨ', 'こんにちは！'],
    ['같이 공부해요!', 'カッチ コンブヘヨ', '一緒に勉強しましょう！'],
    ['할 수 있어요!', 'ハル ス イッソヨ', 'できますよ！'],
    ['조금씩 해요.', 'チョグムッシク ヘヨ', '少しずつやりましょう。'],
    ['잘하고 있어요!', 'チャラゴ イッソヨ', 'よくやっています！'],
    ['포기하지 마세요.', 'ポギハジ マセヨ', 'あきらめないでください。'],
    ['오늘도 파이팅!', 'オヌルド パイティン', '今日もファイト！'],
    ['쉬는 것도 중요해요.', 'シヌン ゴット チュンヨヘヨ', '休むことも大切です。']
  ];
  var PRAISE = ['잘했어요!', 'チャレッソヨ', 'よくできました！'];

  var css = [
    'img[src*="mascot-hoya"]{animation:hoya-float 3.8s ease-in-out infinite alternate;',
    'animation-delay:var(--hoya-delay,0s);transform-origin:50% 92%;cursor:pointer;',
    '-webkit-tap-highlight-color:transparent}',
    '@keyframes hoya-float{from{transform:translateY(0) scale(1)}',
    'to{transform:translateY(-3px) scale(1.015)}}',
    'img[src*="mascot-hoya"].hoya-hop{animation:hoya-hop .55s ease}',
    'img[src*="mascot-hoya"].hoya-celebrate{animation:hoya-hop .5s ease 2}',
    '@keyframes hoya-hop{0%{transform:translateY(0) scale(1,1)}',
    '30%{transform:translateY(-12px) scale(.98,1.04)}',
    '55%{transform:translateY(0) scale(1.05,.94)}',
    '75%{transform:translateY(-5px) scale(1,1.02)}',
    '100%{transform:translateY(0) scale(1,1)}}',
    '.hoya-bubble{position:fixed;z-index:999;max-width:min(240px,80vw);',
    'background:var(--ds-surface,#ffffff);color:var(--ds-ink,#142635);',
    'border:1px solid var(--ds-line,#e2dccf);border-top:3px solid var(--ds-gold,#c2a054);',
    'border-radius:12px;padding:8px 12px 9px;pointer-events:none;',
    'font:13px/1.55 "Noto Sans JP",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;',
    'box-shadow:0 6px 18px rgba(8,26,44,.16)}',
    '.hoya-bubble .hb-ko{display:block;font-size:16px;font-weight:800;letter-spacing:.01em}',
    '.hoya-bubble .hb-kana{display:block;color:var(--ds-muted,#5d7183);font-size:11.5px}',
    '.hoya-bubble .hb-ja{display:block;font-size:12.5px}',
    '.hoya-bubble::after{content:"";position:absolute;left:var(--tail-x,50%);',
    'width:10px;height:10px;background:var(--ds-surface,#ffffff);',
    'border-right:1px solid var(--ds-line,#e2dccf);',
    'border-bottom:1px solid var(--ds-line,#e2dccf);',
    'transform:translateX(-50%) rotate(45deg)}',
    '.hoya-bubble.above::after{bottom:-6px}',
    '.hoya-bubble.below::after{top:-6px;transform:translateX(-50%) rotate(225deg)}',
    '@media (prefers-reduced-motion:reduce){',
    'img[src*="mascot-hoya"],img[src*="mascot-hoya"].hoya-hop,',
    'img[src*="mascot-hoya"].hoya-celebrate{animation:none}}'
  ].join('');

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    /* Stagger the float phase per mascot so several on one screen do not
       bob in unison. Dynamic mascots (e.g. the weekly-plan header) are
       picked up by the observer; the CSS selector alone already floats
       them even before/without this. */
    function stagger(img) {
      if (img.__hoyaStaggered) return;
      img.__hoyaStaggered = true;
      img.style.setProperty('--hoya-delay',
        '-' + (Math.random() * 3.8).toFixed(2) + 's');
    }
    function scan(root) {
      if (!root || !root.querySelectorAll) return;
      var imgs = root.querySelectorAll('img[src*="mascot-hoya"]');
      for (var i = 0; i < imgs.length; i++) stagger(imgs[i]);
    }
    scan(document);
    if (window.MutationObserver && document.body) {
      new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var added = records[i].addedNodes;
          for (var j = 0; j < added.length; j++) {
            var node = added[j];
            if (node.nodeType !== 1) continue;
            if (node.tagName === 'IMG' &&
                (node.getAttribute('src') || '').indexOf('mascot-hoya') >= 0) {
              stagger(node);
            } else {
              scan(node);
            }
          }
        }
      }).observe(document.body, { childList: true, subtree: true });
    }

    /* --- phrase bubble --- */
    var bubble = null;
    var hideTimer = null;
    var lastPhrase = -1;

    function hideBubble() {
      if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
      if (bubble && bubble.parentNode) bubble.parentNode.removeChild(bubble);
      bubble = null;
    }

    function showBubble(img, phrase) {
      hideBubble();
      bubble = document.createElement('div');
      bubble.className = 'hoya-bubble';
      bubble.setAttribute('aria-live', 'polite');
      var ko = document.createElement('span');
      ko.className = 'hb-ko';
      ko.setAttribute('lang', 'ko');
      ko.textContent = phrase[0];
      var kana = document.createElement('span');
      kana.className = 'hb-kana';
      kana.textContent = phrase[1];
      var ja = document.createElement('span');
      ja.className = 'hb-ja';
      ja.textContent = phrase[2];
      bubble.appendChild(ko);
      bubble.appendChild(kana);
      bubble.appendChild(ja);
      document.body.appendChild(bubble);

      var rect = img.getBoundingClientRect();
      var bw = bubble.offsetWidth;
      var bh = bubble.offsetHeight;
      var centerX = rect.left + rect.width / 2;
      var left = Math.max(8, Math.min(centerX - bw / 2,
        window.innerWidth - bw - 8));
      var above = rect.top - bh - 12 >= 8;
      bubble.classList.add(above ? 'above' : 'below');
      bubble.style.left = left + 'px';
      bubble.style.top = (above ? rect.top - bh - 12
        : rect.bottom + 12) + 'px';
      bubble.style.setProperty('--tail-x',
        Math.max(16, Math.min(centerX - left, bw - 16)) + 'px');

      hideTimer = setTimeout(hideBubble, 2800);
    }

    function hop(img, celebrate) {
      if (reduced || !img) return;
      var cls = celebrate ? 'hoya-celebrate' : 'hoya-hop';
      img.classList.remove('hoya-hop', 'hoya-celebrate');
      /* restart the animation even on rapid repeated taps */
      void img.offsetWidth;
      img.classList.add(cls);
      img.addEventListener('animationend', function done() {
        img.classList.remove(cls);
        img.removeEventListener('animationend', done);
      });
    }

    document.addEventListener('click', function (event) {
      var img = event.target;
      if (img && img.tagName === 'IMG' &&
          (img.getAttribute('src') || '').indexOf('mascot-hoya') >= 0) {
        hop(img, false);
        var idx = Math.floor(Math.random() * PHRASES.length);
        if (idx === lastPhrase) idx = (idx + 1) % PHRASES.length;
        lastPhrase = idx;
        showBubble(img, PHRASES[idx]);
      } else if (bubble) {
        hideBubble();
      }
    });

    window.addEventListener('scroll', hideBubble, { passive: true });
    window.addEventListener('resize', hideBubble);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) hideBubble();
    });

    /* --- celebration when a result block appears --- */
    function watchResult(el, praise) {
      if (!el || !window.MutationObserver) return;
      function visible() {
        return !el.hidden && !el.classList.contains('hidden');
      }
      var wasVisible = visible();
      new MutationObserver(function () {
        var nowVisible = visible();
        if (nowVisible && !wasVisible) {
          var img = el.querySelector('img[src*="mascot-hoya"]');
          if (img) {
            var cheering = (img.getAttribute('src') || '')
              .indexOf('mascot-hoya-cheer') >= 0;
            hop(img, cheering);
            if (cheering && praise) {
              /* let the hop start before the bubble anchors to the image */
              setTimeout(function () { showBubble(img, PRAISE); },
                reduced ? 0 : 350);
            }
          }
        }
        wasVisible = nowVisible;
      }).observe(el, { attributes: true,
        attributeFilter: ['hidden', 'class'] });
    }
    watchResult(document.getElementById('resultHoya'), true);
    watchResult(document.getElementById('panelHoya'), true);
    watchResult(document.getElementById('trialResult'), true);
    /* latestHoya (exam-results page) appears on page load, so hop only,
       no praise bubble on every visit. */
    watchResult(document.getElementById('latestHoya'), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
