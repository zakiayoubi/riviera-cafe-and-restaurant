/* ============================================================
   main.js — Shared navigation & interaction behavior
   ============================================================ */

(function () {
  'use strict';

  // ── Nav scroll behavior ─────────────────────────────────────
  const nav = document.querySelector('.nav');

  if (nav) {
    // Sentinel element: when it leaves viewport, nav gets scrolled class
    const sentinel = document.createElement('div');
    sentinel.style.cssText =
      'position:absolute;top:80px;height:1px;width:1px;pointer-events:none;';
    document.body.prepend(sentinel);

    const navObserver = new IntersectionObserver(
      ([entry]) => {
        nav.classList.toggle('nav--scrolled', !entry.isIntersecting);
      },
      { threshold: 0 }
    );
    navObserver.observe(sentinel);
  }

  // ── Mobile menu ─────────────────────────────────────────────
  const hamburger  = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.classList.remove('no-scroll');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && mobileMenu) {
    hamburger.setAttribute('aria-controls', 'mobile-menu');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.id = 'mobile-menu';

    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      document.body.classList.toggle('no-scroll', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on any mobile link click
    mobileMenu.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', closeMobileMenu)
    );

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  // ── Active nav link ──────────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav__link').forEach((link) => {
    const href = link.getAttribute('href');
    if (
      href === currentPage ||
      (currentPage === '' && href === 'index.html') ||
      (currentPage === 'index.html' && href === 'index.html')
    ) {
      link.classList.add('nav__link--active');
    }
  });

  // ── Smooth scroll for same-page anchor links ─────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });

  // ── Current year in footer ───────────────────────────────────
  const yearEls = document.querySelectorAll('.js-year');
  yearEls.forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // ── Menu sticky tab active state (only runs on menu page) ────
  const menuSections = document.querySelectorAll('.menu-section');
  const menuNavLinks = document.querySelectorAll('.menu-nav__link');

  if (menuSections.length && menuNavLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            menuNavLinks.forEach((link) => {
              link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${id}`
              );
            });
          }
        });
      },
      { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
    );

    menuSections.forEach((section) => sectionObserver.observe(section));
  }
})();
