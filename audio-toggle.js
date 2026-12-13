(function () {
  'use strict';

  var KEY = 'topikAudioOn';

  function isOn() {
    try {
      return localStorage.getItem(KEY) !== '0';
    } catch (e) {
      return true;
    }
  }

  function setOn(on) {
    try {
      localStorage.setItem(KEY, on ? '1' : '0');
    } catch (e) { /* 保存できない環境ではそのまま続行 */ }
    if (!on && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* noop */ }
    }
    render();
  }

  // すべての音声再生（TTS）は speechSynthesis.speak を通るため、
  // ここで一括してゲートする。オフの間は自動再生・手動再生とも鳴らさない。
  if ('speechSynthesis' in window) {
    try {
      var ss = window.speechSynthesis;
      var originalSpeak = ss.speak.bind(ss);
      ss.speak = function (utterance) {
        if (!isOn()) return;
        return originalSpeak(utterance);
      };
    } catch (e) { /* ゲートできない環境では従来動作 */ }
  }

  window.TopikAudio = {
    isOn: isOn,
    setOn: setOn,
    toggle: function () { setOn(!isOn()); }
  };

  var style = document.createElement('style');
  style.textContent =
    '.topik-audio-toggle{position:fixed;right:12px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:60;' +
    'display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;min-height:44px;padding:11px 16px;border-radius:999px;' +
    'border:1px solid #17456E;background:#17456E;color:#fff;font-size:13px;font-weight:700;' +
    'box-shadow:0 4px 14px rgba(11,34,57,.25);cursor:pointer;font-family:inherit}' +
    '.topik-audio-toggle.is-off{background:#fff;color:#5D7183;border-color:#B9C6D2;box-shadow:0 4px 14px rgba(11,34,57,.12)}' +
    '@media (max-width:480px){.topik-audio-toggle{bottom:calc(84px + env(safe-area-inset-bottom))}}';

  var button = null;

  function render() {
    if (!button) return;
    var on = isOn();
    button.textContent = on ? '🔊 音声オン' : '🔇 音声オフ';
    button.classList.toggle('is-off', !on);
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.setAttribute('aria-label', on ? '音声をオフにする' : '音声をオンにする');
  }

  function mount() {
    if (button || !document.body) return;
    document.head.appendChild(style);
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'topik-audio-toggle';
    button.addEventListener('click', function () { setOn(!isOn()); });
    document.body.appendChild(button);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
