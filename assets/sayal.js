/* Sayal — Ultra-light 60fps Runtime (Zero heavy deps, IntersectionObserver lazy charts) */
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

  /* 2. Sticky Mobile Bottom Pill (Only after scrolling past hero) */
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

  /* 3. Quiet Collapsed FAQ Accordion */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var open = item.getAttribute('data-open') !== 'true';
      item.setAttribute('data-open', String(open));
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* 4. Formspree Contact Form (https://formspree.io/f/xvgkpbvq) */
  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');
  if (form && statusEl) {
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
          statusEl.textContent = IS_AR ? 'تعذر الإرسال. راسلنا على support@sayal.qa.' : 'Could not send. Email support@sayal.qa.';
        }
      } catch (err) {
        statusEl.textContent = IS_AR ? 'خطأ في الاتصال. حاول مرة أخرى.' : 'Network error. Please try again.';
      }
    });
  }

  /* 5. TradingView Click Interception -> Route 15 Flagship Tickers Internally */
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

  /* 6. Lazy-Load TradingView Lightweight Charts v5 (Homepage Obsidian Preview) */
  var lwcEl = document.querySelector('[data-lwc-preview]');
  if (lwcEl) {
    var mountLwc = function () {
      if (lwcEl.dataset.mounted) return;
      lwcEl.dataset.mounted = '1';
      var s = document.createElement('script');
      s.src = 'https://unpkg.com/lightweight-charts@5/dist/lightweight-charts.standalone.production.js';
      s.async = true;
      s.onload = function () {
        if (!window.LightweightCharts) return;
        var chart = window.LightweightCharts.createChart(lwcEl, {
          width: lwcEl.clientWidth,
          height: 220,
          layout: { background: { type: 'solid', color: '#0A0C0B' }, textColor: 'rgba(255,255,255,0.45)', attributionLogo: true },
          grid: { vertLines: { visible: false }, horzLines: { visible: false } },
          rightPriceScale: { visible: false },
          timeScale: { visible: false },
          handleScroll: false,
          handleScale: false,
          crosshair: {
            vertLine: { color: 'rgba(255,255,255,0.16)', width: 1, labelVisible: false },
            horzLine: { visible: false, labelVisible: false }
          }
        });
        var series = chart.addSeries(window.LightweightCharts.AreaSeries, {
          lineColor: '#22C55E',
          lineWidth: 2,
          topColor: 'rgba(34, 197, 94, 0.24)',
          bottomColor: 'rgba(34, 197, 94, 0.0)',
          priceLineVisible: false,
          lastValueVisible: false
        });
        var pts = [
          99820, 100110, 100040, 100420, 100350, 100790, 101120, 100960,
          101480, 101720, 101590, 102050, 101920, 102340, 102710, 102560,
          102980, 103190, 103050, 103480, 103620, 103540, 103910, 104180
        ];
        var base = new Date(2026, 11, 1);
        series.setData(pts.map(function (v, i) {
          var d = new Date(base.getTime() + i * 86400000);
          return { time: d.toISOString().slice(0, 10), value: v };
        }));
        chart.timeScale().fitContent();
        if ('ResizeObserver' in window) {
          new ResizeObserver(function () {
            chart.applyOptions({ width: lwcEl.clientWidth });
          }).observe(lwcEl);
        }
      };
      document.head.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var lwcIo = new IntersectionObserver(function (entries) {
        if (entries[0] && entries[0].isIntersecting) { mountLwc(); lwcIo.disconnect(); }
      }, { rootMargin: '200px 0px' });
      lwcIo.observe(lwcEl);
    } else {
      mountLwc();
    }
  }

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

  /* 8. Lightweight 10-Line Live Doha NYSE/NASDAQ Market Status Clock (/markets/) */
  var statusPill = document.querySelector('[data-doha-status]');
  if (statusPill) {
    var updateClock = function () {
      var parts = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short'
      }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
      var mins = Number(parts.hour) * 60 + Number(parts.minute);
      var open = parts.weekday !== 'Sat' && parts.weekday !== 'Sun' && mins >= 570 && mins < 960;
      var isEdt = (parts.timeZoneName || '').indexOf('EDT') !== -1;
      var hours = isEdt ? (IS_AR ? '4:30 م – 11:00 م الدوحة' : '4:30 PM – 11:00 PM Doha') : (IS_AR ? '5:30 م – 12:00 ص الدوحة' : '5:30 PM – 12:00 AM Doha');
      statusPill.querySelector('[data-dot]').className = 'status-dot' + (open ? '' : ' closed');
      statusPill.querySelector('[data-label]').textContent = (open ? (IS_AR ? 'السوق الأمريكي مفتوح' : 'US Market Open') : (IS_AR ? 'السوق الأمريكي مغلق' : 'US Market Closed')) + ' · ' + hours;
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

  /* 10. V6.6 Referral Invite Handler (?ref=CODE sanitized against ^[A-Z0-9-]{2,20}$) */
  var inviteRoot = document.getElementById('invite-app');
  if (inviteRoot) {
    var raw = new URLSearchParams(window.location.search).get('ref') || '';
    var code = raw.trim().toUpperCase();
    if (/^[A-Z0-9-]{2,20}$/.test(code)) {
      var wrap = document.getElementById('invite-code-wrap');
      var codeEl = document.getElementById('invite-code');
      var openBtn = document.getElementById('open-sayal-invite');
      var copyBtn = document.getElementById('copy-invite-btn');
      var copyStatus = document.getElementById('invite-copy-status');
      if (wrap) wrap.classList.remove('hidden');
      if (codeEl) codeEl.textContent = code;
      if (openBtn) openBtn.href = 'sayal://invite?ref=' + encodeURIComponent(code);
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
