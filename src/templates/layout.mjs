import { SITE, UI, TICKER_TAPE_SYMBOLS } from '../data/site.mjs';

export function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function storeButtons(lang, variant = 'dark') {
  const t = UI[lang];
  const cls = variant === 'light' ? 'store-btn store-btn-light' : 'store-btn';
  return `<div class="btn-row">
    <a href="${SITE.appStoreUrl}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="${esc(t.storeAppleSmall + ' ' + t.storeAppleBig)}">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 12.54c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3-.79-1.54.02-2.96.9-3.75 2.28-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 3 .72 1.24-.02 2.02-1.12 2.78-2.23.88-1.28 1.24-2.52 1.26-2.58-.03-.01-2.41-.93-2.43-3.67zM14.8 5.09c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.09 1.76-.95 2.79 1.02.08 2.05-.52 2.68-1.27z"/></svg>
      <span class="store-btn-copy"><small>${esc(t.storeAppleSmall)}</small><strong>${esc(t.storeAppleBig)}</strong></span>
    </a>
    <a href="${SITE.googlePlayUrl}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="${esc(t.storeGoogleSmall + ' ' + t.storeGoogleBig)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 1.8c-.3.3-.5.7-.5 1.3v17.8c0 .6.2 1 .5 1.3l.1.1L13.6 12v-.2L3.7 1.7l-.1.1z" fill="#00A0FF"/><path d="M16.9 15.3l-3.3-3.3v-.2l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.3l-3.9 2.2h-.1z" fill="#FFBC00"/><path d="M17 15.2l-3.4-3.2-10 10c.4.4 1 .5 1.7.1l11.7-6.9" fill="#FF3A44"/><path d="M17 8.8L5.3 1.9C4.6 1.5 4 1.6 3.6 2l10 10 3.4-3.2z" fill="#00D084"/></svg>
      <span class="store-btn-copy"><small>${esc(t.storeGoogleSmall)}</small><strong>${esc(t.storeGoogleBig)}</strong></span>
    </a>
  </div>`;
}

export function renderFaqAccordion(faqs) {
  return `<div class="faq-list">
    ${faqs.map((item, idx) => `
      <div class="faq-item" data-open="${idx === 0 ? 'true' : 'false'}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${esc(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel">${esc(item.a)}</div>
      </div>
    `).join('')}
  </div>`;
}

export function renderMarketStatusStrip(lang) {
  const isAr = lang === 'ar';
  const href = isAr ? '/ar/tools/us-market-hours-qatar/' : '/tools/us-market-hours-qatar/';
  return `<div class="status-strip" data-market-status-strip>
    <div class="status-indicator">
      <span class="status-dot" data-status-dot></span>
      <span data-status-label>${isAr ? 'حالة السوق الأمريكي المباشرة' : 'Live US Market Status'}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
      <span class="tabular" style="font-size:0.84rem;color:var(--muted-dark);" data-status-hours>${isAr ? 'بتوقيت الدوحة (AST)' : 'Doha Time (AST)'}</span>
      <a href="${href}" class="btn btn-emerald-soft" style="padding:7px 14px;font-size:0.78rem;">${isAr ? 'العدّاد والأوقات ←' : 'Live Hours & Countdown →'}</a>
    </div>
  </div>`;
}

export function renderBreadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    ${items.map((it, i) => i === items.length - 1
      ? `<span aria-current="page" style="color:var(--ink);">${esc(it.name)}</span>`
      : `<a href="${it.href}">${esc(it.name)}</a><span class="sep" aria-hidden="true">/</span>`
    ).join('')}
  </nav>`;
}

export function baseJsonLd(lang, extras = []) {
  const isAr = lang === 'ar';
  const org = {
    '@type': 'Organization',
    '@id': `${SITE.origin}/#organization`,
    name: isAr ? SITE.brandAr : SITE.brandEn,
    url: `${SITE.origin}/`,
    logo: SITE.logoUrl,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Doha',
      addressCountry: 'QA'
    },
    sameAs: [
      SITE.appStoreUrl,
      SITE.googlePlayUrl
    ]
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE.origin}/#website`,
    url: `${SITE.origin}/`,
    name: isAr ? SITE.brandAr : SITE.brandEn,
    inLanguage: ['en', 'ar'],
    publisher: { '@id': `${SITE.origin}/#organization` }
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [org, website, ...extras]
  };
}

export function renderTickerTape(lang) {
  const isAr = lang === 'ar';
  const basePrefix = isAr ? `${SITE.origin}/ar/stocks/` : `${SITE.origin}/stocks/`;
  const symbolsAttr = TICKER_TAPE_SYMBOLS.join(',');
  const fallbackLinks = [
    { t: 'NVDA', s: 'nvda-qar' }, { t: 'AAPL', s: 'aapl-qar' }, { t: 'MSFT', s: 'msft-qar' },
    { t: 'TSLA', s: 'tsla-qar' }, { t: 'AMZN', s: 'amzn-qar' }, { t: 'GOOGL', s: 'googl-qar' },
    { t: 'META', s: 'meta-qar' }, { t: 'SPUS', s: 'spus-qar' }, { t: 'QQQ', s: 'qqq-qar' },
    { t: 'VOO', s: 'voo-qar' }
  ];
  return `<div class="ticker-strip" aria-label="${isAr ? 'شريط أسعار السوق الأمريكي المباشر' : 'Live US market ticker tape'}">
    <div class="ticker-strip-inner">
      <div id="ticker-fallback" class="ticker-fallback">
        ${fallbackLinks.map((x) => `<a href="${isAr ? '/ar/stocks/' : '/stocks/'}${x.s}/"><span class="dot"></span><span>${x.t}</span></a>`).join('')}
      </div>
      <tv-ticker-tape
        data-tv-lazy
        theme="dark"
        symbols="${symbolsAttr}"
        item-size="compact"
        symbol-url="${basePrefix}{tvsymbol}-qar/"
        ${isAr ? 'locale="ar_AE"' : ''}
      ></tv-ticker-tape>
    </div>
  </div>`;
}

export function renderLayout({
  lang = 'en',
  path = '/',
  enPath = null,
  arPath = null,
  title,
  description,
  noindex = false,
  showTicker = false,
  loadLwc = false,
  extraScripts = [],
  jsonLd = null,
  activeNav = '',
  content
}) {
  const t = UI[lang];
  const isAr = lang === 'ar';
  const canonicalUrl = `${SITE.origin}${path}`;
  const ogImg = isAr ? SITE.ogAr : SITE.ogEn;
  const switchHref = isAr ? (enPath || '/') : (arPath || '/ar/');
  const homeHref = isAr ? '/ar/' : '/';
  const dlHref = isAr ? '/ar/download/' : '/download/';
  const fontsUrl = isAr
    ? 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';

  const hreflangTags = (enPath && arPath)
    ? `<link rel="alternate" hreflang="en" href="${SITE.origin}${enPath}" />
  <link rel="alternate" hreflang="ar" href="${SITE.origin}${arPath}" />
  <link rel="alternate" hreflang="x-default" href="${SITE.origin}${enPath}" />`
    : '';

  const schemaScript = jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    : '';

  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="theme-color" content="${SITE.themeColor}" />
  ${noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />'}
  <link rel="canonical" href="${canonicalUrl}" />
  ${hreflangTags}
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="256x256" href="/LogoSayal_256px_transparent.png" />
  <link rel="apple-touch-icon" href="/LogoSayal_256px_transparent.png" />

  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:site_name" content="${esc(t.brand)}" />
  <meta property="og:locale" content="${isAr ? 'ar_QA' : 'en_US'}" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${ogImg}" />

  <script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${SITE.ga4}');
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontsUrl}" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/sayal.css?v=2027" />
  ${schemaScript}
</head>
<body>
  <a href="#main-content" class="skip-link">${esc(t.skipToContent)}</a>
  ${showTicker ? renderTickerTape(lang) : ''}

  <div class="site-nav-wrap">
    <header class="container site-nav">
      <a href="${homeHref}" class="brand-link">
        <span class="brand-mark">
          <img src="/LogoSayal_256px_transparent.png" alt="${esc(t.brand)}" width="28" height="28" />
        </span>
        <span class="brand-name">${esc(t.brand)}</span>
      </a>

      <nav class="nav-links" aria-label="${isAr ? 'التنقل الرئيسي' : 'Primary navigation'}">
        ${t.nav.map((item) => `<a href="${item.href}"${activeNav === item.href ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`).join('')}
      </nav>

      <div class="nav-actions">
        <button type="button" class="nav-qr-btn" data-open-qr aria-label="${esc(t.navQr)}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3"/></svg>
          <span>${esc(t.navQr)}</span>
        </button>

        <a href="${switchHref}" class="lang-switch" aria-label="${esc(t.switchAria)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18"/></svg>
          <span>${t.switchLabel}</span>
        </a>

        <a href="${dlHref}" class="nav-cta">${esc(t.navCta)}</a>

        <button type="button" id="mobile-menu-btn" class="menu-btn" aria-expanded="false" aria-controls="mobile-drawer" aria-label="${esc(t.menuOpen)}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </header>
  </div>

  <div id="mobile-drawer" class="mobile-drawer" role="dialog" aria-modal="true" aria-label="${isAr ? 'القائمة' : 'Menu'}">
    <div class="mobile-drawer-panel">
      <div class="mobile-drawer-head">
        <a href="${homeHref}" class="brand-link">
          <span class="brand-mark"><img src="/LogoSayal_256px_transparent.png" alt="${esc(t.brand)}" width="26" height="26" /></span>
          <span class="brand-name">${esc(t.brand)}</span>
        </a>
        <button type="button" class="mobile-drawer-close" aria-label="${esc(t.menuClose)}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <nav class="mobile-drawer-nav">
        ${t.nav.map((item) => `<a href="${item.href}">${esc(item.label)}</a>`).join('')}
        <a href="${dlHref}">${esc(t.navCta)}</a>
      </nav>
      <div class="mt-4">
        <a href="${switchHref}" class="btn btn-ghost" style="width:100%;">${t.switchLabel}</a>
      </div>
    </div>
  </div>

  <main id="main-content">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="${homeHref}" class="brand-link">
            <span class="brand-mark"><img src="/LogoSayal_256px_transparent.png" alt="${esc(t.brand)}" width="26" height="26" /></span>
            <span class="brand-name">${esc(t.brand)}</span>
          </a>
          <p class="mt-3 text-muted" style="font-size:0.88rem;max-width:34ch;line-height:1.65;">${esc(t.footerTagline)}</p>
          <div class="mt-4">
            ${storeButtons(lang, 'dark')}
          </div>
        </div>
        ${t.footerCols.map((col) => `
          <div class="footer-col">
            <h3>${esc(col.heading)}</h3>
            <ul>
              ${col.links.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>

      <div class="footer-legal-box">
        <p style="margin:0;">${esc(t.footerDisclaimer)}</p>
        <p class="footer-copy">${esc(t.footerCopyright)}</p>
      </div>
    </div>
  </footer>

  <div class="sticky-dl" id="sticky-dl">
    <span class="sticky-dl-text">${esc(t.stickyText)}</span>
    <a href="${dlHref}" class="sticky-dl-btn">${esc(t.stickyCta)}</a>
  </div>

  <div class="modal-backdrop" id="qr-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="qr-modal-title">
    <div class="modal-card">
      <h2 id="qr-modal-title" class="h3">${esc(t.qrModalTitle)}</h2>
      <p class="mt-2 text-muted" style="font-size:0.88rem;">${esc(t.qrModalSub)}</p>
      <div class="mt-4" style="display:flex;justify-content:center;">
        <div class="qr-card">
          <div id="qr-modal-canvas" class="qr-canvas"></div>
          <span style="font-size:0.75rem;font-weight:700;color:var(--emerald);">sayal.qa</span>
        </div>
      </div>
      <div class="mt-4">
        <button type="button" id="qr-modal-close" class="btn btn-dark" style="width:100%;">${esc(t.qrModalClose)}</button>
      </div>
    </div>
  </div>

  ${loadLwc ? '<script src="https://unpkg.com/lightweight-charts@5/dist/lightweight-charts.standalone.production.js" defer></script>' : ''}
  <script src="/assets/sayal-app.js?v=2027" defer></script>
  ${extraScripts.map((src) => `<script src="${src}?v=2027" defer></script>`).join('\n  ')}
</body>
</html>`;
}
