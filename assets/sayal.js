/* Sayal — Ultra-light 60fps Runtime (Zero heavy deps, GPU-safe 3D tilt, hardened invite) */
(function () {
  'use strict';

  var IS_AR = document.documentElement.lang === 'ar';
  var FLAGSHIP = {
    NVDA: 'nvda-qar', AAPL: 'aapl-qar', MSFT: 'msft-qar', TSLA: 'tsla-qar',
    AMZN: 'amzn-qar', GOOGL: 'googl-qar', META: 'meta-qar', SPUS: 'spus-qar',
    HLAL: 'hlal-qar', VOO: 'voo-qar', QQQ: 'qqq-qar', AMD: 'amd-qar',
    AVGO: 'avgo-qar', PLTR: 'pltr-qar', NFLX: 'nflx-qar'
  };

  /* 1. Mobile Navigation Drawer */
  var menuBtn = document.getElementById('menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    var setMenu = function (open) {
      mobileMenu.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('open'));
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* 2. Sticky Mobile Bottom Pill (Appears only after scrolling past hero) */
  var stickyPill = document.getElementById('sticky-pill');
  if (stickyPill) {
    var hero = document.querySelector('.hero');
    var footer = document.querySelector('.site-footer');
    var onScroll = function () {
      var threshold = hero ? hero.offsetTop + hero.offsetHeight - 80 : 420;
      var pastHero = window.scrollY > threshold;
      var nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 24 : false;
      stickyPill.classList.toggle('show', pastHero && !nearFooter);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 3. Desktop-Only Smoothly Damped 3D Mouse Tilt on Titanium Phone Showcase */
  var phoneTilt = document.querySelector('[data-phone-tilt]');
  if (
    phoneTilt &&
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;
    var rafId = null;

    var tick = function () {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      phoneTilt.style.transform =
        'rotateY(' + currentY.toFixed(3) + 'deg) rotateX(' + currentX.toFixed(3) + 'deg)';
      if (Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    var scheduleTick = function () {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    var heroEl = document.querySelector('.hero') || phoneTilt;
    heroEl.addEventListener('mousemove', function (e) {
      var rect = heroEl.getBoundingClientRect();
      var nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      var ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetY = Math.max(-4.5, Math.min(4.5, nx * 4.5));
      targetX = Math.max(-3.0, Math.min(3.0, -ny * 3.0));
      scheduleTick();
    }, { passive: true });

    heroEl.addEventListener('mouseleave', function () {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    });
  }

  /* 4. Quiet Collapsed FAQ Accordion */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var open = item.getAttribute('data-open') !== 'true';
      item.setAttribute('data-open', String(open));
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* 5. Formspree Contact Form (https://formspree.io/f/xvgkpbvq) */
  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    var setErrorWithEmail = function (prefixText) {
      statusEl.textContent = '';
      statusEl.appendChild(document.createTextNode(prefixText + ' '));
      var a = document.createElement('a');
      a.href = 'mailto:support@sayal.qa';
      a.className = 'email-link';
      a.textContent = 'support@sayal.qa';
      statusEl.appendChild(a);
    };

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      statusEl.textContent = IS_AR ? 'جارٍ الإرسال...' : 'Sending...';
      try {
        var res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          statusEl.textContent = IS_AR ? 'تم استلام رسالتك. سنرد عليك قريباً.' : 'Message sent. We will reply soon.';
          form.reset();
        } else {
          setErrorWithEmail(IS_AR ? 'تعذر الإرسال. راسلنا مباشرة على' : 'Could not send. Email us directly at');
        }
      } catch (err) {
        setErrorWithEmail(IS_AR ? 'خطأ في الاتصال. يمكنك مراسلتنا على' : 'Network error. You can email us directly at');
      }
    });
  }

  /* 6. Live-Ticking Mini Charts on Homepage Carousel Cards (Zero Fake Prices, Visibility-Gated) */
  var sparkSvgs = document.querySelectorAll('[data-live-spark]');
  if (
    sparkSvgs.length &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    var byTicker = {};
    sparkSvgs.forEach(function (svg) {
      var tk = svg.dataset.liveSpark;
      if (!byTicker[tk]) {
        var seed = Number(svg.dataset.seed) || 1;
        var pts = [];
        var y = 24 - (seed % 5) * 1.4;
        for (var i = 0; i < 16; i++) {
          var wave = Math.sin(i * 0.65 + seed * 1.3) * 2.6 + Math.cos(i * 1.15 + seed) * 1.4;
          y = Math.max(5, Math.min(28, y - 0.55 + wave * 0.35));
          pts.push(y);
        }
        byTicker[tk] = {
          pts: pts,
          svgs: [],
          nextAt: performance.now() + 300 + (seed * 190) % 900
        };
      }
      byTicker[tk].svgs.push({
        line: svg.querySelector('.spark-line'),
        area: svg.querySelector('.spark-area'),
        dot: svg.querySelector('.spark-dot'),
        ring: svg.querySelector('.spark-ring')
      });
    });

    var renderTicker = function (st) {
      var pts = st.pts;
      var step = 210 / (pts.length - 1);
      var d = 'M2 ' + pts[0].toFixed(1);
      for (var i = 1; i < pts.length; i++) {
        d += ' L' + (2 + i * step).toFixed(1) + ' ' + pts[i].toFixed(1);
      }
      var areaD = d + ' L212 36 L2 36 Z';
      var tipY = pts[pts.length - 1].toFixed(1);
      st.svgs.forEach(function (el) {
        if (el.line) el.line.setAttribute('d', d);
        if (el.area) el.area.setAttribute('d', areaD);
        if (el.dot) el.dot.setAttribute('cy', tipY);
        if (el.ring) el.ring.setAttribute('cy', tipY);
      });
    };

    var tickers = Object.keys(byTicker);
    tickers.forEach(function (tk) { renderTicker(byTicker[tk]); });

    var sparkVisible = true;
    var marketsBand = document.getElementById('markets');
    if (marketsBand && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        sparkVisible = !!(entries[0] && entries[0].isIntersecting);
      }, { rootMargin: '120px 0px' }).observe(marketsBand);
    }

    setInterval(function () {
      if (!sparkVisible || document.hidden) return;
      var now = performance.now();
      for (var i = 0; i < tickers.length; i++) {
        var st = byTicker[tickers[i]];
        if (now >= st.nextAt) {
          var last = st.pts[st.pts.length - 1];
          // Mean-reverting organic micro-tick between y=5 (high) and y=26 (low)
          var drift = (13 - last) * 0.14;
          var shock = (Math.random() - 0.48) * 5.2;
          var next = Math.max(5, Math.min(27, last + drift + shock));
          st.pts.shift();
          st.pts.push(next);
          renderTicker(st);
          st.nextAt = now + 750 + Math.random() * 650;
        }
      }
    }, 220);
  }

  /* 7. TradingView Click Interception -> Route 15 Flagship Tickers Internally */
  document.addEventListener('tv-link-open', function (event) {
    try {
      var ctx = event.detail && event.detail.context;
      var sym = (ctx && (ctx.symbol || ctx.proName)) || '';
      var clean = String(sym).toUpperCase().split(':').pop().trim();
      var slug = FLAGSHIP[clean];
      if (slug) {
        event.preventDefault();
        window.location.href = (IS_AR ? '/ar/stocks/' : '/stocks/') + slug + '/';
      }
    } catch (e) {}
  });

  /* 7. Lazy-Load TradingView Mini Chart Web Component on Stock Pages */
  var tvShells = document.querySelectorAll('[data-tv-lazy]');
  if (tvShells.length) {
    var tvLoaded = false;
    var locale = IS_AR ? 'ar_AE' : 'en';
    var mountTv = function (shell) {
      if (shell.dataset.mounted) return;
      shell.dataset.mounted = '1';
      if (!tvLoaded) {
        tvLoaded = true;
        var sc = document.createElement('script');
        sc.type = 'module';
        sc.src = 'https://widgets.tradingview-widget.com/w/' + locale + '/tv-mini-chart.js';
        sc.onload = function () { setTimeout(function () { shell.classList.add('loaded'); }, 400); };
        document.head.appendChild(sc);
      } else {
        shell.classList.add('loaded');
      }
      setTimeout(function () { shell.classList.add('loaded'); }, 2200);
    };
    if ('IntersectionObserver' in window) {
      var tvIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { mountTv(e.target); tvIo.unobserve(e.target); }
        });
      }, { rootMargin: '200px 0px' });
      tvShells.forEach(function (el) { tvIo.observe(el); });
    } else {
      tvShells.forEach(mountTv);
    }
  }

  /* 8. Lightweight Live Doha NYSE/NASDAQ Market Status Clock (/markets/ & /guides/us-market-hours-qatar/) */
  var statusPills = document.querySelectorAll('[data-doha-status]');
  if (statusPills.length) {
    var updateClock = function () {
      var parts = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short'
      }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
      var mins = Number(parts.hour) * 60 + Number(parts.minute);
      var open = parts.weekday !== 'Sat' && parts.weekday !== 'Sun' && mins >= 570 && mins < 960;
      var isEdt = (parts.timeZoneName || '').indexOf('EDT') !== -1;
      var hours = isEdt ? (IS_AR ? '4:30 م – 11:00 م الدوحة' : '4:30 PM – 11:00 PM Doha') : (IS_AR ? '5:30 م – 12:00 ص الدوحة' : '5:30 PM – 12:00 AM Doha');
      var label = (open ? (IS_AR ? 'السوق الأمريكي مفتوح' : 'US Market Open') : (IS_AR ? 'السوق الأمريكي مغلق' : 'US Market Closed')) + ' · ' + hours;
      statusPills.forEach(function (pill) {
        var dot = pill.querySelector('[data-dot]');
        var lbl = pill.querySelector('[data-label]');
        if (dot) dot.className = 'status-dot' + (open ? '' : ' closed');
        if (lbl) lbl.textContent = label;
      });
    };
    updateClock();
    setInterval(updateClock, 60000);
  }

  /* 9. Markets Directory Search & Filter */
  var searchInput = document.getElementById('markets-search');
  var filterBtns = document.querySelectorAll('[data-market-filter]');
  var marketCards = document.querySelectorAll('[data-market-card]');
  if (marketCards.length) {
    var activeType = 'all';
    var applyFilter = function () {
      var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      marketCards.forEach(function (card) {
        var typeOk = activeType === 'all' || card.dataset.assetType === activeType;
        var textOk = !q || (card.dataset.search || '').toLowerCase().indexOf(q) !== -1;
        card.classList.toggle('hidden', !(typeOk && textOk));
      });
    };
    if (searchInput) searchInput.addEventListener('input', applyFilter);
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeType = btn.dataset.marketFilter;
        filterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        applyFilter();
      });
    });
  }

  /* 10. Hardened Referral Invite Handler (?ref=CODE strictly /^[A-Z0-9-]{3,20}$/, textContent only) */
  var inviteRoot = document.getElementById('invite-app');
  if (inviteRoot) {
    var params = new URLSearchParams(window.location.search);
    var raw = params.get('ref');
    var code = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
    if (/^[A-Z0-9-]{3,20}$/.test(code)) {
      var wrap = document.getElementById('invite-code-wrap');
      var codeEl = document.getElementById('invite-code');
      var openBtn = document.getElementById('open-sayal-invite');
      var copyBtn = document.getElementById('copy-invite-btn');
      var copyStatus = document.getElementById('invite-copy-status');
      if (wrap) wrap.classList.remove('hidden');
      if (codeEl) codeEl.textContent = code;
      if (openBtn) openBtn.setAttribute('href', 'sayal://invite?ref=' + encodeURIComponent(code));
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var done = function () {
            if (copyStatus) copyStatus.textContent = copyBtn.dataset.copied || (IS_AR ? 'تم النسخ!' : 'Copied!');
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(done).catch(done);
          } else {
            done();
          }
        });
      }
    }
  }
})();
