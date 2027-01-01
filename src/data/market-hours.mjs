/* Dedicated US Market Hours & Holidays Data (EN + AR)
   SEO/GEO target: US stock market opening times, holidays, and 24-hour trading in Qatar & the GCC. */

export const MARKET_HOURS_PAGE = {
  en: {
    metaTitle: 'US Stock Market Hours in Qatar & GCC (Live Status, Holidays & 24h Trading) | Sayal',
    metaDesc: 'Live NYSE & NASDAQ open/closed status in Qatar (Doha AST), Saudi Arabia, Kuwait, UAE, Bahrain, Oman, and Jordan — including Pre-Market, After-Hours, 24-hour overnight trading, and 2027 US market holidays.',
    kicker: 'Live NYSE & NASDAQ Schedule',
    h1: 'US stock market hours in Qatar & the GCC.',
    sub: 'Live open/closed status with official US federal holidays, Pre-Market, After-Hours, and 24-hour overnight trading windows mapped to Doha and Gulf local time.',
    dohaClockLabel: 'Doha / Gulf (AST · UTC+3)',
    nyClockLabel: 'New York (NYSE / NASDAQ)',
    sessionsTitle: 'All 4 US trading sessions in Qatar & GCC time',
    sessionsSub: 'Because Qatar and GCC countries do not observe daylight saving time, US sessions shift by one hour when New York switches between Summer (EDT, March–November) and Winter (EST, November–March).',
    sessions: [
      {
        name: 'Pre-Market',
        badge: 'Extended',
        ny: '4:00 AM – 9:30 AM ET',
        utc3Summer: '11:00 AM – 4:30 PM',
        utc3Winter: '12:00 PM – 5:30 PM',
        utc4Summer: '12:00 PM – 5:30 PM',
        utc4Winter: '1:00 PM – 6:30 PM',
        note: 'Early reaction to morning earnings & macro data. Thinner liquidity; limit orders recommended.'
      },
      {
        name: 'Regular Session',
        badge: 'Primary',
        ny: '9:30 AM – 4:00 PM ET',
        utc3Summer: '4:30 PM – 11:00 PM',
        utc3Winter: '5:30 PM – 12:00 AM',
        utc4Summer: '5:30 PM – 12:00 AM',
        utc4Winter: '6:30 PM – 1:00 AM',
        note: 'Main NYSE & NASDAQ session with highest liquidity, tightest spreads, and full market-order execution.'
      },
      {
        name: 'After-Hours',
        badge: 'Extended',
        ny: '4:00 PM – 8:00 PM ET',
        utc3Summer: '11:00 PM – 3:00 AM',
        utc3Winter: '12:00 AM – 4:00 AM',
        utc4Summer: '12:00 AM – 4:00 AM',
        utc4Winter: '1:00 AM – 5:00 AM',
        note: 'Post-close earnings releases (Apple, NVIDIA, Microsoft, Tesla, Netflix) typically drop right after the closing bell.'
      },
      {
        name: 'Overnight (24-Hour)',
        badge: 'Select Brokers',
        ny: '8:00 PM – 4:00 AM ET (Sun–Thu)',
        utc3Summer: '3:00 AM – 11:00 AM',
        utc3Winter: '4:00 AM – 12:00 PM',
        utc4Summer: '4:00 AM – 12:00 PM',
        utc4Winter: '5:00 AM – 1:00 PM',
        note: 'Overnight ATS trading available on select high-volume US stocks & ETFs via participating brokers (Sunday evening to Friday evening ET).'
      }
    ],
    overnightTitle: 'How 24-hour US stock trading works from Qatar & the GCC',
    overnightBody: 'Primary US exchanges (NYSE and NASDAQ) run Monday through Friday and close on weekends and US federal market holidays. However, Alternative Trading Systems (such as Blue Ocean ATS) enable overnight trading from 8:00 PM to 4:00 AM ET (Sunday night through Thursday night ET) on popular stocks and ETFs like NVDA, AAPL, TSLA, and QQQ. Availability depends on your separate regulated brokerage, typically uses limit orders only, and carries wider spreads than the regular afternoon/evening Gulf session.',
    holidaysTitle: '2027 US stock market holidays (NYSE & NASDAQ)',
    holidaysSub: 'Official full-day closures and 1:00 PM ET early-close sessions observed by US equity exchanges in 2027.',
    holidays: [
      { date: 'Fri, Jan 1, 2027', name: "New Year's Day", status: 'Closed all day' },
      { date: 'Mon, Jan 18, 2027', name: 'Martin Luther King Jr. Day', status: 'Closed all day' },
      { date: 'Mon, Feb 15, 2027', name: "Presidents' Day", status: 'Closed all day' },
      { date: 'Fri, Mar 26, 2027', name: 'Good Friday', status: 'Closed all day' },
      { date: 'Mon, May 31, 2027', name: 'Memorial Day', status: 'Closed all day' },
      { date: 'Fri, Jun 18, 2027', name: 'Juneteenth (Observed)', status: 'Closed all day' },
      { date: 'Mon, Jul 5, 2027', name: 'Independence Day (Observed)', status: 'Closed all day' },
      { date: 'Mon, Sep 6, 2027', name: 'Labor Day', status: 'Closed all day' },
      { date: 'Thu, Nov 25, 2027', name: 'Thanksgiving Day', status: 'Closed all day' },
      { date: 'Fri, Nov 26, 2027', name: 'Day After Thanksgiving', status: 'Early close 1:00 PM ET (9:00 PM Doha)' },
      { date: 'Fri, Dec 24, 2027', name: 'Christmas Day (Observed)', status: 'Closed all day' }
    ],
    ctaTitle: 'Track live US sessions in QAR inside Sayal',
    ctaSub: 'Practice risk-free with 100,000 QAR, read Arabic & English AI briefs, and check AAOIFI Standard 21 Halal status before linking your brokerage account.',
    faqs: [
      { q: 'Is the US stock market open right now in Qatar?', a: 'Check the live status banner at the top of this page. It tracks live New York time, weekends, all 10 official NYSE/NASDAQ holidays, early closes, Pre-Market, After-Hours, and Overnight 24-hour sessions automatically.' },
      { q: 'What time does the US stock market open in Doha, Riyadh, Kuwait, Bahrain, and Jordan?', a: 'All UTC+3 Gulf and Levant cities follow the exact same schedule: 4:30 PM – 11:00 PM during US Summer (EDT, March–November) and 5:30 PM – 12:00 AM midnight during US Winter (EST, November–March).' },
      { q: 'What time does the US stock market open in Dubai, Abu Dhabi, and Muscat?', a: 'UAE and Oman (UTC+4) are one hour ahead of Qatar: regular NYSE and NASDAQ hours run 5:30 PM – 12:00 AM in US Summer (EDT) and 6:30 PM – 1:00 AM in US Winter (EST).' },
      { q: 'Does 24-hour US stock trading work on Saturdays and US holidays?', a: 'No. Overnight 24-hour ATS sessions run Sunday night through Thursday night Eastern Time (ending Friday morning). US stocks do not trade on Saturdays or full-day US federal market holidays.' },
      { q: 'Why do US market hours in Qatar change in March and November?', a: 'Qatar and the GCC stay on standard time year-round, while New York moves forward one hour in March (EDT) and back one hour in November (EST).' },
      { q: 'When are major US earnings like NVIDIA, Apple, and Tesla released in Doha time?', a: 'Most US tech giants report right after the regular closing bell — between 11:00 PM and 12:15 AM Doha time depending on US daylight saving season.' }
    ]
  },
  ar: {
    metaTitle: 'أوقات فتح السوق الأمريكي بتوقيت قطر والخليج (حالة السوق الحية والعطلات وتداول 24 ساعة) | سيال',
    metaDesc: 'حالة فتح وإغلاق بورصتي نيويورك وناسداك الآن بتوقيت قطر (الدوحة)، السعودية، الكويت، الإمارات، البحرين، عُمان، والأردن — مع ما قبل السوق وبعد الإغلاق وتداول 24 ساعة وعطلات 2027.',
    kicker: 'جدول نيويورك وناسداك المباشر',
    h1: 'أوقات السوق الأمريكي بتوقيت قطر والخليج.',
    sub: 'حالة السوق الحية مع العطلات الأمريكية الرسمية، وجلسات ما قبل السوق وبعد الإغلاق وتداول 24 ساعة الليلي بتوقيت الدوحة ودول الخليج.',
    dohaClockLabel: 'الدوحة / الخليج (UTC+3)',
    nyClockLabel: 'نيويورك (NYSE / NASDAQ)',
    sessionsTitle: 'جلسات السوق الأمريكي الأربع بتوقيت قطر والخليج',
    sessionsSub: 'لأن دول الخليج لا تعتمد التوقيت الصيفي، تتغيّر مواعيد السوق الأمريكي ساعة واحدة عند تبدّل توقيت نيويورك بين الصيف (مارس – نوفمبر) والشتاء (نوفمبر – مارس).',
    sessions: [
      {
        name: 'ما قبل السوق (Pre-Market)',
        badge: 'ممتدة',
        ny: '4:00 ص – 9:30 ص ET',
        utc3Summer: '11:00 ص – 4:30 م',
        utc3Winter: '12:00 ظ – 5:30 م',
        utc4Summer: '12:00 ظ – 5:30 م',
        utc4Winter: '1:00 م – 6:30 م',
        note: 'تفاعل مبكر مع الأخبار والنتائج الصباحية. السيولة أقل، ويفضّل استخدام أوامر الحد (Limit).'
      },
      {
        name: 'الجلسة الرسمية (Regular)',
        badge: 'الرئيسية',
        ny: '9:30 ص – 4:00 م ET',
        utc3Summer: '4:30 م – 11:00 م',
        utc3Winter: '5:30 م – 12:00 ص',
        utc4Summer: '5:30 م – 12:00 ص',
        utc4Winter: '6:30 م – 1:00 ص',
        note: 'الجلسة الأساسية لنيويورك وناسداك بأعلى سيولة وأضيق فروق سعرية وتنفيذ فوري.'
      },
      {
        name: 'بعد الإغلاق (After-Hours)',
        badge: 'ممتدة',
        ny: '4:00 م – 8:00 م ET',
        utc3Summer: '11:00 م – 3:00 ص',
        utc3Winter: '12:00 ص – 4:00 ص',
        utc4Summer: '12:00 ص – 4:00 ص',
        utc4Winter: '1:00 ص – 5:00 ص',
        note: 'تُعلن فيها معظم نتائج الشركات الكبرى مثل إنفيديا وآبل ومايكروسوفت وتيسلا ونتفليكس.'
      },
      {
        name: 'التداول الليلي (24 ساعة)',
        badge: 'وسطاء محددون',
        ny: '8:00 م – 4:00 ص ET (الأحد–الخميس)',
        utc3Summer: '3:00 ص – 11:00 ص',
        utc3Winter: '4:00 ص – 12:00 ظ',
        utc4Summer: '4:00 ص – 12:00 ظ',
        utc4Winter: '5:00 ص – 1:00 م',
        note: 'متاح لأسهم وصناديق أمريكية مختارة عبر شبكات التداول الليلي لدى الوسطاء المشاركين (من مساء الأحد حتى مساء الجمعة بتوقيت نيويورك).'
      }
    ],
    overnightTitle: 'كيف يعمل تداول 24 ساعة للأسهم الأمريكية من قطر والخليج؟',
    overnightBody: 'تعمل البورصات الأمريكية الرئيسية (نيويورك وناسداك) من الاثنين إلى الجمعة وتُغلق في عطلة نهاية الأسبوع والعطلات الأمريكية الرسمية. لكن شبكات التداول الليلي البديلة (مثل Blue Ocean ATS) تتيح تداول أبرز الأسهم والصناديق مثل NVDA وAAPL وTSLA وQQQ خلال ساعات الليل الأمريكية (من 8:00 مساءً إلى 4:00 صباحاً بتوقيت نيويورك، من ليل الأحد حتى ليل الخميس). يعتمد توفر هذه الجلسة على وسيطك المرخّص، وغالباً تقتصر على أوامر الحد (Limit) مع فروق سعرية أوسع من الجلسة المسائية الرسمية.',
    holidaysTitle: 'عطلات السوق الأمريكي الرسمية لعام 2027 (نيويورك وناسداك)',
    holidaysSub: 'جميع أيام الإغلاق الكامل وجلسات الإغلاق المبكر (1:00 ظهراً بتوقيت نيويورك) خلال عام 2027.',
    holidays: [
      { date: 'الجمعة 1 يناير 2027', name: 'رأس السنة الميلادية', status: 'مغلق طوال اليوم' },
      { date: 'الاثنين 18 يناير 2027', name: 'يوم مارتن لوثر كينغ', status: 'مغلق طوال اليوم' },
      { date: 'الاثنين 15 فبراير 2027', name: 'يوم الرؤساء', status: 'مغلق طوال اليوم' },
      { date: 'الجمعة 26 مارس 2027', name: 'الجمعة العظيمة', status: 'مغلق طوال اليوم' },
      { date: 'الاثنين 31 مايو 2027', name: 'يوم الذكرى (Memorial Day)', status: 'مغلق طوال اليوم' },
      { date: 'الجمعة 18 يونيو 2027', name: 'عطلة Juneteenth (بديلة)', status: 'مغلق طوال اليوم' },
      { date: 'الاثنين 5 يوليو 2027', name: 'عيد الاستقلال (بديلة)', status: 'مغلق طوال اليوم' },
      { date: 'الاثنين 6 سبتمبر 2027', name: 'عيد العمال (Labor Day)', status: 'مغلق طوال اليوم' },
      { date: 'الخميس 25 نوفمبر 2027', name: 'عيد الشكر (Thanksgiving)', status: 'مغلق طوال اليوم' },
      { date: 'الجمعة 26 نوفمبر 2027', name: 'اليوم التالي لعيد الشكر', status: 'إغلاق مبكر 9:00 م بتوقيت الدوحة' },
      { date: 'الجمعة 24 ديسمبر 2027', name: 'عطلة الكريسماس (بديلة)', status: 'مغلق طوال اليوم' }
    ],
    ctaTitle: 'تابع السوق الأمريكي بالريال داخل تطبيق سيال',
    ctaSub: 'جرّب السوق برصيد ١٠٠ ألف ريال افتراضي، مع ملخصات سيال الذكية وفحص أيوفي الشرعي، واربط حساب الوساطة متى ما كنت جاهزاً.',
    faqs: [
      { q: 'هل السوق الأمريكي مفتوح الآن بتوقيت قطر؟', a: 'يعرض لك الشريط الحي أعلى هذه الصفحة الحالة الدقيقة الآن مع احتساب عطلة نهاية الأسبوع، والعطلات الأمريكية العشر الرسمية، والإغلاق المبكر، وما قبل السوق وبعد الإغلاق وتداول 24 ساعة.' },
      { q: 'متى يفتح السوق الأمريكي بتوقيت قطر والسعودية والكويت والبحرين والأردن؟', a: 'تشترك جميع دول توقيت UTC+3 بنفس الموعد: من 4:30 مساءً إلى 11:00 مساءً في الصيف الأمريكي (مارس – نوفمبر)، ومن 5:30 مساءً إلى 12:00 منتصف الليل في الشتاء الأمريكي (نوفمبر – مارس).' },
      { q: 'متى يفتح السوق الأمريكي بتوقيت الإمارات وعُمان؟', a: 'تسبق الإمارات وعُمان (UTC+4) قطر بساعة واحدة: من 5:30 مساءً إلى 12:00 منتصف الليل صيفاً، ومن 6:30 مساءً إلى 1:00 صباحاً شتاءً.' },
      { q: 'هل يعمل تداول 24 ساعة يوم السبت أو في العطلات الأمريكية؟', a: 'لا. تعمل جلسة 24 ساعة الليلية من ليل الأحد حتى ليل الخميس بتوقيت نيويورك فقط، وتتوقف يوم السبت وفي العطلات الأمريكية الرسمية الكاملة.' },
      { q: 'لماذا تتغيّر ساعة افتتاح السوق الأمريكي في مارس ونوفمبر؟', a: 'لأن قطر ودول الخليج تعتمد توقيتاً ثابتاً طوال العام، بينما تقدّم نيويورك الساعة في مارس وتعيدها في نوفمبر.' },
      { q: 'متى تصدر نتائج الشركات الكبرى مثل إنفيديا وآبل وتيسلا بتوقيت الدوحة؟', a: 'تصدر غالباً مباشرة بعد إغلاق الجلسة الرسمية، أي بين 11:00 مساءً و12:15 بعد منتصف الليل بتوقيت الدوحة.' }
    ]
  }
};
