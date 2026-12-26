/* Chiptune menu-loop + UI blip kieu game (Web Audio, sinh bang code, khong can file).
   Mac dinh TAT; nut loa goc tren phai; nho lua chon bang localStorage. */
(() => {
  const KEY = 'sfx';
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  let on = false;
  try { on = localStorage.getItem(KEY) === 'on'; } catch (e) { /* bo qua */ }
  let ctx = null;
  let bus = null; // sfx + nhac di qua day

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sfx-toggle';
  document.body.appendChild(btn);
  const render = () => {
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    btn.title = btn.getAttribute('aria-label');
    btn.innerHTML = '<i class="fa-solid ' + (on ? 'fa-volume-high' : 'fa-volume-xmark') + '"></i>';
  };

  const ensure = () => {
    if (!ctx) {
      ctx = new AC();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 4200; // bo bot do gat cua song vuong
      bus = ctx.createGain();
      bus.gain.value = 0.9;
      bus.connect(lp).connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };

  /* ---------------- Primitive ---------------- */
  const tone = (t, f0, f1, dur, vol, type, dest) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest || bus);
    o.start(t);
    o.stop(t + dur + 0.02);
  };
  let noiseBuf = null;
  const noise = (t, dur, vol, hp, dest) => {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = hp;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(dest || bus);
    s.start(t);
    s.stop(t + dur);
  };

  /* ---------------- SFX: blip 8-bit ---------------- */
  const sfx = {
    hover: () => { if (on) tone(ctx.currentTime, 880, 1175, 0.05, 0.035, 'square'); },
    click: () => { // "coin": hai nac len nhanh
      if (!on) return;
      const t = ctx.currentTime;
      tone(t, 988, 988, 0.07, 0.05, 'square');
      tone(t + 0.07, 1319, 1319, 0.16, 0.05, 'square');
    },
    slide: () => { // "power-up": quet len bang tam giac
      if (!on) return;
      const t = ctx.currentTime;
      tone(t, 220, 880, 0.28, 0.06, 'triangle');
      tone(t + 0.04, 330, 1320, 0.28, 0.025, 'square');
    },
    on: () => {
      const t = ctx.currentTime;
      [523, 659, 784, 1047].forEach((f, i) => tone(t + i * 0.07, f, f, 0.12, 0.05, 'square'));
    },
  };

  /* ---------------- Nhac: menu-loop chiptune ---------------- */
  const BPM = 92;
  const STEP = 60 / BPM / 4; // 1/16
  // Am - F - C - G, moi hop am 1 ngay (16 buoc), arp 4 nac + bass
  const PROG = [
    { bass: 55.0,  arp: [220.0, 261.63, 329.63, 440.0] },
    { bass: 43.65, arp: [174.61, 261.63, 349.23, 440.0] },
    { bass: 65.41, arp: [196.0, 261.63, 329.63, 392.0] },
    { bass: 49.0,  arp: [196.0, 246.94, 293.66, 392.0] },
  ];
  const LEAD = [440, 523.25, 587.33, 659.25, 783.99]; // am tiet A minor pentatonic
  let music = null;

  const startMusic = () => {
    if (music) return;
    ensure();
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, ctx.currentTime);
    out.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 1.5);
    out.connect(bus);

    let step = 0;
    let next = ctx.currentTime + 0.1;
    const m = { out, timer: null };
    const schedule = () => {
      while (next < ctx.currentTime + 0.3) {
        const bar = Math.floor(step / 16) % PROG.length;
        const s = step % 16;
        const ch = PROG[bar];
        // arp: lap 0,1,2,3,2,1 ... tren 16 buoc (nac 8)
        const arpIdx = [0, 1, 2, 3, 2, 1, 2, 3][s % 8];
        tone(next, ch.arp[arpIdx], ch.arp[arpIdx], STEP * 1.6, 0.035, 'square', out);
        if (s === 0 || s === 6 || s === 8 || s === 14) tone(next, ch.bass * 2, ch.bass * 2, STEP * 2.2, 0.09, 'triangle', out);
        if (s === 0 || s === 8) tone(next, 130, 42, 0.16, 0.16, 'sine', out); // kick
        if (s % 4 === 2) noise(next, 0.04, 0.045, 7000, out);               // hat
        if (s === 4 || s === 12) noise(next, 0.1, 0.05, 1800, out);         // snare nhe
        // giai dieu thua o cuoi moi 2 ngay
        if (bar % 2 === 1 && (s === 3 || s === 7 || s === 11) && Math.random() < 0.7) {
          const f = LEAD[Math.floor(Math.random() * LEAD.length)];
          tone(next, f, f, STEP * 3, 0.03, 'square', out);
        }
        next += STEP;
        step++;
      }
    };
    schedule();
    m.timer = setInterval(schedule, 100);
    music = m;
  };

  const stopMusic = () => {
    if (!music) return;
    const m = music;
    music = null;
    clearInterval(m.timer);
    const t = ctx.currentTime;
    m.out.gain.cancelScheduledValues(t);
    m.out.gain.setValueAtTime(Math.max(m.out.gain.value, 0.0001), t);
    m.out.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    setTimeout(() => m.out.disconnect(), 1000);
  };

  /* ---------------- Dieu khien ---------------- */
  btn.addEventListener('click', () => {
    on = !on;
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* bo qua */ }
    render();
    if (on) { ensure(); sfx.on(); startMusic(); } else stopMusic();
  });
  render();
  if (on) { // da bat tu truoc: cho cu cham dau tien (trinh duyet chan autoplay)
    const resume = () => { if (on) { ensure(); startMusic(); } };
    ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => document.addEventListener(ev, resume, { once: true }));
  }

  const TARGETS = '.cta-btn, .skill-card, .qa-card, .contact-item, .project-expand-btn, .portfolio-tab-btn, ' +
    '.next-slide-btn, .prev-slide-btn, .theme-toggle-btn, .lang-toggle button, a.project-event-note';

  let lastHover = 0;
  document.addEventListener('mouseover', (e) => {
    if (!on || !ctx || !window.matchMedia('(pointer: fine)').matches) return;
    const el = e.target.closest && e.target.closest(TARGETS);
    if (!el || el.contains(e.relatedTarget)) return;
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    sfx.hover();
  });
  document.addEventListener('click', (e) => {
    if (!on || !ctx || !e.target.closest) return;
    if (e.target.closest('.sfx-toggle')) return;
    if (e.target.closest(TARGETS)) sfx.click();
  });

  let lastSlide = 0;
  new MutationObserver((list) => {
    if (!on || !ctx) return;
    for (const m of list) {
      const el = m.target;
      if (el.dataset.sl === 'current' && el.style.getPropertyValue('--si') === '0') {
        const now = performance.now();
        if (now - lastSlide > 900) { lastSlide = now; sfx.slide(); }
        break;
      }
    }
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-sl'] });

  // Phat video gameplay -> tat nhac de nghe am thanh game
  document.addEventListener('play', (e) => {
    if (e.target && e.target.tagName === 'VIDEO' && on) {
      on = false;
      stopMusic();
      render();
    }
  }, true);
})();
