/* Sayal Core Engine: Navigation, Real iPhone Screen Switcher, Scroll Reveals, Sticky Bar, FAQ, Formspree, TradingView Router & Market Status */
(function () {
  'use strict';

  var IS_AR = document.documentElement.lang === 'ar';
  var FLAGSHIP = {
    NVDA: 'nvda-qar', AAPL: 'aapl-qar', MSFT: 'msft-qar', TSLA: 'tsla-qar',
    AMZN: 'amzn-qar', GOOGL: 'googl-qar', META: 'meta-qar', SPUS: 'spus-qar',
    HLAL: 'hlal-qar', VOO: 'voo-qar', QQQ: 'qqq-qar', AMD: 'amd-qar',
    AVGO: 'avgo-qar', PLTR: 'pltr-qar', NFLX: 'nflx-qar'
  };

  /* --------------------------------------------------------------------------
     1. TradingView Click Interceptor (tv-link-open) + Lazy Script Loader
     -------------------------------------------------------------------------- */
  function routeSymbolToSayal(rawSymbol) {
    if (!rawSymbol) return null;
    var clean = String(rawSymbol).toUpperCase().split(':').pop().trim();
    var slug = FLAGSHIP[clean];
    if (!slug) return null;
    return (IS_AR ? '/ar/stocks/' : '/stocks/') + slug + '/';
  }

  document.addEventListener('tv-link-open', function (event) {
    try {
      var ctx = event.detail && event.detail.context;
      var sym = (ctx && (ctx.symbol || ctx.proName)) || '';
      var target = routeSymbolToSayal(sym);
      if (target) {
        event.preventDefault();
        window.location.href = target;
      }
    } catch (e) {}
  });

  var tvLoadedScripts = {};
  function loadTvModule(src, cb) {
    if (tvLoadedScripts[src]) {
      if (cb) cb();
      return;
    }
    tvLoadedScripts[src] = true;
    var s = document.createElement('script');
    s.type = 'module';
    s.src = src;
    if (cb) s.addEventListener('load', cb);
    document.head.appendChild(s);
  }

  function initTradingViewWidgets() {
    var localePath = IS_AR ? 'ar_AE' : 'en';
    var tape = document.querySelector('tv-ticker-tape[data-tv-lazy]');
    if (tape) {
      var loadTape = function () {
        loadTvModule('https://widgets.tradingview-widget.com/w/' + localePath + '/tv-ticker-tape.js', function () {
          var fb = document.getElementById('ticker-fallback');
          if (fb) fb.classList.add('hidden');
        });
      };
      if ('requestIdleCallback' in window) requestIdleCallback(loadTape, { timeout: 900 });
      else setTimeout(loadTape, 250);
    }

    var lazyShells = document.querySelectorAll('[data-tv-widget]');
    if (!lazyShells.length) return;

    function mountWidget(shell) {
      if (shell.dataset.mounted) return;
      shell.dataset.mounted = '1';
      var kind = shell.dataset.tvWidget;
      var src = 'https://widgets.tradingview-widget.com/w/' + localePath + '/' + kind + '.js';
      loadTvModule(src, function () {
        setTimeout(function () { shell.classList.add('loaded'); }, 450);
      });
      setTimeout(function () { shell.classList.add('loaded'); }, 2600);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            mountWidget(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '180px 0px' });
      lazyShells.forEach(function (el) { io.observe(el); });
    } else {
      lazyShells.forEach(mountWidget);
    }
  }

  /* --------------------------------------------------------------------------
     2. Live Doha US Market Status Helper (DST-aware America/New_York <-> Asia/Qatar)
     -------------------------------------------------------------------------- */
  var US_HOLIDAYS = {
    '2026-12-25': true, '2027-01-01': true, '2027-01-18': true, '2027-02-15': true,
    '2027-03-26': true, '2027-05-31': true, '2027-06-18': true, '2027-07-05': true,
    '2027-09-06': true, '2027-11-25': true, '2027-12-24': true
  };

  function getNyParts(date) {
    var fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric', month: '2-digit', day: '2-digit',
      weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit',
      hourCycle: 'h23', timeZoneName: 'short'
    });
    var parts = {};
    fmt.formatToParts(date).forEach(function (p) { parts[p.type] = p.value; });
    return {
      year: Number(parts.year),
      month: Number(parts.month),
      day: Number(parts.day),
      isoDate: parts.year + '-' + parts.month + '-' + parts.day,
      weekday: parts.weekday,
      hour: Number(parts.hour),
      minute: Number(parts.minute),
      second: Number(parts.second),
      isDst: (parts.timeZoneName || '').indexOf('EDT') !== -1,
      tzName: parts.timeZoneName || 'ET'
    };
  }

  function getMarketState(now) {
    var ny = getNyParts(now);
    var mins = ny.hour * 60 + ny.minute;
    var isWeekend = ny.weekday === 'Sat' || ny.weekday === 'Sun';
    var isHoliday = Boolean(US_HOLIDAYS[ny.isoDate]);
    var status = 'closed';
    if (!isWeekend && !isHoliday) {
      if (mins >= 570 && mins < 960) status = 'open';
      else if (mins >= 240 && mins < 570) status = 'premarket';
      else if (mins >= 960 && mins < 1200) status = 'afterhours';
    }
    var dohaOpen = ny.isDst ? (IS_AR ? '4:30 مساءً' : '4:30 PM') : (IS_AR ? '5:30 مساءً' : '5:30 PM');
    var dohaClose = ny.isDst ? (IS_AR ? '11:00 مساءً' : '11:00 PM') : (IS_AR ? '12:00 منتصف الليل' : '12:00 AM');
    return { status: status, ny: ny, dohaOpen: dohaOpen, dohaClose: dohaClose, isHoliday: isHoliday, isWeekend: isWeekend };
  }

  window.SayalMarketTime = { getNyParts: getNyParts, getMarketState: getMarketState, US_HOLIDAYS: US_HOLIDAYS };

  function updateStatusStrips() {
    var strips = document.querySelectorAll('[data-market-status-strip]');
    if (!strips.length) return;
    var st = getMarketState(new Date());
    var labels = IS_AR ? {
      open: 'السوق الأمريكي مفتوح الآن',
      premarket: 'جلسة ما قبل السوق (Pre-Market)',
      afterhours: 'جلسة ما بعد السوق (After-Hours)',
      closed: st.isHoliday ? 'السوق الأمريكي مغلق (عطلة رسمية)' : 'السوق الأمريكي مغلق الآن'
    } : {
      open: 'US Market Open Now',
      premarket: 'US Pre-Market Session',
      afterhours: 'US After-Hours Session',
      closed: st.isHoliday ? 'US Market Closed (US Holiday)' : 'US Market Closed'
    };

    strips.forEach(function (strip) {
      var dot = strip.querySelector('[data-status-dot]');
      var label = strip.querySelector('[data-status-label]');
      var hours = strip.querySelector('[data-status-hours]');
      if (dot) dot.className = 'status-dot' + (st.status === 'open' ? '' : (st.status === 'closed' ? ' closed' : ' extended'));
      if (label) label.textContent = labels[st.status];
      if (hours) {
        hours.textContent = IS_AR
          ? 'الجلسة الرسمية بتوقيت الدوحة: ' + st.dohaOpen + ' – ' + st.dohaClose
          : 'Regular session (Doha AST): ' + st.dohaOpen + ' – ' + st.dohaClose;
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Real iPhone Hardware Screen Switcher + Smooth Scroll Reveals + UI Controls
     -------------------------------------------------------------------------- */
  function initUi() {
    // Real iPhone screen tabs (cross-fade real iOS screenshots)
    var tabs = document.querySelectorAll('[data-screen-tab]');
    var imgs = document.querySelectorAll('[data-screen-img]');
    if (tabs.length && imgs.length) {
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var key = tab.getAttribute('data-screen-tab');
          tabs.forEach(function (t) {
            var active = t === tab;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', String(active));
          });
          imgs.forEach(function (im) {
            im.classList.toggle('active', im.getAttribute('data-screen-img') === key);
          });
        });
      });
    }

    // Subtle GPU Scroll Reveal
    var reveals = document.querySelectorAll('[data-reveal]');
    if (reveals.length) {
      if ('IntersectionObserver' in window) {
        var rio = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add('revealed');
              rio.unobserve(e.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
        reveals.forEach(function (el) { rio.observe(el); });
      } else {
        reveals.forEach(function (el) { el.classList.add('revealed'); });
      }
    }

    // Mobile drawer
    var menuBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      var closeDrawer = function () {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('drawer-open');
      };
      menuBtn.addEventListener('click', function () {
        var open = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('drawer-open', open);
      });
      var closeBtn = drawer.querySelector('.mobile-drawer-close');
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
      drawer.addEventListener('click', function (e) { if (e.target === drawer) closeDrawer(); });
      drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
      });
    }

    // Sticky mobile download bar
    var stickyBar = document.getElementById('sticky-dl');
    if (stickyBar) {
      var onScroll = function () {
        var past = window.scrollY > Math.min(480, window.innerHeight * 0.55);
        var footer = document.querySelector('.site-footer');
        var atFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 20 : false;
        stickyBar.classList.toggle('show', past && !atFooter);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // FAQ accordions
    document.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        if (!item) return;
        var next = item.getAttribute('data-open') !== 'true';
        item.setAttribute('data-open', String(next));
        btn.setAttribute('aria-expanded', String(next));
      });
    });

    // Formspree contact form (homepage bottom)
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    if (form && status) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        status.textContent = IS_AR ? 'جارٍ إرسال رسالتك...' : 'Sending your message...';
        try {
          var res = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
          });
          if (res.ok) {
            status.textContent = IS_AR
              ? 'شكراً لك! تم استلام رسالتك وسنرد عليك قريباً.'
              : 'Thank you! Your message has been sent.';
            form.reset();
          } else {
            status.textContent = IS_AR
              ? 'تعذر الإرسال حالياً. يمكنك مراسلتنا مباشرة على support@sayal.qa.'
              : 'Could not send right now. Please email support@sayal.qa directly.';
          }
        } catch (err) {
          status.textContent = IS_AR
            ? 'تعذر الاتصال. يرجى المحاولة مجدداً أو مراسلتنا على support@sayal.qa.'
            : 'Network error. Please try again or email support@sayal.qa.';
        }
      });
    }

    updateStatusStrips();
    setInterval(updateStatusStrips, 30000);
    initTradingViewWidgets();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initUi);
  else initUi();
})();
