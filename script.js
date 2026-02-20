/* ============================================
   KI-AGENTEN REPORT — RETRO INTERACTION SCRIPT
   ============================================ */

'use strict';

// --- INTERSECTION OBSERVER: Fade-in cards on scroll ---
(function initScrollAnimations() {
  const cards = document.querySelectorAll('.news-card, .source-item');

  if (!('IntersectionObserver' in window)) {
    // Fallback: show all immediately
    cards.forEach(function (el) { el.style.opacity = '1'; });
    return;
  }

  // Initially hide cards
  cards.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  cards.forEach(function (el) { observer.observe(el); });
}());


// --- GLITCH EFFECT on hero title (subtle, occasional) ---
(function initGlitch() {
  const titleLines = document.querySelectorAll('.title-line-1, .title-line-2');
  if (!titleLines.length) return;

  function triggerGlitch() {
    const el = titleLines[Math.floor(Math.random() * titleLines.length)];
    const originalText = el.textContent;
    const glitchChars = '!@#$%^&*<>?/\\|';
    let iterations = 0;
    const maxIterations = 6;

    const interval = setInterval(function () {
      el.textContent = originalText
        .split('')
        .map(function (char, idx) {
          if (char === ' ') return char;
          if (iterations > idx * (maxIterations / originalText.length)) return char;
          return glitchChars[Math.floor(Math.random() * glitchChars.length)];
        })
        .join('');

      iterations++;
      if (iterations >= maxIterations) {
        clearInterval(interval);
        el.textContent = originalText;
      }
    }, 60);
  }

  // Trigger glitch every 8–15 seconds
  function scheduleGlitch() {
    const delay = 8000 + Math.random() * 7000;
    setTimeout(function () {
      triggerGlitch();
      scheduleGlitch();
    }, delay);
  }

  scheduleGlitch();
}());


// --- NEON CURSOR TRAIL (desktop only) ---
(function initCursorTrail() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // Skip on touch devices

  const colors = ['#00f5ff', '#ff00ff', '#ffff00', '#39ff14', '#ff6600'];
  let colorIndex = 0;

  document.addEventListener('mousemove', function (e) {
    const dot = document.createElement('div');
    dot.style.cssText = [
      'position:fixed',
      'pointer-events:none',
      'z-index:9998',
      'width:6px',
      'height:6px',
      'border-radius:50%',
      'background:' + colors[colorIndex % colors.length],
      'box-shadow:0 0 8px ' + colors[colorIndex % colors.length],
      'left:' + (e.clientX - 3) + 'px',
      'top:' + (e.clientY - 3) + 'px',
      'transition:opacity 0.5s ease',
      'opacity:0.8'
    ].join(';');

    document.body.appendChild(dot);
    colorIndex++;

    requestAnimationFrame(function () {
      dot.style.opacity = '0';
      setTimeout(function () {
        if (dot.parentNode) dot.parentNode.removeChild(dot);
      }, 500);
    });
  });
}());


// --- CARD LINK: Add keyboard focus glow ---
(function initLinkFocus() {
  const links = document.querySelectorAll('.card-link');
  links.forEach(function (link) {
    link.addEventListener('focus', function () {
      this.style.outline = '2px solid currentColor';
      this.style.outlineOffset = '3px';
    });
    link.addEventListener('blur', function () {
      this.style.outline = '';
      this.style.outlineOffset = '';
    });
  });
}());


// --- CONSOLE EASTER EGG ---
(function consoleEasterEgg() {
  var styles = [
    'color: #00f5ff',
    'font-size: 14px',
    'font-family: monospace',
    'text-shadow: 0 0 10px #00f5ff'
  ].join(';');

  console.log('%c╔══════════════════════════════════╗', styles);
  console.log('%c║   KI-AGENTEN REPORT // 2026      ║', styles);
  console.log('%c║   MARKETING AUTOMATION NEWS       ║', styles);
  console.log('%c║   Retro-Design trifft KI-Zukunft  ║', styles);
  console.log('%c╚══════════════════════════════════╝', styles);
}());
