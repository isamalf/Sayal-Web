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
  themeColor: '#F5F3EE',
  qarPeg: 3.64
};

export const UI = {
  en: {
    lang: 'en',
    dir: 'ltr',
    brand: 'Sayal',
    slogan: 'Risk nothing. Learn everything. Then own it.',
    switchLabel: 'العربية',
    switchAria: 'Switch to Arabic',
    nav: [
      { label: 'Markets', href: '/markets/' },
      { label: 'Guides', href: '/guides/us-stocks-qatar/' },
      { label: 'Support', href: '/help-support/' }
    ],
    navCta: 'Download',
    menuOpen: 'Open menu',
    skipToContent: 'Skip to main content',
    stickyCta: 'Download Sayal',
    appleLabel: 'App Store',
    googleLabel: 'Google Play',
    footerLinks: [
      { label: 'Download', href: '/download/' },
      { label: 'Markets', href: '/markets/' },
      { label: 'US Stocks in Qatar', href: '/guides/us-stocks-qatar/' },
      { label: 'AAOIFI Halal Guide', href: '/guides/aaoifi-halal-stocks/' },
      { label: 'Support', href: '/help-support/' },
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Terms', href: '/terms/' },
      { label: 'Delete Account', href: '/delete-account/' }
    ],
    footerDisclaimer: 'Sayal is financial software, not a broker, bank, or investment adviser. Practice funds are virtual; optional brokerage linking is via your separate broker.',
    footerCopyright: `© ${SITE.year} Sayal. Doha, Qatar.`
  },
  ar: {
    lang: 'ar',
    dir: 'rtl',
    brand: 'سيال',
    slogan: 'لا تخاطر بشيء. تعلّم كل شيء. ثم امتلكه.',
    switchLabel: 'English',
    switchAria: 'Switch to English',
    nav: [
      { label: 'الأسواق', href: '/ar/markets/' },
      { label: 'الأدلة', href: '/ar/guides/us-stocks-qatar/' },
      { label: 'الدعم', href: '/ar/help-support/' }
    ],
    navCta: 'تحميل',
    menuOpen: 'فتح القائمة',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    stickyCta: 'حمّل سيال',
    appleLabel: 'App Store',
    googleLabel: 'Google Play',
    footerLinks: [
      { label: 'تحميل التطبيق', href: '/ar/download/' },
      { label: 'الأسواق', href: '/ar/markets/' },
      { label: 'الأسهم الأمريكية من قطر', href: '/ar/guides/us-stocks-qatar/' },
      { label: 'دليل أيوفي الحلال', href: '/ar/guides/aaoifi-halal-stocks/' },
      { label: 'الدعم', href: '/ar/help-support/' },
      { label: 'الخصوصية', href: '/privacy/' },
      { label: 'الشروط', href: '/terms/' },
      { label: 'حذف الحساب', href: '/delete-account/' }
    ],
    footerDisclaimer: 'سيال تطبيق برمجي مالي وليس وسيطاً أو بنكاً أو مستشاراً استثمارياً. رصيد التدريب افتراضي، والربط بالوسيط الخارجي اختياري عبر وسيطك المستقل.',
    footerCopyright: `© ${SITE.year} سيال. الدوحة، قطر.`
  }
};
