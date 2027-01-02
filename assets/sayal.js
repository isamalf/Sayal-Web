/* Sayal — Ultra-light 60fps Runtime (Zero heavy deps, GPU-safe 3D tilt, hardened invite) */
(function () {
  'use strict';

  var IS_AR = document.documentElement.lang === 'ar';
  var mainEl = document.getElementById('main');
  var PAGE_TICKER = (mainEl && mainEl.dataset && mainEl.dataset.stockTicker) || '';

  /* 0. Lightweight Non-PII GA4 Acquisition Attribution */
  var trackEvent = function (name, extra) {
    if (typeof window.gtag !== 'function') return;
    var payload = {
      page_path: window.location.pathname,
      locale: IS_AR ? 'ar' : 'en'
    };
    if (PAGE_TICKER) payload.ticker = PAGE_TICKER;
    if (extra) {
      for (var k in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, k)) payload[k] = extra[k];
      }
    }
    try { window.gtag('event', name, payload); } catch (e) {}
  };

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[data-cta]') : null;
    if (!link) return;
    var cta = link.dataset.cta;
    if (cta === 'app_store') trackEvent('app_store_click');
    else if (cta === 'google_play') trackEvent('google_play_click');
    if (PAGE_TICKER) trackEvent('stock_page_cta_click', { store: cta });
  });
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
          trackEvent('contact_form_submit', { form_source: window.location.pathname.indexOf('help-support') !== -1 ? 'support' : 'home' });
          form.reset();
        } else {
          setErrorWithEmail(IS_AR ? 'تعذر الإرسال. راسلنا مباشرة على' : 'Could not send. Email us directly at');
        }
      } catch (err) {
        setErrorWithEmail(IS_AR ? 'خطأ في الاتصال. يمكنك مراسلتنا على' : 'Network error. You can email us directly at');
      }
    });
  }

  /* 6. Live-Ticking Green & Red Candlestick Charts on Carousel Cards (Zero Fake Prices, Visibility-Gated) */
  var candleSvgs = document.querySelectorAll('[data-live-candles]');
  if (
    candleSvgs.length &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    var byTicker = {};
    candleSvgs.forEach(function (svg) {
      var tk = svg.dataset.liveCandles;
      if (!byTicker[tk]) {
        var seed = Number(svg.dataset.seed) || 1;
        var candles = [];
        var price = 36 - (seed % 4) * 3.5;
        for (var i = 0; i < 14; i++) {
          var step = Math.sin((i + 1) * 0.72 + seed * 1.9) * 8.5 + Math.cos((i + 2) * 1.35 + seed) * 5.2;
          var o = price;
          var c = Math.max(8, Math.min(44, o - step * 0.78));
          var h = Math.max(3, Math.min(o, c) - (2.4 + Math.abs(Math.sin(i * 2.1 + seed)) * 4.2));
          var l = Math.min(49, Math.max(o, c) + (2.4 + Math.abs(Math.cos(i * 1.9 + seed)) * 4.2));
          candles.push({ o: o, c: c, h: h, l: l });
          price = c;
        }
        byTicker[tk] = {
          candles: candles,
          ticks: 0,
          svgs: [],
          nextAt: performance.now() + 250 + (seed * 180) % 750
        };
      }
      byTicker[tk].svgs.push({
        wicks: svg.querySelectorAll('.cw'),
        bodies: svg.querySelectorAll('.cb'),
        dot: svg.querySelector('.candle-dot'),
        ring: svg.querySelector('.candle-ring')
      });
    });

    var renderCandles = function (st) {
      var cs = st.candles;
      var last = cs[cs.length - 1];
      var lastColor = last.c <= last.o ? '#22C55E' : '#EF4444';
      st.svgs.forEach(function (el) {
        for (var i = 0; i < cs.length; i++) {
          var cd = cs[i];
          var up = cd.c <= cd.o;
          var col = up ? '#22C55E' : '#EF4444';
          var top = Math.min(cd.o, cd.c);
          var bh = Math.max(3.6, Math.abs(cd.c - cd.o));
          var w = el.wicks[i];
          var b = el.bodies[i];
          if (w) {
            w.setAttribute('y1', cd.h.toFixed(1));
            w.setAttribute('y2', cd.l.toFixed(1));
            w.setAttribute('stroke', col);
          }
          if (b) {
            b.setAttribute('y', top.toFixed(1));
            b.setAttribute('height', bh.toFixed(1));
            b.setAttribute('fill', col);
          }
        }
        if (el.dot) {
          el.dot.setAttribute('cy', last.c.toFixed(1));
          el.dot.setAttribute('fill', lastColor);
        }
        if (el.ring) {
          el.ring.setAttribute('cy', last.c.toFixed(1));
          el.ring.setAttribute('fill', lastColor);
        }
      });
    };

    var tickers = Object.keys(byTicker);
    var candlesVisible = true;
    var marketsBand = document.getElementById('markets');
    if (marketsBand && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        candlesVisible = !!(entries[0] && entries[0].isIntersecting);
      }, { rootMargin: '120px 0px' }).observe(marketsBand);
    }

    setInterval(function () {
      if (!candlesVisible || document.hidden) return;
      var now = performance.now();
      for (var i = 0; i < tickers.length; i++) {
        var st = byTicker[tickers[i]];
        if (now >= st.nextAt) {
          st.ticks++;
          var cs = st.candles;
          if (st.ticks % 4 === 0) {
            // Roll in a new active candle smoothly
            var prev = cs[cs.length - 1];
            var o = prev.c;
            var drift = (25 - o) * 0.14;
            var c = Math.max(8, Math.min(44, o + drift + (Math.random() - 0.5) * 11.5));
            cs.shift();
            cs.push({
              o: o,
              c: c,
              h: Math.max(3, Math.min(o, c) - 1.8 - Math.random() * 3.4),
              l: Math.min(49, Math.max(o, c) + 1.8 + Math.random() * 3.4)
            });
          } else {
            // Actively tick the rightmost live candle (green/red organic movement)
            var active = cs[cs.length - 1];
            var move = (Math.random() - 0.5) * 8.2 + (25 - active.c) * 0.08;
            active.c = Math.max(7.5, Math.min(44.5, active.c + move));
            if (active.c < active.h + 1.4) active.h = Math.max(3, active.c - 2.0);
            if (active.c > active.l - 1.4) active.l = Math.min(49, active.c + 2.0);
          }
          renderCandles(st);
          st.nextAt = now + 680 + Math.random() * 620;
        }
      }
    }, 200);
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

  /* 8. Institutional NYSE/NASDAQ Calendar, Holiday, Early-Close & 4-Session Engine */
  var statusPills = document.querySelectorAll('[data-doha-status]');
  var countdownEls = document.querySelectorAll('[data-doha-countdown]');
  var mhRoot = document.getElementById('market-hours-live');
  if (statusPills.length || countdownEls.length || mhRoot) {
    var pad2 = function (n) { return n < 10 ? '0' + n : String(n); };
    var ymd = function (y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); };
    var utcDow = function (y, m, d) { return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };
    var nthDow = function (y, m, dow, n) {
      var first = utcDow(y, m, 1);
      var day = 1 + ((dow - first + 7) % 7) + (n - 1) * 7;
      return ymd(y, m, day);
    };
    var lastDow = function (y, m, dow) {
      var lastDate = new Date(Date.UTC(y, m, 0)).getUTCDate();
      var ld = utcDow(y, m, lastDate);
      return ymd(y, m, lastDate - ((ld - dow + 7) % 7));
    };
    var observed = function (y, m, d) {
      var dt = new Date(Date.UTC(y, m - 1, d));
      var w = dt.getUTCDay();
      if (w === 6) dt.setUTCDate(dt.getUTCDate() - 1);
      else if (w === 0) dt.setUTCDate(dt.getUTCDate() + 1);
      return ymd(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    };
    var goodFriday = function (y) {
      var a = y % 19, b = Math.floor(y / 100), c = y % 100;
      var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
      var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
      var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
      var m = Math.floor((a + 11 * h + 22 * l) / 451);
      var mo = Math.floor((h + l - 7 * m + 114) / 31);
      var da = ((h + l - 7 * m + 114) % 31) + 1;
      var dt = new Date(Date.UTC(y, mo - 1, da - 2));
      return ymd(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    };
    var holidaysForYear = function (y) {
      var map = {};
      var add = function (k, en, ar) { map[k] = { en: en, ar: ar }; };
      add(observed(y, 1, 1), "New Year's Day", 'عطلة رأس السنة');
      add(observed(y + 1, 1, 1), "New Year's Day", 'عطلة رأس السنة');
      add(nthDow(y, 1, 1, 3), 'Martin Luther King Jr. Day', 'عطلة مارتن لوثر كينغ');
      add(nthDow(y, 2, 1, 3), "Presidents' Day", 'عطلة يوم الرؤساء');
      add(goodFriday(y), 'Good Friday', 'عطلة الجمعة العظيمة');
      add(lastDow(y, 5, 1), 'Memorial Day', 'عطلة يوم الذكرى');
      add(observed(y, 6, 19), 'Juneteenth Holiday', 'عطلة Juneteenth');
      add(observed(y, 7, 4), 'Independence Day', 'عطلة عيد الاستقلال الأمريكي');
      add(nthDow(y, 9, 1, 1), 'Labor Day', 'عطلة عيد العمال الأمريكي');
      add(nthDow(y, 11, 4, 4), 'Thanksgiving Day', 'عطلة عيد الشكر');
      add(observed(y, 12, 25), 'Christmas Day', 'عطلة الكريسماس');
      return map;
    };
    var earlyClosesForYear = function (y) {
      var map = {};
      var th = nthDow(y, 11, 4, 4).split('-').map(Number);
      var bf = new Date(Date.UTC(th[0], th[1] - 1, th[2] + 1));
      map[ymd(bf.getUTCFullYear(), bf.getUTCMonth() + 1, bf.getUTCDate())] = { en: 'Day After Thanksgiving (1:00 PM ET close)', ar: 'إغلاق مبكر (اليوم التالي لعيد الشكر)' };
      var jul3Dow = utcDow(y, 7, 3);
      if (jul3Dow >= 1 && jul3Dow <= 4) map[ymd(y, 7, 3)] = { en: 'Independence Day Eve (1:00 PM ET close)', ar: 'إغلاق مبكر (عشية عيد الاستقلال)' };
      var dec24Dow = utcDow(y, 12, 24);
      if (dec24Dow >= 1 && dec24Dow <= 4) map[ymd(y, 12, 24)] = { en: 'Christmas Eve (1:00 PM ET close)', ar: 'إغلاق مبكر (عشية الكريسماس)' };
      return map;
    };

    var getNyParts = function (dateObj) {
      var p = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
        weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short'
      }).formatToParts(dateObj).forEach(function (x) { p[x.type] = x.value; });
      return p;
    };

    var nextRegularOpen = function (now) {
      // Search forward up to 8 days in NY calendar for the next non-holiday Mon–Fri 09:30 ET
      var base = new Date(now.getTime());
      for (var d = 0; d <= 8; d++) {
        var probe = new Date(base.getTime() + d * 86400000);
        var p = getNyParts(probe);
        var y = Number(p.year), mo = Number(p.month), da = Number(p.day);
        var key = ymd(y, mo, da);
        var hols = holidaysForYear(y);
        if (p.weekday === 'Sat' || p.weekday === 'Sun' || hols[key]) continue;
        var minsNow = Number(p.hour) * 60 + Number(p.minute);
        if (d === 0 && minsNow >= 570) continue;
        var isEdt = (p.timeZoneName || '').indexOf('EDT') !== -1;
        // Build exact UTC timestamp for 09:30 ET (EDT=UTC-4 -> 13:30 UTC; EST=UTC-5 -> 14:30 UTC)
        var openUtc = Date.UTC(y, mo - 1, da, isEdt ? 13 : 14, 30, 0);
        var diffMins = Math.max(1, Math.round((openUtc - now.getTime()) / 60000));
        return { diffMins: diffMins, isEdt: isEdt, openDate: new Date(openUtc) };
      }
      return null;
    };

    var fmtDuration = function (totalMins) {
      var days = Math.floor(totalMins / 1440);
      var hrs = Math.floor((totalMins % 1440) / 60);
      var mins = totalMins % 60;
      if (IS_AR) {
        if (days > 0) return days + ' ي ' + hrs + ' س ' + mins + ' د';
        return hrs + ' س ' + mins + ' د';
      }
      if (days > 0) return days + 'd ' + hrs + 'h ' + mins + 'm';
      return hrs + 'h ' + mins + 'm';
    };

    var evaluateMarket = function (now) {
      var p = getNyParts(now);
      var y = Number(p.year), mo = Number(p.month), da = Number(p.day);
      var key = ymd(y, mo, da);
      var mins = Number(p.hour) * 60 + Number(p.minute);
      var isEdt = (p.timeZoneName || '').indexOf('EDT') !== -1;
      var hols = holidaysForYear(y);
      var earlies = earlyClosesForYear(y);
      var hol = hols[key] || null;
      var early = earlies[key] || null;
      var closeMins = early ? 780 : 960;
      var afterEnd = early ? 1020 : 1200;
      var regHours = isEdt
        ? (IS_AR ? '4:30 م – 11:00 م الدوحة' : '4:30 PM – 11:00 PM Doha')
        : (IS_AR ? '5:30 م – 12:00 ص الدوحة' : '5:30 PM – 12:00 AM Doha');

      // Check tomorrow holiday for overnight sun-thu gate
      var tom = getNyParts(new Date(now.getTime() + 86400000));
      var tomKey = ymd(Number(tom.year), Number(tom.month), Number(tom.day));
      var tomHol = holidaysForYear(Number(tom.year))[tomKey];

      var state = 'closed'; // 'open' | 'extended' | 'closed'
      var title = '';
      var sub = '';
      var countdown = '';

      if (hol) {
        state = 'closed';
        title = IS_AR ? ('السوق الأمريكي مغلق · ' + hol.ar) : ('US Market Closed · ' + hol.en);
        var nxtH = nextRegularOpen(now);
        sub = IS_AR ? 'بورصتا نيويورك وناسداك مغلقتان اليوم لعطلة رسمية أمريكية.' : 'NYSE & NASDAQ are closed today for an official US market holiday.';
        countdown = nxtH ? (IS_AR ? 'يفتح خلال ' + fmtDuration(nxtH.diffMins) : 'Opens in ' + fmtDuration(nxtH.diffMins)) : '';
      } else if (p.weekday === 'Sat' || (p.weekday === 'Sun' && mins < 1200)) {
        state = 'closed';
        title = IS_AR ? 'السوق الأمريكي مغلق · عطلة نهاية الأسبوع' : 'US Market Closed · Weekend';
        var nxtW = nextRegularOpen(now);
        sub = IS_AR ? ('الجلسة الرسمية: الاثنين – الجمعة، ' + regHours) : ('Regular session: Mon–Fri, ' + regHours);
        countdown = nxtW ? (IS_AR ? 'يفتح خلال ' + fmtDuration(nxtW.diffMins) : 'Opens in ' + fmtDuration(nxtW.diffMins)) : '';
      } else if (p.weekday === 'Sun' && mins >= 1200) {
        if (tomHol) {
          state = 'closed';
          title = IS_AR ? ('السوق الأمريكي مغلق · ' + tomHol.ar) : ('US Market Closed · ' + tomHol.en);
          var nxtSh = nextRegularOpen(now);
          sub = IS_AR ? 'الجلسة الليلية متوقفة بسبب العطلة الرسمية.' : 'Overnight trading is paused for the US market holiday.';
          countdown = nxtSh ? (IS_AR ? 'يفتح خلال ' + fmtDuration(nxtSh.diffMins) : 'Opens in ' + fmtDuration(nxtSh.diffMins)) : '';
        } else {
          state = 'extended';
          title = IS_AR ? 'جلسة 24 ساعة الليلية نشطة · الجلسة الرسمية مغلقة' : 'Overnight 24h Session · Regular Closed';
          var nxtS = nextRegularOpen(now);
          sub = IS_AR ? 'تداول ليلي محدود عبر وسطاء 24 ساعة قبل افتتاح الاثنين.' : 'Select stocks trade overnight via 24h ATS brokers ahead of Monday open.';
          countdown = nxtS ? (IS_AR ? 'الافتتاح الرسمي خلال ' + fmtDuration(nxtS.diffMins) : 'Regular bell in ' + fmtDuration(nxtS.diffMins)) : '';
        }
      } else if (mins < 240) {
        state = 'extended';
        title = IS_AR ? 'جلسة 24 ساعة الليلية · ما قبل السوق قريباً' : 'Overnight 24h Session · Regular Closed';
        var waitO = 570 - mins;
        sub = IS_AR ? ('تبدأ جلسة ما قبل السوق قريباً، والافتتاح الرسمي ' + regHours) : ('Pre-Market starts at 4:00 AM ET · Regular: ' + regHours);
        countdown = IS_AR ? ('الافتتاح الرسمي خلال ' + fmtDuration(waitO)) : ('Regular bell in ' + fmtDuration(waitO));
      } else if (mins < 570) {
        state = 'extended';
        title = IS_AR ? 'جلسة ما قبل السوق مفتوحة' : 'Pre-Market Open · Regular Soon';
        var waitP = 570 - mins;
        sub = IS_AR ? ('تداول ممتد قبل الجرس الرسمي (' + regHours + ')') : ('Extended Pre-Market active · Regular: ' + regHours);
        countdown = IS_AR ? ('الجرس الرسمي خلال ' + fmtDuration(waitP)) : ('Regular open in ' + fmtDuration(waitP));
      } else if (mins < closeMins) {
        state = 'open';
        title = IS_AR ? ('السوق الأمريكي مفتوح الآن' + (early ? ' · إغلاق مبكر' : '')) : ('US Market Open Now' + (early ? ' · Early Close' : ''));
        var rem = closeMins - mins;
        sub = early ? (IS_AR ? early.ar : early.en) : (IS_AR ? ('الجلسة الرسمية لنيويورك وناسداك · ' + regHours) : ('NYSE & NASDAQ regular session · ' + regHours));
        countdown = IS_AR ? ('يغلق خلال ' + fmtDuration(rem)) : ('Closes in ' + fmtDuration(rem));
      } else if (mins < afterEnd) {
        state = 'extended';
        title = IS_AR ? 'جلسة ما بعد الإغلاق مفتوحة · الرسمي مغلق' : 'After-Hours Open · Regular Closed';
        var nxtA = nextRegularOpen(now);
        sub = IS_AR ? 'التداول الممتد بعد إغلاق الجلسة الرسمية نشط الآن.' : 'Extended After-Hours trading is active following the regular bell.';
        countdown = nxtA ? (IS_AR ? 'الافتتاح القادم خلال ' + fmtDuration(nxtA.diffMins) : 'Next open in ' + fmtDuration(nxtA.diffMins)) : '';
      } else if (p.weekday === 'Fri' || tomHol) {
        state = 'closed';
        title = IS_AR ? 'السوق الأمريكي مغلق · عطلة نهاية الأسبوع' : 'US Market Closed · Weekend';
        var nxtF = nextRegularOpen(now);
        sub = IS_AR ? ('تعود الجلسة الرسمية ' + regHours) : ('Regular trading resumes Mon–Fri, ' + regHours);
        countdown = nxtF ? (IS_AR ? 'يفتح خلال ' + fmtDuration(nxtF.diffMins) : 'Opens in ' + fmtDuration(nxtF.diffMins)) : '';
      } else {
        state = 'extended';
        title = IS_AR ? 'جلسة 24 ساعة الليلية · الجلسة الرسمية مغلقة' : 'Overnight 24h Session · Regular Closed';
        var nxtN = nextRegularOpen(now);
        sub = IS_AR ? 'جلسة 24 ساعة متاحة لأسهم مختارة عبر وسطاء محددين.' : 'Overnight 24h trading active on select US stocks via participating brokers.';
        countdown = nxtN ? (IS_AR ? 'الافتتاح الرسمي خلال ' + fmtDuration(nxtN.diffMins) : 'Regular open in ' + fmtDuration(nxtN.diffMins)) : '';
      }

      var dohaTime = new Intl.DateTimeFormat(IS_AR ? 'ar-QA' : 'en-US', {
        timeZone: 'Asia/Qatar', hour: '2-digit', minute: '2-digit', hour12: true
      }).format(now);
      var nyTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true, timeZoneName: 'short'
      }).format(now);

      return { state: state, title: title, sub: sub, countdown: countdown, isEdt: isEdt, dohaTime: dohaTime, nyTime: nyTime };
    };

    // Expose evaluator for automated QA verification
    window.__sayalEvalMarket = evaluateMarket;

    var updateClock = function () {
      var st = evaluateMarket(new Date());
      var dotCls = 'status-dot' + (st.state === 'open' ? '' : (st.state === 'extended' ? ' extended' : ' closed'));
      statusPills.forEach(function (pill) {
        var dot = pill.querySelector('[data-dot]');
        var lbl = pill.querySelector('[data-label]');
        if (dot) dot.className = dotCls;
        if (lbl) lbl.textContent = st.title;
      });
      countdownEls.forEach(function (el) {
        el.textContent = st.countdown;
      });
      if (mhRoot) {
        mhRoot.setAttribute('data-state', st.state);
        var dotEl = mhRoot.querySelector('[data-mh-dot]');
        var titleEl = mhRoot.querySelector('[data-mh-title]');
        var subEl = mhRoot.querySelector('[data-mh-sub]');
        var cdEl = mhRoot.querySelector('[data-mh-countdown]');
        var dohaEl = mhRoot.querySelector('[data-mh-doha]');
        var nyEl = mhRoot.querySelector('[data-mh-ny]');
        var dstEl = mhRoot.querySelector('[data-mh-dst]');
        if (dotEl) dotEl.className = dotCls;
        if (titleEl) titleEl.textContent = st.title;
        if (subEl) subEl.textContent = st.sub;
        if (cdEl) cdEl.textContent = st.countdown;
        if (dohaEl) dohaEl.textContent = st.dohaTime;
        if (nyEl) nyEl.textContent = st.nyTime;
        if (dstEl) {
          dstEl.textContent = st.isEdt
            ? (IS_AR ? 'التوقيت الصيفي الأمريكي (EDT · فرق 7 ساعات)' : 'US Daylight Time (EDT · Doha +7h)')
            : (IS_AR ? 'التوقيت الشتوي الأمريكي (EST · فرق 8 ساعات)' : 'US Standard Time (EST · Doha +8h)');
        }
      }
    };
    updateClock();
    setInterval(updateClock, 30000);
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
      if (openBtn) {
        openBtn.setAttribute('href', 'sayal://invite?ref=' + encodeURIComponent(code));
        openBtn.addEventListener('click', function () { trackEvent('invite_open_app_click'); });
      }
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          trackEvent('invite_code_copy');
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

  /* 11. Interactive Mouse-Drag & Touch-Swipe Seamless Auto-Rolling Stock Carousel */
  var marqueeVp = document.querySelector('.marquee-viewport');
  var marqueeTrack = marqueeVp ? marqueeVp.querySelector('.marquee-track') : null;
  var marqueeGroup = marqueeVp ? marqueeVp.querySelector('.marquee-group') : null;
  if (
    marqueeVp && marqueeTrack && marqueeGroup &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    marqueeVp.classList.add('marquee-js');
    var isRtlDir = document.documentElement.dir === 'rtl';
    var halfW = 0;
    var offset = 0;
    var velocity = 0;
    var dragging = false;
    var draggedDist = 0;
    var pointerLocked = false;
    var startX = 0;
    var startY = 0;
    var lastX = 0;
    var lastTime = performance.now();
    var hovered = false;
    var inView = true;

    var measure = function () {
      halfW = marqueeGroup.offsetWidth || 1;
      if (offset === 0 && isRtlDir) offset = -halfW * 0.5;
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = !!(entries[0] && entries[0].isIntersecting);
      }, { rootMargin: '120px 0px' }).observe(marqueeVp);
    }

    var wrapOffset = function () {
      if (halfW <= 0) return;
      while (offset <= -halfW) offset += halfW;
      while (offset > 0) offset -= halfW;
    };

    var stepMarquee = function (now) {
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (inView && !document.hidden) {
        if (!dragging) {
          if (Math.abs(velocity) > 2) {
            offset += velocity * dt;
            velocity *= Math.pow(0.08, dt);
          } else {
            velocity = 0;
            if (!hovered) {
              var baseSpeed = isRtlDir ? 42 : -42;
              offset += baseSpeed * dt;
            }
          }
          wrapOffset();
        }
        marqueeTrack.style.transform = 'translate3d(' + offset.toFixed(2) + 'px, 0, 0)';
      }
      window.requestAnimationFrame(stepMarquee);
    };
    window.requestAnimationFrame(stepMarquee);

    marqueeVp.addEventListener('mouseenter', function () { hovered = true; });
    marqueeVp.addEventListener('mouseleave', function () { hovered = false; });

    var onStart = function (x, y) {
      dragging = true;
      pointerLocked = false;
      draggedDist = 0;
      startX = lastX = x;
      startY = y;
      velocity = 0;
      marqueeVp.classList.add('is-dragging');
    };
    var onMove = function (x, y, evt) {
      if (!dragging) return;
      var dxTotal = x - startX;
      var dyTotal = y - startY;
      if (!pointerLocked) {
        if (Math.abs(dyTotal) > Math.abs(dxTotal) && Math.abs(dyTotal) > 6) {
          dragging = false;
          marqueeVp.classList.remove('is-dragging');
          return;
        }
        if (Math.abs(dxTotal) > 5) pointerLocked = true;
      }
      if (pointerLocked && evt && evt.cancelable) evt.preventDefault();
      var dx = x - lastX;
      lastX = x;
      draggedDist += Math.abs(dx);
      offset += dx;
      velocity = dx * 55;
      wrapOffset();
      marqueeTrack.style.transform = 'translate3d(' + offset.toFixed(2) + 'px, 0, 0)';
    };
    var onEnd = function () {
      if (!dragging) return;
      dragging = false;
      marqueeVp.classList.remove('is-dragging');
    };

    marqueeVp.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      onStart(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY, e); });
    window.addEventListener('mouseup', onEnd);

    marqueeVp.addEventListener('touchstart', function (e) {
      if (!e.touches || !e.touches[0]) return;
      onStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    marqueeVp.addEventListener('touchmove', function (e) {
      if (!e.touches || !e.touches[0]) return;
      onMove(e.touches[0].clientX, e.touches[0].clientY, e);
    }, { passive: false });
    marqueeVp.addEventListener('touchend', onEnd, { passive: true });
    marqueeVp.addEventListener('touchcancel', onEnd, { passive: true });

    marqueeVp.addEventListener('click', function (e) {
      if (draggedDist > 8) {
        e.preventDefault();
        e.stopPropagation();
        draggedDist = 0;
      }
    }, true);
  }

  /* 12. Blogs Topic Filter, Reading Progress Bar & Article Share Copy */
  var blogFilterBtns = document.querySelectorAll('[data-blog-filter]');
  var blogCards = document.querySelectorAll('[data-blog-card]');
  if (blogFilterBtns.length && blogCards.length) {
    blogFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var topic = btn.dataset.blogFilter;
        blogFilterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        blogCards.forEach(function (card) {
          var show = topic === 'all' || card.dataset.topic === topic;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  var progBar = document.getElementById('reading-progress');
  if (progBar) {
    var updateProgress = function () {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.max(0, Math.min(100, (window.scrollY / docH) * 100)) : 0;
      progBar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  document.querySelectorAll('[data-copy-url]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.dataset.copyUrl || window.location.href;
      var span = btn.querySelector('span');
      var origText = span ? span.textContent : '';
      var copiedText = btn.dataset.copied || (IS_AR ? 'تم النسخ' : 'Copied');
      var done = function () {
        if (span) {
          span.textContent = copiedText;
          setTimeout(function () { span.textContent = origText; }, 1800);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(done);
      } else {
        done();
      }
    });
  });
})();
