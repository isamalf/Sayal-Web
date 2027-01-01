import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE } from '../src/data/site.mjs';
import { STOCKS } from '../src/data/stocks.mjs';
import { GUIDES } from '../src/data/guides.mjs';
import {
  PRIVACY_TOC,
  PRIVACY_BODY_HTML,
  TERMS_TOC,
  TERMS_BODY_HTML,
  DELETE_ACCOUNT_INTRO,
  DELETE_ACCOUNT_BODY_HTML
} from '../src/data/legal.mjs';
import {
  renderHome,
  renderDownload,
  renderInvite,
  renderMarkets,
  renderStockPage,
  renderCalculatorPage,
  renderMarketHoursPage,
  renderBlogHub,
  renderArticlePage,
  renderSupportPage,
  renderLegalPage,
  renderDeleteAccountPage
} from '../src/templates/pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+/, '');
  const dir = clean ? path.join(ROOT, clean) : ROOT;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

function writeFileRel(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

const sitemapEntries = [];
function registerIndexable(urlPath, { enPath = null, arPath = null, priority = '0.8', changefreq = 'weekly' } = {}) {
  sitemapEntries.push({ urlPath, enPath, arPath, priority, changefreq });
}

// 1. Core Bilingual Pages (EN + AR)
writeRoute('/', renderHome('en'));
writeRoute('/ar/', renderHome('ar'));
registerIndexable('/', { enPath: '/', arPath: '/ar/', priority: '1.0', changefreq: 'weekly' });
registerIndexable('/ar/', { enPath: '/', arPath: '/ar/', priority: '1.0', changefreq: 'weekly' });

writeRoute('/download/', renderDownload('en'));
writeRoute('/ar/download/', renderDownload('ar'));
registerIndexable('/download/', { enPath: '/download/', arPath: '/ar/download/', priority: '0.9', changefreq: 'monthly' });
registerIndexable('/ar/download/', { enPath: '/download/', arPath: '/ar/download/', priority: '0.9', changefreq: 'monthly' });

// Invite pages (noindex, follow — excluded from sitemap)
writeRoute('/invite/', renderInvite('en'));
writeRoute('/ar/invite/', renderInvite('ar'));

writeRoute('/markets/', renderMarkets('en'));
writeRoute('/ar/markets/', renderMarkets('ar'));
registerIndexable('/markets/', { enPath: '/markets/', arPath: '/ar/markets/', priority: '0.9', changefreq: 'weekly' });
registerIndexable('/ar/markets/', { enPath: '/markets/', arPath: '/ar/markets/', priority: '0.9', changefreq: 'weekly' });

writeRoute('/tools/qar-stock-calculator/', renderCalculatorPage('en'));
writeRoute('/ar/tools/qar-stock-calculator/', renderCalculatorPage('ar'));
registerIndexable('/tools/qar-stock-calculator/', { enPath: '/tools/qar-stock-calculator/', arPath: '/ar/tools/qar-stock-calculator/', priority: '0.9', changefreq: 'monthly' });
registerIndexable('/ar/tools/qar-stock-calculator/', { enPath: '/tools/qar-stock-calculator/', arPath: '/ar/tools/qar-stock-calculator/', priority: '0.9', changefreq: 'monthly' });

writeRoute('/tools/us-market-hours-qatar/', renderMarketHoursPage('en'));
writeRoute('/ar/tools/us-market-hours-qatar/', renderMarketHoursPage('ar'));
registerIndexable('/tools/us-market-hours-qatar/', { enPath: '/tools/us-market-hours-qatar/', arPath: '/ar/tools/us-market-hours-qatar/', priority: '0.9', changefreq: 'monthly' });
registerIndexable('/ar/tools/us-market-hours-qatar/', { enPath: '/tools/us-market-hours-qatar/', arPath: '/ar/tools/us-market-hours-qatar/', priority: '0.9', changefreq: 'monthly' });

writeRoute('/help-support/', renderSupportPage('en'));
writeRoute('/ar/help-support/', renderSupportPage('ar'));
registerIndexable('/help-support/', { enPath: '/help-support/', arPath: '/ar/help-support/', priority: '0.6', changefreq: 'monthly' });
registerIndexable('/ar/help-support/', { enPath: '/help-support/', arPath: '/ar/help-support/', priority: '0.6', changefreq: 'monthly' });

// 2. Bilingual SEO Blog Hub + 4 Articles (plus legacy /guides/ aliases pointing canonical to /blog/)
writeRoute('/blog/', renderBlogHub('en'));
writeRoute('/ar/blog/', renderBlogHub('ar'));
registerIndexable('/blog/', { enPath: '/blog/', arPath: '/ar/blog/', priority: '0.9', changefreq: 'weekly' });
registerIndexable('/ar/blog/', { enPath: '/blog/', arPath: '/ar/blog/', priority: '0.9', changefreq: 'weekly' });

for (const guide of Object.values(GUIDES)) {
  const enBlog = `/blog/${guide.slug}/`;
  const arBlog = `/ar/blog/${guide.slug}/`;
  writeRoute(enBlog, renderArticlePage(guide, 'en', 'blog'));
  writeRoute(arBlog, renderArticlePage(guide, 'ar', 'blog'));
  registerIndexable(enBlog, { enPath: enBlog, arPath: arBlog, priority: '0.85', changefreq: 'monthly' });
  registerIndexable(arBlog, { enPath: enBlog, arPath: arBlog, priority: '0.85', changefreq: 'monthly' });

  // Keep original /guides/ slugs alive (canonical -> /blog/<slug>/)
  if (guide.slug === 'us-stocks-qatar' || guide.slug === 'aaoifi-halal-stocks') {
    writeRoute(`/guides/${guide.slug}/`, renderArticlePage(guide, 'en', 'guides'));
    writeRoute(`/ar/guides/${guide.slug}/`, renderArticlePage(guide, 'ar', 'guides'));
  }
}

// 3. 15 Flagship Bilingual Stock & ETF Pages (30 Crawlable Pages)
for (const stock of STOCKS) {
  const enPath = `/stocks/${stock.slug}/`;
  const arPath = `/ar/stocks/${stock.slug}/`;
  writeRoute(enPath, renderStockPage(stock, 'en'));
  writeRoute(arPath, renderStockPage(stock, 'ar'));
  registerIndexable(enPath, { enPath, arPath, priority: '0.85', changefreq: 'weekly' });
  registerIndexable(arPath, { enPath, arPath, priority: '0.85', changefreq: 'weekly' });
}

// 4. Verbatim Locked Legal Pages (EN)
writeRoute('/privacy/', renderLegalPage({
  path: '/privacy/',
  title: 'Privacy Policy | Sayal',
  description: 'How Sayal collects, uses and protects your information. Sayal is a software tool, not a broker-dealer or investment adviser.',
  eyebrow: 'Legal',
  heading: 'Privacy Policy',
  updated: 'Last updated: December 28, 2026',
  toc: PRIVACY_TOC,
  bodyHtml: PRIVACY_BODY_HTML
}));
registerIndexable('/privacy/', { priority: '0.4', changefreq: 'yearly' });

writeRoute('/terms/', renderLegalPage({
  path: '/terms/',
  title: 'Terms of Service | Sayal',
  description: 'The terms that govern your use of the Sayal investing app in Qatar.',
  eyebrow: 'Legal',
  heading: 'Terms of Service',
  updated: 'Last updated: December 28, 2026',
  toc: TERMS_TOC,
  bodyHtml: TERMS_BODY_HTML
}));
registerIndexable('/terms/', { priority: '0.4', changefreq: 'yearly' });

writeRoute('/delete-account/', renderDeleteAccountPage({
  path: '/delete-account/',
  title: 'Delete Your Account | Sayal',
  description: 'How to permanently delete your Sayal account and all associated data from inside the app or by email request.',
  updated: 'Last updated: December 28, 2026 · Applies to the Sayal app on iOS and Android',
  intro: DELETE_ACCOUNT_INTRO,
  bodyHtml: DELETE_ACCOUNT_BODY_HTML
}));
registerIndexable('/delete-account/', { priority: '0.3', changefreq: 'yearly' });

// 5. robots.txt
const robotsTxt = `User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: *
Allow: /

Sitemap: ${SITE.origin}/sitemap.xml
`;
writeFileRel('robots.txt', robotsTxt);

// 6. sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.map((entry) => {
  const hreflangs = (entry.enPath && entry.arPath)
    ? `
    <xhtml:link rel="alternate" hreflang="en" href="${SITE.origin}${entry.enPath}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${SITE.origin}${entry.arPath}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin}${entry.enPath}" />`
    : '';
  return `  <url>
    <loc>${SITE.origin}${entry.urlPath}</loc>
    <lastmod>${SITE.lastMod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${hreflangs}
  </url>`;
}).join('\n')}
</urlset>
`;
writeFileRel('sitemap.xml', sitemapXml);

// 7. /llms.txt (<10 KB pure Markdown v2.1)
const llmsTxt = `# Sayal (sayal.qa)

> Bilingual (English & Arabic) financial software and educational market platform built in Doha, Qatar for tracking US stocks and ETFs natively in Qatari Riyals (QAR) and GCC currencies, practicing risk-free with 100,000 QAR virtual funds, reading Sayal AI educational briefs, and reviewing AAOIFI Standard 21 Shariah screening indicators.

Last updated: ${SITE.lastMod}
Official domain: ${SITE.origin}
Languages: English (/) and Arabic (/ar/)
Mobile apps: iOS (${SITE.appStoreUrl}) and Android (${SITE.googlePlayUrl})
Support: ${SITE.email}

## Regulatory Positioning
Sayal is financial software and an educational investing platform—not a broker-dealer, bank, custodian, or investment adviser. Sayal does not custody client funds, execute trades on users' behalf, or provide personalized investment or Shariah advice. Practice Mode uses 100,000 QAR in virtual funds with no cash value. Eligible users may optionally authorize a self-directed external brokerage link inside the app under that separate broker's own terms.

## Free vs. Sayal Pro
- Free tier: 100,000 QAR Practice Mode, native QAR (3.64 peg) and GCC currency display, wealth goal tracking, plus 3 free Sayal AI briefs and 3 free AAOIFI Standard 21 Halal checks every month.
- Sayal Pro (optional App Store / Google Play subscription): Daily AI briefs, Halal checks, and portfolio insights.

## Core Pages
- [Home (EN)](${SITE.origin}/) | [Arabic (سيال)](${SITE.origin}/ar/): Overview, live US market tape, real iOS app screens, and FAQs.
- [Download Hub (EN)](${SITE.origin}/download/) | [Arabic](${SITE.origin}/ar/download/): Official App Store & Google Play links.
- [US Stocks & ETFs in QAR Directory (EN)](${SITE.origin}/markets/) | [Arabic](${SITE.origin}/ar/markets/): All 15 flagship US stocks and Islamic ETFs.
- [Sayal Blog (EN)](${SITE.origin}/blog/) | [Arabic](${SITE.origin}/ar/blog/): Educational articles on US markets in QAR, AAOIFI Standard 21, and Shariah ETFs.
- [AI Support Concierge (EN)](${SITE.origin}/help-support/) | [Arabic](${SITE.origin}/ar/help-support/): Instant support assistant & direct Doha support email.

## Interactive Tools
- [QAR & GCC Stock Calculator (EN)](${SITE.origin}/tools/qar-stock-calculator/) | [Arabic](${SITE.origin}/ar/tools/qar-stock-calculator/): Synced live TradingView quote chart, QAR/KWD/JOD/OMR/BHD share calculator, and Payday What-If simulator.
- [US Market Hours in Qatar (EN)](${SITE.origin}/tools/us-market-hours-qatar/) | [Arabic](${SITE.origin}/ar/tools/us-market-hours-qatar/): Live DST-aware Doha (AST) countdown in Days/Hours/Min/Sec and 2027 US holidays.

## Blog Articles
${Object.values(GUIDES).map((g) => `- [${g.en.h1}](${SITE.origin}/blog/${g.slug}/) | [Arabic](${SITE.origin}/ar/blog/${g.slug}/)`).join('\n')}

## Flagship US Stocks & Islamic ETFs in QAR (EN + AR)
${STOCKS.map((s) => `- [${s.ticker} — ${s.en.shortName} in QAR](${SITE.origin}/stocks/${s.slug}/) | [Arabic](${SITE.origin}/ar/stocks/${s.slug}/): ${s.exchange} · ${s.en.sector}`).join('\n')}

## Legal & Account
- [Privacy Policy](${SITE.origin}/privacy/)
- [Terms of Service](${SITE.origin}/terms/)
- [Delete Account](${SITE.origin}/delete-account/)
`;
writeFileRel('llms.txt', llmsTxt);

// 8. .well-known & GitHub Pages .nojekyll
const aasa = {
  applinks: {
    apps: [],
    details: [{
      appID: 'REPLACE_WITH_APPLE_TEAM_ID.com.sayal.app',
      paths: ['/invite', '/invite/*', '/ar/invite', '/ar/invite/*', '/stocks/*', '/ar/stocks/*']
    }]
  }
};
writeFileRel('.well-known/apple-app-site-association', JSON.stringify(aasa, null, 2) + '\n');

const assetlinks = [{
  relation: ['delegate_permission/common.handle_all_urls'],
  target: {
    namespace: 'android_app',
    package_name: 'com.sayal.app',
    sha256_cert_fingerprints: ['REPLACE_WITH_PLAY_APP_SIGNING_SHA256']
  }
}];
writeFileRel('.well-known/assetlinks.json', JSON.stringify(assetlinks, null, 2) + '\n');

writeFileRel('_headers', `/.well-known/apple-app-site-association
  Content-Type: application/json
  Cache-Control: public, max-age=3600

/.well-known/assetlinks.json
  Content-Type: application/json
  Cache-Control: public, max-age=3600
`);
writeFileRel('.nojekyll', '');

// Clean up unused legacy JS
for (const obsolete of ['sayal.css', 'sayal-shared.js', 'assets/sayal-hero.js']) {
  const full = path.join(ROOT, obsolete);
  if (fs.existsSync(full)) fs.unlinkSync(full);
}

console.log(`Built Sayal static site cleanly:`);
console.log(`- Indexable routes in sitemap.xml: ${sitemapEntries.length}`);
console.log(`- Total HTML pages generated: ${sitemapEntries.length + 6} (incl. /invite/ & /guides/ aliases)`);
console.log(`- llms.txt size: ${Buffer.byteLength(llmsTxt, 'utf8')} bytes`);
