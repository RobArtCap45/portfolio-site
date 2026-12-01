// Robert Capron — motion layer, shared by every page: smooth scrolling (Lenis), a trailing
// cursor, and quick reveals as things scroll into view. Everything runs on one requestAnimationFrame
// loop, at the display's own rate. Reduced motion → native scrolling, no reveals, a cursor that
// doesn't trail.
//
//   window.motion.setScroll(y)        jump the page (keeps Lenis in sync)
//   window.motion.shiftScroll(dy)     move the page by dy without losing an in-flight smooth scroll
//   window.motion.reveal(nodes, root) fade nodes up as they enter view (root: a scrolling element)
//   window.motion.pause() / resume()  stop page scrolling while a full-screen sheet is open
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;

  // ── SMOOTH SCROLL ──
  let lenis = null;
  if (!REDUCED && window.Lenis) {
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, smoothWheel: true, syncTouch: false });
    // same-page links (#work, #about …) glide instead of jumping
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      const id = a.getAttribute('href');
      const el = id.length > 1 && document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { duration: 1.1, easing: t => 1 - Math.pow(1 - t, 4) });
    });
  }

  const motion = window.motion = {
    lenis,
    setScroll(y) {
      if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); }
      else scrollTo(0, y);
    },
    shiftScroll(dy) {
      if (!lenis) { scrollTo(0, Math.max(0, scrollY + dy)); return; }
      const target = lenis.targetScroll + dy;
      lenis.resize();
      lenis.scrollTo(Math.max(0, scrollY + dy), { immediate: true, force: true });
      lenis.scrollTo(Math.max(0, target), { force: true });
    },
    pause() { if (lenis) lenis.stop(); },
    resume() { if (lenis) lenis.start(); },
    reveal() {},
  };

  // ── REVEALS — fade up 18px, fast, once ──
  if (!REDUCED && 'IntersectionObserver' in window) {
    const observers = new Map();
    const observerFor = scroller => {
      if (!observers.has(scroller)) {
        observers.set(scroller, new IntersectionObserver(es => es.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.classList.add('rv-in');
          observers.get(scroller).unobserve(e.target);
        }), { root: scroller || null, rootMargin: '0px 0px -8% 0px', threshold: 0.01 }));
      }
      return observers.get(scroller);
    };
    // stagger: siblings revealed together step in 60ms apart (capped, so long lists don't drag)
    motion.reveal = (nodes, scroller, stagger = 60) => {
      const io = observerFor(scroller);
      [...nodes].forEach((el, i) => {
        if (!el || el.classList.contains('rv')) return;
        el.classList.add('rv');
        el.style.setProperty('--rv-d', `${Math.min(i, 5) * stagger}ms`);
        io.observe(el);
      });
    };
  }

  // ── CURSOR — a pixel that follows closely and a ring that trails it ──
  // The ring grows over anything clickable and shows a word when the target has data-cursor.
  const tag = document.getElementById('tag');   // the long-label tag (stickers etc.) rides with the ring
  let cur = null;
  if (FINE) {
    cur = document.createElement('div');
    cur.id = 'cursor';
    cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<div class="cur-ring"><span class="cur-label"></span></div><div class="cur-dot"></div>';
    document.body.appendChild(cur);
    root.classList.add('has-cursor');
  }
  const ring = cur && cur.querySelector('.cur-ring'), dot = cur && cur.querySelector('.cur-dot'), label = cur && cur.querySelector('.cur-label');
  const p = { x: innerWidth / 2, y: innerHeight / 2 }, r = { ...p }, d = { ...p };
  let shown = false, hoverEl = null;
  const HOVER = 'a, button, [role="button"], label, summary, select, .card, .sw-item';

  if (cur) {
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      p.x = e.clientX; p.y = e.clientY;
      if (!shown) { shown = true; r.x = d.x = p.x; r.y = d.y = p.y; cur.classList.add('on'); }
    }, { passive: true });
    // leaving the window (or moving into an iframe, which has its own cursor) hides it
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) { shown = false; cur.classList.remove('on'); } });
    addEventListener('blur', () => { shown = false; cur.classList.remove('on'); });
    addEventListener('pointerdown', () => cur.classList.add('down'));
    addEventListener('pointerup', () => cur.classList.remove('down'));
    document.addEventListener('pointerover', e => {
      const el = e.target.closest && e.target.closest(HOVER);
      if (el === hoverEl) return;
      hoverEl = el;
      const word = el && el.dataset.cursor;
      cur.classList.toggle('hover', !!el);
      cur.classList.toggle('labelled', !!word);
      label.textContent = word || '';
    });
    // text fields keep the real I-beam
    document.addEventListener('focusin', e => { if (e.target.matches('input, textarea, select')) cur.classList.add('typing'); });
    document.addEventListener('focusout', () => cur.classList.remove('typing'));
  }

  // ── ONE LOOP ──
  let last = performance.now();
  (function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (lenis) lenis.raf(now);
    if (!cur || !shown) return;
    // frame-rate independent easing: the dot nearly sticks to the pointer, the ring trails
    const kd = REDUCED ? 1 : 1 - Math.pow(1e-9, dt), kr = REDUCED ? 1 : 1 - Math.pow(1e-4, dt);
    d.x += (p.x - d.x) * kd; d.y += (p.y - d.y) * kd;
    r.x += (p.x - r.x) * kr; r.y += (p.y - r.y) * kr;
    dot.style.transform = `translate3d(${d.x}px, ${d.y}px, 0)`;
    ring.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
    if (tag) tag.style.transform = `translate3d(${r.x + 26}px, ${r.y + 22}px, 0)`;
  })(last);
  // the long-label tag follows the raw pointer when there's no custom cursor
  if (tag && !cur) addEventListener('pointermove', e => { tag.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`; }, { passive: true });
})();
