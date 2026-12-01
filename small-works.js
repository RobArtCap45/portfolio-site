// Robert Capron — Small Works: pieces without a case study, as a numbered index. Hovering a row
// floats its image beside the pointer; click to see it large with a line about it, arrow keys step through.
// The list lives in projects.js (window.SMALL_WORKS): adding a piece is one line there.
(() => {
  const WORKS = window.SMALL_WORKS || [];
  const grid = document.getElementById('sw-grid');
  if (!grid || !WORKS.length) { const s = document.getElementById('small-works'); if (s) s.hidden = true; return; }
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const meta = w => [w.year, w.tools].filter(Boolean).join(' · ');

  const count = document.getElementById('sw-count');
  if (count) count.textContent = `(${String(WORKS.length).padStart(2, '0')})`;

  // ── LIST — a numbered row per piece; hovering one floats its image beside the pointer ──
  const pad = n => String(n).padStart(2, '0');
  const items = WORKS.map((w, i) => {
    const li = make('li');
    const b = make('button', 'sw-row');
    b.type = 'button';
    b.setAttribute('aria-label', `View ${w.title}`);
    b.append(make('span', 'sw-n micro num', pad(i + 1)), make('span', 'sw-title', w.title),
             make('span', 'sw-kind micro', w.kind || ''), make('span', 'sw-year micro num', w.year || '—'));
    const thumb = make('img', 'sw-thumb');   // phones: a small thumbnail at the end of the row
    thumb.src = w.src; thumb.alt = ''; thumb.loading = 'lazy'; thumb.decoding = 'async';
    b.appendChild(thumb);
    b.addEventListener('click', () => open(i));
    li.appendChild(b); grid.appendChild(li);
    return li;
  });
  if (window.motion) window.motion.reveal(items, null, 60);

  // the floating preview: eased toward the pointer, only while a row is hovered (mouse only)
  const peek = make('div', 'sw-peek');
  peek.setAttribute('aria-hidden', 'true');
  const peekImg = make('img'); peekImg.alt = ''; peek.appendChild(peekImg);
  document.body.appendChild(peek);
  WORKS.forEach(w => { const im = new Image(); im.decoding = 'async'; im.loading = 'lazy'; im.src = w.src; });   // warm the cache
  const pt = { x: 0, y: 0 }, at = { x: 0, y: 0 };
  let peeking = false, raf = 0, lastT = 0;
  function follow(t) {
    const dt = Math.min(0.05, (t - (lastT || t)) / 1000); lastT = t;
    const k = REDUCED ? 1 : 1 - Math.pow(0.0005, dt);
    at.x += (pt.x - at.x) * k; at.y += (pt.y - at.y) * k;
    const h = peek.offsetHeight || 0;
    peek.style.transform = `translate3d(${at.x + 32}px, ${Math.min(at.y - h / 2, innerHeight - h - 16)}px, 0) rotate(-3deg)`;
    raf = peeking || Math.abs(pt.x - at.x) + Math.abs(pt.y - at.y) > 0.5 ? requestAnimationFrame(follow) : 0;
  }
  grid.querySelectorAll('.sw-row').forEach((b, i) => {
    b.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      const w = WORKS[i];
      peekImg.src = w.src;
      if (w.w && w.h) peek.style.aspectRatio = `${w.w} / ${w.h}`;
      if (!peeking) { at.x = pt.x = e.clientX; at.y = pt.y = e.clientY; }
      peeking = true; peek.classList.add('on');
      if (!raf) { lastT = 0; raf = requestAnimationFrame(follow); }
    });
    b.addEventListener('pointerleave', () => { peeking = false; peek.classList.remove('on'); });
  });
  addEventListener('pointermove', e => { pt.x = e.clientX; pt.y = e.clientY; }, { passive: true });

  // ── LIGHTBOX ──
  const box = make('div', 'sw-box');
  box.id = 'sw-box';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'sw-box-title');
  box.setAttribute('aria-hidden', 'true'); box.setAttribute('data-lenis-prevent', '');
  box.innerHTML = `
    <button class="sw-close micro" type="button">Close <span aria-hidden="true">(esc)</span></button>
    <button class="sw-prev" type="button" aria-label="Previous piece">←</button>
    <button class="sw-next" type="button" aria-label="Next piece">→</button>
    <figure class="sw-fig">
      <div class="sw-stage"><img class="sw-img" alt=""></div>
      <figcaption>
        <span class="sw-num micro num"></span>
        <h3 class="display" id="sw-box-title"></h3>
        <span class="sw-meta micro"></span>
        <p class="sw-note"></p>
      </figcaption>
    </figure>`;
  document.body.appendChild(box);
  const q = s => box.querySelector(s);
  const bigImg = q('.sw-img');
  let current = -1, lastFocus = null;

  function show(i) {
    current = (i + WORKS.length) % WORKS.length;
    const w = WORKS[current];
    bigImg.src = w.src; bigImg.alt = w.alt || w.title;
    if (w.w && w.h) { bigImg.width = w.w; bigImg.height = w.h; }
    q('.sw-num').textContent = `${String(current + 1).padStart(2, '0')} / ${String(WORKS.length).padStart(2, '0')}`;
    q('#sw-box-title').textContent = w.title;
    q('.sw-meta').textContent = meta(w);
    q('.sw-meta').hidden = !meta(w);
    q('.sw-note').textContent = w.note || '';
    q('.sw-note').hidden = !w.note;
    const one = WORKS.length < 2;
    q('.sw-prev').hidden = one; q('.sw-next').hidden = one;
  }
  function open(i) {
    lastFocus = document.activeElement;
    peeking = false; peek.classList.remove('on');
    show(i);
    box.setAttribute('aria-hidden', 'false');
    box.classList.add('open');
    document.body.classList.add('sw-open');
    if (window.motion) window.motion.pause();
    q('.sw-close').focus({ preventScroll: true });
  }
  function close() {
    if (!box.classList.contains('open')) return;
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sw-open');
    if (window.motion) window.motion.resume();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  q('.sw-close').addEventListener('click', close);
  q('.sw-prev').addEventListener('click', () => show(current - 1));
  q('.sw-next').addEventListener('click', () => show(current + 1));
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('sw-stage')) close(); });
  addEventListener('keydown', e => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); }
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'Tab') {   // keep focus inside the box
      const f = [...box.querySelectorAll('button:not([hidden])')];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }, true);
  if (REDUCED) box.classList.add('no-motion');
})();
