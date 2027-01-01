/* Sayal Interactive Tools: Pre-Populated QAR/GCC Calculator + Live Chart Sync, Payday Simulator (LWC v5), Days/Hours/Min/Sec Market Hours, Markets Filter, Blog Filter & Invite Parser */
(function () {
  'use strict';

  var IS_AR = document.documentElement.lang === 'ar';

  var CURRENCIES = {
    QAR: { code: 'QAR', rate: 3.64, pegged: true, dec: 2, label: IS_AR ? 'ر.ق' : 'QAR', note: IS_AR ? 'السعر الرسمي الثابت لمصرف قطر المركزي: 3.64 ر.ق / دولار' : 'Official Qatar Central Bank peg: 3.64 QAR / USD' },
    KWD: { code: 'KWD', rate: 0.307, pegged: false, dec: 3, label: IS_AR ? 'د.ك' : 'KWD', note: IS_AR ? 'سعر الصرف اليومي المحدّث للدينار الكويتي' : 'Daily updated KWD / USD rate' },
    JOD: { code: 'JOD', rate: 0.709, pegged: true, dec: 3, label: IS_AR ? 'د.أ' : 'JOD', note: IS_AR ? 'السعر الرسمي الثابت: 0.709 د.أ / دولار' : 'Official CBJ peg: 0.709 JOD / USD' },
    OMR: { code: 'OMR', rate: 0.3845, pegged: true, dec: 3, label: IS_AR ? 'ر.ع' : 'OMR', note: IS_AR ? 'السعر الرسمي الثابت: 0.3845 ر.ع / دولار' : 'Official CBO peg: 0.3845 OMR / USD' },
    BHD: { code: 'BHD', rate: 0.376, pegged: true, dec: 3, label: IS_AR ? 'د.ب' : 'BHD', note: IS_AR ? 'السعر الرسمي الثابت: 0.376 د.ب / دولار' : 'Official CBB peg: 0.376 BHD / USD' },
    USD: { code: 'USD', rate: 1.0, pegged: true, dec: 2, label: 'USD', note: IS_AR ? 'عملة التداول الأساسية في السوق الأمريكي' : 'Base US equity trading currency' }
  };

  /* --------------------------------------------------------------------------
     1. Daily Cached FX Fetch (24h TTL) for Floating KWD
     -------------------------------------------------------------------------- */
  var FX_CACHE_KEY = 'sayal_fx_usd_v1';
  function hydrateFloatingRates(onUpdate) {
    try {
      var cached = JSON.parse(localStorage.getItem(FX_CACHE_KEY) || 'null');
      if (cached && cached.ts && (Date.now() - cached.ts) < 86400000 && cached.KWD) {
        CURRENCIES.KWD.rate = Number(cached.KWD);
        if (onUpdate) onUpdate();
        return;
      }
    } catch (e) {}

    fetch('https://open.er-api.com/v6/latest/USD')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (data) {
        if (data && data.rates && data.rates.KWD) {
          CURRENCIES.KWD.rate = Number(data.rates.KWD);
          try { localStorage.setItem(FX_CACHE_KEY, JSON.stringify({ ts: Date.now(), KWD: CURRENCIES.KWD.rate })); } catch (e) {}
          if (onUpdate) onUpdate();
        }
      })
      .catch(function () {
        fetch('https://api.frankfurter.dev/v1/latest?from=USD')
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            if (data && data.rates && data.rates.KWD) {
              CURRENCIES.KWD.rate = Number(data.rates.KWD);
              if (onUpdate) onUpdate();
            }
          })
          .catch(function () {});
      });
  }

  /* --------------------------------------------------------------------------
     2. Interactive QAR & GCC Calculator (Pre-Populated + Live Chart Sync)
     -------------------------------------------------------------------------- */
  function initCalculators() {
    var widgets = document.querySelectorAll('[data-qar-calculator]');
    if (!widgets.length) return;

    var refreshCallbacks = [];

    widgets.forEach(function (root) {
      var ccy = 'QAR';
      var returnRate = 0.08;
      var lwcChart = null;
      var lwcSeries = null;

      var tickerSelect = root.querySelector('[data-calc-ticker]');
      var amountInput = root.querySelector('[data-calc-amount]');
      var priceInput = root.querySelector('[data-calc-price]');
      var usdOut = root.querySelector('[data-calc-usd]');
      var sharesOut = root.querySelector('[data-calc-shares]');
      var shareLocalOut = root.querySelector('[data-calc-share-local]');
      var rateNote = root.querySelector('[data-calc-rate-note]');

      var monthlyRange = root.querySelector('[data-payday-monthly]');
      var yearsRange = root.querySelector('[data-payday-years]');
      var monthlyVal = root.querySelector('[data-payday-monthly-val]');
      var yearsVal = root.querySelector('[data-payday-years-val]');
      var totalContribOut = root.querySelector('[data-payday-contrib]');
      var projectedOut = root.querySelector('[data-payday-projected]');
      var chartEl = root.querySelector('[data-payday-chart]');

      // Optional standalone live breakdown table & synced TradingView mini chart
      var liveTvChart = document.querySelector('tv-mini-chart[data-calc-live-tv]');
      var liveTvLabel = document.getElementById('calc-live-tv-label');
      var breakdownBody = document.getElementById('calc-breakdown-body');

      function fmt(n, dec) {
        return n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      }

      function computeInstant() {
        var cfg = CURRENCIES[ccy];
        var amt = Math.max(0, Number(amountInput && amountInput.value) || 0);
        var shareUsd = Math.max(0, Number(priceInput && priceInput.value) || 0);
        var usd = amt / cfg.rate;

        if (usdOut) usdOut.textContent = '$' + fmt(usd, 2);
        if (sharesOut) sharesOut.textContent = shareUsd > 0 ? (usd / shareUsd).toFixed(4) : '0.0000';
        if (shareLocalOut) shareLocalOut.textContent = shareUsd > 0 ? fmt(shareUsd * cfg.rate, cfg.dec) + ' ' + cfg.label : '0.00 ' + cfg.label;
        if (rateNote) {
          rateNote.textContent = cfg.note + (ccy === 'KWD' ? ' (1 USD ≈ ' + cfg.rate.toFixed(4) + ' KWD)' : '');
        }

        if (breakdownBody && shareUsd > 0) {
          var tiers = [1, 5, 10, 25];
          breakdownBody.innerHTML = tiers.map(function (qty) {
            var totalUsd = qty * shareUsd;
            var totalLocal = totalUsd * cfg.rate;
            var unitWord = IS_AR ? (qty === 1 ? 'سهم واحد' : qty + ' أسهم') : (qty === 1 ? '1 share' : qty + ' shares');
            return '<tr><td><strong>' + unitWord + '</strong></td><td class="tabular">$' + fmt(totalUsd, 2) + '</td><td class="tabular"><strong>' + fmt(totalLocal, cfg.dec) + ' ' + cfg.label + '</strong></td></tr>';
          }).join('');
        }
      }

      function ensurePaydayChart() {
        if (lwcChart || !chartEl || !window.LightweightCharts) return;
        lwcChart = window.LightweightCharts.createChart(chartEl, {
          width: chartEl.clientWidth || 320,
          height: 190,
          layout: {
            background: { type: 'solid', color: '#111613' },
            textColor: '#94A099',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: 10,
            attributionLogo: true
          },
          grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(255,255,255,0.06)' } },
          rightPriceScale: { borderVisible: false },
          timeScale: { borderVisible: false, fixLeftEdge: true, fixRightEdge: true },
          handleScroll: false,
          handleScale: false
        });
        lwcSeries = lwcChart.addSeries(window.LightweightCharts.AreaSeries, {
          lineColor: '#26B84C',
          lineWidth: 2,
          topColor: 'rgba(30, 158, 90, 0.32)',
          bottomColor: 'rgba(30, 158, 90, 0.02)',
          priceLineVisible: false
        });
        if ('ResizeObserver' in window) {
          new ResizeObserver(function () {
            if (lwcChart && chartEl.clientWidth > 0) {
              lwcChart.applyOptions({ width: chartEl.clientWidth });
              lwcChart.timeScale().fitContent();
            }
          }).observe(chartEl);
        }
      }

      function computePayday() {
        var cfg = CURRENCIES[ccy];
        var monthly = Number(monthlyRange && monthlyRange.value) || 1000;
        var years = Number(yearsRange && yearsRange.value) || 5;
        if (monthlyVal) monthlyVal.textContent = fmt(monthly, 0) + ' ' + cfg.label;
        if (yearsVal) yearsVal.textContent = years + (IS_AR ? ' سنوات' : (years === 1 ? ' yr' : ' yrs'));

        var rMonthly = returnRate / 12;
        var balance = 0;
        var pts = [{ time: '2027-01-01', value: 0 }];
        for (var y = 1; y <= years; y++) {
          for (var m = 0; m < 12; m++) balance = (balance + monthly) * (1 + rMonthly);
          pts.push({ time: (2027 + y) + '-01-01', value: Math.round(balance) });
        }

        var contributed = monthly * 12 * years;
        if (totalContribOut) totalContribOut.textContent = fmt(contributed, 0) + ' ' + cfg.label;
        if (projectedOut) projectedOut.textContent = fmt(Math.round(balance), 0) + ' ' + cfg.label;

        ensurePaydayChart();
        if (lwcSeries && lwcChart) {
          lwcSeries.setData(pts);
          lwcChart.timeScale().fitContent();
        }
      }

      function recomputeAll() { computeInstant(); computePayday(); }
      refreshCallbacks.push(recomputeAll);

      // Ticker selector (standalone calculator) -> syncs USD ref price AND live TradingView chart
      if (tickerSelect) {
        tickerSelect.addEventListener('change', function () {
          var opt = tickerSelect.options[tickerSelect.selectedIndex];
          if (!opt) return;
          var refPrice = opt.getAttribute('data-ref-price');
          var tvSym = opt.getAttribute('data-tv-symbol');
          if (refPrice && priceInput) priceInput.value = refPrice;
          if (liveTvChart && tvSym) liveTvChart.setAttribute('symbol', tvSym);
          if (liveTvLabel) liveTvLabel.textContent = opt.textContent;
          computeInstant();
        });
      }

      root.querySelectorAll('[data-calc-mode]').forEach(function (tab) {
        tab.addEventListener('click', function () {
          var mode = tab.getAttribute('data-calc-mode');
          root.querySelectorAll('[data-calc-mode]').forEach(function (t) { t.classList.toggle('active', t === tab); });
          root.querySelectorAll('[data-calc-panel]').forEach(function (p) { p.classList.toggle('hidden', p.getAttribute('data-calc-panel') !== mode); });
          if (mode === 'payday') setTimeout(function () { ensurePaydayChart(); computePayday(); }, 30);
        });
      });

      root.querySelectorAll('[data-calc-ccy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ccy = btn.getAttribute('data-calc-ccy');
          root.querySelectorAll('[data-calc-ccy]').forEach(function (b) { b.classList.toggle('active', b === btn); });
          recomputeAll();
        });
      });

      root.querySelectorAll('[data-quick-amt]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          if (amountInput) { amountInput.value = chip.getAttribute('data-quick-amt'); computeInstant(); }
        });
      });

      root.querySelectorAll('[data-return-rate]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          returnRate = Number(btn.getAttribute('data-return-rate'));
          root.querySelectorAll('[data-return-rate]').forEach(function (b) { b.classList.toggle('active', b === btn); });
          computePayday();
        });
      });

      if (amountInput) amountInput.addEventListener('input', computeInstant);
      if (priceInput) priceInput.addEventListener('input', computeInstant);
      if (monthlyRange) monthlyRange.addEventListener('input', computePayday);
      if (yearsRange) yearsRange.addEventListener('input', computePayday);

      recomputeAll();
    });

    hydrateFloatingRates(function () { refreshCallbacks.forEach(function (fn) { fn(); }); });
  }

  /* --------------------------------------------------------------------------
     3. Live Doha US Market Hours Countdown (Human-Readable Days · Hours · Min · Sec)
     -------------------------------------------------------------------------- */
  function initMarketHoursTool() {
    var root = document.getElementById('market-hours-app');
    if (!root || !window.SayalMarketTime) return;

    var daysTile = document.getElementById('cd-days-tile');
    var daysNum = document.getElementById('cd-days');
    var hoursNum = document.getElementById('cd-hours');
    var minsNum = document.getElementById('cd-mins');
    var secsNum = document.getElementById('cd-secs');
    var nextLabelEl = document.getElementById('mh-next-label');
    var dohaClockEl = document.getElementById('mh-doha-clock');
    var nyClockEl = document.getElementById('mh-ny-clock');
    var dstBadgeEl = document.getElementById('mh-dst-badge');

    function formatClock(date, tz) {
      return new Intl.DateTimeFormat(IS_AR ? 'ar-QA' : 'en-US', {
        timeZone: tz,
        weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit',
        hour12: true
      }).format(date);
    }

    function computeSecondsToNextEvent(now) {
      var st = window.SayalMarketTime.getMarketState(now);
      var ny = st.ny;
      var secOfDay = ny.hour * 3600 + ny.minute * 60 + ny.second;
      var openSec = 9 * 3600 + 30 * 60;
      var closeSec = 16 * 3600;

      if (st.status === 'open') {
        return {
          label: IS_AR ? 'الوقت المتبقي لإغلاق الجلسة الرسمية' : 'Time until US regular market close',
          seconds: Math.max(0, closeSec - secOfDay)
        };
      }
      if (!st.isWeekend && !st.isHoliday && secOfDay < openSec) {
        return {
          label: IS_AR ? 'الوقت المتبقي لافتتاح السوق الأمريكي اليوم' : 'Time until US regular market open',
          seconds: openSec - secOfDay
        };
      }

      var remainingToday = 86400 - secOfDay;
      var extraDays = 0;
      for (var d = 1; d <= 7; d++) {
        var probe = new Date(now.getTime() + d * 86400000);
        var pNy = window.SayalMarketTime.getNyParts(probe);
        if (pNy.weekday !== 'Sat' && pNy.weekday !== 'Sun' && !window.SayalMarketTime.US_HOLIDAYS[pNy.isoDate]) {
          extraDays = d - 1;
          break;
        }
      }
      return {
        label: IS_AR ? 'الوقت المتبقي لافتتاح الجلسة القادمة' : 'Time until next US regular session open',
        seconds: remainingToday + extraDays * 86400 + openSec
      };
    }

    function tick() {
      var now = new Date();
      var st = window.SayalMarketTime.getMarketState(now);
      var ev = computeSecondsToNextEvent(now);
      var total = Math.max(0, Math.floor(ev.seconds));

      var days = Math.floor(total / 86400);
      var hrs = Math.floor((total % 86400) / 3600);
      var mins = Math.floor((total % 3600) / 60);
      var secs = total % 60;
      var pad = function (n) { return String(n).padStart(2, '0'); };

      if (daysTile) daysTile.classList.toggle('hidden', days === 0);
      if (daysNum) daysNum.textContent = String(days);
      if (hoursNum) hoursNum.textContent = pad(hrs);
      if (minsNum) minsNum.textContent = pad(mins);
      if (secsNum) secsNum.textContent = pad(secs);
      if (nextLabelEl) nextLabelEl.textContent = ev.label;
      if (dohaClockEl) dohaClockEl.textContent = formatClock(now, 'Asia/Qatar');
      if (nyClockEl) nyClockEl.textContent = formatClock(now, 'America/New_York');
      if (dstBadgeEl) {
        dstBadgeEl.textContent = st.ny.isDst
          ? (IS_AR ? 'التوقيت الصيفي الأمريكي نشط (EDT) · الافتتاح 4:30 مساءً بالدوحة' : 'US Daylight Saving Active (EDT) · Regular Open 4:30 PM Doha')
          : (IS_AR ? 'التوقيت الشتوي الأمريكي نشط (EST) · الافتتاح 5:30 مساءً بالدوحة' : 'US Standard Time Active (EST) · Regular Open 5:30 PM Doha');
      }
    }

    tick();
    setInterval(tick, 1000);
  }

  /* --------------------------------------------------------------------------
     4. Markets Directory & Blog Category Filters
     -------------------------------------------------------------------------- */
  function initMarketsFilter() {
    var search = document.getElementById('markets-search');
    var cards = document.querySelectorAll('[data-market-card]');
    if (!cards.length) return;
    var activeFilter = 'all';
    function applyFilter() {
      var q = (search ? search.value : '').trim().toLowerCase();
      cards.forEach(function (card) {
        var type = card.getAttribute('data-asset-type');
        var hay = (card.getAttribute('data-search-text') || '').toLowerCase();
        card.classList.toggle('hidden', !((activeFilter === 'all' || type === activeFilter) && (!q || hay.indexOf(q) !== -1)));
      });
    }
    if (search) search.addEventListener('input', applyFilter);
    document.querySelectorAll('[data-market-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-market-filter');
        document.querySelectorAll('[data-market-filter]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        applyFilter();
      });
    });
  }

  function initBlogFilter() {
    var cards = document.querySelectorAll('[data-blog-card]');
    if (!cards.length) return;
    document.querySelectorAll('[data-blog-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-blog-filter');
        document.querySelectorAll('[data-blog-filter]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        cards.forEach(function (c) {
          c.classList.toggle('hidden', cat !== 'all' && c.getAttribute('data-blog-cat') !== cat);
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Stock Detail Page: <tv-mini-chart> Timeframe Switcher
     -------------------------------------------------------------------------- */
  function initStockChartTf() {
    var widget = document.querySelector('tv-mini-chart[data-stock-chart]');
    if (!widget) return;
    document.querySelectorAll('[data-tv-tf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        widget.setAttribute('time-frame', btn.getAttribute('data-tv-tf'));
        document.querySelectorAll('[data-tv-tf]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. V6.6 Invite Page (?ref=CODE Parser, Copy & Deep Link)
     -------------------------------------------------------------------------- */
  function initInvitePage() {
    var root = document.getElementById('invite-app');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var raw = (params.get('ref') || '').toUpperCase().trim();
    var valid = /^[A-Z0-9-]{2,20}$/.test(raw) ? raw : '';

    var wrap = document.getElementById('invite-code-wrap');
    var codeEl = document.getElementById('invite-code');
    var copyBtn = document.getElementById('copy-invite-btn');
    var statusEl = document.getElementById('invite-copy-status');
    var openBtn = document.getElementById('open-sayal-invite');

    if (valid && wrap && codeEl) {
      codeEl.textContent = valid;
      wrap.classList.remove('hidden');
      if (openBtn) openBtn.href = 'sayal://invite?ref=' + encodeURIComponent(valid);
    }

    function copyCode() {
      if (!valid) return;
      var done = function () { if (statusEl) statusEl.textContent = copyBtn.getAttribute('data-copied-msg') || 'Copied!'; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(valid).then(done).catch(fallback);
      } else { fallback(); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = valid;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        ta.remove();
        done();
      }
    }

    if (copyBtn) copyBtn.addEventListener('click', copyCode);
  }

  function boot() {
    initCalculators();
    initMarketHoursTool();
    initMarketsFilter();
    initBlogFilter();
    initStockChartTf();
    initInvitePage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
