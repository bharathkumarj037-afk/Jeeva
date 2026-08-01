/* ==========================================================================
   countdown.js — animated "counter" numbers (Friendship / Smiles / Memories)
   ========================================================================== */

(function () {
  function animateCounter(el) {
    const target = el.dataset.target;
    const isNumeric = !isNaN(parseFloat(target)) && /^[0-9]/.test(target);

    if (!isNumeric) {
      // For "Infinite" / "Forever" style values, just fade/type them in
      let i = 0;
      el.textContent = '';
      const text = target;
      const interval = setInterval(() => {
        el.textContent += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 60);
      return;
    }

    const numMatch = target.match(/[0-9]+/);
    const suffix = target.replace(/[0-9]+/, '');
    const endNum = numMatch ? parseInt(numMatch[0], 10) : 0;
    const duration = 1600;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * endNum);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll('.counter-num[data-target]');
    if (!counters.length) return;

    if (window.ScrollTrigger) {
      counters.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => animateCounter(el),
        });
      });
    } else {
      // Fallback: IntersectionObserver
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach((el) => io.observe(el));
    }
  }

  window.FSD = window.FSD || {};
  window.FSD.initCounters = initCounters;
})();
