/* ============================================================
   animations.js — Scroll reveals, stagger, parallax
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // ── Scroll-reveal (IntersectionObserver) ────────────────────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  // ── Staggered children ───────────────────────────────────────
  // Elements with [data-stagger] apply increasing delays to child .reveal elements
  document.querySelectorAll('[data-stagger]').forEach((parent) => {
    parent.querySelectorAll('.reveal').forEach((child, index) => {
      child.style.transitionDelay = `${index * 110}ms`;
    });
  });

  // ── Hero parallax ────────────────────────────────────────────
  if (!prefersReducedMotion) {
    const heroBg = document.querySelector('.hero__bg');

    if (heroBg) {
      let ticking = false;

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            requestAnimationFrame(() => {
              const scrollY = window.scrollY;
              // Only apply while hero is in view
              if (scrollY < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrollY * 0.35}px)`;
              }
              ticking = false;
            });
            ticking = true;
          }
        },
        { passive: true }
      );
    }
  }

  // ── Animated counter ─────────────────────────────────────────
  function animateCounter(el, target, decimals, duration) {
    decimals  = decimals  ?? 0;
    duration  = duration  ?? 1400;
    let start = null;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (eased * target).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }

  // Observe counter elements
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el       = entry.target;
          const target   = parseFloat(el.dataset.count);
          const decimals = parseInt(el.dataset.decimals ?? '0', 10);
          animateCounter(el, target, decimals);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => {
    counterObserver.observe(el);
  });
})();
