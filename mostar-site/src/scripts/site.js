// Small, dependency-free enhancements. The site works without this script.
(() => {
  const root = document.documentElement;
  const KEY = 'mostar.theme';
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const sync = () => themeBtn.setAttribute('aria-pressed', String(isDark()));
    themeBtn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) { /* choice lasts for this visit only */ }
      sync();
    });
    systemDark.addEventListener('change', sync);
    sync();
  }

  // Contents: open on wide screens, collapsible on small ones
  const toc = document.getElementById('toc');
  if (toc) {
    const wide = window.matchMedia('(min-width: 1200px)');
    const syncToc = () => { if (wide.matches) toc.setAttribute('open', ''); };
    wide.addEventListener('change', syncToc);
    syncToc();
    const summary = toc.querySelector('summary');
    if (summary) summary.addEventListener('click', (e) => { if (wide.matches) e.preventDefault(); });

    // Highlight the section being read
    const links = {};
    toc.querySelectorAll('a[href^="#"]').forEach((a) => { links[a.getAttribute('href').slice(1)] = a; });
    const setCurrent = (id) => Object.keys(links).forEach((k) => {
      if (k === id) links[k].setAttribute('aria-current', 'true'); else links[k].removeAttribute('aria-current');
    });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setCurrent(visible.target.id);
      }, { rootMargin: '-15% 0px -75% 0px' });
      Object.keys(links).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    }
  }

  // Permalinks on section headings
  document.querySelectorAll('.prose h2[id]').forEach((h) => {
    const a = document.createElement('a');
    a.className = 'anchor';
    a.href = `#${h.id}`;
    a.textContent = '#';
    a.setAttribute('aria-label', 'Link to this section');
    h.appendChild(a);
  });

  // Citation: fill in this page's address and today's date
  const url = location.href.split('#')[0];
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  document.querySelectorAll('.cite-url').forEach((el) => { el.textContent = url; });
  document.querySelectorAll('.cite-date').forEach((el) => { el.textContent = today; });

  // Copy citation
  const status = document.getElementById('copy-status');
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = document.querySelector(btn.getAttribute('data-copy'));
      if (!src || !status) return;
      const text = src.textContent.replace(/\s+/g, ' ').trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => { status.textContent = 'Citation copied.'; },
          () => { status.textContent = 'Copy failed. Select the citation and copy it.'; }
        );
      } else {
        status.textContent = 'Copy is not available here. Select the citation and copy it.';
      }
    });
  });

  // Print
  const printBtn = document.getElementById('print');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  // Hero background field: hero only, quiet, pausable
  const host = document.querySelector('[data-field]');
  if (host) {
    const PAUSE_KEY = 'mostar.background.paused';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canvas = document.createElement('canvas');
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const btn = document.querySelector('[data-field-toggle]');
    let paused = false;
    try { paused = localStorage.getItem(PAUSE_KEY) === '1'; } catch (e) { /* ignore */ }
    let width = 0, height = 0, points = [], raf = 0, last = 0, onScreen = true;
    const MAX_NODES = 28, OPACITY = 0.22, LINK = 140, FRAME = 1000 / 30;
    const color = () => (isDark() ? '#8db8ff' : '#1b3a7a');

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = color();
      ctx.fillStyle = color();
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const d = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
          if (d < LINK) {
            ctx.globalAlpha = OPACITY * (1 - d / LINK) * 0.6;
            ctx.beginPath(); ctx.moveTo(points[i].x, points[i].y); ctx.lineTo(points[j].x, points[j].y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = OPACITY;
      points.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); });
    };
    const step = () => points.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth; height = host.clientHeight;
      canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(8, Math.min(MAX_NODES, Math.floor((width * height) / 40000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: 1 + Math.random() * 1.5,
      }));
      draw();
    };
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!onScreen || document.hidden || t - last < FRAME) return;
      last = t; step(); draw();
    };
    const start = () => { cancelAnimationFrame(raf); if (!paused && !reduce.matches) raf = requestAnimationFrame(loop); };

    new IntersectionObserver(([e]) => { onScreen = Boolean(e && e.isIntersecting); }).observe(host);
    new ResizeObserver(resize).observe(host);
    themeBtn && themeBtn.addEventListener('click', () => setTimeout(draw, 0));
    reduce.addEventListener('change', () => { start(); if (btn) btn.hidden = reduce.matches; });
    if (btn) {
      btn.hidden = reduce.matches;
      btn.setAttribute('aria-pressed', String(paused));
      btn.addEventListener('click', () => {
        paused = !paused;
        btn.setAttribute('aria-pressed', String(paused));
        try { localStorage.setItem(PAUSE_KEY, paused ? '1' : '0'); } catch (e) { /* ignore */ }
        start();
      });
    }
    start();
  }
})();
