/* ============================================================
   TOPIK STUDY — modern web platform enhancements (cache v146)
   Progressive enhancement only. Every feature is feature-detected
   and wrapped so unsupported browsers keep the previous behavior:
     1. View Transitions helper for in-page screen switches
        (cross-page opt-in lives in design-system.css).
     2. Speculation Rules: prefetch major learning pages on hover
        (eagerness: moderate). Prefetch only — pages are never
        executed in the background, so no analytics or learning
        records are touched before the user actually navigates.
     3. Wake Lock: keep the screen on during mock exams.
     4. Badging: show the current study streak on the app icon.
   5. Scroll reveal: headings and cards fade/rise in as they
      enter the viewport (never on study question screens).
   Loaded on every page via site-footer.js injection, plus an
   explicit <script> tag on the pages without the shared footer.
   ============================================================ */
window.TopikModernTech = (() => {
  'use strict';

  const reducedMotion = () => {
    try { return matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch (_) { return false; }
  };

  /* ---------- 1. View Transitions (same-document) ---------- */
  let vtBusy = false;
  let vtPending = null;
  // Runs `update` inside a view transition when supported.
  // Returns true when the transition machinery took over (the update
  // may run asynchronously); false when the caller should run the
  // update itself right away (unsupported / reduced motion / error).
  function transition(update) {
    if (typeof document.startViewTransition !== 'function' || reducedMotion()) return false;
    if (document.visibilityState === 'hidden') return false;
    if (vtBusy) { vtPending = update; return true; }
    vtBusy = true;
    try {
      const vt = document.startViewTransition(update);
      const done = () => {
        vtBusy = false;
        const next = vtPending;
        vtPending = null;
        if (next) transition(next);
      };
      if (vt && vt.finished && typeof vt.finished.then === 'function') {
        vt.finished.then(done, done);
      } else {
        done();
      }
      return true;
    } catch (_) {
      vtBusy = false;
      return false;
    }
  }

  /* ---------- 2. Speculation Rules (prefetch) ---------- */
  function installSpeculationRules() {
    try {
      if (!window.HTMLScriptElement ||
          typeof HTMLScriptElement.supports !== 'function' ||
          !HTMLScriptElement.supports('speculationrules')) return;
      if (document.querySelector('script[type="speculationrules"]')) return;
      const conn = navigator.connection;
      if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) return;
      const rules = {
        prefetch: [{
          source: 'document',
          where: {
            and: [
              { href_matches: [
                '/', '/topik1-vocabulary', '/topik1-grammar',
                '/topik1-listening', '/topik1-reading', '/topik1-practice',
                '/topik1-mock-exam', '/korean-phrase-cards', '/mistakes',
                '/study-plan', '/dictation', '/shadowing', '/speaking-practice'
              ] },
              { not: { selector_matches: '[data-no-prefetch]' } }
            ]
          },
          eagerness: 'moderate'
        }]
      };
      const script = document.createElement('script');
      script.type = 'speculationrules';
      script.textContent = JSON.stringify(rules);
      document.head.append(script);
    } catch (_) { /* prefetch is an optimization only */ }
  }

  /* ---------- 3. Wake Lock (mock exams) ---------- */
  let wakeSentinel = null;
  let wakeWanted = false;
  async function acquireWakeLock() {
    if (!wakeWanted || wakeSentinel || !('wakeLock' in navigator)) return;
    if (document.visibilityState !== 'visible') return;
    try {
      wakeSentinel = await navigator.wakeLock.request('screen');
      wakeSentinel.addEventListener('release', () => { wakeSentinel = null; });
    } catch (_) {
      wakeSentinel = null; // e.g. low battery: keep going without it
    }
  }
  function wakeLockStart() {
    wakeWanted = true;
    acquireWakeLock();
  }
  function wakeLockStop() {
    wakeWanted = false;
    const sentinel = wakeSentinel;
    wakeSentinel = null;
    if (sentinel) {
      try {
        const p = sentinel.release();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (_) { /* already released */ }
    }
  }
  document.addEventListener('visibilitychange', () => {
    // The browser releases the lock when the tab is hidden;
    // re-acquire when the user comes back mid-exam.
    if (document.visibilityState === 'visible') acquireWakeLock();
  });
  addEventListener('pagehide', wakeLockStop);

  /* ---------- 4. Badging (study streak on the app icon) ---------- */
  // Same current-streak rule as the dashboard streak card:
  // consecutive studied days (summary().days seconds > 0) ending
  // today, or ending yesterday if today is not studied yet.
  function currentStreak(days) {
    const studied = key => (Number(days && days[key]) || 0) > 0;
    const keyOf = d => d.toLocaleDateString('sv-SE');
    const runEnding = end => {
      let n = 0;
      const cursor = new Date(end);
      while (studied(keyOf(cursor))) {
        n++;
        cursor.setDate(cursor.getDate() - 1);
      }
      return n;
    };
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    if (studied(keyOf(today))) return runEnding(today);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return runEnding(yesterday);
  }

  let badgeTimer = null;
  async function updateBadge() {
    try {
      if (!('setAppBadge' in navigator)) return;
      const storage = window.TopikLearningStorage;
      if (!storage || typeof storage.summary !== 'function') return;
      if (storage.ready && typeof storage.ready.then === 'function') {
        await storage.ready;
      }
      const streak = currentStreak(storage.summary().days || {});
      if (streak > 0) {
        await navigator.setAppBadge(streak);
      } else if ('clearAppBadge' in navigator) {
        await navigator.clearAppBadge();
      }
    } catch (_) { /* badge is decorative */ }
  }
  function scheduleBadgeUpdate() {
    // learning-storage.js may still be loading (site-footer injects
    // it asynchronously on pages that do not include it directly).
    let tries = 0;
    const attempt = () => {
      if (window.TopikLearningStorage || tries++ >= 20) {
        updateBadge();
        return;
      }
      badgeTimer = setTimeout(attempt, 500);
    };
    attempt();
  }


  /* ---------- 5. Dark mode toggle ---------- */
  // Stored choice: localStorage "topikTheme" = auto | light | dark
  // (device-local, not synced; same treatment as topikAudioOn).
  // The initial theme is applied before first paint by an inline
  // script in every page's <head>; this module owns the toggle UI
  // and live OS-preference changes while in auto mode.
  const THEME_KEY = 'topikTheme';
  const themeMedia = (() => {
    try { return matchMedia('(prefers-color-scheme: dark)'); }
    catch (_) { return null; }
  })();
  function themeSetting() {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return (v === 'light' || v === 'dark') ? v : 'auto';
    } catch (_) { return 'auto'; }
  }
  function applyTheme() {
    const setting = themeSetting();
    const dark = setting === 'dark' ||
      (setting === 'auto' && themeMedia && themeMedia.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    return setting;
  }
  let themeButton = null;
  function renderThemeButton() {
    if (!themeButton) return;
    const setting = themeSetting();
    const name = setting === 'dark' ? 'ダーク' : setting === 'light' ? 'ライト' : '自動';
    const icon = setting === 'dark' ? '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.18em;flex:none"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' : setting === 'light' ? '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.18em;flex:none"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.18em;flex:none"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>';
    themeButton.innerHTML = icon + ' ' + name;
    themeButton.setAttribute('aria-label',
      '表示テーマ: ' + name + '（タップで切り替え）');
  }
  function installThemeToggle() {
    try {
      applyTheme();
      const style = document.createElement('style');
      style.textContent =
        '.topik-theme-toggle{position:fixed;left:12px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:60;' +
        'display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;min-height:44px;padding:11px 16px;border-radius:999px;' +
        'border:1px solid #17456E;background:#17456E;color:#fff;font-size:13px;font-weight:700;' +
        'box-shadow:0 4px 14px rgba(11,34,57,.25);cursor:pointer;font-family:inherit}' +
        'html[data-theme="dark"] .topik-theme-toggle{background:#132A3F;border-color:#C2A054;color:#EFD493}' +
        '@media (max-width:480px){.topik-theme-toggle{bottom:calc(84px + env(safe-area-inset-bottom))}}';
      document.head.append(style);
      themeButton = document.createElement('button');
      themeButton.type = 'button';
      themeButton.className = 'topik-theme-toggle';
      themeButton.addEventListener('click', () => {
        const next = themeSetting() === 'auto' ? 'dark'
          : themeSetting() === 'dark' ? 'light' : 'auto';
        try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
        applyTheme();
        renderThemeButton();
      });
      const mount = () => {
        if (document.body && !themeButton.isConnected) {
          document.body.append(themeButton);
          renderThemeButton();
        }
      };
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount, { once: true });
      } else {
        mount();
      }
      if (themeMedia && typeof themeMedia.addEventListener === 'function') {
        themeMedia.addEventListener('change', () => {
          if (themeSetting() === 'auto') applyTheme();
        });
      }
    } catch (_) { /* theme toggle is an enhancement */ }
  }


  /* ---------- 5. Scroll reveal ---------- */
  // Headings and cards fade in with a slight rise as they enter the
  // viewport. Safety rules:
  // - reduced-motion or no IntersectionObserver: nothing is hidden.
  // - elements already in view at setup are left untouched, so the
  //   first screen never waits and there is no flash of hidden text.
  // - study screens (questions / choices / explanations) are not
  //   targeted; selectors cover the top page and guide headings.
  // - the hidden state is only ever added by this script, so with
  //   JavaScript disabled or failing, everything stays visible.
  function installScrollReveal() {
    try {
      if (reducedMotion()) return;
      if (!('IntersectionObserver' in window)) return;
      const selectors = [
        '#home .purpose-grid a', '#home .home-entry-card',
        '#home-catalog .seo-link', '.learning-menu-card',
        '.dash-grid .dash-card',
        '#home h2', '.stats-band h2', '.bento h2', '.seo-home h2',
        '.menu-section-title',
        '.page-band .eyebrow', '.page-band h1',
        '.content h2', 'article h2', '.toc li'
      ];
      const seen = new Set();
      const targets = [];
      selectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el, i) => {
          if (seen.has(el)) return;
          seen.add(el);
          const hidden = !el.offsetParent &&
            getComputedStyle(el).position !== 'fixed';
          if (!hidden &&
              el.getBoundingClientRect().top < innerHeight * 0.92) return;
          el.classList.add('rv-item');
          const delay = (i % 6) * 60;
          el.dataset.rvDelay = String(delay);
          el.style.transitionDelay = delay + 'ms';
          targets.push(el);
        });
      });
      if (!targets.length) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          el.classList.add('rv-in');
          const delay = parseInt(el.dataset.rvDelay || '0', 10);
          setTimeout(() => {
            el.classList.remove('rv-item', 'rv-in');
            el.style.transitionDelay = '';
            delete el.dataset.rvDelay;
          }, delay + 700);
        });
      }, { threshold: 0.12 });
      targets.forEach((el) => io.observe(el));
    } catch (_) {
      document.querySelectorAll('.rv-item').forEach((el) => {
        el.classList.remove('rv-item', 'rv-in');
        el.style.transitionDelay = '';
      });
    }
  }

  /* ---------- install ---------- */
  installThemeToggle();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installScrollReveal, { once: true });
  } else {
    installScrollReveal();
  }
  installSpeculationRules();
  if ('setAppBadge' in navigator) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', scheduleBadgeUpdate, { once: true });
    } else {
      scheduleBadgeUpdate();
    }
    addEventListener('learning-ready', updateBadge);
    addEventListener('storage', updateBadge);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') updateBadge();
    });
    // Pick up records written by studying on this same page.
    setInterval(() => {
      if (document.visibilityState === 'visible') updateBadge();
    }, 60000);
  }

  return { transition, wakeLockStart, wakeLockStop, updateBadge };
})();
