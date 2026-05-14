(function () {
  'use strict';

  /* ── PAGE TRANSITION ───────────────────────── */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
    e.preventDefault();
    document.body.classList.add('exiting');
    setTimeout(function () { window.location.href = href; }, 340);
  });

  /* ── MATRIX RAIN ───────────────────────────── */
  var canvas = document.getElementById('matrixBg');
  if (canvas) {
    var ctx = canvas.getContext('2d');
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&アイウエオカキクケコサシスセソ01><{}[]';
    var fs = 13;
    var drops = [];

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
      drops = [];
      for (var i = 0; i < Math.floor(canvas.width / fs); i++) drops.push(Math.random() * -50);
    }
    resize();
    window.addEventListener('resize', resize);

    function drawMatrix() {
      ctx.fillStyle = 'rgba(5,8,16,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < drops.length; i++) {
        var ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.globalAlpha = Math.random() * 0.5 + 0.3;
        ctx.fillStyle = Math.random() > 0.92 ? '#ffffff' : '#00ff41';
        ctx.font = fs + 'px monospace';
        ctx.fillText(ch, i * fs, drops[i] * fs);
        ctx.globalAlpha = 1;
        if (drops[i] * fs > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.5;
      }
    }
    setInterval(drawMatrix, 55);
  }

  /* ── BREACH BAR (SVG) ──────────────────────── */
  // The breach-fill rect width is animated via CSS keyframes (SVG units)
  // breach-fill animates from width=20 to width=255 via @keyframes breachAnim

  /* ── SCROLL REVEAL ─────────────────────────── */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('shown');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.card, .about-grid, .contact-wrapper, .cyber-title, .stat-row').forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ── TYPING CURSOR on hero sub-text ─────────── */
  var sub = document.querySelector('.hero-sub');
  if (sub) {
    var original = sub.textContent;
    sub.textContent = '';
    var idx = 0;
    function type() {
      if (idx < original.length) {
        sub.textContent += original[idx++];
        setTimeout(type, 60);
      } else {
        sub.innerHTML = sub.textContent + '<span class="cursor">_</span>';
      }
    }
    setTimeout(type, 600);
  }

})();
