// Robert Capron — Small Works: pieces without a case study, shown in full colour at their real
// shapes. Click one to see it large with a line about it; arrow keys step through the rest.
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

  // ── GRID ──
  const items = WORKS.map((w, i) => {
    const b = make('button', 'sw-item');
    b.type = 'button';
    b.setAttribute('aria-label', `View ${w.title}`);
    const img = make('img');
    img.src = w.src; img.alt = w.alt || w.title; img.loading = 'lazy'; img.decoding = 'async';
    if (w.w && w.h) { img.width = w.w; img.height = w.h; }
    const cap = make('span', 'sw-cap');
    cap.append(make('span', 'sw-title', w.title), make('span', 'sw-meta micro', meta(w)));
    b.append(img, cap);
    b.addEventListener('click', () => open(i));
    const tag = document.getElementById('tag');
    if (tag) {
      b.addEventListener('pointerenter', () => { tag.textContent = 'View ↗'; tag.classList.add('on'); });
      b.addEventListener('pointerleave', () => tag.classList.remove('on'));
    }
    grid.appendChild(b);
    return b;
  });
  if (window.motion) window.motion.reveal(items, null, 70);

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
    const tag = document.getElementById('tag'); if (tag) tag.classList.remove('on');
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
