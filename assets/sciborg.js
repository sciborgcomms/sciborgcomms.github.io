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

/* Published Work: journal pages deal in on scroll, tilt towards the pointer, and the numbers roll up */
(function () {
  'use strict';
  var shelf = document.querySelector('.shelf');
  var stats = document.querySelector('.pubstats');
  if (!shelf) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Tilt towards the pointer, with a glare highlight (mouse and trackpad only)
  if (finePointer && !reduceMotion) {
    Array.prototype.forEach.call(shelf.querySelectorAll('.paper'), function (paper) {
      paper.addEventListener('pointermove', function (e) {
        var r = paper.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        paper.classList.add('is-tilting');
        paper.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
        paper.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
        paper.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        paper.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        paper.style.setProperty('--glare', '1');
      });
      paper.addEventListener('pointerleave', function () {
        paper.classList.remove('is-tilting');
        ['--ry', '--rx', '--glare'].forEach(function (p) { paper.style.removeProperty(p); });
      });
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // Odometer: each digit becomes a strip of 0–9 that rolls up to its value
  if (stats) {
    Array.prototype.forEach.call(stats.querySelectorAll('.pubstat'), function (stat, s) {
      var num = stat.querySelector('.pubstat__num');
      var target = num.getAttribute('data-count');
      num.setAttribute('aria-label', target);
      num.textContent = '';
      stat.style.setProperty('--d', (s * 0.25) + 's');
      target.split('').forEach(function (ch, k) {
        var digit = document.createElement('span');
        digit.className = 'pubstat__digit';
        digit.setAttribute('aria-hidden', 'true');
        var strip = document.createElement('span');
        strip.className = 'pubstat__strip';
        strip.style.setProperty('--d', (s * 0.25 + k * 0.1) + 's');
        for (var n = 0; n <= 9; n++) { var c = document.createElement('span'); c.textContent = n; strip.appendChild(c); }
        strip.setAttribute('data-to', ch);
        digit.appendChild(strip);
        num.appendChild(digit);
      });
    });
    stats.classList.add('will-count');
  }

  shelf.classList.add('will-deal');
  var watch = function (el, fn) {
    var io = new IntersectionObserver(function (entries) {
      if (!entries.some(function (en) { return en.isIntersecting; })) return;
      io.disconnect();
      fn();
    }, { threshold: 0.3 });
    io.observe(el);
  };
  watch(shelf, function () { shelf.classList.add('is-dealt'); });
  if (stats) watch(stats, function () {
    stats.classList.add('is-counted');
    Array.prototype.forEach.call(stats.querySelectorAll('.pubstat__strip'), function (strip) {
      strip.style.transform = 'translateY(-' + strip.getAttribute('data-to') + 'em)';
    });
  });
})();

/* Cycle through a set of items: the hero audiences and the Meducation handouts.
   Any element with data-cycle="<milliseconds>" shows one child at a time (class is-on).
   Skipped for reduced motion; pauses while the tab is hidden. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var timers = [];
  Array.prototype.forEach.call(document.querySelectorAll('[data-cycle]'), function (box) {
    var items = box.children;
    if (items.length < 2) return;
    var i = 0;
    var step = function () {
      var cur = items[i];
      cur.classList.remove('is-on');
      cur.classList.add('is-off');
      i = (i + 1) % items.length;
      var next = items[i];
      next.style.transition = 'none';
      next.classList.remove('is-off');
      void next.offsetWidth;
      next.style.transition = '';
      next.classList.add('is-on');
    };
    timers.push({ step: step, ms: parseInt(box.getAttribute('data-cycle'), 10) || 3000, id: null });
  });
  if (!timers.length) return;
  var start = function () { timers.forEach(function (t) { if (!t.id) t.id = setInterval(t.step, t.ms); }); };
  var stop = function () { timers.forEach(function (t) { clearInterval(t.id); t.id = null; }); };
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  start();
})();
