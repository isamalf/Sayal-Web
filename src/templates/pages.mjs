import { SITE, UI } from '../data/site.mjs';
import { HOME, PAGES } from '../data/home.mjs';
import { STOCKS } from '../data/stocks.mjs';
import { STOCK_INSIGHTS } from '../data/stock-insights.mjs';
import { MARKET_HOURS_PAGE } from '../data/market-hours.mjs';
import { esc, storePills, renderFaq, baseJsonLd, renderLayout } from './layout.mjs';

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

function initialCandlesSvg(seed) {
  const count = 14;
  let price = 36 - (seed % 4) * 3.5;
  let out = '';
  for (let i = 0; i < count; i++) {
    const trend = Math.sin((i + 1) * 0.72 + seed * 1.9) * 8.5 + Math.cos((i + 2) * 1.35 + seed) * 5.2;
    const open = price;
    const close = Math.max(8, Math.min(44, open - trend * 0.78));
    const high = Math.max(3, Math.min(open, close) - (2.4 + Math.abs(Math.sin(i * 2.1 + seed)) * 4.2));
    const low = Math.min(49, Math.max(open, close) + (2.4 + Math.abs(Math.cos(i * 1.9 + seed)) * 4.2));
    const up = close <= open;
    const color = up ? '#22C55E' : '#EF4444';
    const cx = 8 + i * 15.5;
    const top = Math.min(open, close);
    const bodyH = Math.max(3.6, Math.abs(close - open));
    out += `<line class="cw" x1="${cx.toFixed(1)}" y1="${high.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${low.toFixed(1)}" stroke="${color}" stroke-opacity="0.82" stroke-width="1.35" stroke-linecap="round"/>`;
    out += `<rect class="cb" x="${(cx - 4.4).toFixed(1)}" y="${top.toFixed(1)}" width="8.8" height="${bodyH.toFixed(1)}" rx="1.4" fill="${color}"/>`;
    price = close;
  }
  const tipColor = price <= 26 ? '#22C55E' : '#EF4444';
  out += `<circle class="candle-ring" cx="209.5" cy="${price.toFixed(1)}" r="6" fill="${tipColor}" fill-opacity="0.26"/>`;
  out += `<circle class="candle-dot" cx="209.5" cy="${price.toFixed(1)}" r="2.6" fill="${tipColor}"/>`;
  return out;
}

function renderMarqueeCards(lang, stocksBase, actionLabel, isClone = false) {
  const isAr = lang === 'ar';
  const liveLabel = isAr ? 'مباشر' : 'Live';
  return STOCKS.map((st, idx) => {
    const info = st[lang];
    const badge = stockCardBadge(st, lang);
    const isShariah = st.ticker === 'SPUS' || st.ticker === 'HLAL';
    return `<a href="${stocksBase}${st.slug}/" class="marquee-card"${isClone ? ' tabindex="-1"' : ''}>
      <div class="marquee-card-head">
        <span class="marquee-ticker">${st.ticker}</span>
        <span class="marquee-badge${isShariah ? ' marquee-badge-halal' : ''}">${esc(badge)}</span>
      </div>
      <div class="marquee-company">${esc(info.shortName)}</div>
      <div class="marquee-candles" aria-hidden="true">
        <svg viewBox="0 0 220 52" fill="none" data-live-candles="${st.ticker}" data-seed="${idx + 1}">
          ${initialCandlesSvg(idx + 1)}
        </svg>
      </div>
      <div class="marquee-foot">
        <span class="marquee-action">${esc(actionLabel)}</span>
        <span class="marquee-live"><span class="marquee-live-dot" aria-hidden="true"></span>${liveLabel}</span>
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
  const phoneSlides = isAr
    ? [
        { src: '/assets/screen-v12-home-ar.webp', alt: 'محفظة سيال التدريبية بالريال القطري مع شعارات الشركات الحقيقية' },
        { src: '/assets/screen-v12-buy-ar.webp', alt: 'شراء الأسهم الأمريكية بالريال القطري داخل سيال' },
        { src: '/assets/screen-v12-ai-ar.webp', alt: 'ملخص سيال الذكي لسهم NVDA بالريال القطري' },
        { src: '/assets/screen-v12-halal-ar.webp', alt: 'فحص الأسهم الحلال وفق معيار أيوفي 21 داخل سيال' },
        { src: '/assets/screen-v12-health-ar.webp', alt: 'درجة صحة وتنويع المحفظة داخل سيال' }
      ]
    : [
        { src: '/assets/screen-v12-home-en.webp', alt: 'Sayal Practice Portfolio in QAR with live holdings and market status' },
        { src: '/assets/screen-v12-search-en.webp', alt: 'Browse 5,000+ US stocks and ETFs with live QAR pricing and company logos' },
        { src: '/assets/screen-v12-chart-en.webp', alt: 'Netflix live candlestick stock chart priced in QAR inside Sayal' },
        { src: '/assets/screen-v12-ai-en.webp', alt: 'Sayal AI Brief for NVDA with margins and QAR context' },
        { src: '/assets/screen-v12-halal-en.webp', alt: 'AAOIFI Standard 21 Halal stock screening card inside Sayal' }
      ];

  const content = `
  <!-- 1. Editorial Hero + 3D Titanium iPhone 16 Pro Showcase -->
  <section class="hero">
    <div class="container">
      <h1 class="h1-hero">
        <span class="h1-line">${esc(d.h1Lead)}</span>
        <span class="h1-line h1-accent">${esc(d.h1Accent)}</span>
      </h1>
      <p class="hero-slogan">${esc(d.slogan)}</p>
      <p class="sub-hero">${esc(d.subtitle)}</p>
      <div class="hero-actions">${storePills(lang, 'light', true)}</div>

      <div class="hero-stage">
        <div class="phone-float-3d">
          <div class="iphone-3d-body" role="img" aria-label="${isAr ? 'شاشة تطبيق سيال للأسهم الأمريكية بالريال القطري على آيفون' : 'Sayal mobile app OLED dark-mode screens in QAR on iPhone 16 Pro'}">
            <div class="iphone-depth iphone-depth-1" aria-hidden="true"></div>
            <div class="iphone-depth iphone-depth-2" aria-hidden="true"></div>
            <div class="iphone-depth iphone-depth-3" aria-hidden="true"></div>
            <div class="iphone-depth iphone-depth-4" aria-hidden="true"></div>
            <div class="iphone-depth iphone-depth-5" aria-hidden="true"></div>
            <div class="iphone-depth iphone-depth-6" aria-hidden="true"></div>
            <div class="iphone-depth iphone-depth-back" aria-hidden="true"></div>
            <div class="iphone-face">
              <div class="iphone-screen">
                ${phoneSlides.map((s, idx) => `<img class="phone-slide phone-slide-${idx + 1}" src="${s.src}" alt="${esc(s.alt)}" width="804" height="1748"${idx === 0 ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'} />`).join('\n                ')}
                <div class="iphone-sheen" aria-hidden="true"></div>
              </div>
              <img class="iphone-hardware-frame" src="/assets/iphone-16-pro-frame.webp" alt="" width="872" height="1807" fetchpriority="high" />
            </div>
          </div>
        </div>
        <div class="phone-floor-shadow" aria-hidden="true"></div>
      </div>
    </div>
  </section>

  <!-- 2. Pure Obsidian Multi-Currency Markets + Seamless Auto-Rolling Carousel -->
  <section id="markets" class="section obsidian-band">
    <div class="container">
      <div class="obsidian-head">
        <div class="obsidian-head-copy">
          <h2 class="h2">${esc(d.marketsTitle)}</h2>
          <p class="obsidian-sub">${esc(d.marketsSub)}</p>
          <div class="currency-pills" aria-label="${isAr ? 'العملات المدعومة' : 'Supported currencies'}">
            ${currencies.map((c, idx) => `<span class="currency-pill${idx === 0 ? ' currency-pill-primary' : ''}">${c}</span>`).join('')}
          </div>
          <div class="obsidian-hours-bar">
            <span class="obsidian-hours-status tabular" data-doha-status>
              <span class="status-dot" data-dot aria-hidden="true"></span>
              <span data-label>${isAr ? 'السوق الأمريكي بتوقيت الدوحة' : 'US Market Hours (Doha AST)'}</span>
            </span>
            <a href="${isAr ? '/ar/us-market-hours/' : '/us-market-hours/'}" class="obsidian-hours-link">${isAr ? 'أوقات الافتتاح في قطر والخليج ←' : 'Qatar &amp; GCC opening hours →'}</a>
          </div>
        </div>
        <a href="${marketsHref}" class="obsidian-link-shine">
          <span>${esc(d.marketsAll)}</span>
        </a>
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

  <!-- 3. Three-Step Arc: 01 Risk nothing · 02 Learn everything · 03 Then own it -->
  <section class="section steps-section" aria-labelledby="steps-heading">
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

  <!-- 4. Editorial Manifesto — "Why we built Sayal" -->
  <section class="section manifesto-section" aria-labelledby="manifesto-heading">
    <div class="container">
      <div class="manifesto-inner">
        <span class="kicker" id="manifesto-heading">${esc(d.manifestoKicker)}</span>
        <p class="manifesto-statement">
          ${esc(d.manifestoStart)}<span class="manifesto-muted">${esc(d.manifestoMuted1)}</span>
        </p>
        <p class="manifesto-body">${esc(d.manifestoBody)}</p>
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

      <!-- Compact High-Intent US Market Opening Hours Card for Qatar & GCC (SEO & AI Search) -->
      <section class="hours-card" aria-labelledby="gcc-hours-heading">
        <div class="hours-card-head">
          <div>
            <h2 id="gcc-hours-heading" class="h3">${esc(d.hoursTitle)}</h2>
            <p class="hours-card-sub">${esc(d.hoursSub)}</p>
          </div>
          <span class="hours-countdown tabular" data-doha-countdown></span>
        </div>
        <div class="hours-table" role="table">
          <div class="hours-row hours-row-head" role="row">
            <span role="columnheader">${isAr ? 'المنطقة' : 'Region'}</span>
            <span role="columnheader">${isAr ? 'الصيف الأمريكي (مارس – نوفمبر)' : 'US Summer (Mar – Nov, EDT)'}</span>
            <span role="columnheader">${isAr ? 'الشتاء الأمريكي (نوفمبر – مارس)' : 'US Winter (Nov – Mar, EST)'}</span>
          </div>
          ${d.hoursRows.map((row) => `
            <div class="hours-row" role="row">
              <span class="hours-region" role="cell">${esc(row.region)}</span>
              <span class="tabular" role="cell">${esc(row.summer)}</span>
              <span class="tabular" role="cell">${esc(row.winter)}</span>
            </div>
          `).join('')}
        </div>
        <div class="hours-card-foot">
          <a href="${isAr ? '/ar/us-market-hours/' : '/us-market-hours/'}" class="email-link">${esc(d.hoursGuideLabel)}</a>
        </div>
      </section>

      <div style="margin-top:44px;max-width:720px;">
        <h2 class="h2">${isAr ? 'أسئلة شائعة حول أوقات السوق الأمريكي' : 'US Market Timing FAQ'}</h2>
        ${renderFaq(d.faqs)}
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
  const insight = STOCK_INSIGHTS[stock.ticker];
  const insightLang = insight ? insight[lang] : null;
  const allFaqs = insightLang && insightLang.extraFaq ? [...info.faqs, insightLang.extraFaq] : info.faqs;
  const path = `${isAr ? '/ar/stocks/' : '/stocks/'}${stock.slug}/`;
  const enPath = `/stocks/${stock.slug}/`;
  const arPath = `/ar/stocks/${stock.slug}/`;
  const homeHref = isAr ? '/ar/' : '/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const guidesHref = isAr ? '/ar/blogs/' : '/blogs/';
  const peers = STOCKS.filter((s) => s.ticker !== stock.ticker).slice(0, 5);

  const teaserCopy = isAr
    ? `تابع ${stock.ticker} بالريال القطري وعملات الخليج، واحصل على ملخص سيال الذكي الحي، وافحص التوافق مع معيار أيوفي 21 داخل تطبيق سيال (3 فحوصات مجانية شهرياً).`
    : `See ${stock.ticker} priced in QAR and regional GCC currencies, get Sayal AI's live brief, and check AAOIFI Standard 21 Halal status inside Sayal (3 free checks/month).`;

  const specs = isAr
    ? [
        { k: 'البورصة والرمز', v: `${stock.exchange}: ${stock.ticker}` },
        { k: 'النوع والقطاع', v: `${stock.assetType === 'etf' ? 'صندوق مؤشر أمريكي' : 'سهم أمريكي'} · ${info.sector}` },
        { k: 'العملات المدعومة في سيال', v: '3.64 ر.ق/دولار · KWD · JOD · OMR · BHD · USD' },
        { k: 'أوقات التداول (توقيت الدوحة)', v: '4:30 م – 11:00 م صيفاً · 5:30 م – 12:00 ص شتاءً' },
        { k: 'معيار الفحص الشرعي', v: 'معيار أيوفي 21 (مباشر داخل سيال)' },
        { k: 'وضع التدريب الافتراضي', v: '100,000 ر.ق رصيد افتراضي مجاني' }
      ]
    : [
        { k: 'Exchange & Ticker', v: `${stock.exchange}: ${stock.ticker}` },
        { k: 'Asset Type & Sector', v: `${stock.assetType === 'etf' ? 'US ETF' : 'US Equity'} · ${info.sector}` },
        { k: 'Local Currencies in Sayal', v: '3.64 QAR/USD · KWD · JOD · OMR · BHD · USD' },
        { k: 'Doha Trading Hours (AST)', v: '4:30 PM – 11:00 PM EDT · 5:30 PM – 12:00 AM EST' },
        { k: 'Shariah Screening', v: 'AAOIFI Standard 21 (Live in Sayal)' },
        { k: 'Practice Mode', v: '100,000 QAR risk-free virtual funds' }
      ];

  const compareRows = isAr
    ? [
        { label: 'العرض بالعملة المحلية', sayal: 'ريال قطري (3.64) + عملات الخليج', other: 'دولار أمريكي فقط غالباً' },
        { label: 'ملخصات ذكية بالعربية والإنجليزية', sayal: 'مدمجة (3 مجانية شهرياً)', other: 'غير متوفرة بالعربية' },
        { label: 'فحص أيوفي 21 الشرعي', sayal: 'مدمج (3 فحوصات مجانية شهرياً)', other: 'يتطلب أدوات خارجية' },
        { label: 'التدريب قبل المخاطرة', sayal: '100,000 ر.ق افتراضي ثم ربط الوسيط', other: 'إيداع حقيقي مباشر' }
      ]
    : [
        { label: 'Local currency view', sayal: 'Native QAR (3.64) & GCC currencies', other: 'USD-only pricing' },
        { label: 'Bilingual AI company briefs', sayal: 'Built-in EN & AR (3 free/mo)', other: 'English filings only' },
        { label: 'AAOIFI Standard 21 Halal check', sayal: 'Built-in (3 free checks/mo)', other: 'Requires third-party tools' },
        { label: 'Practice before linking broker', sayal: '100,000 QAR Practice Mode', other: 'Cash deposit upfront' }
      ];

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <a href="${marketsHref}" class="back-link">${isAr ? '← جميع الأسواق' : '← All Markets'}</a>

      <span class="kicker" style="display:block;margin-top:16px;">${stock.exchange}: ${stock.ticker} · ${esc(info.sector)}</span>
      <h1 class="h1-page" style="margin-top:8px;">${esc(info.h1)}</h1>

      <!-- 1. Answer-First 2-Sentence GEO Fact Block -->
      <div class="fact-block">
        <p>${esc(info.factBlock)}</p>
      </div>

      <!-- 2. ONE Clean Minimalist Live TradingView Chart (Lazy-Loaded via IntersectionObserver) -->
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

      <!-- 3. Structured Key Facts Grid (High-Signal Scannable Specs for Search & AI) -->
      <div class="spec-grid" aria-label="${isAr ? `بيانات ${stock.ticker} الأساسية` : `${stock.ticker} key facts`}">
        ${specs.map((s) => `
          <div class="spec-cell">
            <span class="spec-k">${esc(s.k)}</span>
            <span class="spec-v">${esc(s.v)}</span>
          </div>
        `).join('')}
      </div>

      <!-- 4. Unique Bilingual Research Overview & Qatar/GCC Context -->
      ${insightLang ? `
      <article class="insight-card">
        <div class="insight-block">
          <h2 class="h3">${isAr ? `ما يحرّك ${stock.ticker} (${info.shortName})` : `What drives ${stock.ticker} (${info.shortName})`}</h2>
          <p>${esc(insightLang.drivers)}</p>
        </div>
        <div class="insight-block insight-block-sep">
          <h2 class="h3">${isAr ? `سياق المستثمر في قطر والخليج` : `Qatar &amp; GCC investor context`}</h2>
          <p>${esc(insightLang.gccContext)}</p>
          <p class="insight-links">
            <a href="${isAr ? '/ar/us-market-hours/' : '/us-market-hours/'}">${isAr ? 'جدول ساعات السوق الأمريكي والعطلات بتوقيت قطر ←' : 'Live US market hours, holidays &amp; 24h schedule →'}</a>
            <a href="${guidesHref}aaoifi-halal-stocks/">${isAr ? 'كيف يعمل فحص معيار أيوفي 21 ←' : 'How AAOIFI Standard 21 screening works →'}</a>
          </p>
        </div>
      </article>
      ` : ''}

      <!-- 5. Clean Factual Comparison Strip (Sayal vs USD-only Apps) -->
      <div class="compare-card">
        <h2 class="h3">${isAr ? `متابعة ${stock.ticker} في سيال مقابل المنصات التقليدية بالدولار` : `Following ${stock.ticker} in Sayal vs. USD-only apps`}</h2>
        <div class="compare-table" role="table">
          <div class="compare-row compare-head" role="row">
            <span role="columnheader">${isAr ? 'الميزة' : 'Capability'}</span>
            <span role="columnheader">${isAr ? 'سيال (Sayal)' : 'Sayal'}</span>
            <span role="columnheader">${isAr ? 'منصات بالدولار فقط' : 'Generic USD apps'}</span>
          </div>
          ${compareRows.map((r) => `
            <div class="compare-row" role="row">
              <span class="compare-label" role="cell">${esc(r.label)}</span>
              <span class="compare-sayal" role="cell">${esc(r.sayal)}</span>
              <span class="compare-other" role="cell">${esc(r.other)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 6. Quiet Obsidian App Teaser Card -->
      <div class="teaser-card">
        <h2 class="h2" style="color:#FFFFFF;font-size:clamp(1.25rem,2.4vw,1.625rem);">${isAr ? `افتح ${stock.ticker} في سيال` : `Track ${stock.ticker} in Sayal`}</h2>
        <p>${esc(teaserCopy)}</p>
        <div style="margin-top:20px;">${storePills(lang, 'dark', false)}</div>
      </div>

      <!-- 7. 5 Concise Collapsed FAQs -->
      <div style="margin-top:48px;">
        <h2 class="h2">${isAr ? `أسئلة شائعة حول ${stock.ticker}` : `${stock.ticker} FAQ`}</h2>
        ${renderFaq(allFaqs)}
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

  const aboutEntity = insight
    ? {
        '@type': insight.entityType,
        name: insight.legalName,
        tickerSymbol: `${stock.exchange}:${stock.ticker}`
      }
    : undefined;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'WebPage',
      '@id': `${SITE.origin}${path}#webpage`,
      url: `${SITE.origin}${path}`,
      name: info.metaTitle,
      description: info.metaDesc,
      inLanguage: lang,
      dateModified: SITE.lastMod,
      ...(aboutEntity ? { about: aboutEntity } : {})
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
      mainEntity: allFaqs.map((f) => ({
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
    pageTicker: stock.ticker,
    content
  });
}

/* ============================================================================
   5B. DEDICATED US MARKET HOURS PAGE (/us-market-hours/ & /ar/us-market-hours/)
       NOT IN HEADER NAV · BUILT FOR GOOGLE & AI SEARCH DOMINANCE
   ============================================================================ */
export function renderMarketHoursPage(lang) {
  const isAr = lang === 'ar';
  const d = MARKET_HOURS_PAGE[lang];
  const path = isAr ? '/ar/us-market-hours/' : '/us-market-hours/';
  const homeHref = isAr ? '/ar/' : '/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <a href="${marketsHref}" class="back-link">${isAr ? '← جميع الأسواق' : '← All Markets'}</a>

      <span class="kicker" style="display:block;margin-top:16px;">${esc(d.kicker)}</span>
      <h1 class="h1-page" style="margin-top:8px;">${esc(d.h1)}</h1>
      <p class="sub-page">${esc(d.sub)}</p>

      <!-- 1. Live Institutional Status & Clocks Card (Obsidian) -->
      <div class="mh-live-card" id="market-hours-live">
        <div class="mh-live-top">
          <div class="mh-status-row">
            <span class="status-dot" data-mh-dot aria-hidden="true"></span>
            <strong class="mh-status-title" data-mh-title>${isAr ? 'جارٍ التحقق من حالة السوق...' : 'Checking live NYSE & NASDAQ status...'}</strong>
          </div>
          <span class="mh-countdown-pill tabular" data-mh-countdown></span>
        </div>
        <p class="mh-status-sub" data-mh-sub>${isAr ? 'يحتسب عطلة نهاية الأسبوع، العطلات الأمريكية الرسمية، وجلسات التداول الممتدة تلقائياً.' : 'Automatically accounts for weekends, all 10 official US market holidays, early closes, and extended sessions.'}</p>

        <div class="mh-clocks-grid">
          <div class="mh-clock-box">
            <span class="mh-clock-lbl">${esc(d.dohaClockLabel)}</span>
            <strong class="mh-clock-val tabular" data-mh-doha>--:--</strong>
          </div>
          <div class="mh-clock-box">
            <span class="mh-clock-lbl">${esc(d.nyClockLabel)}</span>
            <strong class="mh-clock-val tabular" dir="ltr" data-mh-ny>--:--</strong>
          </div>
        </div>
        <p class="mh-dst-note" data-mh-dst></p>
      </div>

      <!-- 2. All 4 US Trading Sessions (Pre-Market, Regular, After-Hours, Overnight 24h) -->
      <div style="margin-top:44px;">
        <h2 class="h2">${esc(d.sessionsTitle)}</h2>
        <p class="sub-page" style="font-size:0.95rem;">${esc(d.sessionsSub)}</p>

        <div class="mh-sessions-list">
          ${d.sessions.map((s) => `
            <article class="mh-session-card">
              <div class="mh-session-head">
                <h3 class="h3">${esc(s.name)}</h3>
                <span class="type-tag">${esc(s.badge)}</span>
              </div>
              <div class="mh-session-times">
                <div>
                  <span class="mh-t-lbl">${isAr ? 'قطر، السعودية، الكويت، البحرين، الأردن (UTC+3)' : 'Qatar, KSA, Kuwait, Bahrain & Jordan (UTC+3)'}</span>
                  <span class="mh-t-val tabular">${isAr ? 'صيفاً' : 'Summer'}: <strong>${esc(s.utc3Summer)}</strong> · ${isAr ? 'شتاءً' : 'Winter'}: <strong>${esc(s.utc3Winter)}</strong></span>
                </div>
                <div>
                  <span class="mh-t-lbl">${isAr ? 'الإمارات وعُمان (UTC+4)' : 'UAE & Oman (UTC+4)'}</span>
                  <span class="mh-t-val tabular">${isAr ? 'صيفاً' : 'Summer'}: <strong>${esc(s.utc4Summer)}</strong> · ${isAr ? 'شتاءً' : 'Winter'}: <strong>${esc(s.utc4Winter)}</strong></span>
                </div>
                <div>
                  <span class="mh-t-lbl">${isAr ? 'نيويورك (ET)' : 'New York (ET)'}</span>
                  <span class="mh-t-val tabular">${esc(s.ny)}</span>
                </div>
              </div>
              <p class="mh-session-note">${esc(s.note)}</p>
            </article>
          `).join('')}
        </div>
      </div>

      <!-- 3. Clear 24-Hour / Overnight US Trading Explainer -->
      <article class="insight-card" style="margin-top:32px;">
        <h2 class="h3">${esc(d.overnightTitle)}</h2>
        <p style="margin:10px 0 0;font-size:0.95rem;line-height:1.72;color:var(--muted);">${esc(d.overnightBody)}</p>
      </article>

      <!-- 4. Official 2027 NYSE & NASDAQ Holiday Calendar -->
      <div style="margin-top:44px;">
        <h2 class="h2">${esc(d.holidaysTitle)}</h2>
        <p class="sub-page" style="font-size:0.95rem;">${esc(d.holidaysSub)}</p>
        <div class="mh-holidays-card">
          ${d.holidays.map((h) => `
            <div class="mh-holiday-row">
              <span class="mh-hol-date tabular">${esc(h.date)}</span>
              <span class="mh-hol-name">${esc(h.name)}</span>
              <span class="mh-hol-status">${esc(h.status)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 5. Quiet Obsidian Sayal App CTA -->
      <div class="teaser-card" style="margin-top:36px;">
        <h2 class="h2" style="color:#FFFFFF;font-size:clamp(1.25rem,2.4vw,1.625rem);">${esc(d.ctaTitle)}</h2>
        <p>${esc(d.ctaSub)}</p>
        <div style="margin-top:20px;">${storePills(lang, 'dark', false)}</div>
      </div>

      <!-- 6. 6 High-Intent Market Timing FAQs -->
      <div style="margin-top:48px;">
        <h2 class="h2">${isAr ? 'أسئلة شائعة حول أوقات السوق الأمريكي' : 'US Market Hours FAQ'}</h2>
        ${renderFaq(d.faqs)}
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'WebPage',
      '@id': `${SITE.origin}${path}#webpage`,
      url: `${SITE.origin}${path}`,
      name: d.metaTitle,
      description: d.metaDesc,
      inLanguage: lang,
      dateModified: SITE.lastMod
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${homeHref}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${marketsHref}` },
        { '@type': 'ListItem', position: 3, name: d.h1, item: `${SITE.origin}${path}` }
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
    enPath: '/us-market-hours/',
    arPath: '/ar/us-market-hours/',
    title: d.metaTitle,
    description: d.metaDesc,
    jsonLd,
    showStickyPill: true,
    content
  });
}

/* ============================================================================
   6. SAYAL BLOGS HUB (/blogs/ & /ar/blogs/) — GUIDES, RESEARCH, BRIEFS & NEWS
   ============================================================================ */
export function renderGuidesHub(lang, allGuides) {
  const isAr = lang === 'ar';
  const d = PAGES.guidesHub[lang];
  const path = isAr ? '/ar/blogs/' : '/blogs/';
  const base = isAr ? '/ar/blogs/' : '/blogs/';

  const content = `
  <section class="section-tight">
    <div class="container">
      <div class="guides-hub-head">
        <span class="kicker">${esc(d.kicker)}</span>
        <h1 class="h1-page" style="margin-top:8px;">${esc(d.h1)}</h1>
        <p class="sub-page">${esc(d.sub)}</p>
      </div>

      <div class="blog-filter-bar" role="group" aria-label="${isAr ? 'تصفية المقالات' : 'Filter blog posts'}">
        ${d.topics.map((tp, idx) => `<button type="button" class="filter-btn${idx === 0 ? ' active' : ''}" data-blog-filter="${esc(tp.key)}">${esc(tp.label)}</button>`).join('')}
      </div>

      <div class="guides-grid">
        ${allGuides.map((guide) => {
          const g = guide[lang];
          const readTime = isAr ? guide.readTimeAr : guide.readTimeEn;
          const dateDisp = isAr ? guide.dateDisplayAr : guide.dateDisplayEn;
          return `<a href="${base}${guide.slug}/" class="guide-card" data-blog-card data-topic="${esc(guide.topic)}">
            <div>
              <div class="guide-card-meta">
                <span class="guide-cat">${esc(g.category)}</span>
                <span class="guide-time tabular">${esc(dateDisp)} · ${esc(readTime)}</span>
              </div>
              <h2 class="guide-card-title">${esc(g.h1)}</h2>
              <p class="guide-card-lead">${esc(g.lead)}</p>
            </div>
            <div class="blog-card-foot">
              <span class="blog-card-author">${esc(g.author)}</span>
              <span class="guide-card-cta">${esc(d.readLabel)}</span>
            </div>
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
        { '@type': 'ListItem', position: 2, name: isAr ? 'المدونة' : 'Blogs', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang,
    path,
    enPath: '/blogs/',
    arPath: '/ar/blogs/',
    title: d.metaTitle,
    description: d.metaDesc,
    activeNav: path,
    jsonLd,
    content
  });
}

/* ============================================================================
   7. EDITORIAL BLOG ARTICLE PAGE (/blogs/[slug]/ & /ar/blogs/[slug]/)
   ============================================================================ */
export function renderGuidePage(guide, lang, allGuides) {
  const isAr = lang === 'ar';
  const g = guide[lang];
  const hubMeta = PAGES.guidesHub[lang];
  const enPath = `/blogs/${guide.slug}/`;
  const arPath = `/ar/blogs/${guide.slug}/`;
  const path = isAr ? arPath : enPath;
  const homeHref = isAr ? '/ar/' : '/';
  const blogsHref = isAr ? '/ar/blogs/' : '/blogs/';
  const others = allGuides.filter((x) => x.slug !== guide.slug);
  const readTime = isAr ? guide.readTimeAr : guide.readTimeEn;
  const dateDisp = isAr ? guide.dateDisplayAr : guide.dateDisplayEn;

  const liveStatusPill = guide.hasLiveStatus
    ? `<div class="market-status-pill tabular" data-doha-status>
        <span class="status-dot" data-dot aria-hidden="true"></span>
        <span data-label>${isAr ? 'حالة السوق الأمريكي بتوقيت الدوحة' : 'US Market Status (Doha AST)'}</span>
      </div>`
    : '';

  const takeawaysHtml = Array.isArray(g.takeaways) && g.takeaways.length
    ? `<aside class="blog-takeaways" aria-label="${isAr ? 'أبرز النقاط' : 'Key takeaways'}">
        <span class="blog-takeaways-kicker">${isAr ? 'أبرز النقاط' : 'Key takeaways'}</span>
        <ul>
          ${g.takeaways.map((pt) => `<li>${esc(pt)}</li>`).join('')}
        </ul>
      </aside>`
    : '';

  const content = `
  <div class="reading-progress" id="reading-progress" aria-hidden="true"></div>
  <article class="section-tight blog-article">
    <div class="container-read">
      <header class="blog-masthead">
        <a href="${blogsHref}" class="back-link">${esc(hubMeta.backLabel)}</a>

        <div class="blog-meta-pills">
          <span class="guide-cat">${esc(g.category)}</span>
          <span class="guide-time tabular">${esc(readTime)}</span>
        </div>

        <h1 class="blog-h1">${esc(g.h1)}</h1>
        <p class="blog-lead">${esc(g.lead)}</p>

        <div class="blog-byline">
          <div class="blog-author-block">
            <span class="blog-avatar" aria-hidden="true"><img src="${SITE.logoPath}" alt="" width="28" height="28" /></span>
            <div>
              <strong class="blog-author-name">${esc(g.author)}</strong>
              <span class="blog-author-meta tabular">${isAr ? 'الدوحة، قطر' : 'Doha, Qatar'} · <time datetime="${esc(guide.datePublished)}">${esc(dateDisp)}</time></span>
            </div>
          </div>
          <button type="button" class="blog-share-btn" data-copy-url="${SITE.origin}${path}" data-copied="${isAr ? 'تم نسخ الرابط' : 'Link copied'}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            <span>${isAr ? 'نسخ الرابط' : 'Share link'}</span>
          </button>
        </div>

        ${liveStatusPill}
      </header>

      ${takeawaysHtml}

      <div class="blog-prose prose">
        ${g.bodyHtml}
      </div>

      <div class="teaser-card" style="margin-top:44px;">
        <h2 class="h2" style="color:#FFFFFF;font-size:clamp(1.25rem,2.4vw,1.625rem);">${isAr ? 'طبّق ما قرأته في سيال بدون مخاطرة' : 'Put this into practice on Sayal'}</h2>
        <p>${isAr ? 'استكشف أكثر من 5,000 سهم وصندوق أمريكي برصيد 100,000 ر.ق افتراضي، مع ملخصات سيال الذكية وفحص أيوفي الشرعي.' : 'Explore 5,000+ US stocks and ETFs with 100,000 QAR in virtual practice funds, bilingual AI briefs, and AAOIFI Halal checks.'}</p>
        <div style="margin-top:20px;">${storePills(lang, 'dark', false)}</div>
      </div>

      <div style="margin-top:48px;">
        <h2 class="h2">${isAr ? 'أسئلة شائعة' : 'Frequently asked questions'}</h2>
        ${renderFaq(g.faqs)}
      </div>

      ${others.length ? `
        <div class="peer-strip">
          <span class="kicker">${isAr ? 'اقرأ أيضاً في مدونة سيال' : 'More from Sayal Blogs'}</span>
          <div class="blog-more-grid">
            ${others.map((o) => `
              <a href="${blogsHref}${o.slug}/" class="blog-more-card">
                <span class="guide-cat">${esc(o[lang].category)}</span>
                <strong class="blog-more-title">${esc(o[lang].h1)}</strong>
                <span class="blog-more-cta">${esc(hubMeta.readLabel)}</span>
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  </article>`;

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
        { '@type': 'ListItem', position: 2, name: isAr ? 'المدونة' : 'Blogs', item: `${SITE.origin}${blogsHref}` },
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
    activeNav: blogsHref,
    jsonLd,
    showStickyPill: true,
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

/* ============================================================================
   10. CUSTOM 404 PAGE (404.html)
   ============================================================================ */
export function render404Page() {
  const content = `
  <section class="section">
    <div class="container-read" style="text-align:center;">
      <span class="kicker">404</span>
      <h1 class="h1-page" style="margin-top:10px;">Page not found.</h1>
      <p class="sub-page" style="margin-inline:auto;">The page you requested may have moved or no longer exists. Explore US stocks in QAR, read Sayal Blogs, or head back home.</p>
      <div class="btn-row btn-row-center" style="margin-top:28px;">
        <a href="/" class="btn btn-dark">Back to Home</a>
        <a href="/markets/" class="btn btn-outline">Explore Markets</a>
        <a href="/blogs/" class="btn btn-outline">Sayal Blogs</a>
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang: 'en',
    path: '/404.html',
    title: 'Page Not Found | Sayal',
    description: 'The requested page on sayal.qa could not be found.',
    robotsMeta: 'noindex, nofollow',
    content
  });
}
