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
  renderMarketHoursPage,
  renderStockPage,
  renderGuidesHub,
  renderGuidePage,
  renderSupportPage,
  renderLegalPage,
  renderDeleteAccountPage,
  render404Page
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

// 1. Homepage (EN + AR)
writeRoute('/', renderHome('en'));
writeRoute('/ar/', renderHome('ar'));
registerIndexable('/', { enPath: '/', arPath: '/ar/', priority: '1.0', changefreq: 'weekly' });
registerIndexable('/ar/', { enPath: '/', arPath: '/ar/', priority: '1.0', changefreq: 'weekly' });

// 2. Download (EN + AR)
writeRoute('/download/', renderDownload('en'));
writeRoute('/ar/download/', renderDownload('ar'));
registerIndexable('/download/', { enPath: '/download/', arPath: '/ar/download/', priority: '0.9', changefreq: 'monthly' });
registerIndexable('/ar/download/', { enPath: '/download/', arPath: '/ar/download/', priority: '0.9', changefreq: 'monthly' });

// 3. Invite (EN + AR — noindex, nofollow; excluded from sitemap.xml)
writeRoute('/invite/', renderInvite('en'));
writeRoute('/ar/invite/', renderInvite('ar'));

// 4. Markets Directory + Dedicated Live US Market Hours Page (EN + AR)
writeRoute('/markets/', renderMarkets('en'));
writeRoute('/ar/markets/', renderMarkets('ar'));
registerIndexable('/markets/', { enPath: '/markets/', arPath: '/ar/markets/', priority: '0.9', changefreq: 'weekly' });
registerIndexable('/ar/markets/', { enPath: '/markets/', arPath: '/ar/markets/', priority: '0.9', changefreq: 'weekly' });

writeRoute('/us-market-hours/', renderMarketHoursPage('en'));
writeRoute('/ar/us-market-hours/', renderMarketHoursPage('ar'));
registerIndexable('/us-market-hours/', { enPath: '/us-market-hours/', arPath: '/ar/us-market-hours/', priority: '0.92', changefreq: 'weekly' });
registerIndexable('/ar/us-market-hours/', { enPath: '/us-market-hours/', arPath: '/ar/us-market-hours/', priority: '0.92', changefreq: 'weekly' });

// 5. 15 Flagship Bilingual Stock Pages (30 Pages)
for (const stock of STOCKS) {
  const enPath = `/stocks/${stock.slug}/`;
  const arPath = `/ar/stocks/${stock.slug}/`;
  writeRoute(enPath, renderStockPage(stock, 'en'));
  writeRoute(arPath, renderStockPage(stock, 'ar'));
  registerIndexable(enPath, { enPath, arPath, priority: '0.85', changefreq: 'weekly' });
  registerIndexable(arPath, { enPath, arPath, priority: '0.85', changefreq: 'weekly' });
}

// 6. Blogs Hub (/blogs/ & /ar/blogs/) + 3 Evergreen Bilingual Blog Articles (8 Pages)
writeRoute('/blogs/', renderGuidesHub('en', GUIDES));
writeRoute('/ar/blogs/', renderGuidesHub('ar', GUIDES));
registerIndexable('/blogs/', { enPath: '/blogs/', arPath: '/ar/blogs/', priority: '0.88', changefreq: 'weekly' });
registerIndexable('/ar/blogs/', { enPath: '/blogs/', arPath: '/ar/blogs/', priority: '0.88', changefreq: 'weekly' });

for (const guide of GUIDES) {
  const enPath = `/blogs/${guide.slug}/`;
  const arPath = `/ar/blogs/${guide.slug}/`;
  writeRoute(enPath, renderGuidePage(guide, 'en', GUIDES));
  writeRoute(arPath, renderGuidePage(guide, 'ar', GUIDES));
  registerIndexable(enPath, { enPath, arPath, priority: '0.85', changefreq: 'monthly' });
  registerIndexable(arPath, { enPath, arPath, priority: '0.85', changefreq: 'monthly' });
}

// 7. Support (EN + AR)
writeRoute('/help-support/', renderSupportPage('en'));
writeRoute('/ar/help-support/', renderSupportPage('ar'));
registerIndexable('/help-support/', { enPath: '/help-support/', arPath: '/ar/help-support/', priority: '0.6', changefreq: 'monthly' });
registerIndexable('/ar/help-support/', { enPath: '/help-support/', arPath: '/ar/help-support/', priority: '0.6', changefreq: 'monthly' });

// 8. Verbatim Locked Legal Pages (EN)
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

// 8B. Clean Custom 404 Page (GitHub Pages root 404.html)
writeFileRel('404.html', render404Page());

// 9. robots.txt (Allow major Search & AI Search bots, block generator source directories)
const robotsAgents = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'Applebot',
  'Google-Extended',
  '*'
];
const robotsTxt = `${robotsAgents.map((ua) => `User-agent: ${ua}
Allow: /
Disallow: /src/
Disallow: /scripts/`).join('\n\n')}

Sitemap: ${SITE.origin}/sitemap.xml
`;
writeFileRel('robots.txt', robotsTxt);

// 10. sitemap.xml (Reciprocal hreflang EN + AR pairs, excluding /invite/)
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

// 11. /llms.txt (<8 KB Markdown index for ChatGPT, Perplexity, Claude, Gemini)
const llmsTxt = `# Sayal (sayal.qa)

> Bilingual (English and Arabic) US stock investing and market-learning mobile platform built in Doha for Qatar and the GCC. Explore 5,000+ US stocks and ETFs in QAR (official 3.64 QAR/USD peg), KWD, JOD, OMR, BHD, or USD; practice risk-free with 100,000 QAR in virtual funds; read bilingual Sayal AI briefs; check AAOIFI Standard 21 Halal status; and optionally link a separate regulated brokerage account.

Slogan: Risk nothing. Learn everything. Then own it. (AR: تدرّب بدون مخاطرة. افهم السوق. وابدأ بثقة.)
Last updated: ${SITE.lastMod}
Official domain: ${SITE.origin}
Languages: English (/) and Arabic (/ar/)
Apps: iOS (${SITE.appStoreUrl}) | Android (${SITE.googlePlayUrl})
Support: ${SITE.email}

## Positioning & Limits
- Software, not a broker: Sayal is financial software, not a broker, bank, custodian, or investment adviser. Sayal does not hold client funds or provide personalized investment or Shariah advice.
- Practice Mode: Starts every account with 100,000 QAR in virtual practice funds with no cash value.
- Local Currencies: Displays US stocks and Islamic ETFs in QAR (3.64 peg), KWD, JOD, OMR, BHD, and USD.
- Free vs. Sayal Pro: Free users receive 3 free Sayal AI briefs and 3 free AAOIFI Halal checks every month; Sayal Pro unlocks daily access via App Store or Google Play subscription.
- Optional brokerage linking: Eligible users may optionally connect a separate regulated external brokerage under that broker's own terms. QSE and GCC markets are on our roadmap.

## Core Pages
- [Home (EN)](${SITE.origin}/) | [العربية](${SITE.origin}/ar/)
- [Download (EN)](${SITE.origin}/download/) | [العربية](${SITE.origin}/ar/download/)
- [US Markets Directory (EN)](${SITE.origin}/markets/) | [العربية](${SITE.origin}/ar/markets/)
- [Live US Stock Market Hours, Holidays & 24h Schedule (EN)](${SITE.origin}/us-market-hours/) | [العربية](${SITE.origin}/ar/us-market-hours/)
- [Sayal Blogs — Research, Guides & News (EN)](${SITE.origin}/blogs/) | [العربية](${SITE.origin}/ar/blogs/)
- [Help & Support (EN)](${SITE.origin}/help-support/) | [العربية](${SITE.origin}/ar/help-support/)

## Sayal Blogs (Guides, Shariah Research & Market Briefs)
${GUIDES.map((g) => `- [${g.en.h1}](${SITE.origin}/blogs/${g.slug}/) | [العربية](${SITE.origin}/ar/blogs/${g.slug}/): ${g.en.lead}`).join('\n')}

## 15 Flagship US Stocks & Islamic ETFs in QAR (EN + AR)
${STOCKS.map((s) => `- [${s.ticker} — ${s.en.shortName}](${SITE.origin}/stocks/${s.slug}/) | [العربية](${SITE.origin}/ar/stocks/${s.slug}/): ${s.exchange} · ${s.en.sector}`).join('\n')}

## Legal
- [Privacy Policy](${SITE.origin}/privacy/)
- [Terms of Service](${SITE.origin}/terms/)
- [Delete Account](${SITE.origin}/delete-account/)
`;
writeFileRel('llms.txt', llmsTxt);

// 12. .well-known Universal Links & App Links + Headers + .nojekyll
const aasa = {
  applinks: {
    apps: [],
    details: [{
      appID: 'BW8LZZBBY8.com.sayal.app',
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
    sha256_cert_fingerprints: ['D8:4A:B3:D4:55:1C:8B:AE:B6:EA:B8:67:EC:E2:F5:FE:C3:E5:4A:A8:06:07:85:97:76:E8:BB:A3:B6:11:C0:EE']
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

console.log(`Built sayal.qa cleanly:`);
console.log(`- Indexable routes in sitemap.xml: ${sitemapEntries.length}`);
console.log(`- Total HTML pages generated: ${sitemapEntries.length + 2} (incl. /invite/ & /ar/invite/)`);
console.log(`- llms.txt size: ${Buffer.byteLength(llmsTxt, 'utf8')} bytes`);
