/* =========================================================
   INNOVATIVE STUDIO — interactions & scroll animation
   ========================================================= */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof gsap !== 'undefined';
  if (hasGSAP && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  /* ---------- Year ---------- */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Inject expertise icons (inline SVG) ---------- */
  const ICONS = {
    identity: '<path d="M20.6 3.4l-9-1a2 2 0 0 0-1.6.6L2.5 10.5a2 2 0 0 0 0 2.8l6.2 6.2a2 2 0 0 0 2.8 0l7.5-7.5a2 2 0 0 0 .6-1.6l-1-9a2 2 0 0 0-.5-1zM16 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
    print: '<path d="M6 3h12v5H6zM4 8h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2v3H6v-3H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zm4 8v3h8v-3zm9-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
    mega: '<path d="M3 10v4a2 2 0 0 0 2 2h1l2 5h2l-1.5-5H11l8 4V5l-8 4H5a2 2 0 0 0-2 2zm18-2.5v9a3 3 0 0 0 0-9z"/>',
    social: '<path d="M18 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    large: '<path d="M3 4h18v2H3zm1 3h16v11h-4v3h-2v-3h-4v3H8v-3H4zm3 3v5h10v-5z"/>',
    merch: '<path d="M12 2l2.2 3.6L18 6l-1.5 3.6L20 12l-3.5 1.2L18 17l-4-.6L12 20l-2-3.6L6 17l1.5-3.8L4 12l3.5-2.4L6 6l3.8-.4z"/>',
    store: '<path d="M4 4h16l1.5 5a2.5 2.5 0 0 1-4.5 1.8A2.5 2.5 0 0 1 12 9a2.5 2.5 0 0 1-5 1.8A2.5 2.5 0 0 1 2.5 9zM5 12.5V20h6v-5h2v5h6v-7.5a4 4 0 0 1-3.5-.6A4 4 0 0 1 12 12a4 4 0 0 1-3.5-.6 4 4 0 0 1-3.5.6z"/>',
    pack: '<path d="M12 2l9 4.5v11L12 22 3 17.5v-11zm0 2.3L6 7l6 3 6-3zM5 8.8v7.4l6 3v-7.4zm14 0l-6 3v7.4l6-3z"/>'
  };
  document.querySelectorAll('.xcard__icon').forEach((el) => {
    const k = el.getAttribute('data-icon');
    if (ICONS[k]) el.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ICONS[k] + '</svg>';
  });

  /* ---------- Preloader ---------- */
  const pre = document.getElementById('preloader');
  const fill = document.getElementById('preloaderFill');
  const count = document.getElementById('preloaderCount');
  let p = 0;
  const dur = reduce ? 200 : 1100;
  const start = performance.now();
  function loadTick(now) {
    const t = Math.min((now - start) / dur, 1);
    p = Math.round((1 - Math.pow(1 - t, 3)) * 100);
    if (fill) fill.style.width = p + '%';
    if (count) count.textContent = p;
    if (t < 1) { requestAnimationFrame(loadTick); }
    else if (pre) {
      pre.classList.add('done');
      document.body.classList.add('loaded');
      playIntro();
    }
  }
  requestAnimationFrame(loadTick);

  /* ---------- Hero intro ---------- */
  function playIntro() {
    if (!hasGSAP || reduce) {
      document.querySelectorAll('.hero__title .line > span, .hero .reveal-up').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .line > span', { yPercent: 115, duration: 1.1, stagger: 0.12 })
      .from('.hero__eyebrow', { y: 24, opacity: 0, duration: 0.8 }, '-=0.8')
      .from('.hero__sub', { y: 24, opacity: 0, duration: 0.8 }, '-=0.7')
      .from('.hero__actions', { y: 24, opacity: 0, duration: 0.8 }, '-=0.7')
      .from('.hero__scroll, .hero__marquee', { opacity: 0, duration: 0.8 }, '-=0.5');
    // neutralize CSS reveal on hero
    document.querySelectorAll('.hero .reveal-up').forEach(e => e.classList.add('in'));
  }

  /* ---------- Camera HUD Scroll Sync ---------- */
  const hudFocal = document.getElementById('hudFocal');
  const hudAperture = document.getElementById('hudAperture');
  const hudShutter = document.getElementById('hudShutter');
  const hudIso = document.getElementById('hudIso');
  const hudFocusIndicator = document.getElementById('hudFocusIndicator');

  if (hudFocal && hudAperture && hudShutter && hudIso && hudFocusIndicator) {
    const focalSteps = [
      { p: 0.15, val: '24mm' },
      { p: 0.35, val: '35mm' },
      { p: 0.55, val: '50mm' },
      { p: 0.75, val: '85mm' },
      { p: 0.90, val: '135mm' },
      { p: 1.01, val: '200mm' }
    ];
    const apertureSteps = [
      { p: 0.15, val: 'f/1.2' },
      { p: 0.35, val: 'f/1.8' },
      { p: 0.55, val: 'f/2.8' },
      { p: 0.75, val: 'f/5.6' },
      { p: 0.90, val: 'f/8.0' },
      { p: 1.01, val: 'f/11' }
    ];
    const shutterSteps = [
      { p: 0.15, val: '1/2000s' },
      { p: 0.35, val: '1/1000s' },
      { p: 0.55, val: '1/500s' },
      { p: 0.75, val: '1/250s' },
      { p: 0.90, val: '1/125s' },
      { p: 1.01, val: '1/60s' }
    ];
    const isoSteps = [
      { p: 0.15, val: '64' },
      { p: 0.35, val: '100' },
      { p: 0.55, val: '200' },
      { p: 0.75, val: '400' },
      { p: 0.90, val: '800' },
      { p: 1.01, val: '1600' }
    ];

    window.addEventListener('scroll', () => {
      const h = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = h > 0 ? window.scrollY / h : 0;
      
      // Update vertical focus gauge top position
      hudFocusIndicator.style.top = (scrollPercent * 100) + '%';
      
      // Find step values
      const getStepVal = (steps, pct) => {
        for (let i = 0; i < steps.length; i++) {
          if (pct <= steps[i].p) return steps[i].val;
        }
        return steps[steps.length - 1].val;
      };
      
      hudFocal.textContent = getStepVal(focalSteps, scrollPercent);
      hudAperture.textContent = getStepVal(apertureSteps, scrollPercent);
      hudShutter.textContent = getStepVal(shutterSteps, scrollPercent);
      hudIso.textContent = getStepVal(isoSteps, scrollPercent);
    }, { passive: true });
  }

  /* ---------- Nav ---------- */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
  if (burger) burger.addEventListener('click', () => nav.classList.toggle('open'));
  navLinks && navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  /* ---------- Scroll progress ---------- */
  const prog = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const h = document.body.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }, { passive: true });

  /* ---------- Split lines for headings ---------- */
  document.querySelectorAll('.split-lines').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    // wrap into measured lines after layout
    const frag = document.createDocumentFragment();
    words.forEach((w, i) => {
      const s = document.createElement('span');
      s.className = 'w-tmp';
      s.textContent = w + (i < words.length - 1 ? ' ' : '');
      frag.appendChild(s);
    });
    el.appendChild(frag);
    // group by top offset into lines
    requestAnimationFrame(() => {
      const spans = [...el.querySelectorAll('.w-tmp')];
      const lines = [];
      let cur = [], top = null;
      spans.forEach((s) => {
        const t = s.offsetTop;
        if (top === null) top = t;
        if (Math.abs(t - top) > 4) { lines.push(cur); cur = []; top = t; }
        cur.push(s.textContent);
      });
      if (cur.length) lines.push(cur);
      el.innerHTML = lines.map(l =>
        `<span class="l-line"><span>${l.join('')}</span></span>`).join('');
    });
  });

  /* ---------- Reveal + split-line triggers ---------- */
  function reveal(el) { el.classList.add('in'); }
  if (hasGSAP && typeof ScrollTrigger !== 'undefined' && !reduce) {
    const observe = () => {
      document.querySelectorAll('.reveal-up:not(.in)').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => reveal(el) });
      });
      document.querySelectorAll('.split-lines').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => reveal(el) });
      });
    };
    // wait a frame for split-lines to build
    setTimeout(observe, 60);
  } else {
    // fallback: IntersectionObserver
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal-up, .split-lines').forEach(el => io.observe(el));
  }

  /* ---------- Number counters ---------- */
  document.querySelectorAll('.stat__num').forEach((el) => {
    const target = +el.getAttribute('data-count');
    const run = () => {
      const t0 = performance.now(), d = 1400;
      (function step(now) {
        const k = Math.min((now - t0) / d, 1);
        el.textContent = Math.round((1 - Math.pow(1 - k, 3)) * target);
        if (k < 1) requestAnimationFrame(step);
      })(performance.now());
    };
    if (reduce) { el.textContent = target; return; }
    if (hasGSAP && typeof ScrollTrigger !== 'undefined')
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: run });
    else {
      const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { run(); io.disconnect(); } }), { threshold: .6 });
      io.observe(el);
    }
  });

  /* ---------- 3D tilt ---------- */
  if (!matchMedia('(max-width:900px)').matches && !reduce) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      const strength = el.classList.contains('xcard') ? 10 : 7;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * strength}deg) rotateX(${-py * strength}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Expertise cards stagger + parallax ---------- */
  if (hasGSAP && typeof ScrollTrigger !== 'undefined' && !reduce) {
    gsap.from('.xcard', {
      scrollTrigger: { trigger: '.expertise__grid', start: 'top 82%' },
      y: 50, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out'
    });
    gsap.from('.wcard', {
      scrollTrigger: { trigger: '.why__grid', start: 'top 82%' },
      y: 50, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out'
    });
    gsap.from('.sitem', {
      scrollTrigger: { trigger: '.services__list', start: 'top 82%' },
      x: -40, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out'
    });

    /* about images parallax */
    gsap.to('.about__img--main', { yPercent: -12, scrollTrigger: { trigger: '.about', scrub: true, start: 'top bottom', end: 'bottom top' } });
    gsap.to('.about__img--sub', { yPercent: 14, scrollTrigger: { trigger: '.about', scrub: true, start: 'top bottom', end: 'bottom top' } });
  }

  /* ---------- Studio sticky: active index sync ---------- */
  const panels = document.querySelectorAll('.spanel');
  const indexItems = document.querySelectorAll('.studio__index-item');
  if (panels.length && hasGSAP && typeof ScrollTrigger !== 'undefined') {
    panels.forEach((pan) => {
      const idx = +pan.getAttribute('data-index');
      ScrollTrigger.create({
        trigger: pan, start: 'top 60%', end: 'bottom 60%',
        onToggle: (self) => {
          if (self.isActive) {
            indexItems.forEach(it => it.classList.toggle('active', +it.getAttribute('data-index') === idx));
          }
        }
      });
      if (!reduce) gsap.from(pan, { scrollTrigger: { trigger: pan, start: 'top 88%' }, y: 60, opacity: 0, duration: 0.9, ease: 'power3.out' });
    });
    indexItems.forEach(it => it.addEventListener('click', () => {
      const target = panels[+it.getAttribute('data-index')];
      target && target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
  }

  /* ---------- Approach: word-by-word illumination ---------- */
  const quote = document.querySelector('.approach__quote .split-words');
  if (quote) {
    const words = quote.textContent.trim().split(/\s+/);
    quote.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');
    const spans = quote.querySelectorAll('.word');
    if (hasGSAP && typeof ScrollTrigger !== 'undefined' && !reduce) {
      spans.forEach((s, i) => {
        ScrollTrigger.create({
          trigger: '.approach', start: () => `top+=${i * 14} 70%`,
          end: 'bottom 40%',
          onEnter: () => s.classList.add('lit'),
          onLeaveBack: () => s.classList.remove('lit')
        });
      });
      // scrub reveal tied to scroll for smoothness
      ScrollTrigger.create({
        trigger: '.approach', start: 'top 75%', end: 'bottom 55%',
        onUpdate: (self) => {
          const n = Math.floor(self.progress * spans.length);
          spans.forEach((s, i) => s.classList.toggle('lit', i < n));
        }
      });
    } else {
      spans.forEach(s => s.classList.add('lit'));
    }
  }

  /* ---------- Hero parallax on scroll ---------- */
  if (hasGSAP && typeof ScrollTrigger !== 'undefined' && !reduce) {
    gsap.to('.hero__inner', { yPercent: 24, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- Custom Focus Cursor tracking ---------- */
  const customCursor = document.getElementById('customCursor');
  if (customCursor && !matchMedia('(max-width:900px)').matches) {
    document.addEventListener('mousemove', (e) => {
      customCursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    });
    document.querySelectorAll('a, button, [role="button"], .sitem').forEach((el) => {
      el.addEventListener('mouseenter', () => customCursor.classList.add('is-active'));
      el.addEventListener('mouseleave', () => customCursor.classList.remove('is-active'));
    });
  }

  console.log('%c Innovative Studio ', 'background:#F5A623;color:#14110a;font-weight:700;padding:4px 8px;border-radius:4px', 'Designed to Inspire Beyond Imagination');
})();
