import { SITE, CURRENCIES, UI } from '../data/site.mjs';
import { HOME, EXTRA_PAGES } from '../data/home.mjs';
import { STOCKS } from '../data/stocks.mjs';
import {
  esc,
  storeButtons,
  renderFaqAccordion,
  renderMarketStatusStrip,
  renderBreadcrumbs,
  baseJsonLd,
  renderLayout
} from './layout.mjs';

/* ============================================================================
   REUSABLE CALCULATOR COMPONENT (Embedded on Stock Pages + Standalone Tool)
   ============================================================================ */
export function renderCalculatorWidget(lang, tickerContext = null) {
  const isAr = lang === 'ar';
  const defaultPrice = tickerContext ? '' : '150';
  const tickerLabel = tickerContext ? tickerContext.ticker : (isAr ? 'السهم' : 'Stock');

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
      <div class="calc-field">
        <label class="calc-label" for="calc-amt-${tickerLabel}">
          <span>${isAr ? 'المبلغ بعملتك المختارة' : 'Amount in selected currency'}</span>
        </label>
        <input id="calc-amt-${tickerLabel}" type="number" min="0" step="any" value="1000" class="calc-input tabular" data-calc-amount />
        <div class="quick-chips">
          ${[500, 1000, 5000, 10000].map((v) => `<button type="button" class="quick-chip tabular" data-quick-amt="${v}">${v.toLocaleString('en-US')}</button>`).join('')}
        </div>
      </div>

      <div class="calc-field">
        <label class="calc-label" for="calc-price-${tickerLabel}">
          <span>${isAr ? `سعر سهم ${tickerLabel} بالدولار (من الشارت أعلاه)` : `Optional: ${tickerLabel} USD share price from chart`}</span>
        </label>
        <input id="calc-price-${tickerLabel}" type="number" min="0" step="any" value="${defaultPrice}" placeholder="${isAr ? 'مثال: 135.50' : 'e.g. 135.50'}" class="calc-input tabular" data-calc-price />
      </div>

      <div class="calc-result-box">
        <div class="calc-result-grid">
          <div>
            <div class="calc-result-label">${isAr ? 'القوة الشرائية بالدولار' : 'Exact USD buying power'}</div>
            <div class="calc-result-val emerald tabular" data-calc-usd>$274.73</div>
          </div>
          <div>
            <div class="calc-result-label">${isAr ? 'الأسهم الجزئية التقديرية' : 'Estimated fractional shares'}</div>
            <div class="calc-result-val tabular" data-calc-shares>—</div>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;justify-content:space-between;font-size:0.78rem;color:var(--muted-dark);">
          <span>${isAr ? 'سعر السهم الواحد بعملتك:' : '1 full share in selected currency:'}</span>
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
   1. HOMEPAGE (EN + AR)
   ============================================================================ */
export function renderHome(lang) {
  const isAr = lang === 'ar';
  const d = HOME[lang];
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const featuredTickers = ['NVDA', 'AAPL', 'MSFT', 'TSLA', 'SPUS', 'HLAL', 'VOO', 'QQQ'];

  const renderBentoVisual = (kind) => {
    if (kind === 'practice') {
      return `<div class="bento-visual">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="practice-pill">${isAr ? 'وضع التدريب' : 'Practice Mode'}</span>
          <span style="font-size:0.72rem;color:var(--emerald-bright);font-weight:700;">${isAr ? 'صفر مخاطرة' : 'Zero risk'}</span>
        </div>
        <div class="tabular" style="font-size:1.75rem;font-weight:800;margin-top:14px;">100,000 <span style="font-size:0.85rem;color:var(--muted-dark);">${isAr ? 'ر.ق' : 'QAR'}</span></div>
        <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line-dark);display:flex;justify-content:space-between;font-size:0.76rem;color:var(--muted-dark);">
          <span>${isAr ? 'أسعار السوق الأمريكي الحية' : 'Live US market pricing'}</span>
          <span>${isAr ? 'رصيد افتراضي' : 'Virtual funds'}</span>
        </div>
      </div>`;
    }
    if (kind === 'ai') {
      return `<div class="bento-visual">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;">
          <strong style="color:var(--emerald-bright);">NVDA · ${isAr ? 'ملخص سيال الذكي' : 'Sayal AI Brief'}</strong>
          <span style="color:var(--muted-dark);">${isAr ? '3 مجاناً/شهر' : '3 free/mo'}</span>
        </div>
        <p style="margin:10px 0 0;font-size:0.82rem;color:#D1D5DB;line-height:1.55;">
          ${isAr ? '«يقود قطاع مراكز البيانات ومنظومة CUDA نمو الإيرادات، بينما تبقى تقلبات الأرباح الفصلية عاملاً أساسياً للمتابعة.»' : '"Data-center compute and CUDA software retention drive revenue growth; monitor quarterly capex cycles and valuation swings."'}
        </p>
      </div>`;
    }
    if (kind === 'halal') {
      return `<div class="bento-visual">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;">
          <strong>${isAr ? 'ضوابط معيار أيوفي 21' : 'AAOIFI Standard 21 Rules'}</strong>
          <span class="status-chip-pass">${isAr ? 'أداة تعليمية' : 'Educational'}</span>
        </div>
        <div class="metric-bar-row">
          <div class="metric-bar-meta"><span>${isAr ? 'الديون الربوية / القيمة السوقية' : 'Interest-bearing debt / Mkt Cap'}</span><span class="tabular">&lt; 30%</span></div>
          <div class="metric-bar-track"><div class="metric-bar-fill" style="width:72%;"></div></div>
        </div>
        <div class="metric-bar-row">
          <div class="metric-bar-meta"><span>${isAr ? 'الإيرادات غير المتوافقة' : 'Non-permissible revenue'}</span><span class="tabular">&lt; 5%</span></div>
          <div class="metric-bar-track"><div class="metric-bar-fill" style="width:88%;"></div></div>
        </div>
      </div>`;
    }
    return `<div class="bento-visual">
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
        <span style="color:var(--muted-dark);">${isAr ? 'هدف ادخاري' : 'Wealth Goal'}</span>
        <strong class="tabular" style="color:var(--emerald-bright);">74%</strong>
      </div>
      <div class="tabular" style="font-size:1.35rem;font-weight:800;margin-top:6px;">50,000 <span style="font-size:0.8rem;color:var(--muted-dark);">${isAr ? 'ر.ق' : 'QAR'}</span></div>
      <div class="metric-bar-track" style="margin-top:10px;height:8px;"><div class="metric-bar-fill" style="width:74%;"></div></div>
    </div>`;
  };

  const content = `
  <!-- HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow"><span class="pulse-dot"></span>${esc(d.eyebrow)}</span>
        <h1 class="h1 mt-3">${d.h1}</h1>
        <p class="lead mt-3" style="max-width:52ch;">${esc(d.subtitle)}</p>

        <div class="mt-4">
          ${storeButtons(lang, 'dark')}
        </div>

        <div class="mt-3" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
          <button type="button" class="btn btn-ghost desktop-only" data-open-qr style="padding:8px 16px;font-size:0.82rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3"/></svg>
            <span>${esc(d.qrPill)}</span>
          </button>
          <a href="${marketsHref}" class="btn btn-ghost" style="padding:8px 16px;font-size:0.82rem;">${esc(d.exploreAllLabel)}</a>
        </div>

        <div class="hero-trust-row">
          ${d.trustChips.map((c) => `<span class="trust-chip"><strong>${esc(c.strong)}</strong> ${esc(c.text)}</span>`).join('')}
        </div>
      </div>

      <!-- INTERACTIVE IPHONE 16 PRO SHOWCASE (LIGHTWEIGHT CHARTS v5) -->
      <div class="phone-showcase">
        <div class="phone-mode-tabs" role="tablist" aria-label="${isAr ? 'شاشات تطبيق سيال' : 'Sayal app preview screens'}">
          <button type="button" class="phone-mode-tab active" data-phone-mode="portfolio" role="tab" aria-selected="true">${esc(d.phoneTabs.portfolio)}</button>
          <button type="button" class="phone-mode-tab" data-phone-mode="ai" role="tab" aria-selected="false">${esc(d.phoneTabs.ai)}</button>
          <button type="button" class="phone-mode-tab" data-phone-mode="halal" role="tab" aria-selected="false">${esc(d.phoneTabs.halal)}</button>
        </div>

        <div class="iphone-frame">
          <div class="iphone-screen">
            <div>
              <div class="iphone-statusbar">
                <span>9:41</span>
                <div class="iphone-island" aria-hidden="true"></div>
                <span>5G</span>
              </div>

              <!-- Pane 1: 100,000 QAR Practice Portfolio + Lightweight Charts v5 -->
              <div class="phone-pane active" data-phone-pane="portfolio">
                <div class="phone-top-row">
                  <span class="practice-pill">${isAr ? 'وضع التدريب' : 'Practice Mode'}</span>
                  <div class="ccy-pills" role="group" aria-label="${isAr ? 'تبديل العملة' : 'Switch currency'}">
                    <button type="button" class="ccy-pill active" data-hero-ccy="QAR">QAR</button>
                    <button type="button" class="ccy-pill" data-hero-ccy="USD">USD</button>
                    <button type="button" class="ccy-pill" data-hero-ccy="KWD">KWD</button>
                    <button type="button" class="ccy-pill" data-hero-ccy="JOD">JOD</button>
                  </div>
                </div>

                <div class="phone-balance-block">
                  <div class="phone-balance-label">${isAr ? 'إجمالي محفظة التدريب (توضيحي)' : 'Practice portfolio (illustrative)'}</div>
                  <div class="phone-balance-value tabular">
                    <span id="hero-balance-val">103,680.00</span><span id="hero-balance-ccy" class="phone-balance-ccy">${isAr ? 'ر.ق' : 'QAR'}</span>
                  </div>
                  <div class="phone-delta-badge tabular">
                    <span id="hero-delta-val">+3,680.00 (+3.68%)</span>
                    <span id="hero-delta-date" class="phone-delta-date">${isAr ? 'الشهر' : '1M'}</span>
                  </div>
                </div>

                <div id="hero-lwc-chart" class="hero-chart-box" aria-label="${isAr ? 'رسم بياني تفاعلي للمحفظة' : 'Interactive practice portfolio chart'}"></div>

                <div class="tf-row">
                  <button type="button" class="tf-btn" data-hero-tf="1D">1D</button>
                  <button type="button" class="tf-btn" data-hero-tf="1W">1W</button>
                  <button type="button" class="tf-btn active" data-hero-tf="1M">1M</button>
                  <button type="button" class="tf-btn" data-hero-tf="1Y">1Y</button>
                </div>

                <div class="phone-holdings-mini">
                  <div class="holding-row">
                    <div class="holding-left"><span class="holding-badge">NVDA</span><div><strong>NVDA</strong><div style="font-size:0.68rem;color:var(--muted-dark);">NVIDIA</div></div></div>
                    <strong class="tabular" data-holding-qar="38420">38,420.00 ${isAr ? 'ر.ق' : 'QAR'}</strong>
                  </div>
                  <div class="holding-row">
                    <div class="holding-left"><span class="holding-badge">SPUS</span><div><strong>SPUS</strong><div style="font-size:0.68rem;color:var(--muted-dark);">${isAr ? 'صندوق شرعي' : 'Shariah ETF'}</div></div></div>
                    <strong class="tabular" data-holding-qar="29160">29,160.00 ${isAr ? 'ر.ق' : 'QAR'}</strong>
                  </div>
                </div>
              </div>

              <!-- Pane 2: Sayal AI Brief Preview -->
              <div class="phone-pane" data-phone-pane="ai">
                <div class="phone-top-row">
                  <span class="practice-pill">${isAr ? 'ملخص سيال الذكي' : 'Sayal AI Brief'}</span>
                  <span style="font-size:0.7rem;color:var(--muted-dark);">${isAr ? 'معاينة توضيحية' : 'Illustrative preview'}</span>
                </div>
                <div class="phone-subcard">
                  <div class="phone-subcard-head">
                    <div>
                      <strong style="font-size:1.05rem;">AAPL · Apple Inc.</strong>
                      <div style="font-size:0.72rem;color:var(--muted-dark);">${isAr ? 'ملخص تعليمي بالعربية والإنجليزية' : 'Plain-language educational brief'}</div>
                    </div>
                    <span class="status-chip-pass">${isAr ? 'محدّث' : 'Brief'}</span>
                  </div>
                  <p style="margin:0;font-size:0.8rem;color:#D1D5DB;line-height:1.6;">
                    ${isAr ? 'تواصل خدمات آبل عالية الهامش (iCloud وApp Store وApple Pay) موازنة دورات ترقية أجهزة آيفون، مع تدفق نقدي حر قوي.' : 'High-margin recurring Services (iCloud, App Store, Apple Pay) cushion seasonal hardware cycles while supporting durable cash flow.'}
                  </p>
                </div>
                <div class="phone-subcard">
                  <strong style="font-size:0.82rem;color:var(--emerald-bright);">${isAr ? 'نقاط للمتابعة' : 'Key factors to watch'}</strong>
                  <ul style="margin:8px 0 0;padding-inline-start:16px;font-size:0.76rem;color:#D1D5DB;line-height:1.6;">
                    <li>${isAr ? 'نمو إيرادات الخدمات الفصلية' : 'Quarterly Services gross margin trend'}</li>
                    <li>${isAr ? 'دورة ترقية الأجهزة المدعومة بالذكاء الاصطناعي' : 'Global device upgrade demand'}</li>
                    <li>${isAr ? 'سعر السهم بالريال القطري (3.64)' : 'Native QAR pricing clarity (3.64 peg)'}</li>
                  </ul>
                </div>
                <p style="margin:12px 0 0;font-size:0.72rem;color:var(--muted-dark);text-align:center;">
                  ${isAr ? '3 ملخصات ذكية مجانية شهرياً · وصول يومي في سيال برو' : '3 free AI briefs/month · Daily access in Sayal Pro'}
                </p>
              </div>

              <!-- Pane 3: AAOIFI Halal Card Preview -->
              <div class="phone-pane" data-phone-pane="halal">
                <div class="phone-top-row">
                  <span class="practice-pill">${isAr ? 'معيار أيوفي 21' : 'AAOIFI Standard 21'}</span>
                  <span style="font-size:0.7rem;color:var(--muted-dark);">${isAr ? 'معاينة توضيحية' : 'Illustrative preview'}</span>
                </div>
                <div class="phone-subcard">
                  <div class="phone-subcard-head">
                    <strong>${isAr ? 'فحص توافق الأسهم' : 'Shariah Screening Criteria'}</strong>
                    <span class="status-chip-pass">${isAr ? '3 مجاناً/شهر' : '3 free/mo'}</span>
                  </div>
                  <div class="metric-bar-row">
                    <div class="metric-bar-meta"><span>${isAr ? 'فحص النشاط التجاري' : 'Core Business Activity'}</span><span style="color:var(--emerald-bright);">${isAr ? 'مباح' : 'Screened'}</span></div>
                    <div class="metric-bar-track"><div class="metric-bar-fill" style="width:100%;"></div></div>
                  </div>
                  <div class="metric-bar-row">
                    <div class="metric-bar-meta"><span>${isAr ? 'الديون الربوية' : 'Interest-Bearing Debt'}</span><span class="tabular">&lt; 30%</span></div>
                    <div class="metric-bar-track"><div class="metric-bar-fill" style="width:76%;"></div></div>
                  </div>
                  <div class="metric-bar-row">
                    <div class="metric-bar-meta"><span>${isAr ? 'الودائع الربوية' : 'Interest-Bearing Deposits'}</span><span class="tabular">&lt; 30%</span></div>
                    <div class="metric-bar-track"><div class="metric-bar-fill" style="width:82%;"></div></div>
                  </div>
                  <div class="metric-bar-row">
                    <div class="metric-bar-meta"><span>${isAr ? 'الإيرادات غير المتوافقة' : 'Non-Permissible Income'}</span><span class="tabular">&lt; 5%</span></div>
                    <div class="metric-bar-track"><div class="metric-bar-fill" style="width:94%;"></div></div>
                  </div>
                </div>
                <p style="margin:12px 0 0;font-size:0.72rem;color:var(--muted-dark);text-align:center;">
                  ${isAr ? 'مؤشرات تعليمية داخل التطبيق — افتح الفحوصات الحية في سيال' : 'Educational screening indicators — unlock live checks inside Sayal'}
                </p>
              </div>
            </div>

            <div class="tv-credit-inline">
              Charts by <a href="https://www.tradingview.com/lightweight-charts/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts™</a>
            </div>
          </div>
        </div>
        <div class="phone-caption">${esc(d.phoneCaption)}</div>
      </div>
    </div>
  </section>

  <!-- BENTO GRID (BEIGE ↔ OBSIDIAN RHYTHM) -->
  <section id="features" class="section">
    <div class="container">
      <span class="eyebrow">${esc(d.bentoEyebrow)}</span>
      <h2 class="h2 mt-2">${esc(d.bentoTitle)}</h2>
      <p class="lead mt-2" style="max-width:56ch;">${esc(d.bentoSub)}</p>

      <div class="bento-grid">
        ${d.bentoCards.map((c) => `
          <article class="bento-card${c.dark ? ' bento-card-dark' : ''}">
            ${renderBentoVisual(c.visual)}
            <div>
              <span class="bento-tag">${esc(c.tag)}</span>
              <h3 class="h3">${esc(c.title)}</h3>
              <p class="bento-desc">${esc(c.desc)}</p>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- LIVE MARKET & TOOLS STRIP -->
  <section class="section-tight">
    <div class="container">
      ${renderMarketStatusStrip(lang)}

      <div class="mt-5">
        <span class="eyebrow">${esc(d.marketSectionEyebrow)}</span>
        <h2 class="h2 mt-2">${esc(d.marketSectionTitle)}</h2>
        <p class="lead mt-2" style="max-width:60ch;">${esc(d.marketSectionSub)}</p>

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
            <a href="${tc.href}" class="card card-interactive p-6" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
              <div>
                <span class="type-badge">${esc(tc.tag)}</span>
                <h3 class="h3 mt-2">${esc(tc.title)}</h3>
                <p class="mt-2 text-muted" style="font-size:0.92rem;margin-bottom:0;">${esc(tc.desc)}</p>
              </div>
              <span style="font-weight:800;font-size:0.88rem;color:var(--emerald);">${esc(tc.cta)}</span>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- VISIBLE FAQ ACCORDION -->
  <section id="faq" class="section">
    <div class="container-narrow">
      <div class="text-center">
        <span class="eyebrow">${esc(d.faqEyebrow)}</span>
        <h2 class="h2 mt-2">${esc(d.faqTitle)}</h2>
      </div>
      ${renderFaqAccordion(d.faqs)}
    </div>
  </section>

  <!-- OBSIDIAN CONTACT CARD (FORMSPREE PRESERVED) -->
  <section id="contact" class="section-tight">
    <div class="container-narrow">
      <div class="obsidian-panel p-8">
        <div class="text-center" style="position:relative;z-index:2;">
          <span class="eyebrow eyebrow-dark">${esc(d.contactEyebrow)}</span>
          <h2 class="h2 mt-2" style="color:#FFFFFF;">${esc(d.contactTitle)}</h2>
          <p class="mt-2 text-muted-dark" style="font-size:0.94rem;">${esc(d.contactSub)}</p>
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
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'QAR',
        description: isAr
          ? 'مجاني للتحميل مع وضع التدريب 100,000 ر.ق و3 فحوصات شهرية؛ اشتراك سيال برو الاختياري للميزات اليومية.'
          : 'Free to download with 100,000 QAR Practice Mode and 3 monthly AI/Halal checks; optional Sayal Pro subscription for daily access.'
      }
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
    showTicker: true,
    loadLwc: true,
    extraScripts: ['/assets/sayal-hero.js'],
    jsonLd,
    content
  });
}

/* ============================================================================
   2. DOWNLOAD HUB (EN + AR)
   ============================================================================ */
export function renderDownload(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.download[lang];
  const path = isAr ? '/ar/download/' : '/download/';
  const content = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs([
        { name: isAr ? 'الرئيسية' : 'Home', href: isAr ? '/ar/' : '/' },
        { name: isAr ? 'تحميل التطبيق' : 'Download', href: path }
      ])}
      <div class="obsidian-panel p-8">
        <div class="teaser-grid">
          <div>
            <span class="eyebrow eyebrow-dark"><span class="pulse-dot"></span>${esc(d.eyebrow)}</span>
            <h1 class="h1 mt-3" style="color:#FFFFFF;">${esc(d.h1)}</h1>
            <p class="mt-3 text-muted-dark" style="font-size:1.05rem;max-width:48ch;">${esc(d.sub)}</p>
            <div class="mt-4">${storeButtons(lang, 'light')}</div>
          </div>
          <div style="display:flex;justify-content:center;">
            <div class="qr-card">
              <div class="qr-canvas" data-qr-url="${SITE.origin}${path}"></div>
              <strong style="font-size:0.86rem;">${esc(d.qrTitle)}</strong>
              <span style="font-size:0.74rem;color:var(--muted);max-width:24ch;text-align:center;">${esc(d.qrSub)}</span>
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
    lang, path, enPath: '/download/', arPath: '/ar/download/',
    title: d.metaTitle, description: d.metaDesc, jsonLd, content
  });
}

/* ============================================================================
   3. V6.6 REFERRAL INVITE LANDING PAGE (/invite/ + /ar/invite/)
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
          <div style="width:56px;height:56px;border-radius:18px;background:#FAF8F5;border:1px solid rgba(38,184,76,0.35);margin:0 auto 18px;display:flex;align-items:center;justify-content:center;padding:10px;box-shadow:0 12px 30px -10px rgba(38,184,76,0.35);">
            <img src="/LogoSayal_256px_transparent.png" alt="${esc(UI[lang].brand)}" width="36" height="36" />
          </div>
          <span class="eyebrow eyebrow-dark">${esc(d.eyebrow)}</span>
          <h1 class="h1 mt-3" style="color:#FFFFFF;font-size:clamp(2rem,4.4vw,3.1rem);">${esc(d.h1)}</h1>
          <p class="mt-3 text-muted-dark" style="max-width:52ch;margin-inline:auto;font-size:1rem;line-height:1.7;">${esc(d.sub)}</p>
          <p class="mt-3" style="font-size:1.08rem;font-weight:700;color:var(--emerald-bright);">${esc(d.slogan)}</p>

          <div id="invite-code-wrap" class="hidden">
            <div class="invite-code-box">
              <span style="font-size:0.78rem;color:var(--muted-dark);">${esc(d.codeLabel)}</span>
              <code id="invite-code" class="invite-code-text"></code>
              <button type="button" id="copy-invite-btn" class="btn btn-primary" style="padding:8px 16px;font-size:0.8rem;" data-copied-msg="${esc(d.copiedMsg)}">${esc(d.copyBtn)}</button>
            </div>
            <p id="invite-copy-status" class="mt-2" style="font-size:0.82rem;color:var(--emerald-bright);min-height:20px;" role="status" aria-live="polite"></p>
            <p style="font-size:0.78rem;color:var(--muted-dark);max-width:48ch;margin:4px auto 0;">${esc(d.manualNote)}</p>
          </div>

          <div class="mt-4" style="display:flex;flex-direction:column;align-items:center;gap:14px;">
            <a id="open-sayal-invite" href="sayal://invite" class="btn btn-primary" style="min-width:240px;padding:14px 26px;font-size:0.98rem;">
              ${esc(d.openBtn)}
            </a>
            ${storeButtons(lang, 'light')}
          </div>

          <div class="mt-5" style="display:flex;flex-direction:column;align-items:center;gap:10px;">
            <div class="qr-card" style="padding:12px;">
              <div id="invite-qr-canvas" class="qr-canvas" style="width:136px;height:136px;"></div>
            </div>
            <p style="font-size:0.78rem;color:var(--muted-dark);max-width:42ch;margin:0;">${esc(d.qrNote)}</p>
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
   4. MARKETS DIRECTORY (/markets/ + /ar/markets/)
   ============================================================================ */
export function renderMarkets(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.markets[lang];
  const path = isAr ? '/ar/markets/' : '/markets/';
  const stocksBase = isAr ? '/ar/stocks/' : '/stocks/';

  const content = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs([
        { name: isAr ? 'الرئيسية' : 'Home', href: isAr ? '/ar/' : '/' },
        { name: isAr ? 'الأسواق' : 'Markets', href: path }
      ])}
      <span class="eyebrow">${esc(d.eyebrow)}</span>
      <h1 class="h1 mt-2">${esc(d.h1)}</h1>
      <p class="lead mt-3" style="max-width:64ch;">${esc(d.sub)}</p>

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

      <!-- Live TradingView Market Summary Widget -->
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
    {
      '@type': 'CollectionPage',
      name: d.metaTitle,
      url: `${SITE.origin}${path}`,
      description: d.metaDesc
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang, path, enPath: '/markets/', arPath: '/ar/markets/',
    title: d.metaTitle, description: d.metaDesc,
    showTicker: true, activeNav: path,
    extraScripts: ['/assets/sayal-tools.js'],
    jsonLd, content
  });
}

/* ============================================================================
   5. FLAGSHIP STOCK / ETF DETAIL PAGE (30 PAGES: 15 EN + 15 AR)
   ============================================================================ */
export function renderStockPage(stock, lang) {
  const isAr = lang === 'ar';
  const info = stock[lang];
  const path = `${isAr ? '/ar/stocks/' : '/stocks/'}${stock.slug}/`;
  const enPath = `/stocks/${stock.slug}/`;
  const arPath = `/ar/stocks/${stock.slug}/`;
  const marketsHref = isAr ? '/ar/markets/' : '/markets/';
  const dlHref = isAr ? '/ar/download/' : '/download/';
  const aaoifiGuideHref = isAr ? '/ar/guides/aaoifi-halal-stocks/' : '/guides/aaoifi-halal-stocks/';
  const peers = STOCKS.filter((s) => s.ticker !== stock.ticker).slice(0, 6);

  const content = `
  <section class="section-tight">
    <div class="container">
      ${renderBreadcrumbs([
        { name: isAr ? 'الرئيسية' : 'Home', href: isAr ? '/ar/' : '/' },
        { name: isAr ? 'الأسواق' : 'Markets', href: marketsHref },
        { name: `${stock.ticker} (${isAr ? 'ر.ق' : 'QAR'})`, href: path }
      ])}

      <!-- Answer-First GEO Header -->
      <div style="max-width:78ch;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <span class="eyebrow">${stock.exchange}: ${stock.ticker}</span>
          <span class="type-badge">${esc(info.sector)}</span>
          <span class="type-badge tabular">${isAr ? 'ربط رسمي: 3.64 ر.ق / دولار' : 'Official Peg: 3.64 QAR / USD'}</span>
        </div>
        <h1 class="h1 mt-2" style="font-size:clamp(1.9rem,4.1vw,3.15rem);">${esc(info.h1)}</h1>
        <p class="lead mt-3">${esc(info.geoSummary)}</p>
      </div>

      <!-- Live TradingView Chart + Interactive QAR & GCC Calculator -->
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
            <tv-mini-chart
              data-stock-chart
              symbol="${stock.tvSymbol}"
              theme="dark"
              time-frame="1M"
              ${isAr ? 'locale="ar_AE"' : ''}
            ></tv-mini-chart>
          </div>
          <p style="margin:12px 0 0;font-size:0.74rem;color:var(--muted-dark);">
            ${isAr ? 'البيانات الحية معروضة من TradingView بالدولار الأمريكي. استخدم الحاسبة لتحويل السعر إلى الريال القطري (3.64) أو الدينار الكويتي أو الأردني أو الريال العماني أو الدينار البحريني.' : 'Live market quotes are provided in USD by TradingView. Use the calculator beside the chart to convert instantly to QAR (3.64 peg), KWD, JOD, OMR, or BHD.'}
          </p>
        </div>

        ${renderCalculatorWidget(lang, stock)}
      </div>

      <!-- Unique Company / ETF Context (Anti-Thin-Content Shield) -->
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
          <div class="notice" style="background:var(--bg);border:1px solid var(--line);border-inline-start:3px solid var(--emerald);border-radius:14px;padding:16px 18px;font-size:0.88rem;">
            <strong>${isAr ? 'معيار أيوفي 21 (تعليمي):' : 'AAOIFI Standard 21 Framework:'}</strong>
            ${isAr
              ? `يقيّم الفحص الشرعي طبيعة النشاط الأساسي وثلاث نسب مالية (&lt;30% ديون ربوية، &lt;30% ودائع ربوية، &lt;5% إيرادات غير متوافقة). <a href="${aaoifiGuideHref}" style="color:var(--emerald);font-weight:700;text-decoration:underline;">اقرأ دليل معيار أيوفي 21</a>.`
              : `Shariah equity screening checks core business activities alongside three quarterly balance-sheet ratios (&lt;30% interest-bearing debt, &lt;30% interest deposits, &lt;5% non-permissible income). <a href="${aaoifiGuideHref}" style="color:var(--emerald);font-weight:700;text-decoration:underline;">Read the AAOIFI Standard 21 guide</a>.`
            }
          </div>
        </article>
      </div>

      <!-- Obsidian Paywall Teaser Card (Protects Sayal Pro & Data Ethics) -->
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
              <a href="${dlHref}" class="btn btn-primary">
                ${isAr ? `افتح ${stock.ticker} في سيال — 3 فحوصات مجانية/شهر` : `Open ${stock.ticker} in Sayal — 3 free checks/month`}
              </a>
              <span class="eyebrow eyebrow-dark">${isAr ? 'وضع التدريب 100,000 ر.ق' : '100,000 QAR Practice Mode'}</span>
            </div>
          </div>

          <div class="locked-pills" aria-hidden="true">
            <div class="locked-pill">
              <div class="locked-pill-label">${isAr ? 'نسبة الديون الربوية' : 'Debt / Market Cap'}</div>
              <div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 30%</span></div>
            </div>
            <div class="locked-pill">
              <div class="locked-pill-label">${isAr ? 'الودائع الربوية' : 'Interest Deposits'}</div>
              <div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 30%</span></div>
            </div>
            <div class="locked-pill">
              <div class="locked-pill-label">${isAr ? 'إيرادات غير متوافقة' : 'Non-Permissible Rev'}</div>
              <div class="locked-pill-blur"><span class="blur-bar"></span><span>&lt; 5%</span></div>
            </div>
            <div class="locked-pill">
              <div class="locked-pill-label">${isAr ? 'ملخص سيال الذكي' : 'Sayal AI Brief'}</div>
              <div class="locked-pill-blur"><span class="blur-bar"></span><span>${isAr ? 'في التطبيق' : 'In App'}</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Live Doha Market Status Strip -->
      <div class="mt-5">${renderMarketStatusStrip(lang)}</div>

      <!-- Stock-Specific FAQ Accordion -->
      <div class="mt-6" style="max-width:820px;margin-inline:auto;">
        <h2 class="h2 text-center">${isAr ? `الأسئلة الشائعة حول ${stock.ticker} بالريال القطري` : `${stock.ticker} in QAR — Frequently Asked Questions`}</h2>
        ${renderFaqAccordion(info.faqs)}
      </div>

      <!-- Related Stocks Internal Linking -->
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
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'الأسواق' : 'Markets', item: `${SITE.origin}${marketsHref}` },
        { '@type': 'ListItem', position: 3, name: `${stock.ticker} (${isAr ? 'ر.ق' : 'QAR'})`, item: `${SITE.origin}${path}` }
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
    lang, path, enPath, arPath,
    title: info.metaTitle, description: info.metaDesc,
    loadLwc: true,
    extraScripts: ['/assets/sayal-tools.js'],
    jsonLd, content
  });
}

/* ============================================================================
   6. QAR & GCC STOCK CALCULATOR TOOL
   ============================================================================ */
export function renderCalculatorPage(lang) {
  const isAr = lang === 'ar';
  const path = isAr ? '/ar/tools/qar-stock-calculator/' : '/tools/qar-stock-calculator/';
  const title = isAr
    ? 'حاسبة الأسهم الأمريكية بالريال القطري وعملات الخليج | سيال'
    : 'QAR & GCC US Stock Calculator + Payday Simulator | Sayal';
  const desc = isAr
    ? 'حوّل الريال القطري (3.64) والدينار الكويتي والأردني والريال العماني والدينار البحريني إلى القوة الشرائية بالدولار واحسب الأسهم الجزئية ومحاكاة الادخار الشهري.'
    : 'Convert QAR (3.64 peg), KWD, JOD, OMR, and BHD into exact USD stock buying power, calculate fractional shares, and model illustrative monthly payday plans.';

  const content = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs([
        { name: isAr ? 'الرئيسية' : 'Home', href: isAr ? '/ar/' : '/' },
        { name: isAr ? 'حاسبة الأسهم بالريال' : 'QAR Stock Calculator', href: path }
      ])}

      <div class="grid-2" style="align-items:start;">
        <div>
          <span class="eyebrow">${isAr ? 'أداة تفاعلية مجانية · قطر والخليج' : 'Free Interactive Tool · Qatar & GCC'}</span>
          <h1 class="h1 mt-2" style="font-size:clamp(2rem,4vw,3rem);">${isAr ? 'حاسبة الأسهم الأمريكية بالريال وعملات الخليج' : 'QAR & GCC US Stock Calculator'}</h1>
          <p class="lead mt-3">
            ${isAr
              ? 'احسب فوراً ما يعادله مبلغك بالريال القطري أو عملات الخليج بالدولار الأمريكي وعدد الأسهم الجزئية، أو بدّل إلى محاكي الادخار الشهري لمشاهدة منحنى النمو التوضيحي.'
              : 'Instantly convert QAR, KWD, JOD, OMR, or BHD into USD buying power and fractional shares—or switch to Payday What-If mode for an interactive multi-year compounding curve.'
            }
          </p>

          <div class="hours-table-wrap mt-4">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${isAr ? 'العملة' : 'Currency'}</th>
                  <th>${isAr ? 'النوع' : 'Regime'}</th>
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

        <div>
          ${renderCalculatorWidget(lang, null)}
        </div>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'WebApplication',
      name: title,
      url: `${SITE.origin}${path}`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'حاسبة الأسهم بالريال' : 'QAR Stock Calculator', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang, path,
    enPath: '/tools/qar-stock-calculator/',
    arPath: '/ar/tools/qar-stock-calculator/',
    title, description: desc, activeNav: path,
    loadLwc: true, extraScripts: ['/assets/sayal-tools.js'],
    jsonLd, content
  });
}

/* ============================================================================
   7. LIVE DOHA / GCC US MARKET HOURS COUNTDOWN TOOL
   ============================================================================ */
export function renderMarketHoursPage(lang) {
  const isAr = lang === 'ar';
  const path = isAr ? '/ar/tools/us-market-hours-qatar/' : '/tools/us-market-hours-qatar/';
  const title = isAr
    ? 'أوقات السوق الأمريكي بتوقيت قطر والخليج (عدّاد مباشر) | سيال'
    : 'US Stock Market Hours in Qatar & GCC (Live Doha Countdown) | Sayal';
  const desc = isAr
    ? 'تعرّف على موعد افتتاح وإغلاق بورصتي نيويورك وناسداك بتوقيت الدوحة والرياض والكويت والمنامة ومسقط وعمّان مع عدّاد تنازلي حي يتكيف تلقائياً مع التوقيت الصيفي.'
    : 'Live NYSE & NASDAQ open/close countdown in Doha (AST) and GCC time zones—automatically adjusted for US Daylight Saving Time, pre-market, after-hours, and US market holidays.';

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
      ${renderBreadcrumbs([
        { name: isAr ? 'الرئيسية' : 'Home', href: isAr ? '/ar/' : '/' },
        { name: isAr ? 'أوقات السوق الأمريكي' : 'US Market Hours (Doha)', href: path }
      ])}

      <span class="eyebrow">${isAr ? 'توقيت الدوحة والخليج المباشر' : 'Live Doha & GCC Clock'}</span>
      <h1 class="h1 mt-2" style="font-size:clamp(2rem,4vw,3.1rem);">${isAr ? 'أوقات السوق الأمريكي بتوقيت قطر (الدوحة)' : 'US Stock Market Hours in Qatar (Doha AST)'}</h1>
      <p class="lead mt-3" style="max-width:62ch;">${esc(desc)}</p>

      <div class="obsidian-panel p-8 mt-4">
        <div class="grid-2" style="align-items:center;position:relative;z-index:2;">
          <div>
            <div class="status-indicator" data-market-status-strip>
              <span class="status-dot" data-status-dot></span>
              <span data-status-label style="font-size:1.1rem;">${isAr ? 'جارٍ التحديث...' : 'Checking live session...'}</span>
            </div>
            <p id="mh-next-label" class="mt-3 text-muted-dark" style="margin-bottom:6px;font-size:0.9rem;">—</p>
            <div id="mh-countdown" class="countdown-clock tabular">--:--:--</div>
            <p id="mh-dst-badge" class="mt-3" style="font-size:0.82rem;color:#D1D5DB;margin-bottom:0;">—</p>
          </div>

          <div class="grid-2">
            <div style="background:rgba(255,255,255,0.04);border:1px solid var(--line-dark);border-radius:18px;padding:18px;">
              <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'توقيت الدوحة الآن (AST)' : 'Doha Time Now (AST)'}</div>
              <div id="mh-doha-clock" class="tabular mt-2" style="font-size:1.1rem;font-weight:700;">—</div>
            </div>
            <div style="background:rgba(255,255,255,0.04);border:1px solid var(--line-dark);border-radius:18px;padding:18px;">
              <div style="font-size:0.75rem;color:var(--muted-dark);">${isAr ? 'توقيت نيويورك الآن (ET)' : 'New York Time Now (ET)'}</div>
              <div id="mh-ny-clock" class="tabular mt-2" style="font-size:1.1rem;font-weight:700;">—</div>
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
    {
      '@type': 'WebApplication',
      name: title,
      url: `${SITE.origin}${path}`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'QAR' }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isAr ? 'أوقات السوق الأمريكي' : 'US Market Hours (Doha)', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang, path,
    enPath: '/tools/us-market-hours-qatar/',
    arPath: '/ar/tools/us-market-hours-qatar/',
    title, description: desc, activeNav: path,
    extraScripts: ['/assets/sayal-tools.js'],
    jsonLd, content
  });
}

/* ============================================================================
   8. AUTHORITATIVE EDITORIAL GUIDES
   ============================================================================ */
export function renderGuidePage(guide, lang) {
  const isAr = lang === 'ar';
  const g = guide[lang];
  const enPath = `/guides/${guide.slug}/`;
  const arPath = `/ar/guides/${guide.slug}/`;
  const path = isAr ? arPath : enPath;

  const content = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs([
        { name: isAr ? 'الرئيسية' : 'Home', href: isAr ? '/ar/' : '/' },
        { name: isAr ? 'الأدلة التعليمية' : 'Guides', href: isAr ? '/ar/guides/us-stocks-qatar/' : '/guides/us-stocks-qatar/' },
        { name: g.h1, href: path }
      ])}

      <div style="max-width:74ch;">
        <span class="eyebrow">${esc(g.eyebrow)}</span>
        <h1 class="h1 mt-2" style="font-size:clamp(1.95rem,4vw,3.1rem);">${esc(g.h1)}</h1>
        <p class="lead mt-3">${esc(g.lead)}</p>
        <p class="mt-2 text-muted" style="font-size:0.82rem;">${isAr ? `آخر تحديث: ${guide.dateModified}` : `Last updated: ${guide.dateModified}`}</p>
      </div>

      <div class="legal-layout mt-5">
        <aside>
          <nav class="toc-box" aria-label="${isAr ? 'محتويات الدليل' : 'On this page'}">
            <p>${isAr ? 'في هذا الدليل' : 'On this page'}</p>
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
        </div>
      </div>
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
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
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
    lang, path, enPath, arPath,
    title: g.metaTitle, description: g.metaDesc,
    activeNav: isAr ? '/ar/guides/us-stocks-qatar/' : '/guides/us-stocks-qatar/',
    jsonLd, content
  });
}

/* ============================================================================
   9. HELP & SUPPORT (/help-support/ + /ar/help-support/)
   ============================================================================ */
export function renderSupportPage(lang) {
  const isAr = lang === 'ar';
  const d = EXTRA_PAGES.support[lang];
  const h = HOME[lang];
  const path = isAr ? '/ar/help-support/' : '/help-support/';

  const content = `
  <section class="section">
    <div class="container-narrow">
      ${renderBreadcrumbs([
        { name: isAr ? 'الرئيسية' : 'Home', href: isAr ? '/ar/' : '/' },
        { name: d.h1, href: path }
      ])}
      <div class="text-center">
        <span class="eyebrow">${esc(d.eyebrow)}</span>
        <h1 class="h1 mt-2">${esc(d.h1)}</h1>
        <p class="lead mt-3">${d.sub}</p>
      </div>

      <div class="obsidian-panel p-8 mt-5">
        <h2 class="h3" style="color:#FFFFFF;position:relative;z-index:2;margin-bottom:20px;">${esc(d.formHeading)}</h2>
        <form id="contact-form" action="${SITE.formspree}" method="POST" class="form-stack" novalidate>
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
            <textarea id="message" name="message" rows="4" required placeholder="${esc(h.formMsgPh)}" class="field-input"></textarea>
          </div>
          <button type="submit" class="form-submit-btn">${esc(h.formSend)}</button>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </div>
  </section>`;

  const jsonLd = baseJsonLd(lang, [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: `${SITE.origin}${isAr ? '/ar/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: d.h1, item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang, path, enPath: '/help-support/', arPath: '/ar/help-support/',
    title: d.metaTitle, description: d.metaDesc, activeNav: path,
    jsonLd, content
  });
}

/* ============================================================================
   10. VERBATIM LOCKED LEGAL PAGES (/privacy/, /terms/, /delete-account/)
   ============================================================================ */
export function renderLegalPage({ path, title, description, eyebrow, heading, updated, toc, bodyHtml }) {
  const content = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs([
        { name: 'Home', href: '/' },
        { name: heading, href: path }
      ])}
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
    {
      '@type': 'WebPage',
      '@id': `${SITE.origin}${path}#webpage`,
      url: `${SITE.origin}${path}`,
      name: title,
      description,
      inLanguage: 'en'
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.origin}/` },
        { '@type': 'ListItem', position: 2, name: heading, item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang: 'en', path, title, description, jsonLd, content
  });
}

export function renderDeleteAccountPage({ path, title, description, updated, intro, bodyHtml }) {
  const content = `
  <section class="section">
    <div class="container-narrow">
      ${renderBreadcrumbs([
        { name: 'Home', href: '/' },
        { name: 'Delete Account', href: path }
      ])}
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
    {
      '@type': 'WebPage',
      '@id': `${SITE.origin}${path}#webpage`,
      url: `${SITE.origin}${path}`,
      name: title,
      description,
      inLanguage: 'en'
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Delete Account', item: `${SITE.origin}${path}` }
      ]
    }
  ]);

  return renderLayout({
    lang: 'en', path, title, description, jsonLd, content
  });
}
