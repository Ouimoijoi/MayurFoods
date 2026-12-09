/* ==========================================================================
   MAYUR FOODS — shared script (vanilla JS, loaded on every page)
   ========================================================================== */
(function () {
  'use strict';

  /* Marks the page as scripted so CSS can hide reveal targets. Without JS, everything shows. */
  document.documentElement.classList.add('js');

  /* ---- Site configuration -------------------------------------------------
     Online ordering and reservations are not connected yet.
     When you have a real ordering or booking link, put it here and any
     element marked data-feature="ordering" or data-feature="reservations"
     will appear and point to it. Until then they stay hidden, so the site
     never pretends a feature works. */
  var CONFIG = {
    orderingUrl: '',       // e.g. 'https://order.example.com/mayur'
    reservationsUrl: ''    // e.g. 'https://book.example.com/mayur'
  };

  var featureUrls = { ordering: CONFIG.orderingUrl, reservations: CONFIG.reservationsUrl };
  document.querySelectorAll('[data-feature]').forEach(function (el) {
    var url = featureUrls[el.getAttribute('data-feature')];
    if (url) { el.setAttribute('href', url); el.hidden = false; }
  });

  /* ---- Mobile navigation ------------------------------------------------ */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        toggle.focus();
      }
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (e) {
      if (e.matches) setNav(false);
    });
  }

  /* ---- Photos: show the placeholder panel if an image file is missing ---- */
  function checkPhoto(img) {
    var frame = img.closest('.photo');
    if (!frame) return;
    if (img.complete && img.naturalWidth === 0) frame.classList.add('is-missing');
    img.addEventListener('error', function () { frame.classList.add('is-missing'); });
  }
  document.querySelectorAll('.photo img').forEach(checkPhoto);

  /* ---- Scroll reveals ----------------------------------------------------
     Elements with data-reveal fade in once, the first time they scroll into view.
     (Photos start with a 1% sliver visible: browsers ignore fully clipped elements.)
     Skipped entirely when the visitor prefers reduced motion (CSS handles that). */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---- Footer year ------------------------------------------------------ */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
