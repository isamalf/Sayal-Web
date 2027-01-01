export const SITE = {
  origin: 'https://sayal.qa',
  brandEn: 'Sayal',
  brandAr: 'سيال',
  email: 'support@sayal.qa',
  ga4: 'G-SFCYG6K8Q2',
  formspree: 'https://formspree.io/f/xwleypvo',
  appStoreUrl: 'https://apps.apple.com/us/app/sayal/id6817152924',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.sayal.app',
  logoUrl: 'https://sayal.qa/LogoSayal_256px_transparent.png',
  ogEn: 'https://sayal.qa/assets/og-en.png',
  ogAr: 'https://sayal.qa/assets/og-ar.png',
  lastMod: '2027-01-01',
  year: '2027',
  themeColor: '#F6F4EE',
  qarPeg: 3.64
};

export const CURRENCIES = [
  { code: 'QAR', rate: 3.64, pegged: true, decimals: 2, nameEn: 'Qatari Riyal', nameAr: 'ريال قطري', shortAr: 'ر.ق', noteEn: 'Official QCB peg: 3.64 QAR per USD', noteAr: 'السعر الرسمي الثابت: 3.64 ر.ق لكل دولار' },
  { code: 'KWD', rate: 0.307, pegged: false, decimals: 3, nameEn: 'Kuwaiti Dinar', nameAr: 'دينار كويتي', shortAr: 'د.ك', noteEn: 'Daily updated market rate', noteAr: 'سعر الصرف اليومي المحدّث' },
  { code: 'JOD', rate: 0.709, pegged: true, decimals: 3, nameEn: 'Jordanian Dinar', nameAr: 'دينار أردني', shortAr: 'د.أ', noteEn: 'Official CBJ peg: 0.709 JOD per USD', noteAr: 'السعر الرسمي الثابت: 0.709 د.أ لكل دولار' },
  { code: 'OMR', rate: 0.3845, pegged: true, decimals: 3, nameEn: 'Omani Rial', nameAr: 'ريال عماني', shortAr: 'ر.ع', noteEn: 'Official CBO peg: 0.3845 OMR per USD', noteAr: 'السعر الرسمي الثابت: 0.3845 ر.ع لكل دولار' },
  { code: 'BHD', rate: 0.376, pegged: true, decimals: 3, nameEn: 'Bahraini Dinar', nameAr: 'دينار بحريني', shortAr: 'د.ب', noteEn: 'Official CBB peg: 0.376 BHD per USD', noteAr: 'السعر الرسمي الثابت: 0.376 د.ب لكل دولار' },
  { code: 'USD', rate: 1.0, pegged: true, decimals: 2, nameEn: 'US Dollar', nameAr: 'دولار أمريكي', shortAr: 'دولار', noteEn: 'Base US market currency', noteAr: 'عملة السوق الأمريكي الأساسية' }
];

export const TICKER_TAPE_SYMBOLS = [
  'NASDAQ:NVDA',
  'NASDAQ:AAPL',
  'NASDAQ:MSFT',
  'NASDAQ:TSLA',
  'NASDAQ:AMZN',
  'NASDAQ:GOOGL',
  'NASDAQ:META',
  'AMEX:SPUS',
  'NASDAQ:QQQ',
  'AMEX:VOO'
];

export const UI = {
  en: {
    lang: 'en',
    dir: 'ltr',
    brand: 'Sayal',
    switchLabel: 'العربية',
    switchAria: 'Switch to Arabic',
    nav: [
      { label: 'Markets', href: '/markets/' },
      { label: 'Market Hours', href: '/tools/us-market-hours-qatar/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Support', href: '/help-support/' }
    ],
    navCta: 'Get the App',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    skipToContent: 'Skip to main content',
    stickyTitle: 'Sayal',
    stickySub: 'Free on iOS & Android',
    stickyCta: 'Get',
    storeAppleSmall: 'Download on the',
    storeAppleBig: 'App Store',
    storeGoogleSmall: 'Get it on',
    storeGoogleBig: 'Google Play',
    footerTagline: 'US equities priced in QAR. Practice with 100,000 QAR virtual funds, Sayal AI briefs, and AAOIFI Standard 21 Halal screening tools.',
    footerCols: [
      {
        heading: 'Product',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Get the App', href: '/download/' },
          { label: 'Markets', href: '/markets/' },
          { label: 'US Market Hours', href: '/tools/us-market-hours-qatar/' }
        ]
      },
      {
        heading: 'Editorial',
        links: [
          { label: 'Blog', href: '/blog/' },
          { label: 'US Stocks from Qatar', href: '/blog/us-stocks-qatar/' },
          { label: 'AAOIFI Standard 21', href: '/blog/aaoifi-halal-stocks/' },
          { label: 'SPUS vs. HLAL', href: '/blog/spus-vs-hlal-qatar/' }
        ]
      },
      {
        heading: 'Company',
        links: [
          { label: 'Support Center', href: '/help-support/' },
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Service', href: '/terms/' },
          { label: 'Delete Account', href: '/delete-account/' },
          { label: 'support@sayal.qa', href: 'mailto:support@sayal.qa' }
        ]
      }
    ],
    footerDisclaimer: 'Sayal is financial software and an educational market platform. Sayal is not a broker, bank, custodian, or investment adviser, does not hold client funds, and does not provide personalized investment, tax, or Shariah advice. Practice Mode uses 100,000 QAR in virtual funds with no cash value. Optional external brokerage linking is provided solely by your separately authorized regulated broker under its own terms. Market data is for informational purposes only, and investing involves risk including possible loss of principal.',
    footerCopyright: `© ${SITE.year} Sayal. All rights reserved. Doha, Qatar.`
  },
  ar: {
    lang: 'ar',
    dir: 'rtl',
    brand: 'سيال',
    switchLabel: 'EN',
    switchAria: 'Switch to English',
    nav: [
      { label: 'الأسواق', href: '/ar/markets/' },
      { label: 'أوقات السوق', href: '/ar/tools/us-market-hours-qatar/' },
      { label: 'المدونة', href: '/ar/blog/' },
      { label: 'الدعم', href: '/ar/help-support/' }
    ],
    navCta: 'حمّل التطبيق',
    menuOpen: 'فتح القائمة',
    menuClose: 'إغلاق القائمة',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    stickyTitle: 'سيال',
    stickySub: 'مجاني على iOS وأندرويد',
    stickyCta: 'تحميل',
    storeAppleSmall: 'حمّل من',
    storeAppleBig: 'App Store',
    storeGoogleSmall: 'احصل عليه من',
    storeGoogleBig: 'Google Play',
    footerTagline: 'الأسهم الأمريكية بالريال القطري. تدرّب برصيد 100,000 ر.ق افتراضي، مع ملخصات سيال الذكية وأداة فحص معيار أيوفي 21.',
    footerCols: [
      {
        heading: 'المنتج',
        links: [
          { label: 'الرئيسية', href: '/ar/' },
          { label: 'تحميل التطبيق', href: '/ar/download/' },
          { label: 'الأسواق', href: '/ar/markets/' },
          { label: 'أوقات السوق الأمريكي', href: '/ar/tools/us-market-hours-qatar/' }
        ]
      },
      {
        heading: 'المدونة',
        links: [
          { label: 'جميع المقالات', href: '/ar/blog/' },
          { label: 'الأسهم الأمريكية من قطر', href: '/ar/blog/us-stocks-qatar/' },
          { label: 'معيار أيوفي 21', href: '/ar/blog/aaoifi-halal-stocks/' },
          { label: 'مقارنة SPUS وHLAL', href: '/ar/blog/spus-vs-hlal-qatar/' }
        ]
      },
      {
        heading: 'الشركة',
        links: [
          { label: 'مركز الدعم', href: '/ar/help-support/' },
          { label: 'سياسة الخصوصية (EN)', href: '/privacy/' },
          { label: 'شروط الاستخدام (EN)', href: '/terms/' },
          { label: 'حذف الحساب (EN)', href: '/delete-account/' },
          { label: 'support@sayal.qa', href: 'mailto:support@sayal.qa' }
        ]
      }
    ],
    footerDisclaimer: 'سيال هو تطبيق برمجي مالي ومنصة تعليمية لبيانات السوق، وليس وسيطاً مالياً أو بنكاً أو أمين حفظ أو مستشاراً استثمارياً. لا يحتفظ سيال بأموال المستخدمين، ولا يقدم توصيات استثمارية أو فتاوى شرعية شخصية. يستخدم وضع التدريب رصيداً افتراضياً بقيمة 100,000 ريال قطري بدون قيمة نقدية. الربط الاختياري بحساب وساطة خارجي يتم عبر الوسيط المرخّص وفق شروطه الخاصة. بيانات السوق للأغراض المعلوماتية فقط، وينطوي الاستثمار على مخاطر تشمل احتمال خسارة رأس المال.',
    footerCopyright: `© ${SITE.year} سيال. جميع الحقوق محفوظة. الدوحة، قطر.`
  }
};
