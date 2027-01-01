import { SITE, UI } from '../data/site.mjs';
import { HOME, PAGES } from '../data/home.mjs';
import { STOCKS } from '../data/stocks.mjs';
import { renderQrSvg } from '../lib/qr.mjs';
import { esc, storePills, renderFaq, baseJsonLd, renderLayout } from './layout.mjs';

function featureIcon(kind) {
  if (kind === 'practice') {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>';
  }
  if (kind === 'ai') {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  }
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
}

/* ============================================================================
   1. HOMEPAGE — 5-Section Minimalist Silicon Valley Layout
   ============================================================================ */
export function renderHome(lang) {
  const isAr = lang === 'ar';
  const d = HOME[lang];
  const t = UI[lang];
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const arrow = isAr ? '←' : '→';

  const content = `
  <!-- 1. Centered Hero + Single Dead-Upright Real Sayal Phone Frame -->
  <section class="hero">
    <div class="container">
      <h1 class="h1-hero">${esc(d.h1)}</h1>
      <p class="sub-hero">${esc(d.subtitle)}</p>
      <div class="hero-actions">${storePills(lang, 'light', true)}</div>

      <div class="hero-phone-wrap">
        <div class="phone-frame">
          <div class="phone-screen">
            <img src="/assets/screen-home.webp" alt="${isAr ? 'شاشة تطبيق سيال للأسهم الأمريكية بالريال القطري' : 'Sayal dark-mode portfolio screen in QAR'}" width="740" height="1604" fetchpriority="high" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. Three Minimal Feature Cards -->
  <section class="section-tight" aria-label="${isAr ? 'المزايا الرئيسية' : 'Key features'}">
    <div class="container">
      <div class="features-grid">
        ${d.features.map((f) => `
          <article class="feature-card">
            <div class="feature-icon">${featureIcon(f.icon)}</div>
            <h2 class="h3">${esc(f.title)}</h2>
            <p>${esc(f.desc)}</p>
          </article>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 3. Obsidian Minimalist Chart Showcase + 15 Flagship Stocks Strip -->
  <section id="markets" class="section obsidian-band">
    <div class="container">
      <div class="obsidian-head">
        <h2 class="h2">${esc(d.marketsTitle)}</h2>
        <a href="${marketsHref}" class="obsidian-link">${esc(d.marketsAll)}</a>
      </div>

      <div class="chart-card">
        <div class="chart-card-top">
          <div class="chart-meta-left">
            <span class="chart-title">${esc(d.chartTitle)}</span>
            <span class="chart-price tabular">${esc(d.chartPrice)}</span>
          </div>
          <span class="chart-badge tabular">${esc(d.chartBadge)}</span>
        </div>
        <div class="lwc-mount" data-lwc-preview aria-label="${isAr ? 'رسم بياني توضيحي بالريال القطري' : 'Illustrative emerald QAR chart preview'}"></div>
        <div class="chart-foot">
          <span>${isAr ? 'معاينة توضيحية لأغراض العرض فقط.' : 'Illustrative preview for display only.'}</span>
          <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">${isAr ? 'الرسم البياني عبر TradingView' : 'Chart by TradingView'}</a>
        </div>
      </div>

      <div class="stocks-strip">
        ${STOCKS.map((st) => `
          <a href="${stocksBase}${st.slug}/" class="stock-pill-dark">
            <span>
              <span class="stock-pill-ticker">${st.ticker}</span>
              <span class="stock-pill-name">${esc(st[lang].shortName)}</span>
            </span>
            <span class="stock-pill-arrow" aria-hidden="true">${arrow}</span>
          </a>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- 4. Quiet Collapsed 6-Item FAQ Accordion -->
  <section id="faq" class="section">
    <div class="container-read">
      <h2 class="h2">${esc(d.faqTitle)}</h2>
      ${renderFaq(d.faqs)}
    </div>
  </section>

  <!-- 5. Minimal Contact -->
  <section id="contact" class="section-tight" style="padding-top:0;">
    <div class="container-read">
      <div class="contact-card">
        <p class="slogan-line">${esc(t.slogan)}</p>
        <h2 class="h2">${esc(d.contactTitle)}</h2>
        <p class="sub-page" style="margin-top:8px;font-size:0.9375rem;">${esc(d.contactSub)}</p>

        <form id="contact-form" action="${SITE.formspree}" method="POST" class="form-grid" novalidate>
          <div class="honeypot" aria-hidden="true">
            <label for="website">Website</label>
            <input type="text" id="website" name="_gotcha" tabindex="-1" autocomplete="off" />
          </div>
          <div>
            <label for="name" class="field-label">${esc(d.formName)}</label>
            <input type="text" id="name" name="name" required placeholder="${esc(d.formNamePh)}" class="field-input" />
          </div>
          <div>
            <label for="email" class="field-label">${esc(d.formEmail)}</label>
            <input type="email" id="email" name="email" required placeholder="${esc(d.formEmailPh)}" class="field-input" />
          </div>
          <div>
            <label for="message" class="field-label">${esc(d.formMsg)}</label>
            <textarea id="message" name="message" rows="3" required placeholder="${esc(d.formMsgPh)}" class="field-input"></textarea>
          </div>
          <div>
            <button type="submit" class="btn btn-dark">${esc(d.formSend)}</button>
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
   2. DOWNLOAD PAGE (/download/ & /ar/download/)
   ============================================================================ */
export function renderDownload(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.download[lang];
  const t = UI[lang];
  const path = isAr ? '/ar/download/' : '/download/';
  const qrSvg = renderQrSvg(`${SITE.origin}/download/`, d.qrLabel);

  const content = `
  <section class="section">
    <div class="container-read">
      <div class="stage-card">
        <p class="slogan-line" style="color:var(--emerald-chart);">${esc(t.slogan)}</p>
        <h1 class="h1-page">${esc(d.h1)}</h1>
        <p class="sub-page">${esc(d.sub)}</p>
        <div style="margin-top:28px;">${storePills(lang, 'dark', true)}</div>
        <div class="qr-panel">
          ${qrSvg}
          <p class="qr-caption">${esc(d.qrLabel)}</p>
        </div>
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
   3. V6.6 REFERRAL INVITE PAGE (/invite/ & /ar/invite/ — noindex, follow)
   ============================================================================ */
export function renderInvite(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.invite[lang];
  const t = UI[lang];
  const path = isAr ? '/ar/invite/' : '/invite/';
  const qrSvg = renderQrSvg(`${SITE.origin}${path}`, d.qrLabel);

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

        <div style="margin-top:28px;display:flex;flex-direction:column;align-items:center;gap:14px;">
          <a id="open-sayal-invite" href="sayal://invite" class="btn btn-emerald" style="min-width:220px;">${esc(d.openBtn)}</a>
          ${storePills(lang, 'dark', true)}
        </div>

        <div class="qr-panel qr-panel-always">
          ${qrSvg}
          <p class="qr-caption">${esc(d.qrLabel)}</p>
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
    noindex: true,
    content
  });
}

/* ============================================================================
   4. MARKETS DIRECTORY (/markets/ & /ar/markets/)
   ============================================================================ */
export function renderMarkets(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.markets[lang];
  const path = isAr ? '/ar/markets/' : '/markets/';
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';

  const content = `
  <section class="section-tight">
    <div class="container">
      <nav class="breadcrumb" aria-label="${isAr ? 'مسار التنقل' : 'Breadcrumb'}">
        <a href="${isAr ? '/ar/' : '/'}">${isAr ? 'الرئيسية' : 'Home'}</a>
        <span aria-hidden="true">/</span>
        <span>${isAr ? 'الأسواق' : 'Markets'}</span>
      </nav>

      <h1 class="h1-page">${esc(d.h1)}</h1>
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
    ? `تابع ${stock.ticker} بالريال القطري، واحصل على ملخص سيال الذكي الحي، وافحص التوافق مع معيار أيوفي 21 داخل تطبيق سيال (3 فحوصات مجانية شهرياً).`
    : `See ${stock.ticker} priced in QAR, get Sayal AI's live brief, and check AAOIFI Standard 21 Halal status inside Sayal (3 free checks/month).`;

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <!-- 1. Breadcrumb + Crisp H1 -->
      <nav class="breadcrumb" aria-label="${isAr ? 'مسار التنقل' : 'Breadcrumb'}">
        <a href="${homeHref}">${isAr ? 'الرئيسية' : 'Home'}</a>
        <span aria-hidden="true">/</span>
        <a href="${marketsHref}">${isAr ? 'الأسواق' : 'Markets'}</a>
        <span aria-hidden="true">/</span>
        <span>${stock.ticker}</span>
      </nav>

      <span class="kicker">${stock.exchange}: ${stock.ticker} · ${esc(info.sector)}</span>
      <h1 class="h1-page" style="margin-top:8px;">${esc(info.h1)}</h1>

      <!-- 2. Answer-First 2-Sentence Fact Block -->
      <div class="fact-block">
        <p>${esc(info.factBlock)}</p>
      </div>

      <!-- 3. ONE Clean Minimalist Live TradingView Chart (Lazy-Loaded via IntersectionObserver) -->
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

      <!-- 4. Quiet Obsidian App Teaser Card -->
      <div class="teaser-card">
        <h2 class="h2" style="color:#FFFFFF;font-size:clamp(1.25rem,2.4vw,1.625rem);">${isAr ? `افتح ${stock.ticker} في سيال` : `Track ${stock.ticker} in Sayal`}</h2>
        <p>${esc(teaserCopy)}</p>
        <div style="margin-top:20px;">${storePills(lang, 'dark', false)}</div>
      </div>

      <!-- 5. 4 Concise Collapsed FAQs -->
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
    jsonLd,
    showStickyPill: true,
    content
  });
}

/* ============================================================================
   6. EVERGREEN GUIDES (/guides/us-stocks-qatar/ & /guides/aaoifi-halal-stocks/)
   ============================================================================ */
export function renderGuidePage(guide, lang, allGuides) {
  const isAr = lang === 'ar';
  const g = guide[lang];
  const enPath = `/guides/${guide.slug}/`;
  const arPath = `/ar/guides/${guide.slug}/`;
  const path = isAr ? arPath : enPath;
  const homeHref = isAr ? '/ar/' : '/';
  const other = allGuides.find((x) => x.slug !== guide.slug);
  const otherHref = other ? `${isAr ? '/ar/guides/' : '/guides/'}${other.slug}/` : null;

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <nav class="breadcrumb" aria-label="${isAr ? 'مسار التنقل' : 'Breadcrumb'}">
        <a href="${homeHref}">${isAr ? 'الرئيسية' : 'Home'}</a>
        <span aria-hidden="true">/</span>
        <span>${esc(g.eyebrow)}</span>
      </nav>

      <h1 class="h1-page">${esc(g.h1)}</h1>
      <p class="sub-page">${esc(g.lead)}</p>

      <article class="prose-card prose">
        ${g.bodyHtml}
      </article>

      <div style="margin-top:48px;">
        <h2 class="h2">${isAr ? 'أسئلة شائعة' : 'Common Questions'}</h2>
        ${renderFaq(g.faqs)}
      </div>

      ${other ? `
        <div class="peer-strip">
          <a href="${otherHref}" style="font-weight:600;color:var(--emerald);">${isAr ? `اقرأ أيضاً: ${other[lang].h1} ←` : `Read next: ${other[lang].h1} →`}</a>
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
        { '@type': 'ListItem', position: 2, name: g.h1, item: `${SITE.origin}${path}` }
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
    activeNav: isAr ? '/ar/guides/us-stocks-qatar/' : '/guides/us-stocks-qatar/',
    jsonLd,
    content
  });
}

/* ============================================================================
   7. CLEAN SUPPORT PAGE (/help-support/ & /ar/help-support/)
   ============================================================================ */
export function renderSupportPage(lang) {
  const isAr = lang === 'ar';
  const d = PAGES.support[lang];
  const h = HOME[lang];
  const path = isAr ? '/ar/help-support/' : '/help-support/';

  const content = `
  <section class="section-tight">
    <div class="container-read">
      <nav class="breadcrumb" aria-label="${isAr ? 'مسار التنقل' : 'Breadcrumb'}">
        <a href="${isAr ? '/ar/' : '/'}">${isAr ? 'الرئيسية' : 'Home'}</a>
        <span aria-hidden="true">/</span>
        <span>${esc(d.h1)}</span>
      </nav>

      <h1 class="h1-page">${esc(d.h1)}</h1>
      <p class="sub-page">${esc(d.sub)}</p>

      <div class="btn-row" style="margin-top:20px;">
        <a href="mailto:${SITE.email}?subject=Sayal%20Support" class="btn btn-dark">${SITE.email}</a>
        <a href="/delete-account/" class="btn btn-outline">${isAr ? 'حذف الحساب' : 'Delete Account'}</a>
      </div>

      <div class="contact-card" style="margin-top:28px;">
        <h2 class="h2">${esc(h.contactTitle)}</h2>
        <form id="contact-form" action="${SITE.formspree}" method="POST" class="form-grid" novalidate>
          <div class="honeypot" aria-hidden="true">
            <label for="website">Website</label>
            <input type="text" id="website" name="_gotcha" tabindex="-1" autocomplete="off" />
          </div>
          <div>
            <label for="name" class="field-label">${esc(h.formName)}</label>
            <input type="text" id="name" name="name" required placeholder="${esc(h.formNamePh)}" class="field-input" />
          </div>
          <div>
            <label for="email" class="field-label">${esc(h.formEmail)}</label>
            <input type="email" id="email" name="email" required placeholder="${esc(h.formEmailPh)}" class="field-input" />
          </div>
          <div>
            <label for="message" class="field-label">${esc(h.formMsg)}</label>
            <textarea id="message" name="message" rows="3" required placeholder="${esc(h.formMsgPh)}" class="field-input"></textarea>
          </div>
          <div>
            <button type="submit" class="btn btn-dark">${esc(h.formSend)}</button>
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
   8. VERBATIM LOCKED LEGAL PAGES (/privacy/, /terms/, /delete-account/)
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
