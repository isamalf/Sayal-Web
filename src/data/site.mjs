export const SITE = {
  origin: 'https://sayal.qa',
  brandEn: 'Sayal',
  brandAr: 'سيال',
  email: 'support@sayal.qa',
  ga4: 'G-SFCYG6K8Q2',
  formspree: 'https://formspree.io/f/xvgkpbvq',
  appStoreUrl: 'https://apps.apple.com/us/app/sayal/id6817152924',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.sayal.app',
  logoUrl: 'https://sayal.qa/LogoSayal_256px_transparent.png',
  ogEn: 'https://sayal.qa/assets/og-en.png',
  ogAr: 'https://sayal.qa/assets/og-ar.png',
  lastMod: '2027-01-01',
  year: '2027',
  themeColor: '#F4F1EA',
  qarPeg: 3.64
};

export const CURRENCIES = [
  { code: 'QAR', rate: 3.64, pegged: true, decimals: 2, nameEn: 'Qatari Riyal', nameAr: 'ريال قطري', shortAr: 'ر.ق', noteEn: 'Official QCB peg: 3.64 QAR/USD', noteAr: 'السعر الرسمي الثابت: 3.64 ر.ق للدولار' },
  { code: 'KWD', rate: 0.307, pegged: false, decimals: 3, nameEn: 'Kuwaiti Dinar', nameAr: 'دينار كويتي', shortAr: 'د.ك', noteEn: 'Live market rate (updated daily)', noteAr: 'سعر الصرف اليومي المحدّث' },
  { code: 'JOD', rate: 0.709, pegged: true, decimals: 3, nameEn: 'Jordanian Dinar', nameAr: 'دينار أردني', shortAr: 'د.أ', noteEn: 'Official CBJ peg: 0.709 JOD/USD', noteAr: 'السعر الرسمي الثابت: 0.709 د.أ للدولار' },
  { code: 'OMR', rate: 0.3845, pegged: true, decimals: 3, nameEn: 'Omani Rial', nameAr: 'ريال عماني', shortAr: 'ر.ع', noteEn: 'Official CBO peg: 0.3845 OMR/USD', noteAr: 'السعر الرسمي الثابت: 0.3845 ر.ع للدولار' },
  { code: 'BHD', rate: 0.376, pegged: true, decimals: 3, nameEn: 'Bahraini Dinar', nameAr: 'دينار بحريني', shortAr: 'د.ب', noteEn: 'Official CBB peg: 0.376 BHD/USD', noteAr: 'السعر الرسمي الثابت: 0.376 د.ب للدولار' },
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
      { label: 'Calculator', href: '/tools/qar-stock-calculator/' },
      { label: 'Market Hours', href: '/tools/us-market-hours-qatar/' },
      { label: 'Guides', href: '/guides/us-stocks-qatar/' },
      { label: 'Support', href: '/help-support/' }
    ],
    navCta: 'Get the App',
    navQr: 'Scan QR',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    skipToContent: 'Skip to main content',
    stickyText: '100,000 QAR Practice Mode — Free on iOS & Android',
    stickyCta: 'Download',
    storeAppleSmall: 'Download on the',
    storeAppleBig: 'App Store',
    storeGoogleSmall: 'Get it on',
    storeGoogleBig: 'Google Play',
    qrModalTitle: 'Get Sayal on your phone',
    qrModalSub: 'Scan with your iPhone or Android camera to open the Sayal download hub.',
    qrModalClose: 'Close',
    footerTagline: 'US stocks in QAR. Practice Mode, Sayal AI briefs, AAOIFI Standard 21 screening tools, and wealth goals — built in Doha for Qatar & the GCC.',
    footerCols: [
      {
        heading: 'Explore',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Download App', href: '/download/' },
          { label: 'US Stocks in QAR', href: '/markets/' },
          { label: 'QAR Stock Calculator', href: '/tools/qar-stock-calculator/' },
          { label: 'US Market Hours (Doha)', href: '/tools/us-market-hours-qatar/' }
        ]
      },
      {
        heading: 'Learn',
        links: [
          { label: 'US Stocks from Qatar Guide', href: '/guides/us-stocks-qatar/' },
          { label: 'AAOIFI Halal Screening Guide', href: '/guides/aaoifi-halal-stocks/' },
          { label: 'NVIDIA (NVDA) in QAR', href: '/stocks/nvda-qar/' },
          { label: 'Apple (AAPL) in QAR', href: '/stocks/aapl-qar/' },
          { label: 'SPUS Halal ETF in QAR', href: '/stocks/spus-qar/' }
        ]
      },
      {
        heading: 'Company & Legal',
        links: [
          { label: 'Help & Support', href: '/help-support/' },
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms of Service', href: '/terms/' },
          { label: 'Delete Account', href: '/delete-account/' },
          { label: 'support@sayal.qa', href: 'mailto:support@sayal.qa' }
        ]
      }
    ],
    footerDisclaimer: 'Sayal is financial software and an educational market platform—not a broker-dealer, bank, custodian, or investment adviser. Sayal does not hold or custody client funds, execute trades on your behalf, or provide personalized investment, tax, or Shariah advice. Practice Mode uses 100,000 QAR in virtual funds with no cash value. Optional self-directed external brokerage linking is provided solely by your separately authorized third-party broker under its own terms. Market data and charts are for informational purposes; investing involves risk, including possible loss of principal.',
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
      { label: 'حاسبة الأسهم', href: '/ar/tools/qar-stock-calculator/' },
      { label: 'أوقات السوق', href: '/ar/tools/us-market-hours-qatar/' },
      { label: 'الأدلة', href: '/ar/guides/us-stocks-qatar/' },
      { label: 'الدعم', href: '/ar/help-support/' }
    ],
    navCta: 'حمّل التطبيق',
    navQr: 'رمز QR',
    menuOpen: 'فتح القائمة',
    menuClose: 'إغلاق القائمة',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    stickyText: 'محفظة تدريب بقيمة 100,000 ر.ق — مجاناً',
    stickyCta: 'تحميل',
    storeAppleSmall: 'حمّل من',
    storeAppleBig: 'App Store',
    storeGoogleSmall: 'احصل عليه من',
    storeGoogleBig: 'Google Play',
    qrModalTitle: 'حمّل تطبيق سيال على جوالك',
    qrModalSub: 'امسح الرمز بكاميرا الآيفون أو الأندرويد للانتقال مباشرة إلى صفحة التحميل.',
    qrModalClose: 'إغلاق',
    footerTagline: 'الأسهم الأمريكية بالريال القطري. وضع التدريب، ملخصات سيال الذكية، أدوات فحص معيار أيوفي 21، وأهداف الثروة — مصمّم في الدوحة لقطر والخليج.',
    footerCols: [
      {
        heading: 'استكشف',
        links: [
          { label: 'الرئيسية', href: '/ar/' },
          { label: 'تحميل التطبيق', href: '/ar/download/' },
          { label: 'الأسهم الأمريكية بالريال', href: '/ar/markets/' },
          { label: 'حاسبة الأسهم بالريال', href: '/ar/tools/qar-stock-calculator/' },
          { label: 'أوقات السوق الأمريكي بالدوحة', href: '/ar/tools/us-market-hours-qatar/' }
        ]
      },
      {
        heading: 'تعلّم',
        links: [
          { label: 'دليل الأسهم الأمريكية من قطر', href: '/ar/guides/us-stocks-qatar/' },
          { label: 'دليل فحص الأسهم الحلال (أيوفي 21)', href: '/ar/guides/aaoifi-halal-stocks/' },
          { label: 'سهم إنفيديا (NVDA) بالريال', href: '/ar/stocks/nvda-qar/' },
          { label: 'سهم آبل (AAPL) بالريال', href: '/ar/stocks/aapl-qar/' },
          { label: 'صندوق SPUS الحلال بالريال', href: '/ar/stocks/spus-qar/' }
        ]
      },
      {
        heading: 'الشركة والوثائق القانونية',
        links: [
          { label: 'المساعدة والدعم', href: '/ar/help-support/' },
          { label: 'سياسة الخصوصية (EN)', href: '/privacy/' },
          { label: 'شروط الاستخدام (EN)', href: '/terms/' },
          { label: 'حذف الحساب (EN)', href: '/delete-account/' },
          { label: 'support@sayal.qa', href: 'mailto:support@sayal.qa' }
        ]
      }
    ],
    footerDisclaimer: 'سيال هو تطبيق برمجي مالي ومنصة تعليمية لبيانات السوق، وليس وسيطاً مالياً أو بنكاً أو أمين حفظ أو مستشاراً استثمارياً. لا يحتفظ سيال بأموال المستخدمين، ولا ينفذ أوامر بالنيابة عنهم، ولا يقدم توصيات استثمارية أو فتاوى شرعية شخصية. يستخدم وضع التدريب رصيداً افتراضياً بقيمة 100,000 ريال قطري بدون قيمة نقدية. الربط الاختياري بحساب وساطة خارجي يتم بشكل مستقل عبر الوسيط المرخّص وفق شروطه الخاصة. بيانات السوق والرسوم البيانية للأغراض المعلوماتية فقط، وينطوي الاستثمار على مخاطر تشمل احتمال خسارة رأس المال.',
    footerCopyright: `© ${SITE.year} سيال. جميع الحقوق محفوظة. الدوحة، قطر.`
  }
};
