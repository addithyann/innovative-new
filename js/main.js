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
    fashion: '<path d="M12 3a2 2 0 0 1 2 2c0 .76-.43 1.4-1.07 1.7L21 13a1 1 0 0 1-.5 1.9H3.5a1 1 0 0 1-.5-1.9l8.07-6.3A2 2 0 0 1 10 5a2 2 0 0 1 2-2zm0 8.35L5.75 13h12.5L12 11.35zM12 5a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    commercial: '<path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h2zm2-2v2h6V6H9zm-4 4v10h14V10H5z" fill="currentColor"/>',
    video: '<path d="M23 7l-7 5 7 5V7zM2 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="currentColor"/>',
    portrait: '<path d="M12 2a5 5 0 0 1 5 5v2a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5zm-8 17a8 8 0 0 1 16 0v2H4v-2z" fill="currentColor"/>',
    architecture: '<path d="M3 21v-2h18v2H3zm2-4V8l7-5 7 5v9H5zm2-2h10V9.2L12 5.6 7 9.2V15z" fill="currentColor"/>',
    event: '<path d="M12 2l2.4 7.2h7.6l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3-6.2-4.5h7.6z" fill="currentColor"/>',
    styling: '<path d="M12 2a10 10 0 0 0-10 10c0 5.5 4.5 10 10 10a3 3 0 0 0 3-3c0-.8-.3-1.5-.8-2a1 1 0 0 1-.3-.7c0-.6.4-1 1-1H17a5 5 0 0 0 5-5c0-4.8-4.5-8.3-10-8.3zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" fill="currentColor"/>',
    retouching: '<path d="M3 17.2L17.2 3l3.8 3.8L6.8 21H3v-3.8zM19.6 5.4l-2.6-2.6 1.4-1.4 2.6 2.6-1.4 1.4zM9 1v3H6V1h3zm9 0v3h-3V1h3zM3 9v3H0V9h3z" fill="currentColor"/>'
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
