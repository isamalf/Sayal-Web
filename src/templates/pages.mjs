import { SITE, UI } from '../data/site.mjs';
import { HOME, PAGES } from '../data/home.mjs';
import { STOCKS } from '../data/stocks.mjs';
import { esc, storePills, renderFaq, baseJsonLd, renderLayout } from './layout.mjs';

const SPARKLINES = {
  NVDA: 'M2 24 L14 21 L24 23 L36 15 L48 17 L62 10 L76 12 L94 4',
  AAPL: 'M2 22 L16 19 L28 20 L42 16 L54 14 L68 15 L80 9 L94 7',
  MSFT: 'M2 23 L18 20 L30 18 L44 19 L58 13 L72 11 L84 8 L94 6',
  TSLA: 'M2 20 L14 24 L26 14 L38 22 L52 12 L66 16 L80 8 L94 5',
  AMZN: 'M2 24 L16 22 L30 17 L44 18 L58 12 L70 14 L82 9 L94 6',
  GOOGL: 'M2 21 L18 18 L32 20 L46 14 L60 15 L74 10 L84 11 L94 6',
  META: 'M2 25 L16 20 L28 22 L42 13 L56 15 L70 9 L82 7 L94 4',
  SPUS: 'M2 23 L16 21 L30 19 L44 17 L58 14 L72 12 L84 9 L94 6',
  HLAL: 'M2 24 L16 22 L30 20 L44 16 L58 15 L72 11 L84 10 L94 7',
  VOO: 'M2 23 L16 21 L30 19 L44 18 L58 14 L72 12 L84 8 L94 6',
  QQQ: 'M2 24 L16 20 L30 21 L44 15 L58 13 L72 10 L84 7 L94 5',
  AMD: 'M2 22 L14 25 L28 17 L40 19 L54 13 L68 15 L82 9 L94 6',
  AVGO: 'M2 25 L16 22 L28 18 L42 16 L56 14 L70 9 L82 8 L94 4',
  PLTR: 'M2 26 L16 23 L28 24 L42 17 L56 14 L70 10 L82 7 L94 3',
  NFLX: 'M2 23 L16 19 L30 21 L44 15 L58 12 L72 13 L84 8 L94 5'
};

function stockCardBadge(st, lang) {
  if (st.ticker === 'SPUS' || st.ticker === 'HLAL') {
    return lang === 'ar' ? 'صندوق شرعي' : 'Shariah ETF';
  }
  if (st.assetType === 'etf') {
    return lang === 'ar' ? `${st.exchange} · صندوق مؤشر` : `${st.exchange} · Index ETF`;
  }
  const shortSecEn = {
    NVDA: 'AI & Chips',
    AAPL: 'Tech',
    MSFT: 'Cloud & AI',
    TSLA: 'EV & Energy',
    AMZN: 'Cloud',
    GOOGL: 'Search & AI',
    META: 'Social & AI',
    AMD: 'Chips',
    AVGO: 'AI Silicon',
    PLTR: 'AI Data',
    NFLX: 'Streaming'
  };
  const shortSecAr = {
    NVDA: 'رقائق وAI',
    AAPL: 'تقنية',
    MSFT: 'سحابة وAI',
    TSLA: 'سيارات كهربائية',
    AMZN: 'سحابة وتجارة',
    GOOGL: 'بحث وAI',
    META: 'تواصل',
    AMD: 'رقائق',
    AVGO: 'أشباه موصلات',
    PLTR: 'بيانات وAI',
    NFLX: 'بث رقمي'
  };
  return lang === 'ar'
    ? `${st.exchange} · ${shortSecAr[st.ticker] || st.ar.sector}`
    : `${st.exchange} · ${shortSecEn[st.ticker] || st.en.sector}`;
}

function renderMarqueeCards(lang, stocksBase, actionLabel, isClone = false) {
  return STOCKS.map((st) => {
    const info = st[lang];
    const badge = stockCardBadge(st, lang);
    const spark = SPARKLINES[st.ticker] || SPARKLINES.NVDA;
    const isShariah = st.ticker === 'SPUS' || st.ticker === 'HLAL';
    return `<a href="${stocksBase}${st.slug}/" class="marquee-card"${isClone ? ' tabindex="-1"' : ''}>
      <div class="marquee-card-head">
        <span class="marquee-ticker">${st.ticker}</span>
        <span class="marquee-badge${isShariah ? ' marquee-badge-halal' : ''}">${esc(badge)}</span>
      </div>
      <div class="marquee-company">${esc(info.shortName)}</div>
      <div class="marquee-spark" aria-hidden="true">
        <svg viewBox="0 0 96 30" fill="none" preserveAspectRatio="none">
          <path d="${spark}" stroke="#22C55E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="marquee-foot">
        <span class="marquee-action">${esc(actionLabel)}</span>
      </div>
    </a>`;
  }).join('');
}

/* ============================================================================
   1. HOMEPAGE — Editorial Silicon Valley Architecture
   ============================================================================ */
export function renderHome(lang) {
  const isAr = lang === 'ar';
  const d = HOME[lang];
  const t = UI[lang];
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const currencies = ['QAR', 'KWD', 'JOD', 'OMR', 'BHD', 'USD'];

  const content = `
  <!-- 1. Editorial Hero + 3D Titanium iPhone 16 Pro Showcase -->
  <section class="hero">
    <div class="container">
      <div class="hero-kicker">
        <span class="hero-kicker-dot" aria-hidden="true"></span>
        <span>${esc(d.heroKicker)}</span>
      </div>
      <h1 class="h1-hero">
        <span class="h1-line">${esc(d.h1Lead)}</span>
        <span class="h1-line h1-accent">${esc(d.h1Accent)}</span>
      </h1>
      <p class="hero-slogan">${esc(d.slogan)}</p>
      <p class="sub-hero">${esc(d.subtitle)}</p>
      <div class="hero-actions">${storePills(lang, 'light', true)}</div>

      <div class="hero-stage">
        <div class="phone-tilt-wrap" data-phone-tilt>
          <div class="phone-float-3d">
            <div class="iphone-titanium" role="img" aria-label="${isAr ? 'شاشة تطبيق سيال للأسهم العالمية بالريال القطري' : 'Sayal mobile app dark-mode screens in QAR'}">
              <div class="iphone-btn-l1" aria-hidden="true"></div>
              <div class="iphone-btn-l2" aria-hidden="true"></div>
              <div class="iphone-btn-l3" aria-hidden="true"></div>
              <div class="iphone-btn-r1" aria-hidden="true"></div>
              <div class="iphone-screen-bezel">
                <div class="iphone-screen">
                  <img class="phone-slide phone-slide-1" src="/assets/screen-home.webp" alt="${isAr ? 'محفظة سيال التدريبية بالريال القطري' : 'Sayal Practice Portfolio screen in QAR'}" width="740" height="1604" fetchpriority="high" />
                  <img class="phone-slide phone-slide-2" src="/assets/screen-markets.webp" alt="${isAr ? 'قائمة الأسهم الأمريكية بالريال القطري في سيال' : 'Sayal US stocks watchlist screen in QAR'}" width="740" height="1604" loading="eager" />
                  <img class="phone-slide phone-slide-3" src="/assets/screen-stock.webp" alt="${isAr ? 'تفاصيل سهم بالريال القطري داخل سيال' : 'Sayal individual stock detail screen in QAR'}" width="740" height="1604" loading="eager" />
                  <div class="iphone-island" aria-hidden="true"></div>
                  <div class="iphone-sheen" aria-hidden="true"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. Editorial Manifesto — "Why we built Sayal" -->
  <section class="section manifesto-section" aria-labelledby="manifesto-heading">
    <div class="container">
      <div class="manifesto-inner">
        <span class="kicker" id="manifesto-heading">${esc(d.manifestoKicker)}</span>
        <p class="manifesto-statement">
          ${esc(d.manifestoStart)}<span class="manifesto-muted">${esc(d.manifestoMuted1)}</span>${esc(d.manifestoMid)}<span class="manifesto-muted">${esc(d.manifestoMuted2)}</span>
        </p>
        <p class="manifesto-body">${esc(d.manifestoBody)}</p>
      </div>
    </div>
  </section>

  <!-- 3. Three-Step Arc: 01 Risk nothing · 02 Learn everything · 03 Then own it -->
  <section class="section-tight steps-section" aria-labelledby="steps-heading">
    <div class="container">
      <div class="steps-head">
        <span class="kicker">${esc(d.stepsKicker)}</span>
        <h2 id="steps-heading" class="h2" style="margin-top:8px;">${esc(d.stepsTitle)}</h2>
      </div>
      <div class="steps-grid">
        ${d.steps.map((s) => `
          <article class="step-card">
            <div class="step-meta">
              <span class="step-num tabular">${esc(s.num)}</span>
              <span class="step-arc">${esc(s.arc)}</span>
            </div>
            <h3 class="h3">${esc(s.title)}</h3>
            <p>${esc(s.desc)}</p>
          </article>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 4. Pure Obsidian Multi-Currency Markets + Seamless Auto-Rolling Carousel -->
  <section id="markets" class="section obsidian-band">
    <div class="container">
      <div class="obsidian-head">
        <div class="obsidian-head-copy">
          <h2 class="h2">${esc(d.marketsTitle)}</h2>
          <p class="obsidian-sub">${esc(d.marketsSub)}</p>
          <div class="currency-pills" aria-label="${isAr ? 'العملات المدعومة' : 'Supported currencies'}">
            ${currencies.map((c, idx) => `<span class="currency-pill${idx === 0 ? ' currency-pill-primary' : ''}">${c}</span>`).join('')}
          </div>
        </div>
        <a href="${marketsHref}" class="obsidian-link">${esc(d.marketsAll)}</a>
      </div>
    </div>

    <div class="marquee-viewport" aria-label="${isAr ? 'الأسهم الأمريكية والصناديق الشرعية المميزة' : 'Featured US stocks and Islamic ETFs'}">
      <div class="marquee-track">
        <div class="marquee-group">
          ${renderMarqueeCards(lang, stocksBase, d.cardAction, false)}
        </div>
        <div class="marquee-group" aria-hidden="true">
          ${renderMarqueeCards(lang, stocksBase, d.cardAction, true)}
        </div>
      </div>
    </div>
  </section>

  <!-- 5. Quiet Collapsed 6-Item FAQ Accordion -->
  <section id="faq" class="section">
    <div class="container-read">
      <h2 class="h2">${esc(d.faqTitle)}</h2>
      ${renderFaq(d.faqs)}
    </div>
  </section>

  <!-- 6. Refined Architectural Contact Card -->
  <section id="contact" class="section-tight" style="padding-top:0;">
    <div class="container-read">
      <div class="contact-card">
        <span class="kicker">${esc(d.contactKicker)}</span>
        <h2 class="h2" style="margin-top:8px;">${esc(d.contactTitle)}</h2>
        <p class="sub-page" style="margin-top:10px;font-size:0.9375rem;">${esc(d.contactSub)}</p>

        <form id="contact-form" action="${SITE.formspree}" method="POST" class="form-grid" novalidate>
          <div class="honeypot" aria-hidden="true">
            <label for="website">Website</label>
            <input type="text" id="website" name="_gotcha" tabindex="-1" autocomplete="off" />
          </div>
          <div class="form-row-2">
            <div>
              <label for="name" class="field-label">${esc(d.formName)}</label>
              <input type="text" id="name" name="name" required placeholder="${esc(d.formNamePh)}" class="field-input" autocomplete="name" />
            </div>
            <div>
              <label for="email" class="field-label">${esc(d.formEmail)}</label>
              <input type="email" id="email" name="email" required placeholder="${esc(d.formEmailPh)}" class="field-input" autocomplete="email" />
            </div>
          </div>
          <div>
            <label for="message" class="field-label">${esc(d.formMsg)}</label>
            <textarea id="message" name="message" rows="4" required placeholder="${esc(d.formMsgPh)}" class="field-input"></textarea>
          </div>
          <div class="form-actions-row">
            <button type="submit" class="btn btn-dark">${esc(d.formSend)}</button>
            <p class="direct-email-line">
              ${esc(d.contactDirectPre)}
              <a href="mailto:${SITE.email}" class="email-link">${SITE.email}</a>
            </p>
          </div>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'SoftwareApplication',
      name: t.brand,
      operatingSystem: 'iOS, Android',
      applicationCategory: 'FinanceApplication',
      inLanguage: lang,
      url: `${SITE.origin}${isAr ? '/ar/' : '/'}`,
      downloadUrl: [SITE.appStoreUrl, SITE.googlePlayUrl],
      description: d.metaDesc,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' }
    },
    {
      '@type': 'FAQPage',
      mainEntity: d.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]);

  return renderLayout({
    lang,
    path: isAr ? '/ar/' : '/',
    enPath: '/',
    arPath: '/ar/',
    title: d.metaTitle,
    description: d.metaDesc,
    jsonLd,
    showStickyPill: true,
    content
  });
}

/* ============================================================================
   2. DOWNLOAD PAGE (/download/ & /ar/download/) — ZERO QR CODES
   ============================================================================ */
export function renderDownload(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.download[lang];
  const t = UI[lang];
  const path = isAr ? '/ar/download/' : '/download/';

  const content = `
  <section class="section">
    <div class="container-read">
      <div class="stage-card">
        <span class="kicker" style="color:var(--emerald-chart);">${esc(d.kicker)}</span>
        <h1 class="h1-page" style="margin-top:12px;">${esc(d.h1)}</h1>
        <p class="slogan-line" style="color:rgba(255,255,255,0.88);margin-top:14px;">${esc(t.slogan)}</p>
        <p class="sub-page">${esc(d.sub)}</p>
        <div style="margin-top:32px;">${storePills(lang, 'dark', true)}</div>
        <ul class="stage-highlights">
          ${d.highlights.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'SoftwareApplication',
      name: t.brand,
      operatingSystem: 'iOS, Android',
      applicationCategory: 'FinanceApplication',
      downloadUrl: [SITE.appStoreUrl, SITE.googlePlayUrl],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'تحميل التطبيق' : 'Download', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang,
    path,
    enPath: '/download/',
    arPath: '/ar/download/',
    title: d.metaTitle,
    description: d.metaDesc,
    jsonLd,
    content
  });
}

/* ============================================================================
   3. HARDENED REFERRAL INVITE PAGE (/invite/ & /ar/invite/ — ZERO QR, HARDENED)
   ============================================================================ */
export function renderInvite(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.invite[lang];
  const t = UI[lang];
  const path = isAr ? '/ar/invite/' : '/invite/';

  const content = `
  <section class="section" id="invite-app">
    <div class="container-read">
      <div class="stage-card">
        <p class="slogan-line" style="color:var(--emerald-chart);">${esc(t.slogan)}</p>
        <h1 class="h1-page">${esc(d.h1)}</h1>
        <p class="sub-page">${esc(d.sub)}</p>

        <div id="invite-code-wrap" class="hidden">
          <div class="invite-code-box">
            <span style="font-size:0.75rem;color:var(--muted-dark);">${esc(d.codeLabel)}</span>
            <code id="invite-code" class="invite-code-val"></code>
            <button type="button" id="copy-invite-btn" class="btn btn-emerald" style="min-height:36px;padding:6px 14px;font-size:0.8125rem;" data-copied="${esc(d.copied)}">${esc(d.copyBtn)}</button>
          </div>
          <p id="invite-copy-status" style="margin:8px 0 0;font-size:0.8125rem;color:var(--emerald-chart);min-height:20px;" role="status" aria-live="polite"></p>
        </div>

        <p class="invite-eligibility">${esc(d.eligibility)}</p>

        <div style="margin-top:28px;display:flex;flex-direction:column;align-items:center;gap:14px;">
          <a id="open-sayal-invite" href="sayal://invite" class="btn btn-emerald" style="min-width:220px;">${esc(d.openBtn)}</a>
          ${storePills(lang, 'dark', true)}
        </div>
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang,
    path,
    enPath: '/invite/',
    arPath: '/ar/invite/',
    title: d.metaTitle,
    description: d.metaDesc,
    robotsMeta: 'noindex, nofollow',
    referrerMeta: 'strict-origin-when-cross-origin',
    content
  });
}

/* ============================================================================
   4. MARKETS DIRECTORY (/markets/ & /ar/markets/) — ZERO VISIBLE BREADCRUMBS
   ============================================================================ */
export function renderMarkets(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.markets[lang];
  const path = isAr ? '/ar/markets/' : '/markets/';
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';

  const content = `
  <section class="section-tight">
    <div class="container">
      <span class="kicker">${esc(d.kicker)}</span>
      <h1 class="h1-page" style="margin-top:8px;">${esc(d.h1)}</h1>
      <p class="sub-page">${esc(d.sub)}</p>

      <div class="market-status-pill tabular" data-doha-status>
        <span class="status-dot" data-dot aria-hidden="true"></span>
        <span data-label>${isAr ? 'حالة السوق الأمريكي بتوقيت الدوحة' : 'US Market Status (Doha AST)'}</span>
      </div>

      <div class="markets-toolbar">
        <input id="markets-search" type="search" class="search-box" placeholder="${esc(d.searchPh)}" aria-label="${esc(d.searchPh)}" />
        <div class="filter-group" role="group" aria-label="${isAr ? 'تصفية الأصول' : 'Filter assets'}">
          <button type="button" class="filter-btn active" data-market-filter="all">${esc(d.filterAll)}</button>
          <button type="button" class="filter-btn" data-market-filter="stock">${esc(d.filterStock)}</button>
          <button type="button" class="filter-btn" data-market-filter="etf">${esc(d.filterEtf)}</button>
        </div>
      </div>

      <div class="markets-grid">
        ${STOCKS.map((st) => {
          const info = st[lang];
          const searchStr = isAr
            ? `${st.ticker} ${info.shortName} ${info.sector} ${st.assetType} ${st.ticker === 'SPUS' || st.ticker === 'HLAL' ? 'حلال شرعي' : ''}`
            : `${st.ticker} ${info.shortName} ${info.sector} ${st.assetType} ${st.ticker === 'SPUS' || st.ticker === 'HLAL' ? 'halal shariah' : ''}`;
          return `<a href="${stocksBase}${st.slug}/" class="market-card" data-market-card data-asset-type="${st.assetType}" data-search="${esc(searchStr)}">
            <div>
              <div class="market-card-top">
                <div style="display:flex;align-items:center;gap:12px;">
                  <span class="ticker-chip">${st.ticker}</span>
                  <div>
                    <strong style="display:block;font-size:1rem;line-height:1.2;">${esc(info.shortName)}</strong>
                    <span style="font-size:0.75rem;color:var(--muted);">${st.exchange} · ${st.ticker}</span>
                  </div>
                </div>
                <span class="type-tag">${st.assetType === 'etf' ? (isAr ? 'صندوق' : 'ETF') : (isAr ? 'سهم' : 'Stock')}</span>
              </div>
              <p style="margin:12px 0 0;font-size:0.875rem;color:var(--muted);">${esc(info.sector)}</p>
            </div>
            <span style="font-size:0.875rem;font-weight:600;color:var(--emerald);">${esc(d.openLabel)}</span>
          </a>`;
        }).join('')}
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'CollectionPage', name: d.metaTitle, url: `${SITE.origin}${path}`, description: d.metaDesc },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang,
    path,
    enPath: '/markets/',
    arPath: '/ar/markets/',
    title: d.metaTitle,
    description: d.metaDesc,
    activeNav: path,
    jsonLd,
    content
  });
}

/* ============================================================================
   5. MINIMALIST STOCK PAGE (/stocks/[ticker]-qar/ & /ar/stocks/[ticker]-qar/)
   ============================================================================ */
export function renderStockPage(stock, lang) {
  const isAr = lang === 'ar';
  const info = stock[lang];
  const path = `${isAr ? '/ar/stocks/' : '/stocks/'}${stock.slug}/`;
  const enPath = `/stocks/${stock.slug}/`;
  const arPath = `/ar/stocks/${stock.slug}/`;
  const homeHref = isAr ? '/ar/' : '/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const peers = STOCKS.filter((s) => s.ticker !== stock.ticker).slice(0, 5);

  const teaserCopy = isAr
    ? `تابع ${stock.ticker} بالريال القطري وعملات الخليج، واحصل على ملخص سيال الذكي الحي، وافحص التوافق مع معيار أيوفي 21 داخل تطبيق سيال (3 فحوصات مجانية شهرياً).`
    : `See ${stock.ticker} priced in QAR and regional GCC currencies, get Sayal AI's live brief, and check AAOIFI Standard 21 Halal status inside Sayal (3 free checks/month).`;

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <a href="${marketsHref}" class="back-link">${isAr ? '← جميع الأسواق' : '← All Markets'}</a>

      <span class="kicker" style="display:block;margin-top:16px;">${stock.exchange}: ${stock.ticker} · ${esc(info.sector)}</span>
      <h1 class="h1-page" style="margin-top:8px;">${esc(info.h1)}</h1>

      <!-- Answer-First 2-Sentence Fact Block -->
      <div class="fact-block">
        <p>${esc(info.factBlock)}</p>
      </div>

      <!-- ONE Clean Minimalist Live TradingView Chart (Lazy-Loaded via IntersectionObserver) -->
      <div class="tv-stage">
        <div class="tv-stage-head">
          <strong style="font-size:1rem;">${stock.ticker} · ${esc(info.shortName)}</strong>
          <span class="chart-badge tabular">${isAr ? '1 دولار = 3.64 ر.ق' : '1 USD = 3.64 QAR'}</span>
        </div>
        <div class="tv-shell" data-tv-lazy>
          <div class="tv-skeleton">${isAr ? `جارٍ تحميل شارت ${stock.ticker} الحي...` : `Loading live ${stock.ticker} chart...`}</div>
          <tv-mini-chart
            symbol="${stock.tvSymbol}"
            theme="dark"
            transparent
            time-frame="1M"
            locale="${isAr ? 'ar_AE' : 'en'}"
            style="display:block;width:100%;height:340px;"
          ></tv-mini-chart>
        </div>
      </div>

      <!-- Quiet Obsidian App Teaser Card -->
      <div class="teaser-card">
        <h2 class="h2" style="color:#FFFFFF;font-size:clamp(1.25rem,2.4vw,1.625rem);">${isAr ? `افتح ${stock.ticker} في سيال` : `Track ${stock.ticker} in Sayal`}</h2>
        <p>${esc(teaserCopy)}</p>
        <div style="margin-top:20px;">${storePills(lang, 'dark', false)}</div>
      </div>

      <!-- 4 Concise Collapsed FAQs -->
      <div style="margin-top:48px;">
        <h2 class="h2">${isAr ? `أسئلة شائعة حول ${stock.ticker}` : `${stock.ticker} FAQ`}</h2>
        ${renderFaq(info.faqs)}
      </div>

      <!-- Quiet Internal Peer Links -->
      <div class="peer-strip">
        <span style="font-size:0.8125rem;font-weight:600;color:var(--muted);">${isAr ? 'أسهم أخرى بالريال' : 'More US stocks in QAR'}</span>
        <div class="peer-pills">
          ${peers.map((p) => `<a href="${isAr ? '/ar/stocks/' : '/stocks/'}${p.slug}/" class="peer-pill">${p.ticker}</a>`).join('')}
          <a href="${marketsHref}" class="peer-pill" style="background:var(--obsidian);color:#FFFFFF;border-color:var(--obsidian);">${isAr ? 'الكل (15) ←' : 'All 15 →'}</a>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'WebPage',
      '@id': `${SITE.origin}${path}#webpage`,
      url: `${SITE.origin}${path}`,
      name: info.metaTitle,
      description: info.metaDesc,
      inLanguage: lang,
      dateModified: SITE.lastMod
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${homeHref}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${marketsHref}` },
        { '@type': 'ListItem', position: 3, name: stock.ticker, item: `${SITE.origin}${path}` }
      ]
    },
    {
      '@type': 'FAQPage',
      mainEntity: info.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]);

  return renderLayout({
    lang,
    path,
    enPath,
    arPath,
    title: info.metaTitle,
    description: info.metaDesc,
    activeNav: marketsHref,
    jsonLd,
    showStickyPill: true,
    content
  });
}

/* ============================================================================
   6. GUIDES CHOOSER HUB (/guides/ & /ar/guides/)
   ============================================================================ */
export function renderGuidesHub(lang, allGuides) {
  const isAr = lang === 'ar';
  const d = PAGES.guidesHub[lang];
  const path = isAr ? '/ar/guides/' : '/guides/';
  const base = isAr ? '/ar/guides/' : '/guides/';

  const content = `
  <section class="section-tight">
    <div class="container">
      <div class="guides-hub-head">
        <span class="kicker">${esc(d.kicker)}</span>
        <h1 class="h1-page" style="margin-top:8px;">${esc(d.h1)}</h1>
        <p class="sub-page">${esc(d.sub)}</p>
      </div>

      <div class="guides-grid">
        ${allGuides.map((guide, idx) => {
          const g = guide[lang];
          const readTime = isAr ? guide.readTimeAr : guide.readTimeEn;
          const num = String(idx + 1).padStart(2, '0');
          return `<a href="${base}${guide.slug}/" class="guide-card">
            <div>
              <div class="guide-card-meta">
                <span class="guide-cat">${esc(g.category)}</span>
                <span class="guide-time tabular">${esc(readTime)}</span>
              </div>
              <span class="guide-num tabular" aria-hidden="true">${num}</span>
              <h2 class="guide-card-title">${esc(g.h1)}</h2>
              <p class="guide-card-lead">${esc(g.lead)}</p>
            </div>
            <span class="guide-card-cta">${esc(d.readLabel)}</span>
          </a>`;
        }).join('')}
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'CollectionPage',
      name: d.metaTitle,
      url: `${SITE.origin}${path}`,
      description: d.metaDesc,
      inLanguage: lang
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'الأدلة' : 'Guides', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang,
    path,
    enPath: '/guides/',
    arPath: '/ar/guides/',
    title: d.metaTitle,
    description: d.metaDesc,
    activeNav: path,
    jsonLd,
    content
  });
}

/* ============================================================================
   7. INDIVIDUAL GUIDE PAGES (/guides/[slug]/ & /ar/guides/[slug]/)
   ============================================================================ */
export function renderGuidePage(guide, lang, allGuides) {
  const isAr = lang === 'ar';
  const g = guide[lang];
  const hubMeta = PAGES.guidesHub[lang];
  const enPath = `/guides/${guide.slug}/`;
  const arPath = `/ar/guides/${guide.slug}/`;
  const path = isAr ? arPath : enPath;
  const homeHref = isAr ? '/ar/' : '/';
  const guidesHref = isAr ? '/ar/guides/' : '/guides/';
  const others = allGuides.filter((x) => x.slug !== guide.slug);
  const readTime = isAr ? guide.readTimeAr : guide.readTimeEn;

  const liveStatusPill = guide.hasLiveStatus
    ? `<div class="market-status-pill tabular" data-doha-status>
        <span class="status-dot" data-dot aria-hidden="true"></span>
        <span data-label>${isAr ? 'حالة السوق الأمريكي بتوقيت الدوحة' : 'US Market Status (Doha AST)'}</span>
      </div>`
    : '';

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <a href="${guidesHref}" class="back-link">${esc(hubMeta.backLabel)}</a>

      <div class="guide-article-meta">
        <span class="kicker">${esc(g.category)}</span>
        <span class="guide-dot" aria-hidden="true">·</span>
        <span class="guide-time tabular">${esc(readTime)}</span>
      </div>
      <h1 class="h1-page" style="margin-top:8px;">${esc(g.h1)}</h1>
      <p class="sub-page">${esc(g.lead)}</p>
      ${liveStatusPill}

      <article class="prose-card prose">
        ${g.bodyHtml}
      </article>

      <div style="margin-top:48px;">
        <h2 class="h2">${isAr ? 'أسئلة شائعة' : 'Common Questions'}</h2>
        ${renderFaq(g.faqs)}
      </div>

      ${others.length ? `
        <div class="peer-strip">
          <span style="font-size:0.8125rem;font-weight:600;color:var(--muted);">${isAr ? 'أدلة أخرى من سيال' : 'More guides from Sayal'}</span>
          <div class="guide-next-list">
            ${others.map((o) => `
              <a href="${guidesHref}${o.slug}/" class="guide-next-link">
                <span>${esc(o[lang].h1)}</span>
                <span aria-hidden="true">${isAr ? '←' : '→'}</span>
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'Article',
      headline: g.h1,
      description: g.metaDesc,
      inLanguage: lang,
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      author: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      mainEntityOfPage: `${SITE.origin}${path}`
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${homeHref}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'الأدلة' : 'Guides', item: `${SITE.origin}${guidesHref}` },
        { '@type': 'ListItem', position: 3, name: g.h1, item: `${SITE.origin}${path}` }
      ]
    },
    {
      '@type': 'FAQPage',
      mainEntity: g.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]);

  return renderLayout({
    lang,
    path,
    enPath,
    arPath,
    title: g.metaTitle,
    description: g.metaDesc,
    activeNav: guidesHref,
    jsonLd,
    content
  });
}

/* ============================================================================
   8. REBUILT SUPPORT PAGE (/help-support/ & /ar/help-support/)
      NO DELETE ACCOUNT BUTTON · NO VISIBLE BREADCRUMBS · ELEVATED FORM
   ============================================================================ */
export function renderSupportPage(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.support[lang];
  const h = HOME[lang];
  const path = isAr ? '/ar/help-support/' : '/help-support/';

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <span class="kicker">${esc(d.kicker)}</span>
      <h1 class="h1-page" style="margin-top:8px;">${esc(d.h1)}</h1>
      <p class="sub-page">${esc(d.sub)}</p>

      <div class="support-email-banner">
        <span>${esc(d.preferEmailPre)}</span>
        <a href="mailto:${SITE.email}" class="email-link">${SITE.email}</a>
      </div>

      <div class="contact-card" style="margin-top:24px;">
        <form id="contact-form" action="${SITE.formspree}" method="POST" class="form-grid" style="margin-top:0;" novalidate>
          <div class="honeypot" aria-hidden="true">
            <label for="website">Website</label>
            <input type="text" id="website" name="_gotcha" tabindex="-1" autocomplete="off" />
          </div>
          <div class="form-row-2">
            <div>
              <label for="name" class="field-label">${esc(h.formName)}</label>
              <input type="text" id="name" name="name" required placeholder="${esc(h.formNamePh)}" class="field-input" autocomplete="name" />
            </div>
            <div>
              <label for="email" class="field-label">${esc(h.formEmail)}</label>
              <input type="email" id="email" name="email" required placeholder="${esc(h.formEmailPh)}" class="field-input" autocomplete="email" />
            </div>
          </div>
          <div>
            <label for="subject" class="field-label">${esc(d.subjectLabel)}</label>
            <select id="subject" name="subject" class="field-input field-select">
              ${d.subjects.map((opt) => `<option value="${esc(opt)}">${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label for="message" class="field-label">${esc(h.formMsg)}</label>
            <textarea id="message" name="message" rows="4" required placeholder="${esc(h.formMsgPh)}" class="field-input"></textarea>
          </div>
          <div class="form-actions-row">
            <button type="submit" class="btn btn-dark">${esc(h.formSend)}</button>
            <p class="direct-email-line">
              ${esc(h.contactDirectPre)}
              <a href="mailto:${SITE.email}" class="email-link">${SITE.email}</a>
            </p>
          </div>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>

      <div style="margin-top:48px;">
        <h2 class="h2">${isAr ? 'أسئلة شائعة' : 'Common Questions'}</h2>
        ${renderFaq(d.faqs)}
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: d.metaTitle, description: d.metaDesc, inLanguage: lang },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: d.h1, item: `${SITE.origin}${path}` }
      ]
    },
    {
      '@type': 'FAQPage',
      mainEntity: d.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]);

  return renderLayout({
    lang,
    path,
    enPath: '/help-support/',
    arPath: '/ar/help-support/',
    title: d.metaTitle,
    description: d.metaDesc,
    activeNav: path,
    jsonLd,
    content
  });
}

/* ============================================================================
   9. VERBATIM LOCKED LEGAL PAGES (/privacy/, /terms/, /delete-account/)
      100% UNCHANGED BODY WORDING inside clean max-width: 720px container
   ============================================================================ */
export function renderLegalPage({ path, title, description, eyebrow, heading, updated, toc, bodyHtml }) {
  const content = `
  <section class="section-tight">
    <div class="container-read">
      <span class="kicker">${esc(eyebrow)}</span>
      <h1 class="h1-page" style="margin-top:8px;">${esc(heading)}</h1>
      <p style="margin:8px 0 0;font-size:0.875rem;color:var(--muted);">${esc(updated)}</p>

      <nav class="toc-inline" aria-label="On this page">
        ${toc.map((item) => `<a href="#${item.id}">${esc(item.label)}</a>`).join('')}
      </nav>

      <article class="prose-card prose legal-body">
${bodyHtml}
      </article>
    </div>
  </section>`;

  const jsonLd = baseJsonLd('en', [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: title, description, inLanguage: 'en' }
  ]);
  return renderLayout({ lang: 'en', path, title, description, jsonLd, content });
}

export function renderDeleteAccountPage({ path, title, description, updated, intro, bodyHtml }) {
  const content = `
  <section class="section-tight">
    <div class="container-read">
      <span class="kicker">Account</span>
      <h1 class="h1-page" style="margin-top:8px;">Delete your Sayal account</h1>
      <p style="margin:8px 0 0;font-size:0.875rem;color:var(--muted);">${esc(updated)}</p>

      <div class="prose-card">
        <div class="delete-intro">
          <div>
            <p style="margin:0;font-weight:700;font-size:1rem;color:var(--ink);">${esc(intro.heading)}</p>
            <p style="margin:4px 0 0;font-size:0.9375rem;color:var(--muted);line-height:1.6;">${esc(intro.body)}</p>
          </div>
        </div>
        <div class="prose legal-body">
${bodyHtml}
        </div>
        <div class="btn-row" style="margin-top:28px;padding-top:24px;border-top:1px solid var(--border);">
          <a href="mailto:${SITE.email}?subject=Delete%20my%20Sayal%20account" class="btn btn-dark">Email a deletion request</a>
          <a href="/" class="btn btn-outline">Back to Sayal</a>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd('en', [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: title, description, inLanguage: 'en' }
  ]);
  return renderLayout({ lang: 'en', path, title, description, jsonLd, content });
}
