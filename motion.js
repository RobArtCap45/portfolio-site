// Robert Capron — motion layer, shared by every page: smooth scrolling (Lenis) and quick reveals
// as things scroll into view. Reduced motion → native scrolling, no reveals.
//
//   window.motion.setScroll(y)        jump the page (keeps Lenis in sync)
//   window.motion.shiftScroll(dy)     move the page by dy without losing an in-flight smooth scroll
//   window.motion.reveal(nodes, root) fade nodes up as they enter view (root: a scrolling element)
//   window.motion.pause() / resume()  stop page scrolling while a full-screen sheet is open
(() => {
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  // ── ONE LOOP ──
  if (lenis) requestAnimationFrame(function frame(now) { lenis.raf(now); requestAnimationFrame(frame); });
  // the floating label tag (posters, stickers) follows the pointer
  const tag = document.getElementById('tag');
  if (tag) addEventListener('pointermove', e => { tag.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`; }, { passive: true });
})();
