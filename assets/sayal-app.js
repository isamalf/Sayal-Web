/* Sayal App Core: Navigation, Sticky Bar, FAQ, Formspree, TradingView Router, Live Market Status & Local Vector QR */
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
     1. Minimal Pure-JS QR Code SVG Encoder (ISO/IEC 18004 Byte Mode, ECC-L)
        Supports URLs up to 106 UTF-8 bytes cleanly (Versions 1–5)
     -------------------------------------------------------------------------- */
  var QR = (function () {
    var EXP = new Uint8Array(512);
    var LOG = new Uint8Array(256);
    for (var i = 0, x = 1; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x = (x << 1) ^ (x & 128 ? 0x11d : 0);
    }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];

    function gfMul(a, b) {
      return a && b ? EXP[LOG[a] + LOG[b]] : 0;
    }

    function rsGenPoly(deg) {
      var poly = [1];
      for (var i = 0; i < deg; i++) {
        var next = new Array(poly.length + 1).fill(0);
        for (var j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], EXP[i]);
        }
        poly = next;
      }
      return poly;
    }

    function rsRemainder(data, ecLen) {
      var gen = rsGenPoly(ecLen);
      var res = new Array(ecLen).fill(0);
      for (var i = 0; i < data.length; i++) {
        var factor = data[i] ^ res.shift();
        res.push(0);
        for (var j = 0; j < ecLen; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
      return res;
    }

    // Version table for ECC-L (single RS block versions 1..5)
    var VERSIONS = [
      null,
      { v: 1, size: 21, dataCw: 19, ecCw: 7, align: [] },
      { v: 2, size: 25, dataCw: 34, ecCw: 10, align: [6, 18] },
      { v: 3, size: 29, dataCw: 55, ecCw: 15, align: [6, 22] },
      { v: 4, size: 33, dataCw: 80, ecCw: 20, align: [6, 26] },
      { v: 5, size: 37, dataCw: 108, ecCw: 26, align: [6, 30] }
    ];

    function encodeMatrix(text) {
      var bytes = Array.from(new TextEncoder().encode(text));
      var spec = null;
      for (var v = 1; v <= 5; v++) {
        if (bytes.length + 2 <= VERSIONS[v].dataCw) {
          spec = VERSIONS[v];
          break;
        }
      }
      if (!spec) {
        bytes = bytes.slice(0, 105);
        spec = VERSIONS[5];
      }

      var bits = [];
      function pushBits(val, len) {
        for (var k = len - 1; k >= 0; k--) bits.push((val >> k) & 1);
      }
      pushBits(0b0100, 4); // Byte mode
      pushBits(bytes.length, 8);
      for (var b = 0; b < bytes.length; b++) pushBits(bytes[b], 8);
      pushBits(0, Math.min(4, spec.dataCw * 8 - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);

      var data = [];
      for (var idx = 0; idx < bits.length; idx += 8) {
        var byte = 0;
        for (var k = 0; k < 8; k++) byte = (byte << 1) | bits[idx + k];
        data.push(byte);
      }
      var padBytes = [0xec, 0x11];
      var pIdx = 0;
      while (data.length < spec.dataCw) {
        data.push(padBytes[pIdx & 1]);
        pIdx++;
      }

      var ec = rsRemainder(data, spec.ecCw);
      var codewords = data.concat(ec);

      var n = spec.size;
      var mod = Array.from({ length: n }, function () { return new Int8Array(n); });
      var isFn = Array.from({ length: n }, function () { return new Uint8Array(n); });

      function setFn(r, c, val) {
        if (r >= 0 && r < n && c >= 0 && c < n) {
          mod[r][c] = val ? 1 : 0;
          isFn[r][c] = 1;
        }
      }

      function drawFinder(top, left) {
        for (var dr = -1; dr <= 7; dr++) {
          for (var dc = -1; dc <= 7; dc++) {
            var dark = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
              (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
            setFn(top + dr, left + dc, dark);
          }
        }
      }
      drawFinder(0, 0);
      drawFinder(0, n - 7);
      drawFinder(n - 7, 0);

      for (var i = 8; i < n - 8; i++) {
        setFn(6, i, (i & 1) === 0);
        setFn(i, 6, (i & 1) === 0);
      }

      if (spec.align.length) {
        var pos = spec.align;
        for (var ai = 0; ai < pos.length; ai++) {
          for (var aj = 0; aj < pos.length; aj++) {
            if ((ai === 0 && aj === 0) || (ai === 0 && aj === pos.length - 1) || (ai === pos.length - 1 && aj === 0)) continue;
            var cr = pos[ai], cc = pos[aj];
            for (var dr = -2; dr <= 2; dr++) {
              for (var dc = -2; dc <= 2; dc++) {
                setFn(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
              }
            }
          }
        }
      }

      // Reserve format info + dark module
      for (var f = 0; f <= 8; f++) {
        if (f !== 6) { setFn(8, f, 0); setFn(f, 8, 0); }
      }
      for (var f2 = 0; f2 < 8; f2++) {
        setFn(8, n - 1 - f2, 0);
        setFn(n - 1 - f2, 8, 0);
      }
      setFn(n - 8, 8, 1);

      // Place data bits (zigzag)
      var bitIndex = 0;
      var totalBits = codewords.length * 8;
      for (var right = n - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        var upward = ((right + 1) & 2) === 0;
        for (var vert = 0; vert < n; vert++) {
          var row = upward ? n - 1 - vert : vert;
          for (var colOff = 0; colOff < 2; colOff++) {
            var col = right - colOff;
            if (!isFn[row][col]) {
              var bit = 0;
              if (bitIndex < totalBits) {
                bit = (codewords[bitIndex >> 3] >> (7 - (bitIndex & 7))) & 1;
                bitIndex++;
              }
              // Apply mask 0: (row + col) % 2 === 0
              mod[row][col] = bit ^ (((row + col) & 1) === 0 ? 1 : 0);
            }
          }
        }
      }

      // Format bits for ECC-L (01) + Mask 0 (000) -> 01000 -> BCH + XOR 101010000010010 = 111011111000100 (0x77C4)
      var fmt = 0x77c4;
      for (var k = 0; k < 15; k++) {
        var bitVal = (fmt >> k) & 1;
        // Vertical strip
        if (k < 6) mod[k][8] = bitVal;
        else if (k < 8) mod[k + 1][8] = bitVal;
        else mod[n - 15 + k][8] = bitVal;
        // Horizontal strip
        if (k < 8) mod[8][n - 1 - k] = bitVal;
        else if (k < 9) mod[8][15 - k] = bitVal;
        else mod[8][14 - k] = bitVal;
      }

      return mod;
    }

    function renderSvg(text) {
      var m = encodeMatrix(text);
      var n = m.length;
      var quiet = 3;
      var size = n + quiet * 2;
      var paths = [];
      for (var r = 0; r < n; r++) {
        for (var c = 0; c < n; c++) {
          if (m[r][c]) paths.push('M' + (c + quiet) + ',' + (r + quiet) + 'h1v1h-1z');
        }
      }
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="QR Code" shape-rendering="crispEdges">' +
        '<rect width="' + size + '" height="' + size + '" fill="#FFFFFF" rx="1"/>' +
        '<path d="' + paths.join('') + '" fill="#0D110E"/>' +
        '</svg>';
    }

    return {
      render: function (el, text) {
        if (el) el.innerHTML = renderSvg(text);
      }
    };
  })();

  window.SayalQR = QR;

  /* --------------------------------------------------------------------------
     2. TradingView Click Interceptor (tv-link-open) + Lazy Script Loader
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
      if ('requestIdleCallback' in window) {
        requestIdleCallback(loadTape, { timeout: 900 });
      } else {
        setTimeout(loadTape, 250);
      }
    }

    var lazyShells = document.querySelectorAll('[data-tv-widget]');
    if (!lazyShells.length) return;

    function mountWidget(shell) {
      if (shell.dataset.mounted) return;
      shell.dataset.mounted = '1';
      var kind = shell.dataset.tvWidget;
      var src = 'https://widgets.tradingview-widget.com/w/' + localePath + '/' + kind + '.js';
      loadTvModule(src, function () {
        setTimeout(function () {
          shell.classList.add('loaded');
        }, 450);
      });
      // Safety timeout so skeleton never hangs if network is offline
      setTimeout(function () {
        shell.classList.add('loaded');
      }, 2800);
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
     3. Live Doha US Market Status Helper (DST-aware America/New_York <-> Asia/Qatar)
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
      if (mins >= 570 && mins < 960) status = 'open'; // 09:30–16:00 ET
      else if (mins >= 240 && mins < 570) status = 'premarket'; // 04:00–09:30 ET
      else if (mins >= 960 && mins < 1200) status = 'afterhours'; // 16:00–20:00 ET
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
      if (dot) {
        dot.className = 'status-dot' + (st.status === 'open' ? '' : (st.status === 'closed' ? ' closed' : ' extended'));
      }
      if (label) label.textContent = labels[st.status];
      if (hours) {
        hours.textContent = IS_AR
          ? 'الجلسة الرسمية بتوقيت الدوحة: ' + st.dohaOpen + ' – ' + st.dohaClose
          : 'Regular session (Doha AST): ' + st.dohaOpen + ' – ' + st.dohaClose;
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Mobile Drawer, Sticky Download Bar, FAQ, Desktop QR Modal, Formspree
     -------------------------------------------------------------------------- */
  function initUi() {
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
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer) closeDrawer();
      });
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

    // Desktop QR modal + static QR targets
    document.querySelectorAll('[data-qr-url]').forEach(function (el) {
      QR.render(el, el.getAttribute('data-qr-url'));
    });

    var qrModal = document.getElementById('qr-modal');
    if (qrModal) {
      var qrTarget = document.getElementById('qr-modal-canvas');
      var openQr = function () {
        if (qrTarget && !qrTarget.dataset.rendered) {
          QR.render(qrTarget, 'https://sayal.qa' + (IS_AR ? '/ar/download/' : '/download/'));
          qrTarget.dataset.rendered = '1';
        }
        qrModal.classList.add('open');
        qrModal.setAttribute('aria-hidden', 'false');
      };
      var closeQr = function () {
        qrModal.classList.remove('open');
        qrModal.setAttribute('aria-hidden', 'true');
      };
      document.querySelectorAll('[data-open-qr]').forEach(function (btn) {
        btn.addEventListener('click', openQr);
      });
      var qrClose = document.getElementById('qr-modal-close');
      if (qrClose) qrClose.addEventListener('click', closeQr);
      qrModal.addEventListener('click', function (e) {
        if (e.target === qrModal) closeQr();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && qrModal.classList.contains('open')) closeQr();
      });
    }

    // Formspree contact / support form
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUi);
  } else {
    initUi();
  }
})();
