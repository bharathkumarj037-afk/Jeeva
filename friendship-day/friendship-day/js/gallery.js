/* ==========================================================================
   gallery.js — polaroid memory gallery (rotate / scale / flip / click-to-next)
   ========================================================================== */

(function () {
  const rotations = [-8, 6, -4, 9, -6];

  function initGallery() {
    const track = document.getElementById('polaroid-track');
    if (!track) return;
    const polaroids = Array.from(track.querySelectorAll('.polaroid'));
    const dotsWrap = document.getElementById('gallery-dots');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');

    let current = 0;

    polaroids.forEach((p, i) => {
      const rot = rotations[i % rotations.length];
      p.style.setProperty('--polaroid-rot', `rotate(${rot}deg)`);
      p.style.zIndex = polaroids.length - i;
    });

    if (dotsWrap) {
      polaroids.forEach((_, i) => {
        const dot = document.createElement('span');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      });
    }

    function render() {
      polaroids.forEach((p, i) => {
        const offset = i - current;
        const rot = rotations[i % rotations.length];
        if (offset === 0) {
          p.style.transform = `translate(0,0) rotate(${rot}deg) scale(1)`;
          p.style.opacity = '1';
          p.style.zIndex = 10;
          p.style.pointerEvents = 'auto';
        } else {
          const dir = offset > 0 ? 1 : -1;
          p.style.transform = `translate(${dir * 30}px, ${Math.abs(offset) * 16}px) rotate(${rot + dir * 6}deg) scale(${1 - Math.min(Math.abs(offset), 3) * 0.06})`;
          p.style.opacity = Math.abs(offset) > 2 ? '0' : '0.5';
          p.style.zIndex = 10 - Math.abs(offset);
          p.style.pointerEvents = 'none';
        }
      });
      if (dotsWrap) {
        Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle('active', i === current));
      }
    }

    function goTo(index) {
      current = (index + polaroids.length) % polaroids.length;
      render();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    polaroids.forEach((p) => {
      p.addEventListener('click', () => {
        p.style.transition = 'transform 0.15s';
        p.style.transform += ' scale(0.96)';
        setTimeout(next, 120);
      });
    });

    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);

    // Simple swipe support for touch devices
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
    }, { passive: true });

    // Entrance animation staggered on scroll
    if (window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: track,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          polaroids.forEach((p, i) => {
            p.classList.add('animate-in');
            p.style.animationDelay = `${i * 0.1}s`;
          });
        },
      });
    }

    render();
  }

  window.FSD = window.FSD || {};
  window.FSD.initGallery = initGallery;
})();
