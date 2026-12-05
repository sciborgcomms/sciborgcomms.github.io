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

/* Published Work: interactive journal pages (deal on scroll, tilt, flip, count-up) */
(function () {
  'use strict';
  var shelf = document.querySelector('.shelf');
  if (!shelf) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var papers = Array.prototype.slice.call(shelf.querySelectorAll('.paper'));

  // Flip: the front is one big button; the back has a "Flip back" button.
  // The hidden side is made inert so keyboard and screen-reader users only meet the visible side.
  var setFlipped = function (paper, flipped, moveFocus) {
    var front = paper.querySelector('.paper__front');
    var back = paper.querySelector('.paper__back');
    var flipBtn = paper.querySelector('.paper__flip');
    paper.classList.toggle('is-flipped', flipped);
    paper.classList.remove('is-tilting');
    flipBtn.setAttribute('aria-expanded', flipped ? 'true' : 'false');
    front.inert = flipped;
    back.inert = !flipped;
    if (moveFocus) (flipped ? paper.querySelector('.paper__back a, .paper__unflip') : flipBtn).focus({ preventScroll: true });
  };
  papers.forEach(function (paper) {
    setFlipped(paper, false, false);
    paper.querySelector('.paper__flip').addEventListener('click', function (e) {
      setFlipped(paper, true, e.detail === 0); // detail 0 = keyboard activation
    });
    paper.querySelector('.paper__unflip').addEventListener('click', function (e) {
      setFlipped(paper, false, e.detail === 0);
    });
  });

  // Tilt towards the pointer, with a glare highlight (mouse and trackpad only)
  if (finePointer && !reduceMotion) {
    papers.forEach(function (paper) {
      paper.addEventListener('pointermove', function (e) {
        var r = paper.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        paper.classList.add('is-tilting');
        paper.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
        paper.style.setProperty('--rx', ((0.5 - y) * 12).toFixed(2) + 'deg');
        paper.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        paper.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        paper.style.setProperty('--glare', paper.classList.contains('is-flipped') ? '0' : '1');
      });
      paper.addEventListener('pointerleave', function () {
        paper.classList.remove('is-tilting');
        ['--ry', '--rx', '--glare'].forEach(function (p) { paper.style.removeProperty(p); });
      });
    });
  }

  // Deal the pages out of a stack, and count up the stats, when the section scrolls into view
  var counters = Array.prototype.slice.call(document.querySelectorAll('.pubstats [data-count]'));
  var countUp = function () {
    counters.forEach(function (el) {
      var end = parseInt(el.getAttribute('data-count'), 10), start = null;
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / 900, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = '0';
      requestAnimationFrame(step);
    });
  };
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  shelf.classList.add('will-deal');
  var dealt = false;
  var io = new IntersectionObserver(function (entries) {
    if (dealt || !entries.some(function (en) { return en.isIntersecting; })) return;
    dealt = true;
    shelf.classList.add('is-dealt');
    countUp();
    io.disconnect();
  }, { threshold: 0.25 });
  io.observe(shelf);
})();
