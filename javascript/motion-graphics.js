/* Motion graphics: chi so stagger, hinh nen troi, parallax theo chuot.
   Phan CSS nam cuoi css/main.css. Khong sua noi dung text (giu nguyen i18n). */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // --- Chi so stagger cho cac dong tieu de va cac the con ---
  $$('.hero-title > span').forEach((el, i) => el.style.setProperty('--li', i));
  ['.hero-cta .cta-btn', '.skills-wrapper .skill-card', '.qa-grid .qa-card',
    '.project-info > *', '.tech-breakdown > *', '.contact-grid > *'].forEach((sel) => {
    const groups = new Map();
    $$(sel).forEach((el) => {
      const p = el.parentElement;
      const n = groups.get(p) || 0;
      el.style.setProperty('--ci', n);
      groups.set(p, n + 1);
    });
  });

  if (reduce) return;

  // --- Blob troi cho cac section con lai ---
  const addBlobs = (host, specs) => {
    if (!host) return;
    const wrap = document.createElement('div');
    wrap.className = 'mg-shapes';
    wrap.setAttribute('aria-hidden', 'true');
    specs.forEach(([cls, top, side, delay]) => {
      const b = document.createElement('div');
      b.className = 'mg-shape mg-blob ' + cls;
      b.style.top = top;
      b.style.left = b.style.right = 'auto';
      b.style.bottom = 'auto';
      b.style[side[0]] = side[1];
      b.style.animationDelay = delay;
      wrap.appendChild(b);
    });
    host.prepend(wrap);
  };
  addBlobs($('#skills'), [['mg-blob--a', '-10%', ['right', '-10vw'], '0s']]);
  addBlobs($('#projects'), [
    ['mg-blob--a', '4%', ['left', '-14vw'], '-3s'],
    ['mg-blob--b', '38%', ['right', '-14vw'], '-8s'],
    ['mg-blob--a', '70%', ['left', '-12vw'], '-12s'],
  ]);
  addBlobs($('.footer'), [['mg-blob--b', '-30%', ['left', '10vw'], '-5s']]);

  // --- Hinh nen troi trong hero ---
  const hero = $('#hero');
  if (!hero) return;
  const shapes = document.createElement('div');
  shapes.className = 'mg-shapes';
  shapes.setAttribute('aria-hidden', 'true');
  const defs = [['mg-blob mg-blob--a', 30], ['mg-blob mg-blob--b', -40], ['mg-ring', 55], ['mg-cross', -70]];
  const layers = [];
  defs.forEach(([cls, depth]) => {
    const d = document.createElement('div');
    d.className = 'mg-shape ' + cls;
    shapes.appendChild(d);
    layers.push([d, depth]);
  });
  hero.prepend(shapes);

  // --- Parallax theo chuot (dung thuoc tinh `translate`, khong de len transform) ---
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const cover = $('#hero .hero-cover');
  const avatar = $('#hero .hero-avatar');
  if (cover) layers.push([cover, 14]);
  if (avatar) layers.push([avatar, -22]);

  let tx = 0, ty = 0, x = 0, y = 0, running = false;
  const tick = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    if (window.scrollY < window.innerHeight * 1.2) {
      layers.forEach(([el, d]) => { el.style.translate = `${(x * d).toFixed(2)}px ${(y * d).toFixed(2)}px`; });
    }
    if (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001) requestAnimationFrame(tick);
    else running = false;
  };
  window.addEventListener('pointermove', (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
    if (!running) { running = true; requestAnimationFrame(tick); }
  }, { passive: true });
})();
