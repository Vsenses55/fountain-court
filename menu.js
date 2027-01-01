/* Interactive Light Series: springy horizontal stretch for the .series menu.
   Pills widen as the pointer nears them and the whole bar lengthens with them.
   Height and corner radius are never touched. Shared by every page. */
(() => {
  const STRETCH = 36;     // px a fully hovered pill grows by
  const DAMPING = 0.74;   // bounce: lower = calmer, higher = springier (keep under 0.9)
  const SPRING = 0.19;    // how quickly pills chase the pointer
  const REACH = 100;      // px over which neighbouring pills join in
  const ACTIVE = 0.35;    // how much the current page's pill takes part
  const CLEAR = 16;       // px to keep between the bar and the logo / "now playing"

  const nav = document.querySelector('.series');
  if (!nav) return;
  const mouse = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const pills = [...nav.querySelectorAll('a')].map(el => ({
    el, current: el.hasAttribute('aria-current'), letters: el.textContent.trim().length, x: 0, v: 0, to: 0
  }));
  let pointer = null, raf = 0, last = 0, owed = 0, stretch = STRETCH, stale = true;

  function reset() {
    cancelAnimationFrame(raf); raf = 0; stale = true;
    for (const p of pills) { p.x = p.v = p.to = 0; p.el.removeAttribute('style'); }
  }

  // resting sizes, and how much room there is before the bar would reach its neighbours
  function measure() {
    reset();
    const bar = nav.getBoundingClientRect(), mid = bar.left + bar.width / 2;
    for (const p of pills) {
      const r = p.el.getBoundingClientRect(), c = getComputedStyle(p.el);
      p.w = r.width; p.c = r.left + r.width / 2 - mid;
      p.pad = parseFloat(c.paddingLeft); p.ls = parseFloat(c.letterSpacing) || 0;
    }
    let room = Math.min(bar.left, innerWidth - bar.right) - CLEAR;
    for (const el of document.querySelectorAll('.brand, .now')) {
      const r = el.getBoundingClientRect();
      if (!r.width || r.top > bar.bottom || r.bottom < bar.top) continue;
      room = Math.min(room, (r.left > mid ? r.left - bar.right : bar.left - r.right) - CLEAR);
    }
    // with neighbours joining in, the bar can grow by about 1.6 pills' worth, half on each side
    stretch = Math.max(0, Math.min(STRETCH, room * 2 / 1.6));
    stale = false;
  }

  function aim() {
    for (const p of pills) {
      const d = pointer === null ? REACH : Math.max(0, Math.abs(pointer - p.c) - p.w * 0.3);
      p.to = d < REACH ? (0.5 + 0.5 * Math.cos(Math.PI * d / REACH)) * (p.current ? ACTIVE : 1) : 0;
    }
  }

  function draw() {
    for (const p of pills) {
      const grow = stretch * p.x, s = p.el.style;
      s.paddingLeft = s.paddingRight = p.pad + grow / 4 + 'px';
      s.letterSpacing = p.ls + grow / 2 / p.letters + 'px';
      if (p.current) continue;
      const k = Math.max(0, Math.min(1, p.x));
      s.transition = 'none';
      s.color = `rgba(236, 233, 255, ${0.5 + 0.5 * k})`;
      s.backgroundColor = `rgba(255, 255, 255, ${0.09 * k})`;
    }
  }

  function tick(now) {
    owed += Math.min(50, now - last); last = now;
    let moving = true;
    while (owed >= 1000 / 60) {
      owed -= 1000 / 60; moving = false;
      for (const p of pills) {
        p.v = (p.v + (p.to - p.x) * SPRING) * DAMPING; p.x += p.v;
        if (Math.abs(p.v) > 0.0008 || Math.abs(p.to - p.x) > 0.0008) moving = true;
      }
    }
    if (moving) { draw(); raf = requestAnimationFrame(tick); return; }
    raf = 0;
    if (pointer === null) reset(); else draw();
  }

  function go(x) {
    if (!mouse.matches || calm.matches) return;
    if (x !== null && stale) measure();
    if (stale) return;
    pointer = x; aim();
    if (!raf) { last = performance.now(); owed = 1000 / 60; raf = requestAnimationFrame(tick); }
  }

  nav.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') go(e.clientX - innerWidth / 2); });
  nav.addEventListener('pointerleave', () => go(null));
  for (const p of pills) {
    p.el.addEventListener('focus', () => {
      if (!p.el.matches(':focus-visible')) return;
      if (stale && mouse.matches && !calm.matches) measure();
      go(p.c);
    });
    p.el.addEventListener('blur', () => go(null));
  }
  const clear = () => { pointer = null; reset(); };
  addEventListener('resize', clear);
  addEventListener('pageshow', clear);
  mouse.addEventListener('change', clear);
  calm.addEventListener('change', clear);
})();
