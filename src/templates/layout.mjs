import { SITE, UI } from '../data/site.mjs';

export function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function storePills(lang, theme = 'light', centered = false) {
  const t = UI[lang];
  const appleCls = theme === 'dark' ? 'store-pill store-pill-on-dark' : 'store-pill store-pill-dark';
  const googleCls = theme === 'dark' ? 'store-pill store-pill-on-dark-ghost' : 'store-pill store-pill-secondary';
  return `<div class="btn-row${centered ? ' btn-row-center' : ''}">
    <a href="${SITE.appStoreUrl}" target="_blank" rel="noopener noreferrer" class="${appleCls}" aria-label="${esc(t.appleLabel)}">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 12.54c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3-.79-1.54.02-2.96.9-3.75 2.28-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 3 .72 1.24-.02 2.02-1.12 2.78-2.23.88-1.28 1.24-2.52 1.26-2.58-.03-.01-2.41-.93-2.43-3.67zM14.8 5.09c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.09 1.76-.95 2.79 1.02.08 2.05-.52 2.68-1.27z"/></svg>
      <span>${esc(t.appleLabel)}</span>
    </a>
    <a href="${SITE.googlePlayUrl}" target="_blank" rel="noopener noreferrer" class="${googleCls}" aria-label="${esc(t.googleLabel)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 1.8c-.3.3-.5.7-.5 1.3v17.8c0 .6.2 1 .5 1.3l.1.1L13.6 12v-.2L3.7 1.7l-.1.1z" fill="#00A0FF"/><path d="M16.9 15.3l-3.3-3.3v-.2l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.3l-3.9 2.2h-.1z" fill="#FFBC00"/><path d="M17 15.2l-3.4-3.2-10 10c.4.4 1 .5 1.7.1l11.7-6.9" fill="#FF3A44"/><path d="M17 8.8L5.3 1.9C4.6 1.5 4 1.6 3.6 2l10 10 3.4-3.2z" fill="#00D084"/></svg>
      <span>${esc(t.googleLabel)}</span>
    </a>
  </div>`;
}

export function renderFaq(faqs) {
  return `<div class="faq-list">
    ${faqs.map((item) => `
      <div class="faq-item" data-open="false">
        <button type="button" class="faq-btn" aria-expanded="false">
          <span class="faq-q">${esc(item.q)}</span>
          <svg class="faq-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <div class="faq-a">${esc(item.a)}</div>
      </div>
    `).join('')}
  </div>`;
}

function desertSketchSvg() {
  return `<svg class="footer-desert-svg" viewBox="0 0 1200 210" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <!-- Far horizon dune layer (atmospheric depth) -->
    <path d="M0 154 C140 124, 270 116, 420 138 C565 159, 710 118, 865 130 C1000 140, 1110 126, 1200 142 L1200 210 L0 210 Z" fill="currentColor" fill-opacity="0.035"/>
    <path d="M0 154 C140 124, 270 116, 420 138 C565 159, 710 118, 865 130 C1000 140, 1110 126, 1200 142" stroke="currentColor" stroke-opacity="0.09" stroke-width="1"/>

    <!-- Mid-ground desert ridge + distant caravan of camels & date palm oasis -->
    <g fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <!-- Distant Caravan (3 Arabian camels walking along left-mid ridge) -->
      <g transform="translate(275, 125) scale(0.9)" fill-opacity="0.16" stroke-opacity="0.18" stroke-width="1.2">
        <!-- Lead camel -->
        <path d="M0 24 L2 14 C3 12, 6 12, 8 10 C10 6, 14 5, 17 8 C19 10, 22 10, 24 7 C26 4, 28 3, 30 3 C31 3, 32 4, 31 6 C29 7, 27 8, 26 12 C25 15, 23 17, 22 20 L24 30 L22 30 L19 20 L14 20 L15 30 L13 30 L11 21 L6 21 L4 30 L2 30 L3 21 L1 24 Z"/>
        <!-- Second camel -->
        <g transform="translate(-44, 4) scale(0.86)">
          <path d="M0 24 L2 14 C3 12, 6 12, 8 10 C10 6, 14 5, 17 8 C19 10, 22 10, 24 7 C26 4, 28 3, 30 3 C31 3, 32 4, 31 6 C29 7, 27 8, 26 12 C25 15, 23 17, 22 20 L24 30 L22 30 L19 20 L14 20 L15 30 L13 30 L11 21 L6 21 L4 30 L2 30 L3 21 L1 24 Z"/>
        </g>
        <!-- Third camel -->
        <g transform="translate(-82, 8) scale(0.74)">
          <path d="M0 24 L2 14 C3 12, 6 12, 8 10 C10 6, 14 5, 17 8 C19 10, 22 10, 24 7 C26 4, 28 3, 30 3 C31 3, 32 4, 31 6 C29 7, 27 8, 26 12 C25 15, 23 17, 22 20 L24 30 L22 30 L19 20 L14 20 L15 30 L13 30 L11 21 L6 21 L4 30 L2 30 L3 21 L1 24 Z"/>
        </g>
      </g>

      <!-- Delicate Gulf Date Palms on right ridge -->
      <g transform="translate(888, 66)" stroke-opacity="0.16" fill-opacity="0.13">
        <!-- Tall center-left palm -->
        <path d="M36 92 C35 68, 39 46, 46 22" fill="none" stroke-width="2.4"/>
        <path d="M46 22 C34 15, 22 17, 13 24 C24 21, 35 22, 46 22 Z"/>
        <path d="M46 22 C38 9, 26 6, 16 10 C27 11, 37 15, 46 22 Z"/>
        <path d="M46 22 C46 8, 55 3, 66 5 C56 9, 50 15, 46 22 Z"/>
        <path d="M46 22 C58 14, 70 16, 79 23 C68 20, 57 20, 46 22 Z"/>
        <path d="M46 22 C56 24, 65 30, 70 39 C61 32, 54 27, 46 22 Z"/>
        <path d="M46 22 C36 25, 27 32, 22 41 C31 33, 38 28, 46 22 Z"/>

        <!-- Leaning palm to the right -->
        <g transform="translate(52, 16) scale(0.84)">
          <path d="M22 86 C26 64, 34 44, 44 22" fill="none" stroke-width="2.3"/>
          <path d="M44 22 C32 16, 20 18, 12 25 C23 22, 34 22, 44 22 Z"/>
          <path d="M44 22 C37 10, 26 7, 17 11 C27 12, 36 16, 44 22 Z"/>
          <path d="M44 22 C47 9, 57 5, 67 8 C57 11, 50 16, 44 22 Z"/>
          <path d="M44 22 C56 16, 67 19, 75 27 C65 23, 55 22, 44 22 Z"/>
          <path d="M44 22 C53 26, 60 33, 64 41 C56 34, 50 28, 44 22 Z"/>
        </g>

        <!-- Smaller distant palm on the left -->
        <g transform="translate(-32, 30) scale(0.68)">
          <path d="M36 86 C33 65, 29 44, 24 24" fill="none" stroke-width="2.2"/>
          <path d="M24 24 C13 18, 3 20, -4 26 C5 23, 14 23, 24 24 Z"/>
          <path d="M24 24 C18 12, 9 9, 1 13 C9 14, 17 18, 24 24 Z"/>
          <path d="M24 24 C28 11, 37 8, 46 11 C37 14, 30 18, 24 24 Z"/>
          <path d="M24 24 C35 19, 46 21, 53 28 C44 25, 34 24, 24 24 Z"/>
        </g>
      </g>
    </g>

    <!-- Mid-ground sweeping dune fill (passes gently across lower edge of wordmark for depth) -->
    <path d="M0 168 C150 144, 295 142, 455 166 C610 189, 765 162, 935 146 C1045 136, 1135 146, 1200 158 L1200 210 L0 210 Z" fill="currentColor" fill-opacity="0.06"/>
    <path d="M0 168 C150 144, 295 142, 455 166 C610 189, 765 162, 935 146 C1045 136, 1135 146, 1200 158" stroke="currentColor" stroke-opacity="0.12" stroke-width="1.15"/>

    <!-- Foreground gentle dune contour & fine wind-blown sand sketch lines -->
    <path d="M0 192 C190 172, 360 176, 560 190 C755 204, 960 176, 1200 184 L1200 210 L0 210 Z" fill="currentColor" fill-opacity="0.085"/>
    <path d="M0 192 C190 172, 360 176, 560 190 C755 204, 960 176, 1200 184" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
    <path d="M240 162 C320 156, 395 164, 468 176" stroke="currentColor" stroke-opacity="0.09" stroke-width="0.9" stroke-linecap="round"/>
    <path d="M775 169 C855 159, 935 156, 1020 162" stroke="currentColor" stroke-opacity="0.09" stroke-width="0.9" stroke-linecap="round"/>
  </svg>`;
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
    address: { '@type': 'PostalAddress', addressLocality: 'Doha', addressCountry: 'QA' },
    sameAs: [SITE.appStoreUrl, SITE.googlePlayUrl]
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE.origin}/#website`,
    url: `${SITE.origin}/`,
    name: isAr ? SITE.brandAr : SITE.brandEn,
    inLanguage: ['en', 'ar'],
    publisher: { '@id': `${SITE.origin}/#organization` }
  };
  return { '@context': 'https://schema.org', '@graph': [org, website, ...extras] };
}

export function renderLayout({
  lang = 'en',
  path = '/',
  enPath = null,
  arPath = null,
  title,
  description,
  noindex = false,
  robotsMeta = null,
  referrerMeta = null,
  jsonLd = null,
  activeNav = '',
  showStickyPill = false,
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
    ? 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';

  const robotsContent = robotsMeta || (noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
  const referrerTag = referrerMeta ? `\n  <meta name="referrer" content="${esc(referrerMeta)}" />` : '';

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
  <meta name="robots" content="${esc(robotsContent)}" />${referrerTag}
  <link rel="canonical" href="${canonicalUrl}" />
  ${hreflangTags}
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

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
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.ga4}');</script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontsUrl}" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/sayal.css?v=8" />
  ${schemaScript}
</head>
<body>
  <a href="#main" class="skip-link">${esc(t.skipToContent)}</a>

  <header class="site-nav">
    <div class="container nav-inner">
      <a href="${homeHref}" class="brand">
        <span class="brand-icon"><img src="${SITE.logoPath}" alt="${esc(t.brand)}" width="32" height="32" /></span>
        <span>${esc(t.brand)}</span>
      </a>

      <nav class="nav-links" aria-label="${isAr ? 'التنقل الرئيسي' : 'Primary navigation'}">
        ${t.nav.map((item) => `<a href="${item.href}"${activeNav === item.href ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`).join('')}
      </nav>

      <div class="nav-actions">
        <a href="${switchHref}" class="lang-link" aria-label="${esc(t.switchAria)}">${esc(t.switchLabel)}</a>
        <a href="${dlHref}" class="nav-cta">${esc(t.navCta)}</a>
        <button type="button" id="menu-btn" class="menu-btn" aria-expanded="false" aria-controls="mobile-menu" aria-label="${esc(t.menuOpen)}">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>
        </button>
      </div>
    </div>
  </header>

  <div id="mobile-menu" class="mobile-menu" aria-label="${isAr ? 'القائمة' : 'Menu'}">
    <nav class="mobile-menu-links">
      ${t.nav.map((item) => `<a href="${item.href}">${esc(item.label)}</a>`).join('')}
    </nav>
    <div class="mobile-menu-cta">
      <a href="${dlHref}" class="btn btn-dark" style="width:100%;">${esc(t.stickyCta)}</a>
    </div>
  </div>

  <main id="main">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="footer-scene" aria-hidden="true">
      <div class="container">
        <div class="footer-wordmark-wrap">
          <span class="footer-wordmark">${esc(t.wordmark)}</span>
        </div>
      </div>
      ${desertSketchSvg()}
    </div>

    <div class="container">
      <div class="footer-top">
        <a href="${homeHref}" class="brand">
          <span class="brand-icon"><img src="${SITE.logoPath}" alt="${esc(t.brand)}" width="32" height="32" /></span>
          <span>${esc(t.brand)}</span>
        </a>
        <nav class="footer-links" aria-label="${isAr ? 'روابط التذييل' : 'Footer navigation'}">
          ${t.footerLinks.map((l) => `<a href="${l.href}">${esc(l.label)}</a>`).join('')}
          <a href="mailto:${SITE.email}">${SITE.email}</a>
        </nav>
      </div>

      <div class="footer-bottom">
        <p class="footer-disclaimer">${esc(t.footerDisclaimer)}</p>
        <p class="footer-copy">${esc(t.footerCopyright)}</p>
      </div>
    </div>
  </footer>

  ${showStickyPill ? `<a href="${dlHref}" id="sticky-pill" class="sticky-pill"><span class="sticky-dot" aria-hidden="true"></span><span>${esc(t.stickyCta)}</span></a>` : ''}

  <script src="/assets/sayal.js?v=8" defer></script>
</body>
</html>`;
}
