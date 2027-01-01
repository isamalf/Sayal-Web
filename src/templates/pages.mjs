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
    return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>';
  }
  if (kind === 'ai') {
    return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>';
  }
  if (kind === 'halal') {
    return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4.5 8-11.5V5l-8-3-8 3v5.5C4 17.5 12 22 12 22Z"/><path d="m9 12 2 2 4-4"/></svg>';
  }
  return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/></svg>';
}

/* ============================================================================
   REUSABLE CALCULATOR COMPONENT (Pre-populated with Reference Price + Live Sync)
   ============================================================================ */
export function renderCalculatorWidget(lang, tickerContext = null, showTickerPicker = false) {
  const isAr = lang === 'ar';
  const activeStock = tickerContext || STOCKS[0];
  const defaultPrice = activeStock.refPriceUsd.toFixed(2);
  const tickerLabel = activeStock.ticker;

  return `<div class="calc-card" data-qar-calculator>
    <div class="calc-tabs" role="tablist">
      <button type="button" class="calc-tab active" data-calc-mode="instant" role="tab">${isAr ? 'التحويل والأسهم الجزئية' : 'Instant & Fractional'}</button>
      <button type="button" class="calc-tab" data-calc-mode="payday" role="tab">${isAr ? 'محاكي الادخار الشهري' : 'Payday What-If'}</button>
    </div>

    <div class="calc-ccy-row" role="group" aria-label="${isAr ? 'اختر العملة' : 'Select currency'}">
      ${CURRENCIES.map((c, idx) => `
        <button type="button" class="calc-ccy-btn${idx === 0 ? ' active' : ''}" data-calc-ccy="${c.code}">
          ${c.code}${c.pegged && c.code !== 'USD' ? ` (${c.rate})` : ''}
        </button>
      `).join('')}
    </div>

    <!-- Panel 1: Instant Conversion & Fractional Shares -->
    <div data-calc-panel="instant">
      ${showTickerPicker ? `
      <div class="calc-field">
        <label class="calc-label" for="calc-ticker-select">
          <span>${isAr ? 'اختر السهم أو الصندوق (يتحدّث الشارت تلقائياً)' : 'Select US Stock or ETF (syncs live chart)'}</span>
        </label>
        <select id="calc-ticker-select" class="calc-select" data-calc-ticker>
          ${STOCKS.map((s) => `<option value="${s.ticker}" data-ref-price="${s.refPriceUsd.toFixed(2)}" data-tv-symbol="${s.tvSymbol}">${s.ticker} · ${esc(s[lang].shortName)}</option>`).join('')}
        </select>
      </div>` : ''}

      <div class="calc-field">
        <label class="calc-label" for="calc-amt-${tickerLabel}">
          <span>${isAr ? 'المبلغ بعملتك المختارة' : 'Budget in selected currency'}</span>
        </label>
        <input id="calc-amt-${tickerLabel}" type="number" min="0" step="any" value="1000" class="calc-input tabular" data-calc-amount />
        <div class="quick-chips">
          ${[500, 1000, 5000, 10000].map((v) => `<button type="button" class="quick-chip tabular" data-quick-amt="${v}">${v.toLocaleString('en-US')}</button>`).join('')}
        </div>
      </div>

      <div class="calc-field">
        <label class="calc-label" for="calc-price-${tickerLabel}">
          <span>${isAr ? 'سعر السهم بالدولار (مرجعي — عدّله ليطابق الشارت الحي)' : 'USD share price (reference — match live chart)'}</span>
        </label>
        <input id="calc-price-${tickerLabel}" type="number" min="0" step="any" value="${defaultPrice}" class="calc-input tabular" data-calc-price />
      </div>

      <div class="calc-result-box">
        <div class="calc-result-grid">
          <div>
            <div class="calc-result-label">${isAr ? 'القوة الشرائية بالدولار' : 'Exact USD buying power'}</div>
            <div class="calc-result-val emerald tabular" data-calc-usd>$274.73</div>
          </div>
          <div>
            <div class="calc-result-label">${isAr ? 'الأسهم الجزئية التقديرية' : 'Estimated shares'}</div>
            <div class="calc-result-val tabular" data-calc-shares>—</div>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;justify-content:space-between;font-size:0.8rem;color:var(--muted-dark);">
          <span>${isAr ? 'تكلفة سهم واحد بعملتك:' : '1 full share in selected currency:'}</span>
          <strong class="tabular" style="color:#FFFFFF;" data-calc-share-local>—</strong>
        </div>
        <div class="calc-rate-note" data-calc-rate-note></div>
      </div>
    </div>

    <!-- Panel 2: Payday What-If Simulator -->
    <div data-calc-panel="payday" class="hidden">
      <div class="calc-field">
        <div class="calc-label">
          <span>${isAr ? 'الادخار الشهري' : 'Monthly contribution'}</span>
          <strong class="tabular" style="color:var(--ink);" data-payday-monthly-val>1,000 QAR</strong>
        </div>
        <input type="range" min="100" max="20000" step="100" value="1000" class="calc-range" data-payday-monthly aria-label="${isAr ? 'الادخار الشهري' : 'Monthly contribution'}" />
      </div>

      <div class="calc-field">
        <div class="calc-label">
          <span>${isAr ? 'المدة الزمنية' : 'Time horizon'}</span>
          <strong class="tabular" style="color:var(--ink);" data-payday-years-val>5 yrs</strong>
        </div>
        <input type="range" min="1" max="10" step="1" value="5" class="calc-range" data-payday-years aria-label="${isAr ? 'المدة الزمنية بالسنوات' : 'Time horizon in years'}" />
      </div>

      <div class="calc-field">
        <div class="calc-label"><span>${isAr ? 'معدل عائد سنوي افتراضي (توضيحي)' : 'Illustrative annual return'}</span></div>
        <div class="calc-ccy-row" style="margin-bottom:0;">
          <button type="button" class="calc-ccy-btn" data-return-rate="0.05">${isAr ? 'تحفّظي (5%)' : 'Conservative (5%)'}</button>
          <button type="button" class="calc-ccy-btn active" data-return-rate="0.08">${isAr ? 'معتدل (8%)' : 'Moderate (8%)'}</button>
          <button type="button" class="calc-ccy-btn" data-return-rate="0.10">${isAr ? 'تاريخي (10%)' : 'Historical (10%)'}</button>
        </div>
      </div>

      <div class="calc-result-box">
        <div class="calc-result-grid">
          <div>
            <div class="calc-result-label">${isAr ? 'إجمالي المبالغ المدفوعة' : 'Total contributed'}</div>
            <div class="calc-result-val tabular" data-payday-contrib>—</div>
          </div>
          <div>
            <div class="calc-result-label">${isAr ? 'القيمة التقديرية المحتملة' : 'Illustrative projection'}</div>
            <div class="calc-result-val emerald tabular" data-payday-projected>—</div>
          </div>
        </div>
        <div class="payday-chart-wrap" data-payday-chart></div>
        <p style="margin:10px 0 0;font-size:0.7rem;color:var(--muted-dark);">
          ${isAr ? 'توقّع تعليمي توضيحي فقط — لا يمثّل عوائد مضمونة. ينطوي الاستثمار في الأسواق على مخاطر.' : 'Illustrative educational projection — not guaranteed returns. Market investing involves risk.'}
        </p>
      </div>
    </div>
  </div>`;
}

/* ============================================================================
   1. HOMEPAGE (Real iPhone 16 Pro Screenshots + Unified Obsidian Stage + Zero QR)
   ============================================================================ */
export function renderHome(lang) {
  const isAr = lang === 'ar';
  const d = HOME[lang];
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const blogHref = isAr ? '/ar/blog/' : '/blog/';
  const featuredTickers = ['NVDA', 'AAPL', 'MSFT', 'TSLA', 'SPUS', 'HLAL', 'VOO', 'QQQ'];
  const blogPreview = Object.values(GUIDES).slice(0, 3);
  const heroHeadline = isAr
    ? 'الأسهم الأمريكية بالريال.<br><span class="h1-accent">بكل وضوح.</span>'
    : 'US stocks in QAR.<br><span class="h1-accent">Zero guesswork.</span>';

  const content = `
  <!-- MONUMENTAL CENTERED EDITORIAL HERO + INTERACTIVE 3-IPHONE STUDIO FAN -->
  <section class="hero-editorial">
    <div class="container">
      <div class="hero-center-stack">
        <span class="eyebrow"><span class="pulse-dot"></span>${esc(d.eyebrow)}</span>
        <h1 class="h1 mt-3">${heroHeadline}</h1>
        <p class="lead mt-3" style="max-width:52ch;">${esc(d.subtitle)}</p>

        <div class="mt-4">${storeButtons(lang, 'dark')}</div>

        <div class="hero-proof-strip">
          ${d.metrics.map((m) => `<span><strong class="tabular">${esc(m.val)}</strong> ${esc(m.label)}</span>`).join('')}
        </div>
      </div>

      <!-- INTERACTIVE 3-IPHONE STUDIO FAN (REAL SAYAL IOS APP SCREENS) -->
      <div class="trio-stage">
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
          ${d.screenTabs.map((t, i) => `
            <button type="button" class="screen-tab${i === 0 ? ' active' : ''}" data-screen-tab="${t.key}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}">${esc(t.label)}</button>
          `).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- SEAMLESS OBSIDIAN LIVE MARKET RIBBON (Zero Ugly Top Skeleton Flash) -->
  ${renderTickerTape(lang)}

  <!-- ASYMMETRIC OBSIDIAN EDITORIAL BENTO (Robinhood / Apple / Linear Craft) -->
  <section id="features" class="section" data-reveal>
    <div class="container">
      <div class="obsidian-panel bento-obsidian-wrap">
        <div style="position:relative;z-index:2;max-width:60ch;">
          <span class="eyebrow eyebrow-dark">${esc(d.stageEyebrow)}</span>
          <h2 class="h2 mt-3" style="color:#FFFFFF;">${esc(d.stageTitle)}</h2>
          <p class="mt-3 text-muted-dark" style="font-size:1.02rem;line-height:1.7;">${esc(d.stageSub)}</p>
        </div>

        <div class="bento-asym">
          <!-- Tile 1 (7-col): Interactive 100,000 QAR Practice Allocator -->
          <article class="bento-tile span-7">
            <div>
              <span class="bento-kicker">${featureIconSvg('practice')}<span>${esc(d.features[0].stat)}</span></span>
              <h3 class="mt-2">${esc(d.features[0].title)}</h3>
              <p>${esc(d.features[0].desc)}</p>
            </div>
            <div class="mini-sim-box">
              <div style="display:flex;justify-content:space-between;align-items:baseline;font-size:0.8rem;color:var(--muted-dark);">
                <span>${isAr ? 'جرّب توزيع محفظة التدريب:' : 'Try sizing a virtual practice position:'}</span>
                <strong id="bento-practice-val" class="tabular" style="font-size:1.15rem;color:#FFFFFF;">25,000 ${isAr ? 'ر.ق' : 'QAR'}</strong>
              </div>
              <input id="bento-practice-slider" type="range" min="5000" max="100000" step="5000" value="25000" class="calc-range mt-2" aria-label="${isAr ? 'تحديد مبلغ محفظة التدريب' : 'Adjust virtual practice amount'}" />
              <div class="mini-stat-row tabular">
                <div class="mini-stat-pill">USD<span id="bento-practice-usd">$6,868</span></div>
                <div class="mini-stat-pill">50% NVDA<span id="bento-practice-nvda">24.8 sh</span></div>
                <div class="mini-stat-pill">50% SPUS<span id="bento-practice-spus">79.5 sh</span></div>
              </div>
            </div>
          </article>

          <!-- Tile 2 (5-col): Sayal AI 2.0 Briefs -->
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
              <p style="margin:8px 0 0;font-size:0.82rem;color:#E2EAE5;line-height:1.6;">
                ${isAr ? '«نمو مراكز البيانات ومنظومة CUDA يقودان الهوامش، مع تقلّب أعلى حول نتائج كل ربع سنة.»' : '"Data-center compute and CUDA retention anchor margins; expect elevated volatility around quarterly guidance."'}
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
              <div class="aaoifi-metric"><strong>&lt;5%</strong><span>${isAr ? 'إيراد غير متوافق' : 'Non-Perm. Rev'}</span></div>
            </div>
          </article>

          <!-- Tile 4 (7-col): Built for Qatar & the GCC -->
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

  <!-- LIVE MARKET & TOOLS STRIP -->
  <section class="section-tight" data-reveal>
    <div class="container">
      ${renderMarketStatusStrip(lang)}

      <div class="mt-6">
        <span class="eyebrow">${esc(d.marketSectionEyebrow)}</span>
        <h2 class="h2 mt-2">${esc(d.marketSectionTitle)}</h2>
        <p class="lead mt-2" style="max-width:58ch;">${esc(d.marketSectionSub)}</p>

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

        <div class="market-strip-grid">
          ${d.toolCards.map((tc) => `
            <a href="${tc.href}" class="card card-interactive p-8" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
              <div>
                <span class="type-badge">${esc(tc.tag)}</span>
                <h3 class="h3 mt-2">${esc(tc.title)}</h3>
                <p class="mt-2 text-muted" style="font-size:0.93rem;margin-bottom:0;">${esc(tc.desc)}</p>
              </div>
              <span style="font-weight:800;font-size:0.88rem;color:var(--emerald);">${esc(tc.cta)}</span>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- EDITORIAL BLOG PREVIEW STRIP -->
  <section class="section-tight" data-reveal>
    <div class="container">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;">
        <div>
          <span class="eyebrow">${isAr ? 'مدونة سيال' : 'Sayal Blog'}</span>
          <h2 class="h2 mt-2">${isAr ? 'أدلة ومقالات للمستثمر الخليجي.' : 'Read before you invest.'}</h2>
        </div>
        <a href="${blogHref}" class="btn btn-ghost">${isAr ? 'جميع المقالات ←' : 'All articles →'}</a>
      </div>

      <div class="blog-grid-3">
        ${blogPreview.map((p) => `
          <a href="${blogHref}${p.slug}/" class="blog-card">
            <div>
              <div class="blog-meta">
                <span class="type-badge">${esc(isAr ? p.categoryLabelAr : p.categoryLabelEn)}</span>
                <span>${esc(isAr ? p.readTimeAr : p.readTimeEn)}</span>
              </div>
              <h3 class="h3 mt-3">${esc(p[lang].h1)}</h3>
              <p class="mt-2 text-muted" style="font-size:0.88rem;line-height:1.65;margin-bottom:0;">${esc(p[lang].lead)}</p>
            </div>
            <span style="font-weight:800;font-size:0.85rem;color:var(--emerald);">${isAr ? 'اقرأ المقال ←' : 'Read article →'}</span>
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

  <!-- OBSIDIAN CONTACT CARD (Original Formspree xwleypvo Preserved) -->
  <section id="contact" class="section" data-reveal>
    <div class="container-narrow">
      <div class="obsidian-panel p-8">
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
    {
      '@type': 'FAQPage',
      mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    }
  ]);

  return renderLayout({
    lang,
    path: isAr ? '/ar/' : '/',
    enPath: '/',
    arPath: '/ar/',
    title: d.metaTitle,
    description: d.metaDesc,
    showTicker: false,
    jsonLd,
    content
  });
}

/* ============================================================================
   2. DOWNLOAD HUB (Zero QR Clutter + Real iPhone Hardware Preview)
   ============================================================================ */
export function renderDownload(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.download[lang];
  const path = isAr ? '/ar/download/' : '/download/';
  const content = `
  <section class="section">
    <div class="container">
      <div class="obsidian-panel p-8">
        <div class="hero-grid" style="position:relative;z-index:2;">
          <div>
            <span class="eyebrow eyebrow-dark"><span class="pulse-dot"></span>${esc(d.eyebrow)}</span>
            <h1 class="h1 mt-3" style="color:#FFFFFF;">${esc(d.h1)}</h1>
            <p class="mt-3 text-muted-dark" style="font-size:1.06rem;max-width:46ch;">${esc(d.sub)}</p>
            <div class="mt-4">${storeButtons(lang, 'light')}</div>
          </div>
          <div style="display:flex;justify-content:center;">
            <div class="iphone-hardware" style="width:min(268px,76vw);">
              <div class="iphone-display">
                <img src="/assets/screen-home.webp" alt="${isAr ? 'تطبيق سيال' : 'Sayal App'}" width="740" height="1604" class="iphone-screen-img active" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid-3 mt-5">
        ${d.highlights.map((h) => `
          <article class="card p-6">
            <h2 class="h3">${esc(h.title)}</h2>
            <p class="mt-2 text-muted" style="font-size:0.92rem;margin-bottom:0;">${esc(h.desc)}</p>
          </article>
        `).join('')}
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
   3. V6.6 REFERRAL INVITE PAGE (Clean Obsidian Card, Zero QR Clutter)
   ============================================================================ */
export function renderInvite(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.invite[lang];
  const path = isAr ? '/ar/invite/' : '/invite/';

  const content = `
  <section class="section" id="invite-app">
    <div class="container">
      <div class="obsidian-panel invite-card">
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
    extraScripts: ['/assets/sayal-tools.js'],
    content
  });
}

/* ============================================================================
   4. MARKETS DIRECTORY (No Clunky Breadcrumbs)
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
      <p class="lead mt-3" style="max-width:62ch;">${esc(d.sub)}</p>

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
            <div class="tv-skeleton">${isAr ? 'جارٍ تحميل بيانات السوق المباشرة من TradingView...' : 'Loading live market summary from TradingView...'}</div>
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
    title: d.metaTitle, description: d.metaDesc, showTicker: true, activeNav: path,
    extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   5. FLAGSHIP STOCK / ETF DETAIL PAGE (30 PAGES)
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

      <div style="max-width:78ch;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <span class="eyebrow">${stock.exchange}: ${stock.ticker}</span>
          <span class="type-badge">${esc(info.sector)}</span>
          <span class="type-badge tabular">${isAr ? 'ربط رسمي: 3.64 ر.ق / دولار' : 'Official Peg: 3.64 QAR / USD'}</span>
        </div>
        <h1 class="h1 mt-2" style="font-size:clamp(1.95rem,4.1vw,3.2rem);">${esc(info.h1)}</h1>
        <p class="lead mt-3">${esc(info.geoSummary)}</p>
      </div>

      <div class="stock-hero-grid">
        <div class="tv-stage">
          <div class="tv-stage-head">
            <div>
              <strong style="font-size:1.05rem;">${stock.ticker} · ${esc(info.name)}</strong>
              <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'رسم بياني حي عبر TradingView' : 'Live interactive chart via TradingView'}</div>
            </div>
            <div class="tv-tf-bar" role="group" aria-label="${isAr ? 'الإطار الزمني' : 'Chart timeframe'}">
              ${['1D', '1M', '3M', '1Y', 'ALL'].map((tf) => `
                <button type="button" class="tv-tf-btn${tf === '1M' ? ' active' : ''}" data-tv-tf="${tf}">${tf}</button>
              `).join('')}
            </div>
          </div>

          <div class="tv-widget-shell" data-tv-widget="tv-mini-chart">
            <div class="tv-skeleton">${isAr ? `جارٍ تحميل شارت ${stock.ticker} الحي...` : `Loading live ${stock.ticker} chart...`}</div>
            <tv-mini-chart data-stock-chart symbol="${stock.tvSymbol}" theme="dark" time-frame="1M" ${isAr ? 'locale="ar_AE"' : ''}></tv-mini-chart>
          </div>
          <p style="margin:12px 0 0;font-size:0.74rem;color:var(--muted-dark);">
            ${isAr ? 'البيانات الحية معروضة من TradingView بالدولار الأمريكي. الحاسبة المجاورة مهيّأة مسبقاً وتتيح التعديل الدقيق ومقارنة عملات الخليج.' : 'Live quotes come from TradingView in USD. The adjacent calculator is pre-populated and editable to match the exact live quote.'}
          </p>
        </div>

        ${renderCalculatorWidget(lang, stock, false)}
      </div>

      <div class="grid-2 mt-5">
        <article class="card p-8">
          <h2 class="h2" style="font-size:1.55rem;">${esc(info.businessTitle)}</h2>
          <p class="mt-3 text-muted" style="line-height:1.75;">${esc(info.businessBody)}</p>
          <h3 class="h3 mt-4">${isAr ? 'أبرز محرّكات الأداء' : 'Key Value Drivers'}</h3>
          <ul class="prose mt-2" style="margin-bottom:0;">
            ${info.drivers.map((dr) => `<li>${esc(dr)}</li>`).join('')}
          </ul>
        </article>

        <article class="card p-8" style="display:flex;flex-direction:column;justify-content:space-between;gap:20px;">
          <div>
            <h2 class="h2" style="font-size:1.55rem;">${isAr ? `نظرة لمستثمري قطر والخليج حول ${stock.ticker}` : `Why Qatar & GCC Investors Watch ${stock.ticker}`}</h2>
            <p class="mt-3 text-muted" style="line-height:1.75;">${esc(info.gccContext)}</p>
          </div>
          <div style="background:var(--bg);border:1px solid var(--line);border-inline-start:3px solid var(--emerald);border-radius:14px;padding:16px 18px;font-size:0.88rem;">
            <strong>${isAr ? 'معيار أيوفي 21 (تعليمي):' : 'AAOIFI Standard 21 Framework:'}</strong>
            ${isAr
              ? `يقيّم الفحص الشرعي طبيعة النشاط الأساسي وثلاث نسب مالية (&lt;30% ديون ربوية، &lt;30% ودائع ربوية، &lt;5% إيرادات غير متوافقة). <a href="${aaoifiHref}" style="color:var(--emerald);font-weight:700;text-decoration:underline;">اقرأ المقال الكامل</a>.`
              : `Shariah equity screening checks core business activities alongside three quarterly ratios (&lt;30% interest-bearing debt, &lt;30% interest deposits, &lt;5% non-permissible income). <a href="${aaoifiHref}" style="color:var(--emerald);font-weight:700;text-decoration:underline;">Read the full article</a>.`
            }
          </div>
        </article>
      </div>

      <div class="obsidian-panel teaser-card mt-5">
        <div class="teaser-grid">
          <div>
            <span class="eyebrow eyebrow-dark">${isAr ? 'سيال الذكي · فحص أيوفي 21' : 'Sayal AI · AAOIFI Standard 21'}</span>
            <h2 class="h2 mt-2" style="color:#FFFFFF;font-size:clamp(1.45rem,2.6vw,2rem);">
              ${isAr ? `هل تريد ملخص سيال الذكي وفحص أيوفي 21 المحدّث لسهم ${stock.ticker}؟` : `Want Sayal AI's live brief & AAOIFI Standard 21 check on ${stock.ticker}?`}
            </h2>
            <p class="mt-2 text-muted-dark" style="font-size:0.94rem;">
              ${isAr ? 'افتح النسب الفصلية المحدّثة، وملخص سيال الذكي بالعربية والإنجليزية، واختبر السهم في محفظة التدريب بقيمة 100,000 ر.ق بدون مخاطرة.' : 'Unlock refreshed quarterly AAOIFI ratio indicators, plain-language Sayal AI briefs in EN & AR, and test position sizing in 100,000 QAR Practice Mode.'}
            </p>
            <div class="btn-row mt-4">
              <a href="${dlHref}" class="btn btn-primary">${isAr ? `افتح ${stock.ticker} في سيال — 3 فحوصات مجانية/شهر` : `Open ${stock.ticker} in Sayal — 3 free checks/month`}</a>
              <span class="eyebrow eyebrow-dark">${isAr ? 'وضع التدريب 100,000 ر.ق' : '100,000 QAR Practice Mode'}</span>
            </div>
          </div>

          <div class="locked-pills" aria-hidden="true">
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'نسبة الديون الربوية' : 'Debt / Market Cap'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 30%</span></div></div>
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'الودائع الربوية' : 'Interest Deposits'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 30%</span></div></div>
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'إيرادات غير متوافقة' : 'Non-Permissible Rev'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 5%</span></div></div>
            <div class="locked-pill"><div class="locked-pill-label">${isAr ? 'ملخص سيال الذكي' : 'Sayal AI Brief'}</div><div class="locked-pill-blur"><span class="blur-bar"></span><span>${isAr ? 'في التطبيق' : 'In App'}</span></div></div>
          </div>
        </div>
      </div>

      <div class="mt-5">${renderMarketStatusStrip(lang)}</div>

      <div class="mt-6" style="max-width:800px;margin-inline:auto;">
        <h2 class="h2 text-center">${isAr ? `الأسئلة الشائعة حول ${stock.ticker} بالريال القطري` : `${stock.ticker} in QAR — Frequently Asked Questions`}</h2>
        ${renderFaqAccordion(info.faqs)}
      </div>

      <div class="mt-6">
        <h3 class="h3">${isAr ? 'استكشف أسهماً وصناديق أخرى بالريال القطري' : 'Explore more US stocks & ETFs in QAR'}</h3>
        <div class="stock-pills-wrap">
          ${peers.map((p) => `<a href="${isAr ? '/ar/stocks/' : '/stocks/'}${p.slug}/" class="stock-pill"><span>${p.ticker}</span><span class="sub">${esc(p[lang].shortName)}</span></a>`).join('')}
          <a href="${marketsHref}" class="stock-pill" style="background:var(--obsidian);color:#FFFFFF;border-color:var(--obsidian);">${isAr ? 'جميع الأسهم (15) ←' : 'All 15 Stocks & ETFs →'}</a>
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: info.metaTitle, description: info.metaDesc, inLanguage: lang, dateModified: SITE.lastMod },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
      { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${marketsHref}` },
      { '@type': 'ListItem', position: 3, name: `${stock.ticker} (${isAr ? 'ر.ق' : 'QAR'})`, item: `${SITE.origin}${path}` }
    ]},
    { '@type': 'FAQPage', mainEntity: info.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ]);

  return renderLayout({
    lang, path, enPath, arPath, title: info.metaTitle, description: info.metaDesc,
    loadLwc: true, extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   6. QAR & GCC STOCK CALCULATOR TOOL (With Live Synced TradingView Chart + Breakdown)
   ============================================================================ */
export function renderCalculatorPage(lang) {
  const isAr = lang === 'ar';
  const path = isAr ? '/ar/tools/qar-stock-calculator/' : '/tools/qar-stock-calculator/';
  const title = isAr
    ? 'حاسبة الأسهم الأمريكية بالريال القطري وعملات الخليج | سيال'
    : 'QAR & GCC US Stock Calculator + Live Chart | Sayal';
  const desc = isAr
    ? 'اختر أي سهم أو صندوق أمريكي، وشاهد سعره المباشر من TradingView، واحسب القوة الشرائية بالريال القطري (3.64) والدينار الكويتي والأردني والريال العماني والدينار البحريني.'
    : 'Pick any flagship US stock or ETF, view its live TradingView chart alongside the calculator, and compute exact QAR (3.64 peg), KWD, JOD, OMR, and BHD share costs instantly.';

  const first = STOCKS[0];
  const content = `
  <section class="section">
    <div class="container">
      <div style="max-width:68ch;">
        <span class="eyebrow">${isAr ? 'أداة تفاعلية مع شارت حي · قطر والخليج' : 'Interactive Tool + Live Chart · Qatar & GCC'}</span>
        <h1 class="h1 mt-2" style="font-size:clamp(2rem,4.2vw,3.15rem);">${isAr ? 'حاسبة الأسهم الأمريكية بالريال وعملات الخليج' : 'QAR & GCC US Stock Calculator'}</h1>
        <p class="lead mt-3">${esc(desc)}</p>
      </div>

      <div class="stock-hero-grid mt-4">
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="tv-stage">
            <div class="tv-stage-head">
              <div>
                <strong id="calc-live-tv-label" style="font-size:1.05rem;">${first.ticker} · ${esc(first[lang].shortName)}</strong>
                <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'سعر حي مباشر عبر TradingView' : 'Live market quote via TradingView'}</div>
              </div>
            </div>
            <div class="tv-widget-shell" data-tv-widget="tv-mini-chart">
              <div class="tv-skeleton">${isAr ? 'جارٍ تحميل الشارت الحي...' : 'Loading live quote chart...'}</div>
              <tv-mini-chart data-calc-live-tv symbol="${first.tvSymbol}" theme="dark" time-frame="1M" ${isAr ? 'locale="ar_AE"' : ''}></tv-mini-chart>
            </div>
          </div>

          <div class="hours-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${isAr ? 'عدد الأسهم' : 'Quantity'}</th>
                  <th>${isAr ? 'القيمة بالدولار' : 'USD Value'}</th>
                  <th>${isAr ? 'التكلفة بعملتك' : 'Selected Currency'}</th>
                </tr>
              </thead>
              <tbody id="calc-breakdown-body"></tbody>
            </table>
          </div>
        </div>

        <div>
          ${renderCalculatorWidget(lang, first, true)}
        </div>
      </div>

      <h2 class="h2 mt-6">${isAr ? 'أسعار صرف عملات الخليج والمنطقة' : 'Official GCC & Levant Exchange Rates'}</h2>
      <div class="hours-table-wrap mt-3">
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
                <td>${c.pegged ? (isAr ? 'ربط رسمي ثابت' : 'Official Central Bank Peg') : (isAr ? 'سلة عملات (محدّث يومياً)' : 'Basket-Pegged (Daily FX)')}</td>
                <td class="tabular"><strong>${c.rate} ${c.code}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'WebApplication', name: title, url: `${SITE.origin}${path}`, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' } }
  ]);

  return renderLayout({
    lang, path, enPath: '/tools/qar-stock-calculator/', arPath: '/ar/tools/qar-stock-calculator/',
    title, description: desc, activeNav: path, loadLwc: true, extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   7. LIVE DOHA / GCC US MARKET HOURS (Clear Days · Hours · Min · Sec Tiles!)
   ============================================================================ */
export function renderMarketHoursPage(lang) {
  const isAr = lang === 'ar';
  const path = isAr ? '/ar/tools/us-market-hours-qatar/' : '/tools/us-market-hours-qatar/';
  const title = isAr
    ? 'أوقات السوق الأمريكي بتوقيت قطر والخليج (عدّاد مباشر) | سيال'
    : 'US Stock Market Hours in Qatar & GCC (Live Doha Countdown) | Sayal';
  const desc = isAr
    ? 'تعرّف على موعد افتتاح وإغلاق بورصتي نيويورك وناسداك بتوقيت الدوحة والرياض والكويت والمنامة ومسقط وعمّان مع عدّاد تنازلي واضح بالأيام والساعات والدقائق.'
    : 'Live NYSE & NASDAQ countdown in clear Days, Hours, Minutes, and Seconds for Doha (AST) and GCC time zones—auto-adjusted for US Daylight Saving Time and 2027 holidays.';

  const cities = [
    { cityEn: 'Doha, Qatar (AST, UTC+3)', cityAr: 'الدوحة، قطر (UTC+3)', edt: '4:30 PM – 11:00 PM', est: '5:30 PM – 12:00 AM', preEdt: '11:00 AM – 4:30 PM' },
    { cityEn: 'Kuwait City / Riyadh / Manama (UTC+3)', cityAr: 'الكويت / الرياض / المنامة (UTC+3)', edt: '4:30 PM – 11:00 PM', est: '5:30 PM – 12:00 AM', preEdt: '11:00 AM – 4:30 PM' },
    { cityEn: 'Amman, Jordan (UTC+3)', cityAr: 'عمّان، الأردن (UTC+3)', edt: '4:30 PM – 11:00 PM', est: '5:30 PM – 12:00 AM', preEdt: '11:00 AM – 4:30 PM' },
    { cityEn: 'Muscat, Oman / Dubai (UTC+4)', cityAr: 'مسقط، عُمان / دبي (UTC+4)', edt: '5:30 PM – 12:00 AM', est: '6:30 PM – 1:00 AM', preEdt: '12:00 PM – 5:30 PM' },
    { cityEn: 'New York (NYSE / NASDAQ, ET)', cityAr: 'نيويورك (السوق الأمريكي ET)', edt: '9:30 AM – 4:00 PM', est: '9:30 AM – 4:00 PM', preEdt: '4:00 AM – 9:30 AM' }
  ];

  const holidays = [
    { date: '2027-01-01', en: "New Year's Day", ar: 'رأس السنة الميلادية' },
    { date: '2027-01-18', en: 'Martin Luther King, Jr. Day', ar: 'يوم مارتن لوثر كينغ' },
    { date: '2027-02-15', en: "Washington's Birthday (Presidents' Day)", ar: 'يوم الرؤساء' },
    { date: '2027-03-26', en: 'Good Friday', ar: 'الجمعة العظيمة' },
    { date: '2027-05-31', en: 'Memorial Day', ar: 'يوم الذكرى' },
    { date: '2027-06-18', en: 'Juneteenth National Independence Day (Observed)', ar: 'يوم جونتينث (ملاحظ)' },
    { date: '2027-07-05', en: 'Independence Day (Observed)', ar: 'يوم الاستقلال الأمريكي (ملاحظ)' },
    { date: '2027-09-06', en: 'Labor Day', ar: 'عيد العمال الأمريكي' },
    { date: '2027-11-25', en: 'Thanksgiving Day', ar: 'عيد الشكر' },
    { date: '2027-12-24', en: 'Christmas Day (Observed)', ar: 'عيد الميلاد (ملاحظ)' }
  ];

  const content = `
  <section class="section" id="market-hours-app">
    <div class="container">
      <span class="eyebrow">${isAr ? 'توقيت الدوحة والخليج المباشر' : 'Live Doha & GCC Clock'}</span>
      <h1 class="h1 mt-2" style="font-size:clamp(2rem,4.1vw,3.15rem);">${isAr ? 'أوقات السوق الأمريكي بتوقيت قطر (الدوحة)' : 'US Stock Market Hours in Qatar (Doha AST)'}</h1>
      <p class="lead mt-3" style="max-width:62ch;">${esc(desc)}</p>

      <div class="obsidian-panel p-8 mt-4">
        <div class="grid-2" style="align-items:center;position:relative;z-index:2;">
          <div>
            <div class="status-indicator" data-market-status-strip>
              <span class="status-dot" data-status-dot></span>
              <span data-status-label style="font-size:1.1rem;">${isAr ? 'جارٍ التحديث...' : 'Checking live session...'}</span>
            </div>
            <p id="mh-next-label" class="mt-3 text-muted-dark" style="margin-bottom:0;font-size:0.9rem;">—</p>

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

            <p id="mh-dst-badge" class="mt-4" style="font-size:0.82rem;color:#D1D5DB;margin-bottom:0;">—</p>
          </div>

          <div class="grid-2">
            <div style="background:rgba(255,255,255,0.045);border:1px solid var(--line-dark);border-radius:18px;padding:18px;">
              <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'توقيت الدوحة الآن (AST)' : 'Doha Time Now (AST)'}</div>
              <div id="mh-doha-clock" class="tabular mt-2" style="font-size:1.08rem;font-weight:700;">—</div>
            </div>
            <div style="background:rgba(255,255,255,0.045);border:1px solid var(--line-dark);border-radius:18px;padding:18px;">
              <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'توقيت نيويورك الآن (ET)' : 'New York Time Now (ET)'}</div>
              <div id="mh-ny-clock" class="tabular mt-2" style="font-size:1.08rem;font-weight:700;">—</div>
            </div>
          </div>
        </div>
      </div>

      <h2 class="h2 mt-6">${isAr ? 'جدول الجلسات الرسمية في قطر والخليج' : 'NYSE & NASDAQ Session Hours Across Qatar & the GCC'}</h2>
      <div class="hours-table-wrap mt-3">
        <table class="data-table">
          <thead>
            <tr>
              <th>${isAr ? 'المدينة / المنطقة الزمنية' : 'City / Time Zone'}</th>
              <th>${isAr ? 'التوقيت الصيفي الأمريكي (مارس – نوفمبر)' : 'US Summer / EDT (Mar – Nov)'}</th>
              <th>${isAr ? 'التوقيت الشتوي الأمريكي (نوفمبر – مارس)' : 'US Winter / EST (Nov – Mar)'}</th>
              <th>${isAr ? 'ما قبل السوق (صيفي)' : 'Pre-Market (EDT)'}</th>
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

      <h2 class="h2 mt-6">${isAr ? 'عطلات السوق الأمريكي الرسمية لعام 2027' : '2027 US Stock Market Holidays (NYSE & NASDAQ Closed)'}</h2>
      <div class="hours-table-wrap mt-3">
        <table class="data-table">
          <thead>
            <tr>
              <th>${isAr ? 'التاريخ' : 'Date'}</th>
              <th>${isAr ? 'العطلة الرسمية' : 'Holiday'}</th>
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

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'WebApplication', name: title, url: `${SITE.origin}${path}`, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' } }
  ]);

  return renderLayout({
    lang, path, enPath: '/tools/us-market-hours-qatar/', arPath: '/ar/tools/us-market-hours-qatar/',
    title, description: desc, activeNav: path, extraScripts: ['/assets/sayal-tools.js'], jsonLd, content
  });
}

/* ============================================================================
   8. EDITORIAL BLOG HUB (/blog/ + /ar/blog/) & BLOG ARTICLES
   ============================================================================ */
export function renderBlogHub(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.blog[lang];
  const path = isAr ? '/ar/blog/' : '/blog/';
  const posts = Object.values(GUIDES);
  const featured = posts[0];
  const rest = posts.slice(1);

  const content = `
  <section class="section">
    <div class="container">
      <span class="eyebrow">${esc(d.eyebrow)}</span>
      <h1 class="h1 mt-2">${esc(d.h1)}</h1>
      <p class="lead mt-3" style="max-width:60ch;">${esc(d.sub)}</p>

      <!-- Featured Article -->
      <a href="${path}${featured.slug}/" class="obsidian-panel blog-featured mt-5" style="display:grid;">
        <div style="position:relative;z-index:2;">
          <span class="eyebrow eyebrow-dark">${esc(isAr ? featured.categoryLabelAr : featured.categoryLabelEn)} · ${esc(isAr ? featured.readTimeAr : featured.readTimeEn)}</span>
          <h2 class="h2 mt-3" style="color:#FFFFFF;">${esc(featured[lang].h1)}</h2>
          <p class="mt-3 text-muted-dark" style="font-size:0.98rem;line-height:1.7;">${esc(featured[lang].lead)}</p>
          <span class="btn btn-primary mt-4">${esc(d.readArticle)}</span>
        </div>
        <div style="position:relative;z-index:2;display:flex;justify-content:center;">
          <div style="padding:26px;border-radius:24px;background:rgba(255,255,255,0.04);border:1px solid var(--line-dark);width:100%;">
            <div style="font-size:0.75rem;color:var(--emerald-bright);font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">${isAr ? 'أبرز محاور المقال' : 'Inside this article'}</div>
            <ul style="margin:14px 0 0;padding-inline-start:18px;color:#DCE4DF;font-size:0.88rem;line-height:1.85;">
              ${featured[lang].toc.map((t) => `<li>${esc(t.label)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </a>

      <!-- Category Filter -->
      <div class="filter-bar mt-6">
        <div class="filter-chips" role="group">
          <button type="button" class="filter-chip active" data-blog-filter="all">${esc(d.filterAll)}</button>
          <button type="button" class="filter-chip" data-blog-filter="qatar-gcc">${esc(d.filterQatar)}</button>
          <button type="button" class="filter-chip" data-blog-filter="halal">${esc(d.filterHalal)}</button>
          <button type="button" class="filter-chip" data-blog-filter="basics">${esc(d.filterBasics)}</button>
        </div>
      </div>

      <!-- Article Grid -->
      <div class="blog-grid">
        ${posts.map((p) => `
          <a href="${path}${p.slug}/" class="blog-card" data-blog-card data-blog-cat="${p.category}">
            <div>
              <div class="blog-meta">
                <span class="type-badge">${esc(isAr ? p.categoryLabelAr : p.categoryLabelEn)}</span>
                <span>${esc(isAr ? p.readTimeAr : p.readTimeEn)}</span>
                <span>·</span>
                <span class="tabular">${p.dateModified}</span>
              </div>
              <h2 class="h3 mt-3" style="font-size:1.3rem;">${esc(p[lang].h1)}</h2>
              <p class="mt-2 text-muted" style="font-size:0.92rem;line-height:1.68;margin-bottom:0;">${esc(p[lang].lead)}</p>
            </div>
            <span style="font-weight:800;font-size:0.88rem;color:var(--emerald);">${esc(d.readArticle)}</span>
          </a>
        `).join('')}
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'Blog', name: d.metaTitle, url: `${SITE.origin}${path}`, description: d.metaDesc }
  ]);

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
      <a href="${blogHubHref}" class="back-pill">${isAr ? 'العودة إلى المدونة →' : '← All Blog Articles'}</a>

      <div style="max-width:72ch;">
        <div class="blog-meta">
          <span class="eyebrow">${esc(g.eyebrow)}</span>
          <span>${esc(isAr ? guide.readTimeAr : guide.readTimeEn)}</span>
          <span>·</span>
          <span class="tabular">${isAr ? `تحديث: ${guide.dateModified}` : `Updated ${guide.dateModified}`}</span>
        </div>
        <h1 class="h1 mt-3" style="font-size:clamp(2rem,4vw,3.15rem);">${esc(g.h1)}</h1>
        <p class="lead mt-3">${esc(g.lead)}</p>
      </div>

      <div class="legal-layout mt-5">
        <aside>
          <nav class="toc-box" aria-label="${isAr ? 'محتويات المقال' : 'In this article'}">
            <p>${isAr ? 'في هذا المقال' : 'In this article'}</p>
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
            <h2 class="h2">${isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</h2>
            ${renderFaqAccordion(g.faqs)}
          </div>

          <div class="mt-6">
            <h3 class="h3">${isAr ? 'مقالات أخرى من مدونة سيال' : 'More from the Sayal Blog'}</h3>
            <div class="blog-grid" style="margin-top:16px;">
              ${otherPosts.slice(0, 2).map((p) => `
                <a href="${blogHubHref}${p.slug}/" class="blog-card">
                  <div>
                    <span class="type-badge">${esc(isAr ? p.categoryLabelAr : p.categoryLabelEn)}</span>
                    <h4 class="h3 mt-2">${esc(p[lang].h1)}</h4>
                  </div>
                  <span style="font-weight:800;font-size:0.84rem;color:var(--emerald);">${isAr ? 'اقرأ المقال ←' : 'Read article →'}</span>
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
      headline: g.h1,
      description: g.metaDesc,
      inLanguage: lang,
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
      author: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      mainEntityOfPage: `${SITE.origin}${canonicalOverride || path}`
    },
    { '@type': 'FAQPage', mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ]);

  return renderLayout({
    lang, path, canonicalOverride,
    enPath: `/blog/${guide.slug}/`,
    arPath: `/ar/blog/${guide.slug}/`,
    title: g.metaTitle, description: g.metaDesc,
    activeNav: blogHubHref, jsonLd, content
  });
}

/* ============================================================================
   9. HELP & SUPPORT — SAYAL AI CONCIERGE CHATBOT + EMAIL SUPPORT BUTTON
   ============================================================================ */
export function renderSupportPage(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.support[lang];
  const path = isAr ? '/ar/help-support/' : '/help-support/';

  const content = `
  <section class="section">
    <div class="container-narrow">
      <div class="text-center">
        <span class="eyebrow">${esc(d.eyebrow)}</span>
        <h1 class="h1 mt-2" style="font-size:clamp(2.1rem,4.5vw,3.3rem);">${esc(d.h1)}</h1>
        <p class="lead mt-3" style="max-width:54ch;margin-inline:auto;">${esc(d.sub)}</p>
        <div class="mt-4" style="display:flex;justify-content:center;">
          <a href="mailto:${SITE.email}?subject=Sayal%20Support" class="btn btn-dark" style="padding:13px 26px;">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            <span>${esc(d.emailBtn)}</span>
          </a>
        </div>
      </div>

      <!-- Sayal AI Support Concierge (Powered by Gemini 2.5 Flash Worker + Instant Streaming Fallback) -->
      <div id="support-chat" class="chat-shell mt-5" data-ai-endpoint="https://sayal-support-ai.sayal.workers.dev/chat">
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
            ${isAr ? 'مراسلة فريق الدوحة' : 'Email Doha Team'}
          </a>
        </div>

        <div id="chat-messages" class="chat-messages" aria-live="polite">
          <div class="chat-msg bot">${esc(d.welcome)}</div>
        </div>

        <div class="chat-suggestions" aria-label="${isAr ? 'أسئلة شائعة سريعة' : 'Quick questions'}">
          ${d.chips.map((c) => `<button type="button" class="chat-chip" data-chat-chip="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>

        <form id="chat-form" class="chat-input-bar" autocomplete="off">
          <input id="chat-input" type="text" class="chat-input" placeholder="${esc(d.inputPh)}" aria-label="${esc(d.inputPh)}" required />
          <button type="submit" class="chat-send">${esc(d.sendBtn)}</button>
        </form>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: d.metaTitle, description: d.metaDesc, inLanguage: lang }
  ]);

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
            <ul>
              ${toc.map((item) => `<li><a href="#${item.id}">${esc(item.label)}</a></li>`).join('')}
            </ul>
          </nav>
        </aside>
        <article class="card p-8 legal-body">
${bodyHtml}
        </article>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd('en', [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: title, description, inLanguage: 'en' }
  ]);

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

  const jsonLd = baseJsonLd('en', [
    { '@type': 'WebPage', '@id': `${SITE.origin}${path}#webpage`, url: `${SITE.origin}${path}`, name: title, description, inLanguage: 'en' }
  ]);

  return renderLayout({ lang: 'en', path, title, description, jsonLd, content });
}
