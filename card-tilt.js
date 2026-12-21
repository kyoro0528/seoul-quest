/* ============================================================
   TOPIK STUDY — 3D card tilt (cache v160)
   Top-page cards tilt gently toward the pointer with a soft
   gold glare that follows it. Progressive enhancement only:
   - fine pointers with hover only (mouse / pen); touch keeps
     the existing :active press-down and normal scrolling.
   - prefers-reduced-motion: nothing is installed.
   - cards still running the v157 scroll-reveal (.rv-item) are
     skipped until the reveal finishes, so transforms never
     fight.
   - purpose rows are borderless editorial rows, so only their
     photo tilts; surface cards (bento / menu / entry / travel)
     tilt as a whole.
   ============================================================ */
(() => {
  'use strict';
  try {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const style = document.createElement('style');
    style.textContent = [
      '.tilt-ready{position:relative}',
      '.tilt-ready:not(.rv-item){transition:transform .28s ease,box-shadow .28s ease}',
      '.tilt-ready.tilt-active{transition-duration:.09s;will-change:transform;z-index:1}',
      '.tilt-glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .28s ease;background:radial-gradient(520px circle at var(--tilt-gx,50%) var(--tilt-gy,50%),rgba(239,212,147,.20),rgba(239,212,147,0) 46%)}',
      '.tilt-active>.tilt-glare{opacity:1}',
      '@media (prefers-reduced-motion:reduce){.tilt-ready{transition:none}.tilt-glare{display:none}}'
    ].join('\n');
    document.head.appendChild(style);

    // [selector, max tilt degrees, tilt the photo child instead]
    const groups = [
      ['#home .purpose-grid a', 7, '.p-photo'],
      ['.bento-tile', 6, null],
      ['.learning-menu-card', 5, null],
      ['.home-entry-card', 5, null],
      ['.travel-utility-card', 5, null]
    ];

    const seen = new Set();
    groups.forEach(([selector, maxDeg, childSelector]) => {
      document.querySelectorAll(selector).forEach((host) => {
        const el = childSelector ? host.querySelector(childSelector) : host;
        if (!el || seen.has(el)) return;
        seen.add(el);
        el.classList.add('tilt-ready');
        const glare = document.createElement('span');
        glare.className = 'tilt-glare';
        glare.setAttribute('aria-hidden', 'true');
        el.appendChild(glare);

        let raf = 0;
        let lastEvent = null;
        const apply = () => {
          raf = 0;
          if (!lastEvent) return;
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const px = (lastEvent.clientX - rect.left) / rect.width;
          const py = (lastEvent.clientY - rect.top) / rect.height;
          const cx = Math.min(1, Math.max(0, px));
          const cy = Math.min(1, Math.max(0, py));
          const rotateY = (cx - 0.5) * 2 * maxDeg;
          const rotateX = (0.5 - cy) * 2 * maxDeg;
          el.style.transform =
            'perspective(820px) rotateX(' + rotateX.toFixed(2) + 'deg)' +
            ' rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-2px)';
          el.style.setProperty('--tilt-gx', (cx * 100).toFixed(1) + '%');
          el.style.setProperty('--tilt-gy', (cy * 100).toFixed(1) + '%');
        };
        const reset = () => {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
          lastEvent = null;
          el.classList.remove('tilt-active');
          el.style.transform = '';
        };

        host.addEventListener('pointermove', (event) => {
          if (event.pointerType === 'touch') return;
          if (host.classList.contains('rv-item') ||
              el.classList.contains('rv-item')) return;
          lastEvent = event;
          el.classList.add('tilt-active');
          if (!raf) raf = requestAnimationFrame(apply);
        }, { passive: true });
        host.addEventListener('pointerleave', reset, { passive: true });
        host.addEventListener('pointercancel', reset, { passive: true });
        host.addEventListener('blur', reset, true);
      });
    });
  } catch (_) { /* tilt is an enhancement; cards stay as they were */ }
})();
