/* ═══════════════════════════════════════════════════════════
   Truong Trung Nghia Portfolio — main.js
   "The Studio Tour" — room reveal, blueprint draw-in, nav sync
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─── Room order (id → counter index) ─────────────────────
  const ROOM_ORDER = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];

  // ─── Blueprint Draw-in + Room Content Reveal ─────────────
  function revealRoom(room) {
    const blueprint = room.querySelector('.blueprint');
    const contents = room.querySelectorAll('.room-content');

    if (reduceMotion || !blueprint) {
      contents.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const drawEls = blueprint.querySelectorAll('.bp-draw');
    drawEls.forEach((el) => {
      const length = el.getTotalLength();
      el.style.strokeDasharray = `${length}`;
      el.style.strokeDashoffset = `${length}`;
    });

    const pieceEls = blueprint.querySelectorAll('.bp-piece');
    pieceEls.forEach((el, i) => {
      el.style.transitionDelay = `${0.5 + i * 0.08}s`;
    });

    contents.forEach((el, i) => {
      el.style.transitionDelay = `${0.7 + i * 0.1}s`;
    });

    // Double rAF: ensure initial dash values paint before transitioning
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        drawEls.forEach((el) => { el.style.strokeDashoffset = '0'; });
        pieceEls.forEach((el) => el.classList.add('is-drawn'));
        contents.forEach((el) => el.classList.add('is-visible'));
      });
    });
  }

  const roomObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealRoom(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  document.querySelectorAll('.room').forEach((room) => roomObserver.observe(room));

  // ─── Active Room Tracking (nav links, room dots, counter) ─
  const navLinks = document.querySelectorAll('.nav-link');
  const roomDots = document.querySelectorAll('.room-dot');
  const roomCounterCurrent = document.querySelector('.room-counter-current');

  const activeRoomObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;

        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });

        roomDots.forEach((dot) => {
          dot.classList.toggle('active', dot.getAttribute('href') === `#${id}`);
        });

        if (roomCounterCurrent) {
          const index = ROOM_ORDER.indexOf(id);
          if (index !== -1) {
            roomCounterCurrent.textContent = String(index).padStart(2, '0');
          }
        }
      });
    },
    { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
  );

  document.querySelectorAll('.room[id]').forEach((room) => activeRoomObserver.observe(room));

  // ─── Navbar Scroll Shrink ────────────────────────────────
  const navInner = document.querySelector('.nav-inner');
  const scrollThreshold = 50;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      navInner?.classList.add('scrolled');
    } else {
      navInner?.classList.remove('scrolled');
    }
  }, { passive: true });

  // ─── Mobile Nav Toggle ───────────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinksList = document.querySelector('.nav-links');

  if (navToggle && navLinksList) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinksList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen.toString());
    });

    // Close when a link is clicked
    navLinksList.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinksList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navLinksList.contains(e.target)) {
        navLinksList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ─── Smooth Scroll for anchor links ─────────────────────
  // Rooms account for the fixed nav via their own top padding, so no offset needed.
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // ─── Tilt Cards (pointer: fine + hover only) ─────────────
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateX(${y * -8}deg) rotateY(${x * 8}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

})();
