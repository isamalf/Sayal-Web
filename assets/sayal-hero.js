/* Interactive Hero iPhone 16 Pro Showcase powered by TradingView Lightweight Charts v5 */
(function () {
  'use strict';

  var IS_AR = document.documentElement.lang === 'ar';
  var RATES = {
    QAR: { rate: 1, decimals: 2, label: IS_AR ? 'ر.ق' : 'QAR' },
    USD: { rate: 1 / 3.64, decimals: 2, label: 'USD' },
    KWD: { rate: 0.307 / 3.64, decimals: 3, label: 'KWD' },
    JOD: { rate: 0.709 / 3.64, decimals: 3, label: 'JOD' }
  };

  // Base QAR practice portfolio series (illustrative educational demo)
  var SERIES = {
    '1D': [
      { time: '2026-12-20', value: 100000 },
      { time: '2026-12-21', value: 100180 },
      { time: '2026-12-22', value: 100090 },
      { time: '2026-12-23', value: 100340 },
      { time: '2026-12-24', value: 100290 },
      { time: '2026-12-25', value: 100520 },
      { time: '2026-12-26', value: 100645 }
    ],
    '1W': [
      { time: '2026-12-15', value: 100000 },
      { time: '2026-12-17', value: 100420 },
      { time: '2026-12-19', value: 100190 },
      { time: '2026-12-21', value: 100950 },
      { time: '2026-12-23', value: 101280 },
      { time: '2026-12-25', value: 101140 },
      { time: '2026-12-27', value: 101620 }
    ],
    '1M': [
      { time: '2026-11-28', value: 100000 },
      { time: '2026-12-01', value: 100320 },
      { time: '2026-12-04', value: 99860 },
      { time: '2026-12-07', value: 100790 },
      { time: '2026-12-10', value: 101420 },
      { time: '2026-12-13', value: 101150 },
      { time: '2026-12-16', value: 102080 },
      { time: '2026-12-19', value: 101910 },
      { time: '2026-12-22', value: 102890 },
      { time: '2026-12-25', value: 103240 },
      { time: '2026-12-28', value: 103680 }
    ],
    '1Y': [
      { time: '2026-01-15', value: 100000 },
      { time: '2026-02-15', value: 101800 },
      { time: '2026-03-15', value: 100950 },
      { time: '2026-04-15', value: 103600 },
      { time: '2026-05-15', value: 105400 },
      { time: '2026-06-15', value: 104900 },
      { time: '2026-07-15', value: 107850 },
      { time: '2026-08-15', value: 109200 },
      { time: '2026-09-15', value: 108400 },
      { time: '2026-10-15', value: 111350 },
      { time: '2026-11-15', value: 113100 },
      { time: '2026-12-28', value: 114890 }
    ]
  };

  var currentTf = '1M';
  var currentCcy = 'QAR';
  var chart = null;
  var areaSeries = null;

  function fmtNum(val, dec) {
    return val.toLocaleString('en-US', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  function scaledData(tf, ccy) {
    var r = RATES[ccy].rate;
    return SERIES[tf].map(function (pt) {
      return { time: pt.time, value: Number((pt.value * r).toFixed(RATES[ccy].decimals)) };
    });
  }

  function updateReadout(valQar, baseQar, dateLabel) {
    var balEl = document.getElementById('hero-balance-val');
    var ccyEl = document.getElementById('hero-balance-ccy');
    var deltaEl = document.getElementById('hero-delta-val');
    var dateEl = document.getElementById('hero-delta-date');
    var cfg = RATES[currentCcy];

    var scaledVal = valQar * cfg.rate;
    var scaledDelta = (valQar - baseQar) * cfg.rate;
    var pct = ((valQar - baseQar) / baseQar) * 100;
    var sign = scaledDelta >= 0 ? '+' : '';

    if (balEl) balEl.textContent = fmtNum(scaledVal, cfg.decimals);
    if (ccyEl) ccyEl.textContent = cfg.label;
    if (deltaEl) {
      deltaEl.textContent = sign + fmtNum(scaledDelta, cfg.decimals) + ' ' + cfg.label + ' (' + sign + pct.toFixed(2) + '%)';
    }
    if (dateEl) {
      var tfNames = IS_AR
        ? { '1D': 'اليوم', '1W': 'الأسبوع', '1M': 'الشهر', '1Y': 'السنة' }
        : { '1D': '1D', '1W': '1W', '1M': '1M', '1Y': '1Y' };
      dateEl.textContent = dateLabel || tfNames[currentTf];
    }

    // Update mini holdings display in selected currency
    document.querySelectorAll('[data-holding-qar]').forEach(function (el) {
      var q = Number(el.getAttribute('data-holding-qar'));
      el.textContent = fmtNum(q * cfg.rate, cfg.decimals) + ' ' + cfg.label;
    });
  }

  function refreshChart() {
    var raw = SERIES[currentTf];
    var data = scaledData(currentTf, currentCcy);
    updateReadout(raw[raw.length - 1].value, raw[0].value, null);
    if (areaSeries && chart) {
      areaSeries.setData(data);
      chart.timeScale().fitContent();
    }
  }

  function mountLightweightChart() {
    var container = document.getElementById('hero-lwc-chart');
    if (!container || !window.LightweightCharts) return;

    chart = window.LightweightCharts.createChart(container, {
      width: container.clientWidth || 318,
      height: 196,
      layout: {
        background: { type: 'solid', color: 'transparent' },
        textColor: '#9CA3AF',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        fontSize: 10,
        attributionLogo: true
      },
      grid: {
        vertLines: { visible: false },
        horzLines: { color: 'rgba(255,255,255,0.05)' }
      },
      rightPriceScale: { visible: false },
      leftPriceScale: { visible: false },
      timeScale: {
        borderVisible: false,
        timeVisible: false,
        fixLeftEdge: true,
        fixRightEdge: true
      },
      crosshair: {
        vertLine: { color: 'rgba(38, 184, 76, 0.5)', width: 1, style: 2, labelVisible: false },
        horzLine: { color: 'rgba(38, 184, 76, 0.3)', width: 1, style: 2, labelVisible: false }
      },
      handleScroll: false,
      handleScale: false
    });

    areaSeries = chart.addSeries(window.LightweightCharts.AreaSeries, {
      lineColor: '#26B84C',
      lineWidth: 2.5,
      topColor: 'rgba(30, 158, 90, 0.34)',
      bottomColor: 'rgba(30, 158, 90, 0.01)',
      priceLineVisible: false,
      crosshairMarkerRadius: 4.5,
      crosshairMarkerBackgroundColor: '#26B84C',
      crosshairMarkerBorderColor: '#0D110E',
      crosshairMarkerBorderWidth: 2
    });

    chart.subscribeCrosshairMove(function (param) {
      var raw = SERIES[currentTf];
      if (!param || !param.time || !param.seriesData || !param.seriesData.size) {
        updateReadout(raw[raw.length - 1].value, raw[0].value, null);
        return;
      }
      var point = param.seriesData.get(areaSeries);
      if (point && typeof point.value === 'number') {
        var qarVal = point.value / RATES[currentCcy].rate;
        updateReadout(qarVal, raw[0].value, String(param.time));
      }
    });

    refreshChart();

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        if (chart && container.clientWidth > 0) {
          chart.applyOptions({ width: container.clientWidth });
          chart.timeScale().fitContent();
        }
      }).observe(container);
    }
  }

  function initHero() {
    if (!document.getElementById('hero-lwc-chart')) return;

    // Mode tabs: Portfolio / Sayal AI Brief / AAOIFI Halal
    document.querySelectorAll('[data-phone-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-phone-mode');
        document.querySelectorAll('[data-phone-mode]').forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('[data-phone-pane]').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-phone-pane') === mode);
        });
        if (mode === 'portfolio' && chart) {
          setTimeout(function () { chart.timeScale().fitContent(); }, 40);
        }
      });
    });

    // Currency switcher
    document.querySelectorAll('[data-hero-ccy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentCcy = btn.getAttribute('data-hero-ccy');
        document.querySelectorAll('[data-hero-ccy]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        refreshChart();
      });
    });

    // Timeframe buttons
    document.querySelectorAll('[data-hero-tf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentTf = btn.getAttribute('data-hero-tf');
        document.querySelectorAll('[data-hero-tf]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        refreshChart();
      });
    });

    // Initial readout immediately (before script finishes)
    refreshChart();

    if (window.LightweightCharts) {
      mountLightweightChart();
    } else {
      window.addEventListener('load', mountLightweightChart);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHero);
  } else {
    initHero();
  }
})();
