/* Sayal Core Engine v4: 3-iPhone Interactive Studio Fan, Smooth Ticker Ribbon, Scroll Reveals, FAQ, Formspree & Market Status */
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
     1. TradingView Click Interceptor (tv-link-open) + Smooth Lazy Loader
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
    if (tvLoadedScripts[src]) { if (cb) cb(); return; }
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
      var ribbon = tape.closest('.ticker-ribbon');
      var loadTape = function () {
        loadTvModule('https://widgets.tradingview-widget.com/w/' + localePath + '/tv-ticker-tape.js', function () {
          setTimeout(function () {
            if (ribbon) ribbon.classList.add('tv-ready');
          }, 900);
        });
      };
      if ('requestIdleCallback' in window) requestIdleCallback(loadTape, { timeout: 1200 });
      else setTimeout(loadTape, 400);
    }

    var lazyShells = document.querySelectorAll('[data-tv-widget]');
    if (!lazyShells.length) return;
    function mountWidget(shell) {
      if (shell.dataset.mounted) return;
      shell.dataset.mounted = '1';
      var kind = shell.dataset.tvWidget;
      loadTvModule('https://widgets.tradingview-widget.com/w/' + localePath + '/' + kind + '.js', function () {
        setTimeout(function () { shell.classList.add('loaded'); }, 450);
      });
      setTimeout(function () { shell.classList.add('loaded'); }, 2600);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { mountWidget(entry.target); io.unobserve(entry.target); }
        });
      }, { rootMargin: '180px 0px' });
      lazyShells.forEach(function (el) { io.observe(el); });
    } else {
      lazyShells.forEach(mountWidget);
    }
  }

  /* --------------------------------------------------------------------------
     2. Live Doha US Market Status Helper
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
      year: Number(parts.year), month: Number(parts.month), day: Number(parts.day),
      isoDate: parts.year + '-' + parts.month + '-' + parts.day,
      weekday: parts.weekday, hour: Number(parts.hour), minute: Number(parts.minute), second: Number(parts.second),
      isDst: (parts.timeZoneName || '').indexOf('EDT') !== -1, tzName: parts.timeZoneName || 'ET'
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
          ? 'الجلسة الرسمية بتوقيت الدوحة: ' + st.dohaOpen + ' إلى ' + st.dohaClose
          : 'Regular session (Doha AST): ' + st.dohaOpen + ' to ' + st.dohaClose;
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Interactive 3-iPhone Studio Fan (Click any phone or tab to focus center)
     -------------------------------------------------------------------------- */
  function initTrioFan() {
    var phones = document.querySelectorAll('[data-trio-key]');
    var tabs = document.querySelectorAll('[data-screen-tab]');
    if (!phones.length) return;

    var order = ['markets', 'home', 'stock'];
    function focusKey(activeKey) {
      var idx = order.indexOf(activeKey);
      if (idx === -1) return;
      var leftKey = order[(idx + 2) % 3];
      var rightKey = order[(idx + 1) % 3];
      phones.forEach(function (p) {
        var k = p.getAttribute('data-trio-key');
        var slot = k === activeKey ? 'center' : (k === leftKey ? 'left' : 'right');
        p.setAttribute('data-slot', slot);
      });
      tabs.forEach(function (t) {
        var active = t.getAttribute('data-screen-tab') === activeKey;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
    }

    phones.forEach(function (p) {
      p.addEventListener('click', function () {
        focusKey(p.getAttribute('data-trio-key'));
      });
    });
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        focusKey(t.getAttribute('data-screen-tab'));
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Scroll Reveals, Interactive Practice Slider in Bento, Drawer, FAQ, Formspree
     -------------------------------------------------------------------------- */
  function initUi() {
    initTrioFan();

    // Interactive 100,000 QAR Practice Allocation Slider inside Bento Tile 1
    var simRange = document.getElementById('bento-practice-slider');
    if (simRange) {
      var simVal = document.getElementById('bento-practice-val');
      var simUsd = document.getElementById('bento-practice-usd');
      var simNvda = document.getElementById('bento-practice-nvda');
      var simSpus = document.getElementById('bento-practice-spus');
      var updateSim = function () {
        var qar = Number(simRange.value);
        var usd = qar / 3.64;
        if (simVal) simVal.textContent = qar.toLocaleString('en-US') + (IS_AR ? ' ر.ق' : ' QAR');
        if (simUsd) simUsd.textContent = '$' + usd.toLocaleString('en-US', { maximumFractionDigits: 0 });
        if (simNvda) simNvda.textContent = (usd * 0.5 / 138.5).toFixed(1) + (IS_AR ? ' سهم' : ' sh');
        if (simSpus) simSpus.textContent = (usd * 0.5 / 43.2).toFixed(1) + (IS_AR ? ' وحدة' : ' sh');
      };
      simRange.addEventListener('input', updateSim);
      updateSim();
    }

    // GPU Scroll Reveals
    var reveals = document.querySelectorAll('[data-reveal]');
    if (reveals.length) {
      if ('IntersectionObserver' in window) {
        var rio = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('revealed'); rio.unobserve(e.target); }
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
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer(); });
    }

    // Smooth navbar elevation + iOS floating Get dock on scroll
    var stickyBar = document.getElementById('sticky-dl');
    var onScroll = function () {
      var y = window.scrollY;
      document.body.classList.toggle('scrolled', y > 36);
      if (stickyBar) {
        var past = y > Math.min(480, window.innerHeight * 0.55);
        var footer = document.querySelector('.site-footer');
        var atFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 20 : false;
        stickyBar.classList.toggle('show', past && !atFooter);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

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

    // Formspree contact form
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
            status.textContent = IS_AR ? 'شكراً لك! تم استلام رسالتك وسنرد عليك قريباً.' : 'Thank you! Your message has been sent.';
            form.reset();
          } else {
            status.textContent = IS_AR ? 'تعذر الإرسال حالياً. راسلنا على support@sayal.qa.' : 'Could not send right now. Please email support@sayal.qa.';
          }
        } catch (err) {
          status.textContent = IS_AR ? 'تعذر الاتصال. يرجى المحاولة مجدداً.' : 'Network error. Please try again.';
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
