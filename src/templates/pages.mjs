import { SITE, CURRENCIES, UI } from '../data/site.mjs';
import { HOME, EXTRA_PAGES } from '../data/home.mjs';
import { STOCKS } from '../data/stocks.mjs';
import { GUIDES } from '../data/guides.mjs';
import {
  esc,
  storeButtons,
  renderFaqAccordion,
  renderMarketStatusStrip,
  renderTickerTape,
  baseJsonLd,
  renderLayout
} from './layout.mjs';

function featureIconSvg(kind) {
  if (kind === 'practice') {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>';
  }
  if (kind === 'ai') {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>';
  }
  if (kind === 'halal') {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4.5 8-11.5V5l-8-3-8 3v5.5C4 17.5 12 22 12 22Z"/><path d="m9 12 2 2 4-4"/></svg>';
  }
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/></svg>';
}

function renderTrioShowcase(lang) {
  const isAr = lang === 'ar';
  const tabs = HOME[lang].screenTabs;
  return `<div class="trio-stage">
    <div class="trio-fan">
      <div class="trio-spotlight" aria-hidden="true"></div>

      <button type="button" class="trio-phone" data-trio-key="markets" data-slot="left" aria-label="${isAr ? 'استعراض شاشة الأسواق' : 'Focus Markets screen'}">
        <div class="iphone-display">
          <img src="/assets/screen-markets.webp" alt="${isAr ? 'شاشة الأسواق والبحث بالريال في سيال' : 'Sayal iOS Markets screen in QAR'}" width="740" height="1604" />
        </div>
      </button>

      <button type="button" class="trio-phone" data-trio-key="home" data-slot="center" aria-label="${isAr ? 'استعراض شاشة المحفظة' : 'Focus Portfolio screen'}">
        <div class="iphone-display">
          <img src="/assets/screen-home.webp" alt="${isAr ? 'شاشة محفظة تطبيق سيال على الآيفون' : 'Sayal iOS Home Portfolio screen in QAR'}" width="740" height="1604" fetchpriority="high" />
        </div>
      </button>

      <button type="button" class="trio-phone" data-trio-key="stock" data-slot="right" aria-label="${isAr ? 'استعراض شاشة السهم' : 'Focus Stock View screen'}">
        <div class="iphone-display">
          <img src="/assets/screen-stock.webp" alt="${isAr ? 'شاشة تفاصيل السهم بالريال في سيال' : 'Sayal iOS Stock Detail screen in QAR'}" width="740" height="1604" />
        </div>
      </button>
    </div>

    <div class="screen-switcher" role="tablist" aria-label="${isAr ? 'استعراض شاشات التطبيق' : 'Preview Sayal app screens'}">
      ${tabs.map((t, i) => `
        <button type="button" class="screen-tab${i === 0 ? ' active' : ''}" data-screen-tab="${t.key}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}">${esc(t.label)}</button>
      `).join('')}
    </div>
  </div>`;
}

/* ============================================================================
   1. HOMEPAGE — SILICON VALLEY EDITION (Zero Calculator Clutter, Zero Dashes)
   ============================================================================ */
export function renderHome(lang) {
  const isAr = lang === 'ar';
  const d = HOME[lang];
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const blogHref = isAr ? '/ar/blog/' : '/blog/';
  const featuredTickers = ['NVDA', 'AAPL', 'MSFT', 'TSLA', 'SPUS', 'HLAL', 'VOO', 'QQQ'];
  const blogPreview = Object.values(GUIDES).slice(0, 3);

  const content = `
  <!-- MONUMENTAL CENTERED EDITORIAL HERO + 3-IPHONE STUDIO FAN -->
  <section class="hero-editorial">
    <div class="container">
      <div class="hero-center-stack">
        <span class="eyebrow"><span class="pulse-dot"></span>${esc(d.eyebrow)}</span>
        <h1 class="h1 mt-3">${d.h1}</h1>
        <p class="lead mt-3" style="max-width:50ch;">${esc(d.subtitle)}</p>
        <div class="mt-4">${storeButtons(lang, 'dark')}</div>
        <div class="hero-proof-strip">
          ${d.metrics.map((m) => `<span><strong class="tabular">${esc(m.val)}</strong> ${esc(m.label)}</span>`).join('')}
        </div>
      </div>

      ${renderTrioShowcase(lang)}
    </div>
  </section>

  <!-- SEAMLESS OBSIDIAN LIVE MARKET RIBBON -->
  ${renderTickerTape(lang)}

  <!-- ASYMMETRIC OBSIDIAN STUDIO BENTO (Backed by Nano Banana Glass Sculpture) -->
  <section id="features" class="section" data-reveal>
    <div class="container">
      <div class="obsidian-panel obsidian-studio bento-obsidian-wrap">
        <div style="position:relative;z-index:2;max-width:56ch;">
          <span class="eyebrow eyebrow-dark">${esc(d.stageEyebrow)}</span>
          <h2 class="h2 mt-3" style="color:#FFFFFF;">${esc(d.stageTitle)}</h2>
          <p class="mt-3 text-muted-dark" style="font-size:1.04rem;line-height:1.7;">${esc(d.stageSub)}</p>
        </div>

        <div class="bento-asym">
          <!-- Tile 1 (7-col): Practice Mode -->
          <article class="bento-tile span-7">
            <div>
              <span class="bento-kicker">${featureIconSvg('practice')}<span>${esc(d.features[0].stat)}</span></span>
              <h3 class="mt-2">${esc(d.features[0].title)}</h3>
              <p>${esc(d.features[0].desc)}</p>
            </div>
            <div class="mini-stat-row tabular" style="margin-top:0;">
              <div class="mini-stat-pill">${isAr ? 'الرصيد الابتدائي' : 'Starting Balance'}<span>100,000 QAR</span></div>
              <div class="mini-stat-pill">${isAr ? 'الأسعار' : 'Pricing'}<span>${isAr ? 'حقيقية ومباشرة' : 'Live Market'}</span></div>
              <div class="mini-stat-pill">${isAr ? 'المخاطرة' : 'Risk'}<span>0 QAR</span></div>
            </div>
          </article>

          <!-- Tile 2 (5-col): Sayal AI Briefs -->
          <article class="bento-tile span-5">
            <div>
              <span class="bento-kicker">${featureIconSvg('ai')}<span>${esc(d.features[1].stat)}</span></span>
              <h3 class="mt-2">${esc(d.features[1].title)}</h3>
              <p>${esc(d.features[1].desc)}</p>
            </div>
            <div class="ai-glow-card">
              <div style="display:flex;justify-content:space-between;font-size:0.74rem;color:var(--emerald-bright);font-weight:700;">
                <span>NVDA · ${isAr ? 'ملخص سيال الذكي' : 'Sayal AI Brief'}</span>
                <span>EN / AR</span>
              </div>
              <p style="margin:8px 0 0;font-size:0.83rem;color:#E2EAE5;line-height:1.6;">
                ${isAr ? 'يقود قطاع مراكز البيانات ومنظومة CUDA نمو الهوامش، مع تذبذب أعلى حول نتائج كل ربع سنة.' : 'Data center compute and CUDA software retention drive margins, with wider swings around quarterly guidance.'}
              </p>
            </div>
          </article>

          <!-- Tile 3 (5-col): AAOIFI Standard 21 Screening -->
          <article class="bento-tile span-5">
            <div>
              <span class="bento-kicker">${featureIconSvg('halal')}<span>${esc(d.features[2].stat)}</span></span>
              <h3 class="mt-2">${esc(d.features[2].title)}</h3>
              <p>${esc(d.features[2].desc)}</p>
            </div>
            <div class="aaoifi-rings tabular">
              <div class="aaoifi-metric"><strong>&lt;30%</strong><span>${isAr ? 'ديون ربوية' : 'Interest Debt'}</span></div>
              <div class="aaoifi-metric"><strong>&lt;30%</strong><span>${isAr ? 'ودائع ربوية' : 'Interest Cash'}</span></div>
              <div class="aaoifi-metric"><strong>&lt;5%</strong><span>${isAr ? 'إيراد غير متوافق' : 'Impure Rev'}</span></div>
            </div>
          </article>

          <!-- Tile 4 (7-col): Wealth Goals & Native GCC Display -->
          <article class="bento-tile span-7">
            <div>
              <span class="bento-kicker">${featureIconSvg('goals')}<span>${esc(d.features[3].stat)}</span></span>
              <h3 class="mt-2">${esc(d.features[3].title)}</h3>
              <p>${esc(d.features[3].desc)}</p>
            </div>
            <div class="mini-stat-row tabular" style="margin-top:0;">
              <div class="mini-stat-pill">QAR<span>3.64</span></div>
              <div class="mini-stat-pill">KWD<span>0.307</span></div>
              <div class="mini-stat-pill">JOD<span>0.709</span></div>
              <div class="mini-stat-pill">OMR<span>0.3845</span></div>
              <div class="mini-stat-pill">BHD<span>0.376</span></div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- LIVE MARKETS & DOHA SESSION STRIP -->
  <section class="section-tight" data-reveal>
    <div class="container">
      ${renderMarketStatusStrip(lang)}

      <div class="mt-6">
        <span class="eyebrow">${esc(d.marketSectionEyebrow)}</span>
        <h2 class="h2 mt-2">${esc(d.marketSectionTitle)}</h2>
        <p class="lead mt-2" style="max-width:56ch;">${esc(d.marketSectionSub)}</p>

        <div class="stock-pills-wrap">
          ${featuredTickers.map((tk) => {
            const st = STOCKS.find((s) => s.ticker === tk);
            return `<a href="${stocksBase}${st.slug}/" class="stock-pill">
              <span>${st.ticker}</span>
              <span class="sub">${esc(st[lang].shortName)}</span>
            </a>`;
          }).join('')}
          <a href="${marketsHref}" class="stock-pill" style="background:var(--obsidian);color:#FFFFFF;border-color:var(--obsidian);">${esc(d.exploreAllLabel)}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- EDITORIAL BLOG PREVIEW -->
  <section class="section-tight" data-reveal>
    <div class="container">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;">
        <div>
          <span class="eyebrow">${isAr ? 'مدونة سيال' : 'Sayal Blog'}</span>
          <h2 class="h2 mt-2">${isAr ? 'مقالات قصيرة وواضحة.' : 'Notes on markets.'}</h2>
        </div>
        <a href="${blogHref}" class="btn btn-ghost">${isAr ? 'جميع المقالات ←' : 'All posts →'}</a>
      </div>

      <div class="blog-list">
        ${blogPreview.map((p) => `
          <a href="${blogHref}${p.slug}/" class="blog-row">
            <div class="blog-meta">
              <span class="type-badge">${esc(isAr ? p.categoryLabelAr : p.categoryLabelEn)}</span>
              <span>${esc(isAr ? p.readTimeAr : p.readTimeEn)}</span>
            </div>
            <div>
              <h3 class="blog-row-title">${esc(p[lang].h1)}</h3>
              <p class="blog-row-lead">${esc(p[lang].lead)}</p>
            </div>
            <span style="font-weight:800;font-size:0.86rem;color:var(--emerald);white-space:nowrap;">${isAr ? 'اقرأ ←' : 'Read →'}</span>
          </a>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- VISIBLE FAQ ACCORDION -->
  <section id="faq" class="section-tight" data-reveal>
    <div class="container-narrow">
      <div class="text-center">
        <span class="eyebrow">${esc(d.faqEyebrow)}</span>
        <h2 class="h2 mt-2">${esc(d.faqTitle)}</h2>
      </div>
      ${renderFaqAccordion(d.faqs)}
    </div>
  </section>

  <!-- OBSIDIAN CONTACT CARD (Formspree xwleypvo Preserved) -->
  <section id="contact" class="section" data-reveal>
    <div class="container-narrow">
      <div class="obsidian-panel obsidian-studio p-8">
        <div class="text-center" style="position:relative;z-index:2;">
          <span class="eyebrow eyebrow-dark">${esc(d.contactEyebrow)}</span>
          <h2 class="h2 mt-2" style="color:#FFFFFF;">${esc(d.contactTitle)}</h2>
          <p class="mt-2 text-muted-dark" style="font-size:0.94rem;">${d.contactSub}</p>
        </div>

        <form id="contact-form" action="${SITE.formspree}" method="POST" class="form-stack mt-4" novalidate>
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
          <button type="submit" class="form-submit-btn">${esc(d.formSend)}</button>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'SoftwareApplication',
      name: isAr ? SITE.brandAr : SITE.brandEn,
      operatingSystem: 'iOS, Android',
      applicationCategory: 'FinanceApplication',
      inLanguage: lang,
      url: `${SITE.origin}${isAr ? '/ar/' : '/'}`,
      downloadUrl: [SITE.appStoreUrl, SITE.googlePlayUrl],
      description: d.metaDesc,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' }
    },
    { '@type': 'FAQPage', mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ]);

  return renderLayout({
    lang, path: isAr ? '/ar/' : '/', enPath: '/', arPath: '/ar/',
    title: d.metaTitle, description: d.metaDesc, jsonLd, content
  });
}

/* ============================================================================
   2. GET THE APP SCREEN (/download/ + /ar/download/) — Apple Keynote Launch Stage
   ============================================================================ */
export function renderDownload(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.download[lang];
  const path = isAr ? '/ar/download/' : '/download/';
  const content = `
  <section class="section-tight">
    <div class="container">
      <div class="obsidian-panel obsidian-studio" style="padding:clamp(42px,6vw,78px) clamp(20px,5vw,56px) 48px;">
        <div class="hero-center-stack" style="position:relative;z-index:2;">
          <span class="eyebrow eyebrow-dark"><span class="pulse-dot"></span>${esc(d.eyebrow)}</span>
          <h1 class="h1 mt-3" style="color:#FFFFFF;">${esc(d.h1)}</h1>
          <p class="mt-3 text-muted-dark" style="font-size:1.08rem;max-width:48ch;line-height:1.7;">${esc(d.sub)}</p>
          <div class="mt-4">${storeButtons(lang, 'light')}</div>
        </div>

        ${renderTrioShowcase(lang)}

        <div class="grid-3 mt-5" style="position:relative;z-index:2;padding-top:28px;border-top:1px solid var(--line-dark);">
          ${d.specs.map((s) => `
            <div style="text-align:center;">
              <div class="tabular" style="font-size:1.25rem;font-weight:800;color:#FFFFFF;">${esc(s.val)}</div>
              <div style="font-size:0.84rem;color:var(--muted-dark);margin-top:4px;">${esc(s.label)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'SoftwareApplication',
      name: isAr ? SITE.brandAr : SITE.brandEn,
      operatingSystem: 'iOS, Android',
      applicationCategory: 'FinanceApplication',
      downloadUrl: [SITE.appStoreUrl, SITE.googlePlayUrl],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' }
    }
  ]);

  return renderLayout({ lang, path, enPath: '/download/', arPath: '/ar/download/', title: d.metaTitle, description: d.metaDesc, jsonLd, content });
}

/* ============================================================================
   3. V6.6 REFERRAL INVITE PAGE
   ============================================================================ */
export function renderInvite(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.invite[lang];
  const path = isAr ? '/ar/invite/' : '/invite/';

  const content = `
  <section class="section" id="invite-app">
    <div class="container">
      <div class="obsidian-panel obsidian-studio invite-card">
        <div style="position:relative;z-index:2;">
          <div style="width:58px;height:58px;border-radius:18px;background:#FAF9F6;border:1px solid rgba(38,184,76,0.35);margin:0 auto 20px;display:flex;align-items:center;justify-content:center;padding:10px;box-shadow:0 12px 30px -10px rgba(38,184,76,0.35);">
            <img src="/LogoSayal_256px_transparent.png" alt="${esc(UI[lang].brand)}" width="36" height="36" />
          </div>
          <span class="eyebrow eyebrow-dark">${esc(d.eyebrow)}</span>
          <h1 class="h1 mt-3" style="color:#FFFFFF;font-size:clamp(2rem,4.4vw,3.15rem);">${esc(d.h1)}</h1>
          <p class="mt-3 text-muted-dark" style="max-width:50ch;margin-inline:auto;font-size:1rem;line-height:1.72;">${esc(d.sub)}</p>
          <p class="mt-3" style="font-size:1.1rem;font-weight:700;color:var(--emerald-bright);">${esc(d.slogan)}</p>

          <div id="invite-code-wrap" class="hidden">
            <div class="invite-code-box">
              <span style="font-size:0.78rem;color:var(--muted-dark);">${esc(d.codeLabel)}</span>
              <code id="invite-code" class="invite-code-text"></code>
              <button type="button" id="copy-invite-btn" class="btn btn-primary" style="padding:8px 16px;font-size:0.8rem;" data-copied-msg="${esc(d.copiedMsg)}">${esc(d.copyBtn)}</button>
            </div>
            <p id="invite-copy-status" class="mt-2" style="font-size:0.82rem;color:var(--emerald-bright);min-height:20px;" role="status" aria-live="polite"></p>
            <p style="font-size:0.78rem;color:var(--muted-dark);max-width:46ch;margin:4px auto 0;">${esc(d.manualNote)}</p>
          </div>

          <div class="mt-5" style="display:flex;flex-direction:column;align-items:center;gap:16px;">
            <a id="open-sayal-invite" href="sayal://invite" class="btn btn-primary" style="min-width:250px;padding:15px 28px;font-size:0.98rem;">
              ${esc(d.openBtn)}
            </a>
            ${storeButtons(lang, 'light')}
          </div>
        </div>
      </div>
    </div>
  </section>`;

  return renderLayout({
    lang, path, enPath: '/invite/', arPath: '/ar/invite/',
    title: d.metaTitle, description: d.metaDesc, noindex: true,
    extraScripts: ['/assets/sayal-tools.js'], content
  });
}

/* ============================================================================
   4. MARKETS DIRECTORY
   ============================================================================ */
export function renderMarkets(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.markets[lang];
  const path = isAr ? '/ar/markets/' : '/markets/';
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';

  const content = `
  <section class="section">
    <div class="container">
      <span class="eyebrow">${esc(d.eyebrow)}</span>
      <h1 class="h1 mt-2">${esc(d.h1)}</h1>
      <p class="lead mt-3" style="max-width:58ch;">${esc(d.sub)}</p>

      <div class="mt-4">${renderMarketStatusStrip(lang)}</div>

      <div class="filter-bar">
        <input id="markets-search" type="search" class="search-input" placeholder="${esc(d.searchPh)}" aria-label="${esc(d.searchPh)}" />
        <div class="filter-chips" role="group">
          <button type="button" class="filter-chip active" data-market-filter="all">${esc(d.filterAll)}</button>
          <button type="button" class="filter-chip" data-market-filter="stock">${esc(d.filterStock)}</button>
          <button type="button" class="filter-chip" data-market-filter="etf">${esc(d.filterEtf)}</button>
        </div>
      </div>

      <div class="markets-grid">
        ${STOCKS.map((st) => {
          const info = st[lang];
          const searchBlob = isAr
            ? `${st.ticker} ${st.ar.name} ${info.sector} ${st.assetType} ${st.ticker === 'SPUS' || st.ticker === 'HLAL' ? 'حلال شرعي إسلامي halal' : ''}`
            : `${st.ticker} ${st.en.name} ${info.sector} ${st.assetType} ${st.ticker === 'SPUS' || st.ticker === 'HLAL' ? 'halal shariah islamic' : ''}`;
          return `<a href="${stocksBase}${st.slug}/" class="market-card" data-market-card data-asset-type="${st.assetType}" data-search-text="${esc(searchBlob)}">
            <div>
              <div class="market-card-top">
                <div style="display:flex;align-items:center;gap:12px;">
                  <span class="ticker-avatar">${st.ticker}</span>
                  <div>
                    <strong style="font-size:1.05rem;display:block;line-height:1.2;">${esc(info.shortName)}</strong>
                    <span style="font-size:0.78rem;color:var(--muted);">${st.exchange} · ${st.ticker}</span>
                  </div>
                </div>
                <span class="type-badge">${st.assetType === 'etf' ? (isAr ? 'صندوق ETF' : 'ETF') : (isAr ? 'سهم أمريكي' : 'US Stock')}</span>
              </div>
              <p class="mt-3 text-muted" style="font-size:0.86rem;margin-bottom:0;">${esc(info.sector)}</p>
            </div>
            <span style="font-size:0.84rem;font-weight:700;color:var(--emerald);">${esc(d.openPage)}</span>
          </a>`;
        }).join('')}
      </div>

      <div class="mt-6">
        <h2 class="h2">${esc(d.overviewHeading)}</h2>
        <div class="tv-stage mt-3">
          <div class="tv-widget-shell" data-tv-widget="tv-market-summary" style="min-height:360px;">
            <div class="tv-skeleton">${isAr ? 'جارٍ تحميل بيانات السوق المباشرة من TradingView...' : 'Loading live market overview from TradingView...'}</div>
            <tv-market-summary theme="dark" ${isAr ? 'locale="ar_AE"' : ''} style="display:block;width:100%;min-height:360px;"></tv-market-summary>
          </div>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'CollectionPage', name: d.metaTitle, url: `${SITE.origin}${path}`, description: d.metaDesc },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
      { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${path}` }
    ]}
  ]);

  return renderLayout({
    lang, path, enPath: '/markets/', arPath: '/ar/markets/',
    title: d.metaTitle, description: d.metaDesc, activeNav: path,
    extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   5. MINIMALIST STOCK / ETF PAGE (ZERO CALCULATOR CLUTTER — PURE LIVE CHART!)
   ============================================================================ */
export function renderStockPage(stock, lang) {
  const isAr = lang === 'ar';
  const info = stock[lang];
  const path = `${isAr ? '/ar/stocks/' : '/stocks/'}${stock.slug}/`;
  const enPath = `/stocks/${stock.slug}/`;
  const arPath = `/ar/stocks/${stock.slug}/`;
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const dlHref = isAr ? '/ar/download/' : '/download/';
  const aaoifiHref = isAr ? '/ar/blog/aaoifi-halal-stocks/' : '/blog/aaoifi-halal-stocks/';
  const peers = STOCKS.filter((s) => s.ticker !== stock.ticker).slice(0, 6);

  const content = `
  <section class="section-tight">
    <div class="container">
      <a href="${marketsHref}" class="back-pill">${isAr ? 'العودة إلى الأسواق →' : '← Back to Markets'}</a>

      <div style="max-width:74ch;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <span class="eyebrow">${stock.exchange}: ${stock.ticker}</span>
          <span class="type-badge">${esc(info.sector)}</span>
        </div>
        <h1 class="h1 mt-2" style="font-size:clamp(2.1rem,4.4vw,3.4rem);">${esc(info.h1)}</h1>
        <p class="lead mt-3">${esc(info.geoSummary)}</p>
      </div>

      <!-- Full-Width Minimalist Live Chart Stage -->
      <div class="tv-stage mt-4">
        <div class="tv-stage-head">
          <div>
            <strong style="font-size:1.12rem;">${stock.ticker} · ${esc(info.name)}</strong>
            <div style="font-size:0.78rem;color:var(--muted-dark);">${isAr ? 'رسم بياني حي مباشر عبر TradingView' : 'Live interactive chart via TradingView'}</div>
          </div>
          <div class="tv-tf-bar" role="group" aria-label="${isAr ? 'الإطار الزمني' : 'Chart timeframe'}">
            ${['1D', '1M', '3M', '1Y', 'ALL'].map((tf) => `
              <button type="button" class="tv-tf-btn${tf === '1M' ? ' active' : ''}" data-tv-tf="${tf}">${tf}</button>
            `).join('')}
          </div>
        </div>

        <div class="tv-widget-shell" data-tv-widget="tv-mini-chart" style="min-height:380px;">
          <div class="tv-skeleton">${isAr ? `جارٍ تحميل شارت ${stock.ticker} الحي...` : `Loading live ${stock.ticker} chart...`}</div>
          <tv-mini-chart data-stock-chart symbol="${stock.tvSymbol}" theme="dark" time-frame="1M" ${isAr ? 'locale="ar_AE"' : ''} style="height:380px;"></tv-mini-chart>
        </div>

        <div class="peg-strip">
          <span class="tabular"><strong>${isAr ? 'ربط الريال القطري:' : 'QAR Official Peg:'}</strong> 1 USD = 3.64 QAR</span>
          <a href="${dlHref}" style="color:var(--emerald-bright);font-weight:700;">${isAr ? `تابع ${stock.ticker} بالريال مباشرة في تطبيق سيال ←` : `Track ${stock.ticker} natively in QAR inside Sayal →`}</a>
        </div>
      </div>

      <!-- Clean Minimalist 2-Column Editorial Thesis -->
      <div class="grid-2 mt-5">
        <article class="card p-8">
          <h2 class="h2" style="font-size:1.55rem;">${esc(info.businessTitle)}</h2>
          <p class="mt-3 text-muted" style="line-height:1.78;">${esc(info.businessBody)}</p>
          <h3 class="h3 mt-4">${isAr ? 'أبرز محرّكات الأداء' : 'Key Value Drivers'}</h3>
          <ul class="prose mt-2" style="margin-bottom:0;">
            ${info.drivers.map((dr) => `<li>${esc(dr)}</li>`).join('')}
          </ul>
        </article>

        <article class="card p-8" style="display:flex;flex-direction:column;justify-content:space-between;gap:20px;">
          <div>
            <h2 class="h2" style="font-size:1.55rem;">${isAr ? `لماذا يتابع مستثمرو الخليج سهم ${stock.ticker}` : `Why GCC Investors Watch ${stock.ticker}`}</h2>
            <p class="mt-3 text-muted" style="line-height:1.78;">${esc(info.gccContext)}</p>
          </div>
          <div style="background:var(--bg);border:1px solid var(--line);border-inline-start:3px solid var(--emerald);border-radius:14px;padding:16px 18px;font-size:0.88rem;">
            <strong>${isAr ? 'معيار أيوفي 21:' : 'AAOIFI Standard 21:'}</strong>
            ${isAr
              ? `يقيّم الفحص الشرعي طبيعة النشاط وثلاث نسب مالية (ديون ربوية أقل من 30%، ودائع ربوية أقل من 30%، إيرادات غير متوافقة أقل من 5%). <a href="${aaoifiHref}" style="color:var(--emerald);font-weight:700;text-decoration:underline;">اقرأ الشرح الكامل</a>.`
              : `Shariah screening reviews core business activity plus quarterly ratios (under 30% interest debt, under 30% interest deposits, under 5% impure revenue). <a href="${aaoifiHref}" style="color:var(--emerald);font-weight:700;text-decoration:underline;">Read the guide</a>.`
            }
          </div>
        </article>
      </div>

      <!-- Obsidian Paywall Teaser Card -->
      <div class="obsidian-panel obsidian-studio teaser-card mt-5">
        <div class="teaser-grid">
          <div>
            <span class="eyebrow eyebrow-dark">${isAr ? 'سيال الذكي · فحص أيوفي 21' : 'Sayal AI · AAOIFI Standard 21'}</span>
            <h2 class="h2 mt-2" style="color:#FFFFFF;font-size:clamp(1.45rem,2.6vw,2.05rem);">
              ${isAr ? `افتح ملخص سيال الذكي وفحص أيوفي 21 لسهم ${stock.ticker}` : `Unlock Sayal AI & AAOIFI Standard 21 on ${stock.ticker}`}
            </h2>
            <p class="mt-2 text-muted-dark" style="font-size:0.94rem;">
              ${isAr ? 'اطّلع على النسب الفصلية المحدّثة وملخص سيال الذكي بالعربية والإنجليزية، واختبر السهم برصيد 100,000 ر.ق افتراضي في وضع التدريب.' : 'See refreshed quarterly AAOIFI ratio indicators, Sayal AI briefs in English and Arabic, and test position sizing in 100,000 QAR Practice Mode.'}
            </p>
            <div class="btn-row mt-4">
              <a href="${dlHref}" class="btn btn-primary">${isAr ? `افتح ${stock.ticker} في سيال (3 فحوصات مجانية شهرياً)` : `Open ${stock.ticker} in Sayal (3 free checks/mo)`}</a>
            </div>
          </div>

          <div class="locked-pills" aria-hidden="true">
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'الديون الربوية' : 'Debt / Market Cap'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 30%</span></div></div>
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'الودائع الربوية' : 'Interest Deposits'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 30%</span></div></div>
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'إيرادات غير متوافقة' : 'Impure Revenue'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 5%</span></div></div>
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'ملخص سيال الذكي' : 'Sayal AI Brief'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>${isAr ? 'في التطبيق' : 'In App'}</span></div></div>
          </div>
        </div>
      </div>

      <div class="mt-5">${renderMarketStatusStrip(lang)}</div>

      <div class="mt-6" style="max-width:780px;margin-inline:auto;">
        <h2 class="h2 text-center">${isAr ? `أسئلة شائعة حول ${stock.ticker}` : `${stock.ticker} Frequently Asked Questions`}</h2>
        ${renderFaqAccordion(info.faqs)}
      </div>

      <div class="mt-6">
        <h3 class="h3">${isAr ? 'استكشف أسواقاً أخرى' : 'Explore more markets'}</h3>
        <div class="stock-pills-wrap">
          ${peers.map((p) => `<a href="${isAr ? '/ar/stocks/' : '/stocks/'}${p.slug}/" class="stock-pill"><span>${p.ticker}</span><span class="sub">${esc(p[lang].shortName)}</span></a>`).join('')}
          <a href="${marketsHref}" class="stock-pill" style="background:var(--obsidian);color:#FFFFFF;border-color:var(--obsidian);">${isAr ? 'جميع الأسواق (15) ←' : 'All 15 Markets →'}</a>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: info.metaTitle, description: info.metaDesc, inLanguage: lang, dateModified: SITE.lastMod },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
      { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${marketsHref}` },
      { '@type': 'ListItem', position: 3, name: stock.ticker, item: `${SITE.origin}${path}` }
    ]},
    { '@type': 'FAQPage', mainEntity: info.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ]);

  return renderLayout({
    lang, path, enPath, arPath, title: info.metaTitle, description: info.metaDesc,
    extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   6. QUIET STANDALONE QAR CURRENCY CONVERTER ROUTE (Preserved for SEO URLs)
   ============================================================================ */
export function renderCalculatorPage(lang) {
  const isAr = lang === 'ar';
  const path = isAr ? '/ar/tools/qar-stock-calculator/' : '/tools/qar-stock-calculator/';
  const title = isAr ? 'محوّل الريال القطري والدولار للأسهم الأمريكية | سيال' : 'QAR & GCC Currency Converter for US Stocks | Sayal';
  const desc = isAr ? 'حوّل بين الريال القطري (3.64) وعملات الخليج والدولار الأمريكي فوراً.' : 'Convert QAR at the official 3.64 peg, KWD, JOD, OMR, and BHD into US Dollars cleanly.';

  const content = `
  <section class="section">
    <div class="container-narrow">
      <span class="eyebrow">${isAr ? 'الريال القطري وعملات الخليج' : 'QAR & GCC Currencies'}</span>
      <h1 class="h1 mt-2" style="font-size:clamp(2rem,4.2vw,3.15rem);">${isAr ? 'محوّل العملات للأسهم الأمريكية' : 'QAR & GCC Currency Converter'}</h1>
      <p class="lead mt-3">${esc(desc)}</p>

      <div class="calc-card mt-4" data-qar-calculator>
        <div class="calc-ccy-row" role="group">
          ${CURRENCIES.map((c, idx) => `<button type="button" class="calc-ccy-btn${idx === 0 ? ' active' : ''}" data-calc-ccy="${c.code}">${c.code}</button>`).join('')}
        </div>
        <div class="calc-field">
          <label class="calc-label" for="calc-amt-main"><span>${isAr ? 'المبلغ بعملتك' : 'Amount in selected currency'}</span></label>
          <input id="calc-amt-main" type="number" min="0" step="any" value="1000" class="calc-input tabular" data-calc-amount />
          <div class="quick-chips">
            ${[500, 1000, 5000, 10000].map((v) => `<button type="button" class="quick-chip tabular" data-quick-amt="${v}">${v.toLocaleString('en-US')}</button>`).join('')}
          </div>
        </div>
        <div class="calc-result-box">
          <div class="calc-result-label">${isAr ? 'القيمة المكافئة بالدولار الأمريكي' : 'Equivalent US Dollar Value'}</div>
          <div class="calc-result-val emerald tabular" style="font-size:2rem;" data-calc-usd>$274.73</div>
          <div class="calc-rate-note" data-calc-rate-note></div>
        </div>
      </div>

      <div class="hours-table-wrap mt-5">
        <table class="data-table">
          <thead>
            <tr>
              <th>${isAr ? 'العملة' : 'Currency'}</th>
              <th>${isAr ? 'نظام الصرف' : 'Regime'}</th>
              <th>${isAr ? 'السعر مقابل 1 دولار' : 'Rate per 1 USD'}</th>
            </tr>
          </thead>
          <tbody>
            ${CURRENCIES.filter((c) => c.code !== 'USD').map((c) => `
              <tr>
                <td><strong>${c.code}</strong> · ${esc(isAr ? c.nameAr : c.nameEn)}</td>
                <td>${c.pegged ? (isAr ? 'ربط رسمي ثابت' : 'Official Central Bank Peg') : (isAr ? 'سلة عملات محدّثة يومياً' : 'Daily Updated Rate')}</td>
                <td class="tabular"><strong>${c.rate} ${c.code}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [{ '@type': 'WebApplication', name: title, url: `${SITE.origin}${path}`, applicationCategory: 'FinanceApplication', operatingSystem: 'Web' }]);

  return renderLayout({
    lang, path, enPath: '/tools/qar-stock-calculator/', arPath: '/ar/tools/qar-stock-calculator/',
    title, description: desc, extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   7. LIVE DOHA / GCC US MARKET HOURS (Days · Hours · Min · Sec Tiles)
   ============================================================================ */
export function renderMarketHoursPage(lang) {
  const isAr = lang === 'ar';
  const path = isAr ? '/ar/tools/us-market-hours-qatar/' : '/tools/us-market-hours-qatar/';
  const title = isAr ? 'أوقات السوق الأمريكي بتوقيت قطر والخليج | سيال' : 'US Stock Market Hours in Qatar & the GCC | Sayal';
  const desc = isAr
    ? 'عدّاد مباشر بالأيام والساعات والدقائق لمواعيد افتتاح وإغلاق بورصتي نيويورك وناسداك بتوقيت الدوحة والخليج مع عطلات 2027.'
    : 'Live NYSE and NASDAQ countdown in Days, Hours, Minutes, and Seconds for Doha and GCC time zones, updated automatically for US Daylight Saving Time.';

  const cities = [
    { cityEn: 'Doha, Qatar (AST, UTC+3)', cityAr: 'الدوحة، قطر (UTC+3)', edt: '4:30 PM to 11:00 PM', est: '5:30 PM to 12:00 AM', preEdt: '11:00 AM to 4:30 PM' },
    { cityEn: 'Kuwait / Riyadh / Manama (UTC+3)', cityAr: 'الكويت / الرياض / المنامة (UTC+3)', edt: '4:30 PM to 11:00 PM', est: '5:30 PM to 12:00 AM', preEdt: '11:00 AM to 4:30 PM' },
    { cityEn: 'Amman, Jordan (UTC+3)', cityAr: 'عمّان، الأردن (UTC+3)', edt: '4:30 PM to 11:00 PM', est: '5:30 PM to 12:00 AM', preEdt: '11:00 AM to 4:30 PM' },
    { cityEn: 'Muscat / Dubai (UTC+4)', cityAr: 'مسقط / دبي (UTC+4)', edt: '5:30 PM to 12:00 AM', est: '6:30 PM to 1:00 AM', preEdt: '12:00 PM to 5:30 PM' },
    { cityEn: 'New York (NYSE / NASDAQ)', cityAr: 'نيويورك (السوق الأمريكي)', edt: '9:30 AM to 4:00 PM', est: '9:30 AM to 4:00 PM', preEdt: '4:00 AM to 9:30 AM' }
  ];

  const holidays = [
    { date: 'Jan 1, 2027', en: "New Year's Day", ar: 'رأس السنة الميلادية' },
    { date: 'Jan 18, 2027', en: 'Martin Luther King, Jr. Day', ar: 'يوم مارتن لوثر كينغ' },
    { date: 'Feb 15, 2027', en: "Presidents' Day", ar: 'يوم الرؤساء' },
    { date: 'Mar 26, 2027', en: 'Good Friday', ar: 'الجمعة العظيمة' },
    { date: 'May 31, 2027', en: 'Memorial Day', ar: 'يوم الذكرى' },
    { date: 'Jun 18, 2027', en: 'Juneteenth (Observed)', ar: 'يوم جونتينث' },
    { date: 'Jul 5, 2027', en: 'Independence Day (Observed)', ar: 'يوم الاستقلال الأمريكي' },
    { date: 'Sep 6, 2027', en: 'Labor Day', ar: 'عيد العمال الأمريكي' },
    { date: 'Nov 25, 2027', en: 'Thanksgiving Day', ar: 'عيد الشكر' },
    { date: 'Dec 24, 2027', en: 'Christmas Day (Observed)', ar: 'عيد الميلاد' }
  ];

  const content = `
  <section class="section" id="market-hours-app">
    <div class="container">
      <span class="eyebrow">${isAr ? 'توقيت الدوحة والخليج المباشر' : 'Live Doha & GCC Clock'}</span>
      <h1 class="h1 mt-2" style="font-size:clamp(2.1rem,4.3vw,3.3rem);">${isAr ? 'أوقات السوق الأمريكي بتوقيت قطر' : 'US Market Hours in Qatar'}</h1>
      <p class="lead mt-3" style="max-width:58ch;">${esc(desc)}</p>

      <div class="obsidian-panel obsidian-studio p-8 mt-4">
        <div class="grid-2" style="align-items:center;position:relative;z-index:2;">
          <div>
            <div class="status-indicator" data-market-status-strip>
              <span class="status-dot" data-status-dot></span>
              <span data-status-label style="font-size:1.1rem;">${isAr ? 'جارٍ التحديث...' : 'Checking live session...'}</span>
            </div>
            <p id="mh-next-label" class="mt-3 text-muted-dark" style="margin-bottom:0;font-size:0.9rem;"></p>

            <div class="countdown-tiles" aria-live="polite">
              <div class="cd-tile" id="cd-days-tile">
                <div class="cd-num tabular" id="cd-days">0</div>
                <div class="cd-unit">${isAr ? 'أيام' : 'Days'}</div>
              </div>
              <div class="cd-tile">
                <div class="cd-num tabular" id="cd-hours">00</div>
                <div class="cd-unit">${isAr ? 'ساعات' : 'Hours'}</div>
              </div>
              <div class="cd-tile">
                <div class="cd-num tabular" id="cd-mins">00</div>
                <div class="cd-unit">${isAr ? 'دقائق' : 'Min'}</div>
              </div>
              <div class="cd-tile">
                <div class="cd-num tabular" id="cd-secs">00</div>
                <div class="cd-unit">${isAr ? 'ثوانٍ' : 'Sec'}</div>
              </div>
            </div>

            <p id="mh-dst-badge" class="mt-4" style="font-size:0.82rem;color:#D1D5DB;margin-bottom:0;"></p>
          </div>

          <div class="grid-2">
            <div style="background:rgba(255,255,255,0.045);border:1px solid var(--line-dark);border-radius:18px;padding:18px;">
              <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'توقيت الدوحة الآن' : 'Doha Time Now'}</div>
              <div id="mh-doha-clock" class="tabular mt-2" style="font-size:1.08rem;font-weight:700;"></div>
            </div>
            <div style="background:rgba(255,255,255,0.045);border:1px solid var(--line-dark);border-radius:18px;padding:18px;">
              <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'توقيت نيويورك الآن' : 'New York Time Now'}</div>
              <div id="mh-ny-clock" class="tabular mt-2" style="font-size:1.08rem;font-weight:700;"></div>
            </div>
          </div>
        </div>
      </div>

      <h2 class="h2 mt-6">${isAr ? 'جدول الجلسات الرسمية في قطر والخليج' : 'Session Hours Across Qatar & the GCC'}</h2>
      <div class="hours-table-wrap mt-3">
        <table class="data-table">
          <thead>
            <tr>
              <th>${isAr ? 'المدينة' : 'City'}</th>
              <th>${isAr ? 'الصيف الأمريكي (مارس إلى نوفمبر)' : 'US Summer (Mar to Nov)'}</th>
              <th>${isAr ? 'الشتاء الأمريكي (نوفمبر إلى مارس)' : 'US Winter (Nov to Mar)'}</th>
              <th>${isAr ? 'ما قبل السوق (صيفي)' : 'Pre Market (Summer)'}</th>
            </tr>
          </thead>
          <tbody>
            ${cities.map((c) => `
              <tr>
                <td><strong>${esc(isAr ? c.cityAr : c.cityEn)}</strong></td>
                <td class="tabular">${esc(c.edt)}</td>
                <td class="tabular">${esc(c.est)}</td>
                <td class="tabular">${esc(c.preEdt)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <h2 class="h2 mt-6">${isAr ? 'عطلات السوق الأمريكي الرسمية لعام 2027' : '2027 US Market Holidays'}</h2>
      <div class="hours-table-wrap mt-3">
        <table class="data-table">
          <thead>
            <tr>
              <th>${isAr ? 'التاريخ' : 'Date'}</th>
              <th>${isAr ? 'العطلة' : 'Holiday'}</th>
            </tr>
          </thead>
          <tbody>
            ${holidays.map((h) => `
              <tr>
                <td class="tabular"><strong>${h.date}</strong></td>
                <td>${esc(isAr ? h.ar : h.en)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [{ '@type': 'WebApplication', name: title, url: `${SITE.origin}${path}`, applicationCategory: 'FinanceApplication', operatingSystem: 'Web' }]);

  return renderLayout({
    lang, path, enPath: '/tools/us-market-hours-qatar/', arPath: '/ar/tools/us-market-hours-qatar/',
    title, description: desc, activeNav: path, extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   8. EFFORTLESS EDITORIAL BLOG HUB (/blog/ + /ar/blog/) & ARTICLES
   ============================================================================ */
export function renderBlogHub(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.blog[lang];
  const path = isAr ? '/ar/blog/' : '/blog/';
  const posts = Object.values(GUIDES);

  const content = `
  <section class="section">
    <div class="container">
      <div style="max-width:60ch;">
        <span class="eyebrow">${esc(d.eyebrow)}</span>
        <h1 class="h1 mt-2">${esc(d.h1)}</h1>
        <p class="lead mt-3">${esc(d.sub)}</p>
      </div>

      <div class="filter-bar mt-5">
        <div class="filter-chips" role="group">
          <button type="button" class="filter-chip active" data-blog-filter="all">${esc(d.filterAll)}</button>
          <button type="button" class="filter-chip" data-blog-filter="qatar-gcc">${esc(d.filterQatar)}</button>
          <button type="button" class="filter-chip" data-blog-filter="halal">${esc(d.filterHalal)}</button>
          <button type="button" class="filter-chip" data-blog-filter="basics">${esc(d.filterBasics)}</button>
        </div>
      </div>

      <div class="blog-list">
        ${posts.map((p) => `
          <a href="${path}${p.slug}/" class="blog-row" data-blog-card data-blog-cat="${p.category}">
            <div class="blog-meta">
              <span class="type-badge">${esc(isAr ? p.categoryLabelAr : p.categoryLabelEn)}</span>
              <span>${esc(isAr ? p.readTimeAr : p.readTimeEn)}</span>
            </div>
            <div>
              <h2 class="blog-row-title">${esc(p[lang].h1)}</h2>
              <p class="blog-row-lead">${esc(p[lang].lead)}</p>
            </div>
            <span style="font-weight:800;font-size:0.88rem;color:var(--emerald);white-space:nowrap;">${esc(d.readArticle)}</span>
          </a>
        `).join('')}
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [{ '@type': 'Blog', name: d.metaTitle, url: `${SITE.origin}${path}`, description: d.metaDesc }]);

  return renderLayout({
    lang, path, enPath: '/blog/', arPath: '/ar/blog/',
    title: d.metaTitle, description: d.metaDesc, activeNav: path,
    extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

export function renderArticlePage(guide, lang, baseDir = 'blog') {
  const isAr = lang === 'ar';
  const g = guide[lang];
  const enPath = `/${baseDir}/${guide.slug}/`;
  const arPath = `/ar/${baseDir}/${guide.slug}/`;
  const path = isAr ? arPath : enPath;
  const canonicalOverride = baseDir === 'guides'
    ? (isAr ? `/ar/blog/${guide.slug}/` : `/blog/${guide.slug}/`)
    : null;
  const blogHubHref = isAr ? '/ar/blog/' : '/blog/';
  const otherPosts = Object.values(GUIDES).filter((p) => p.slug !== guide.slug);

  const content = `
  <section class="section">
    <div class="container">
      <a href="${blogHubHref}" class="back-pill">${isAr ? 'العودة إلى المدونة →' : '← All Blog Posts'}</a>

      <div style="max-width:70ch;">
        <div class="blog-meta">
          <span class="eyebrow">${esc(g.eyebrow)}</span>
          <span>${esc(isAr ? guide.readTimeAr : guide.readTimeEn)}</span>
        </div>
        <h1 class="h1 mt-3" style="font-size:clamp(2.1rem,4.2vw,3.3rem);">${esc(g.h1)}</h1>
        <p class="lead mt-3">${esc(g.lead)}</p>
      </div>

      <div class="legal-layout mt-5">
        <aside>
          <nav class="toc-box" aria-label="${isAr ? 'محتويات المقال' : 'In this post'}">
            <p>${isAr ? 'في هذا المقال' : 'In this post'}</p>
            <ul>
              ${g.toc.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}
            </ul>
          </nav>
        </aside>

        <div>
          <article class="card p-8 prose">
            ${g.bodyHtml}
          </article>

          <div class="mt-6">
            <h2 class="h2">${isAr ? 'أسئلة شائعة' : 'Common Questions'}</h2>
            ${renderFaqAccordion(g.faqs)}
          </div>

          <div class="mt-6">
            <h3 class="h3">${isAr ? 'مقالات أخرى' : 'Keep reading'}</h3>
            <div class="blog-list" style="margin-top:14px;">
              ${otherPosts.slice(0, 2).map((p) => `
                <a href="${blogHubHref}${p.slug}/" class="blog-row">
                  <span class="type-badge">${esc(isAr ? p.categoryLabelAr : p.categoryLabelEn)}</span>
                  <h4 class="blog-row-title" style="font-size:1.1rem;">${esc(p[lang].h1)}</h4>
                  <span style="font-weight:800;font-size:0.84rem;color:var(--emerald);">${isAr ? 'اقرأ ←' : 'Read →'}</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'BlogPosting',
      headline: g.h1, description: g.metaDesc, inLanguage: lang,
      datePublished: guide.datePublished, dateModified: guide.dateModified,
      author: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      mainEntityOfPage: `${SITE.origin}${canonicalOverride || path}`
    },
    { '@type': 'FAQPage', mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ]);

  return renderLayout({
    lang, path, canonicalOverride, enPath: `/blog/${guide.slug}/`, arPath: `/ar/blog/${guide.slug}/`,
    title: g.metaTitle, description: g.metaDesc, activeNav: blogHubHref, jsonLd, content
  });
}

/* ============================================================================
   9. NEXT-GEN SILICON VALLEY SUPPORT CENTER (AI Concierge + Support Team)
   ============================================================================ */
export function renderSupportPage(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.support[lang];
  const path = isAr ? '/ar/help-support/' : '/help-support/';

  const content = `
  <section class="section">
    <div class="container">
      <div style="max-width:60ch;">
        <span class="eyebrow">${esc(d.eyebrow)}</span>
        <h1 class="h1 mt-2" style="font-size:clamp(2.2rem,4.5vw,3.5rem);">${esc(d.h1)}</h1>
        <p class="lead mt-3">${esc(d.sub)}</p>
      </div>

      <div class="support-grid">
        <!-- Left Rail: Direct Email Support + Quick Self-Service Topics -->
        <aside style="display:flex;flex-direction:column;gap:16px;">
          <div class="card p-6">
            <h2 class="h3">${isAr ? 'تحدث مع فريق الدعم' : 'Talk to our support team'}</h2>
            <p class="mt-2 text-muted" style="font-size:0.86rem;line-height:1.6;">
              ${isAr ? 'للاستفسارات الخاصة بحسابك أو الفواتير أو الحذف، راسل فريق الدعم مباشرة.' : 'For account specific issues, billing questions, or feedback, email our support team directly.'}
            </p>
            <a href="mailto:${SITE.email}?subject=Sayal%20Support" class="btn btn-dark mt-3" style="width:100%;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
              <span>${isAr ? 'مراسلة فريق الدعم' : 'Email support team'}</span>
            </a>
            <p class="mt-2 text-muted" style="font-size:0.78rem;text-align:center;margin-bottom:0;">${SITE.email}</p>
          </div>

          <div>
            <p style="margin:0 0 10px;font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--muted);">
              ${isAr ? 'مواضيع شائعة' : 'Common topics'}
            </p>
            <div class="support-topic-list">
              ${d.topics.map((t) => `
                <button type="button" class="support-topic-btn" data-chat-chip="${esc(t.q)}">
                  <span>${esc(t.title)}</span>
                  <span style="color:var(--emerald);" aria-hidden="true">${isAr ? '←' : '→'}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </aside>

        <!-- Right Main Stage: Streaming Sayal Support AI Concierge -->
        <div id="support-chat" class="chat-shell" data-ai-endpoint="https://sayal-support-ai.sayal.workers.dev/chat">
          <div class="chat-header">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="width:40px;height:40px;border-radius:12px;background:#FAF9F6;display:flex;align-items:center;justify-content:center;padding:6px;">
                <img src="/LogoSayal_256px_transparent.png" alt="${esc(d.botName)}" width="26" height="26" />
              </span>
              <div>
                <strong style="display:block;font-size:0.98rem;">${esc(d.botName)}</strong>
                <span style="display:inline-flex;align-items:center;gap:6px;font-size:0.76rem;color:var(--emerald-bright);">
                  <span class="pulse-dot" style="width:6px;height:6px;"></span>${esc(d.botStatus)}
                </span>
              </div>
            </div>
            <a href="mailto:${SITE.email}?subject=Sayal%20Support" class="btn btn-emerald-soft" style="padding:7px 14px;font-size:0.78rem;">
              ${isAr ? 'مراسلة فريق الدعم' : 'Email support team'}
            </a>
          </div>

          <div id="chat-messages" class="chat-messages" aria-live="polite">
            <div class="chat-msg bot">${esc(d.welcome)}</div>
          </div>

          <form id="chat-form" class="chat-input-bar" autocomplete="off">
            <input id="chat-input" type="text" class="chat-input" placeholder="${esc(d.inputPh)}" aria-label="${esc(d.inputPh)}" required />
            <button type="submit" class="chat-send">${esc(d.sendBtn)}</button>
          </form>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [{ '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: d.metaTitle, description: d.metaDesc, inLanguage: lang }]);

  return renderLayout({
    lang, path, enPath: '/help-support/', arPath: '/ar/help-support/',
    title: d.metaTitle, description: d.metaDesc, activeNav: path,
    extraScripts: ['/assets/sayal-support-ai.js'], jsonLd, content
  });
}

/* ============================================================================
   10. VERBATIM LOCKED LEGAL PAGES (/privacy/, /terms/, /delete-account/)
   ============================================================================ */
export function renderLegalPage({ path, title, description, eyebrow, heading, updated, toc, bodyHtml }) {
  const content = `
  <section class="section">
    <div class="container">
      <div style="max-width:72ch;">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h1 class="h1 mt-2" style="font-size:clamp(2rem,4vw,3rem);">${esc(heading)}</h1>
        <p class="mt-2 text-muted" style="font-size:0.88rem;">${esc(updated)}</p>
      </div>
      <div class="legal-layout mt-5">
        <aside>
          <nav class="toc-box" aria-label="On this page">
            <p>On this page</p>
            <ul>${toc.map((item) => `<li><a href="#${item.id}">${esc(item.label)}</a></li>`).join('')}</ul>
          </nav>
        </aside>
        <article class="card p-8 legal-body">
${bodyHtml}
        </article>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd('en', [{ '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: title, description, inLanguage: 'en' }]);
  return renderLayout({ lang: 'en', path, title, description, jsonLd, content });
}

export function renderDeleteAccountPage({ path, title, description, updated, intro, bodyHtml }) {
  const content = `
  <section class="section">
    <div class="container-narrow">
      <span class="eyebrow">Account</span>
      <h1 class="h1 mt-2" style="font-size:clamp(2rem,4vw,3rem);">Delete your Sayal account</h1>
      <p class="mt-2 text-muted" style="font-size:0.88rem;">${esc(updated)}</p>
      <div class="card p-8 mt-5">
        <div style="display:flex;align-items:flex-start;gap:16px;padding-bottom:22px;margin-bottom:24px;border-bottom:1px solid var(--line);">
          <div style="width:46px;height:46px;border-radius:14px;background:rgba(21,109,63,0.1);border:1px solid rgba(21,109,63,0.22);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--emerald);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4.5 8-11.5V5l-8-3-8 3v5.5C4 17.5 12 22 12 22Z"/></svg>
          </div>
          <div>
            <p style="margin:0;font-weight:700;font-size:0.96rem;color:var(--ink);">${esc(intro.heading)}</p>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--muted);line-height:1.6;">${esc(intro.body)}</p>
          </div>
        </div>
        <div class="legal-body">
${bodyHtml}
        </div>
        <div class="grid-2 mt-5" style="padding-top:24px;border-top:1px solid var(--line);">
          <a href="mailto:support@sayal.qa?subject=Delete%20my%20Sayal%20account" class="btn btn-dark">Email a deletion request</a>
          <a href="/" class="btn btn-ghost">Back to Sayal</a>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd('en', [{ '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: title, description, inLanguage: 'en' }]);
  return renderLayout({ lang: 'en', path, title, description, jsonLd, content });
}
