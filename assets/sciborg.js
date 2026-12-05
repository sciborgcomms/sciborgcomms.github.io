/* SciBorg Communications: shared site behaviour */
(function () {
  'use strict';

  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }


  // Theme toggle. The saved choice is applied in each page's <head> before paint;
  // with no saved choice the site follows the device setting.
  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme-toggle');
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  var THEME_COLOURS = { light: '#FBFBF3', dark: '#0E1A2C' };
  var currentTheme = function () {
    var set = root.getAttribute('data-theme');
    return set === 'light' || set === 'dark' ? set : (systemDark.matches ? 'dark' : 'light');
  };
  var syncTheme = function () {
    var theme = currentTheme();
    if (themeBtn) {
      var label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
    if (root.hasAttribute('data-theme')) {
      document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
        m.setAttribute('content', THEME_COLOURS[theme]);
      });
    }
  };
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('sb-theme', next); } catch (e) {}
      syncTheme();
    });
  }
  systemDark.addEventListener('change', syncTheme);
  syncTheme();

  // Scroll reveal fallback for browsers without scroll-driven animations
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cssReveal = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  if (!cssReveal && !reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
