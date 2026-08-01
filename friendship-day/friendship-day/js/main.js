/* ==========================================================================
   main.js — core orchestration for "A Special Friendship Day Gift for Pinky"
   ========================================================================== */

(function () {
  const CORRECT_PASSWORD = 'pinky';

  /* -------------------------------------------------------------------- */
  /* 1. LOADING SCREEN                                                     */
  /* -------------------------------------------------------------------- */
  function runLoadingScreen() {
    return new Promise((resolve) => {
      const screen = document.getElementById('loading-screen');
      const bar = document.getElementById('loader-bar-fill');
      let progress = 0;

      const interval = setInterval(() => {
        progress += Math.random() * 18 + 6;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          if (bar) bar.style.width = progress + '%';
          setTimeout(() => {
            screen.classList.add('fade-out');
            resolve();
          }, 350);
        } else if (bar) {
          bar.style.width = progress + '%';
        }
      }, 220);
    });
  }

  /* -------------------------------------------------------------------- */
  /* 2. PASSWORD SCREEN                                                    */
  /* -------------------------------------------------------------------- */
  function initPasswordGate() {
    const screen = document.getElementById('password-screen');
    const card = document.getElementById('password-card');
    const input = document.getElementById('password-input');
    const form = document.getElementById('password-form');
    const error = document.getElementById('password-error');
    const toggle = document.getElementById('toggle-password');

    if (!screen || !form) return;

    if (toggle) {
      toggle.addEventListener('click', () => {
        const isPw = input.type === 'password';
        input.type = isPw ? 'text' : 'password';
        toggle.innerHTML = isPw
          ? '<i class="fa-solid fa-eye-slash"></i>'
          : '<i class="fa-solid fa-eye"></i>';
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = (input.value || '').trim().toLowerCase();

      if (value === CORRECT_PASSWORD) {
        error.classList.remove('show');
        screen.classList.add('unlocked');
        document.body.classList.remove('hidden-scroll');
        window.dispatchEvent(new CustomEvent('fsd:unlocked'));
        if (window.confetti) {
          confetti({
            particleCount: 120,
            spread: 90,
            origin: { y: 0.4 },
            colors: ['#ff5fa2', '#9b5cff', '#4fc3f7'],
          });
        }
      } else {
        error.textContent = 'That\u2019s not quite it \u2014 try again \u2764\uFE0F';
        error.classList.add('show');
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');
        input.value = '';
        input.focus();
      }
    });
  }

  /* -------------------------------------------------------------------- */
  /* 3. CUSTOM CURSOR                                                      */
  /* -------------------------------------------------------------------- */
  function initCustomCursor() {
    if (window.matchMedia('(hover: none)').matches) return;
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    let lastHeart = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';

      const now = performance.now();
      if (now - lastHeart > 140) {
        lastHeart = now;
        spawnHeartTrail(mouseX, mouseY);
      }
    });

    document.querySelectorAll('a, button, .polaroid, .notification, .envelope, .gift-box, input').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('active'));
    });

    function raf() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(raf);
    }
    raf();

    function spawnHeartTrail(x, y) {
      const el = document.createElement('div');
      el.className = 'heart-particle';
      el.innerHTML = '<i class="fa-solid fa-heart"></i>';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 900);
    }
  }

  /* -------------------------------------------------------------------- */
  /* 4. FLOATING HEARTS BACKGROUND                                        */
  /* -------------------------------------------------------------------- */
  function initFloatingHearts() {
    const wrap = document.getElementById('floating-hearts');
    if (!wrap) return;
    const count = window.innerWidth < 640 ? 12 : 22;
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.innerHTML = '<i class="fa-solid fa-heart"></i>';
      span.style.left = Math.random() * 100 + '%';
      span.style.fontSize = 10 + Math.random() * 18 + 'px';
      const duration = 10 + Math.random() * 14;
      span.style.animationDuration = duration + 's';
      span.style.animationDelay = -(Math.random() * duration) + 's';
      wrap.appendChild(span);
    }
  }

  /* -------------------------------------------------------------------- */
  /* 5. PARTICLES.JS BACKGROUND                                           */
  /* -------------------------------------------------------------------- */
  function initParticles() {
    if (!window.particlesJS) return;
    particlesJS('particles-js', {
      particles: {
        number: { value: window.innerWidth < 640 ? 35 : 70, density: { enable: true, value_area: 900 } },
        color: { value: ['#ff5fa2', '#9b5cff', '#4fc3f7'] },
        shape: { type: 'circle' },
        opacity: { value: 0.35, random: true },
        size: { value: 2.4, random: true },
        line_linked: { enable: true, distance: 130, color: '#9b5cff', opacity: 0.15, width: 1 },
        move: { enable: true, speed: 0.6, random: true, out_mode: 'out' },
      },
      interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
        modes: { grab: { distance: 130, line_linked: { opacity: 0.3 } }, push: { particles_nb: 3 } },
      },
      retina_detect: true,
    });
  }

  /* -------------------------------------------------------------------- */
  /* 6. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER                          */
  /* -------------------------------------------------------------------- */
  function initSmoothScroll() {
    if (!window.Lenis) return null;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    return lenis;
  }

  function initScrollReveals() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const groups = [
      { sel: '.reveal-up', vars: { y: 0, opacity: 1 } },
      { sel: '.reveal-fade', vars: { opacity: 1 } },
      { sel: '.reveal-scale', vars: { opacity: 1, scale: 1 } },
    ];

    groups.forEach((group) => {
      document.querySelectorAll(group.sel).forEach((el) => {
        gsap.to(el, {
          ...group.vars,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    });

    // Staggered cards
    document.querySelectorAll('.cards-grid').forEach((grid) => {
      gsap.to(grid.querySelectorAll('.special-card'), {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: grid, start: 'top 85%' },
      });
    });

    // Timeline items slide from alternating sides
    document.querySelectorAll('.timeline-item').forEach((item, i) => {
      gsap.fromTo(item, { x: i % 2 === 0 ? -40 : 40, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 85%' },
      });
    });

    // Counter cards
    document.querySelectorAll('.counters-grid .counter-card').forEach((card, i) => {
      gsap.to(card, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: i * 0.08,
        scrollTrigger: { trigger: card, start: 'top 88%' },
      });
    });

    // Hero parallax on mouse move
    const hero = document.getElementById('hero');
    if (hero) {
      hero.addEventListener('mousemove', (e) => {
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX / innerWidth - 0.5) * 20;
        const y = (e.clientY / innerHeight - 0.5) * 20;
        gsap.to('.orb-1', { x: x, y: y, duration: 1.2, ease: 'power2.out' });
        gsap.to('.orb-2', { x: -x, y: -y, duration: 1.2, ease: 'power2.out' });
        gsap.to('.orb-3', { x: x * 0.6, y: -y * 0.6, duration: 1.2, ease: 'power2.out' });
      });
    }
  }

  /* -------------------------------------------------------------------- */
  /* 7. VANILLA TILT for special cards                                    */
  /* -------------------------------------------------------------------- */
  function initTilt() {
    if (!window.VanillaTilt) return;
    VanillaTilt.init(document.querySelectorAll('.special-card'), {
      max: 10,
      speed: 400,
      glare: true,
      'max-glare': 0.25,
      scale: 1.03,
    });
  }

  /* -------------------------------------------------------------------- */
  /* 8. SECRET NOTIFICATION                                               */
  /* -------------------------------------------------------------------- */
  function initSecretNotification() {
    const notif = document.getElementById('secret-notification');
    const expanded = document.getElementById('notif-expanded');
    if (!notif || !expanded) return;

    notif.addEventListener('click', () => {
      expanded.classList.add('show', 'notif-pop');
      notif.setAttribute('aria-expanded', 'true');
      expanded.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    notif.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); notif.click(); }
    });
  }

  /* -------------------------------------------------------------------- */
  /* 9. LOVE LETTER ENVELOPE                                              */
  /* -------------------------------------------------------------------- */
  function initEnvelope() {
    const envelope = document.getElementById('love-envelope');
    if (!envelope) return;
    envelope.addEventListener('click', () => {
      envelope.classList.toggle('open');
    });
    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); envelope.click(); }
    });
  }

  /* -------------------------------------------------------------------- */
  /* 10. GIFT BOX + CONFETTI                                              */
  /* -------------------------------------------------------------------- */
  function initGiftBox() {
    const box = document.getElementById('gift-box');
    const message = document.getElementById('gift-message');
    if (!box) return;

    box.addEventListener('click', () => {
      if (box.classList.contains('opened')) return;
      box.classList.add('opened');
      if (message) message.classList.add('show');

      if (window.confetti) {
        const rect = box.getBoundingClientRect();
        confetti({
          particleCount: 160,
          spread: 100,
          origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top) / window.innerHeight },
          colors: ['#ff5fa2', '#9b5cff', '#4fc3f7', '#ffa8d0'],
        });
      }
    });
  }

  /* -------------------------------------------------------------------- */
  /* 11. CELEBRATION — FIREWORKS + CONFETTI                               */
  /* -------------------------------------------------------------------- */
  function initCelebration() {
    const section = document.getElementById('celebration');
    const canvas = document.getElementById('fireworks-canvas');
    if (!section || !canvas) return;

    let fired = false;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#ff5fa2', '#9b5cff', '#4fc3f7', '#ffa8d0', '#fff'];
    let particles = [];
    let raf;

    function launchFirework() {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.5 + 30;
      const count = 34;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 1.5 + Math.random() * 2.5;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 1.5 + Math.random() * 2,
        });
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02;
        p.alpha -= 0.012;
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      particles = particles.filter((p) => p.alpha > 0);
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(animate);
    }

    function startCelebration() {
      if (fired) return;
      fired = true;
      animate();
      let bursts = 0;
      const burstInterval = setInterval(() => {
        launchFirework();
        bursts++;
        if (bursts >= 10) clearInterval(burstInterval);
      }, 450);

      if (window.confetti) {
        confetti({ particleCount: 200, spread: 160, origin: { y: 0.6 }, colors });
      }
    }

    if (window.ScrollTrigger) {
      ScrollTrigger.create({ trigger: section, start: 'top 60%', once: true, onEnter: startCelebration });
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { startCelebration(); io.unobserve(e.target); } });
      }, { threshold: 0.4 });
      io.observe(section);
    }
  }

  /* -------------------------------------------------------------------- */
  /* 12. FLOATING QUOTES ROTATION                                         */
  /* -------------------------------------------------------------------- */
  function initFloatingQuotes() {
    const quotes = [
      'You are the reason ordinary moments became unforgettable.',
      'Some people become home without sharing the same address.',
      'Every memory with you is my favorite story.',
      'A true friend makes every season feel like spring.',
      'Thank you for being my safe place.',
      "You'll always have a special place in my heart.",
      "Some bonds don't need promises; they simply stay forever.",
      'You made my world brighter just by being in it.',
    ];
    const nodes = document.querySelectorAll('.floating-quote[data-quote-slot]');
    nodes.forEach((node, i) => {
      node.textContent = '\u201C' + quotes[i % quotes.length] + '\u201D';
    });
  }

  /* -------------------------------------------------------------------- */
  /* 13. BACK TO TOP                                                      */
  /* -------------------------------------------------------------------- */
  function initBackToTop(lenis) {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > window.innerHeight * 0.8);
    });

    btn.addEventListener('click', () => {
      if (lenis) lenis.scrollTo(0, { duration: 1.4 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -------------------------------------------------------------------- */
  /* 14. BUTTON RIPPLE                                                    */
  /* -------------------------------------------------------------------- */
  function initRipples() {
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      });
    });
  }

  /* -------------------------------------------------------------------- */
  /* 15. HERO TYPED SUBHEADING                                            */
  /* -------------------------------------------------------------------- */
  function initHeroTyped() {
    const el = document.getElementById('hero-typed');
    if (!el) return;
    if (window.Typed) {
      new Typed('#hero-typed', {
        strings: ['For My Dearest Pinky', 'My Best Friend, My Person', 'Happy Friendship Day ❤️'],
        typeSpeed: 45,
        backSpeed: 25,
        backDelay: 1800,
        loop: true,
        smartBackspace: true,
      });
    } else {
      el.textContent = 'For My Dearest Pinky';
    }
  }

  /* -------------------------------------------------------------------- */
  /* NAV DOTS (optional lightweight section indicator on desktop)         */
  /* -------------------------------------------------------------------- */
  function initSmoothAnchors(lenis) {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { duration: 1.3 });
        else target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* -------------------------------------------------------------------- */
  /* BOOTSTRAP                                                            */
  /* -------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', async () => {
    document.body.classList.add('hidden-scroll');
    initFloatingHearts();
    initParticles();
    initCustomCursor();
    initPasswordGate();
    initFloatingQuotes();
    initRipples();

    await runLoadingScreen();

    // Init everything else after loading screen fades
    const lenis = initSmoothScroll();
    initScrollReveals();
    initTilt();
    initSecretNotification();
    initEnvelope();
    initGiftBox();
    initCelebration();
    initBackToTop(lenis);
    initSmoothAnchors(lenis);
    initHeroTyped();

    if (window.FSD) {
      if (window.FSD.initGallery) window.FSD.initGallery();
      if (window.FSD.initLetterTyping) window.FSD.initLetterTyping();
      if (window.FSD.initCounters) window.FSD.initCounters();
      if (window.FSD.initMusicPlayer) window.FSD.initMusicPlayer();
    }

    if (window.AOS) AOS.init({ once: true, duration: 900, easing: 'ease-out-cubic', offset: 60 });

    window.addEventListener('fsd:unlocked', () => {
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
})();
