/* ===== NourishAI — Main JS ===== */

(function () {
  'use strict';

  /* ---- Custom Cursor ---- */
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  let mx = 0, my = 0, tx = 0, ty = 0;

  if (cursor && trail) {
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    (function animate() {
      tx += (mx - tx) * 0.12;
      ty += (my - ty) * 0.12;
      trail.style.left = tx + 'px';
      trail.style.top = ty + 'px';
      requestAnimationFrame(animate);
    })();

    // Enlarge cursor on interactive elements
    document.addEventListener('mouseover', function (e) {
      if (e.target.closest('a, button, .bento-card, .listing-card, .sample-btn, .cpill, .filter-btn, .mood-btn, .sugg-btn')) {
        cursor.style.width = '18px';
        cursor.style.height = '18px';
        trail.style.width = '50px';
        trail.style.height = '50px';
      }
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest('a, button, .bento-card, .listing-card, .sample-btn, .cpill, .filter-btn, .mood-btn, .sugg-btn')) {
        cursor.style.width = '10px';
        cursor.style.height = '10px';
        trail.style.width = '36px';
        trail.style.height = '36px';
      }
    });
  }

  /* ---- Nav Scroll ---- */
  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
    // Set initial state
    if (window.scrollY > 40) nav.classList.add('scrolled');
  }

  /* ---- Scroll Reveal ---- */
  var reveals = document.querySelectorAll('.bento-card, .stat-item, .thali-card, .cultural-text, .cta-inner, .kpi-card, .dash-card, .listing-card, .coach-layout, .med-check-section');
  if (reveals.length) {
    reveals.forEach(function (el) { el.classList.add('reveal'); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { observer.observe(el); });
  }

  /* ---- Bento Card Clicks ---- */
  document.querySelectorAll('.feat-card[data-page]').forEach(function (card) {
    card.addEventListener('click', function () {
      window.location.href = card.dataset.page;
    });
  });

})();
