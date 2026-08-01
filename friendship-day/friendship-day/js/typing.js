/* ==========================================================================
   typing.js — realistic typing animation for the letter section
   ========================================================================== */

(function () {
  const LETTER_LINES = [
    'Dear Pinky ❤️,',
    '',
    'Happy Friendship Day.',
    '',
    'Sometimes life gives us people who quietly become our biggest happiness.',
    'You are one of those people for me.',
    '',
    'Thank you for every smile you brought into my life.',
    'Every conversation. Every memory. Every laugh. Every little moment.',
    '',
    'Even words are never enough to describe how much you mean to me.',
    'You are not just someone I know.',
    'You are someone who became an unforgettable part of my life.',
    '',
    'No matter where life takes us,',
    'I will always be thankful that our paths crossed.',
    '',
    'Stay happy. Stay blessed. Keep smiling.',
    '',
    'Happy Friendship Day ❤️',
    '— Bharath',
  ];

  let typed = false;

  function typeLetter() {
    if (typed) return;
    typed = true;
    const output = document.getElementById('typed-letter-output');
    if (!output) return;

    const fullText = LETTER_LINES.join('\n');
    output.textContent = '';

    const cursor = document.createElement('span');
    cursor.className = 'type-cursor-blink';
    cursor.textContent = '\u00A0';

    let i = 0;
    const speed = 22; // ms per character — realistic but not too slow

    function step() {
      if (i < fullText.length) {
        output.textContent += fullText[i];
        i++;
        // Slightly randomize speed for realism, pause longer on punctuation
        const ch = fullText[i - 1];
        let delay = speed + Math.random() * 18;
        if (ch === '.' || ch === ',') delay += 180;
        if (ch === '\n') delay += 220;
        setTimeout(step, delay);
      } else {
        output.appendChild(cursor);
      }
    }
    step();
  }

  function initLetterTyping() {
    const section = document.getElementById('typing-letter');
    if (!section) return;

    if (window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        once: true,
        onEnter: typeLetter,
      });
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            typeLetter();
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      io.observe(section);
    }
  }

  window.FSD = window.FSD || {};
  window.FSD.initLetterTyping = initLetterTyping;
})();
