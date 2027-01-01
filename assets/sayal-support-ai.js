/* Sayal AI Support Concierge — Instant Bilingual Knowledge-Base Assistant + Smart Email Escalation */
(function () {
  'use strict';

  var root = document.getElementById('support-chat');
  if (!root) return;

  var IS_AR = document.documentElement.lang === 'ar';
  var msgBox = document.getElementById('chat-messages');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');

  // Comprehensive Sayal Support Knowledge Base (derived from full Sayal docs, legal terms, privacy & product rules)
  var KB = [
    {
      id: 'practice',
      keys: ['practice', '100,000', '100000', 'virtual', 'paper', 'demo', 'withdraw', 'cash', 'fake', 'تدريب', 'افتراضي', 'سحب', 'تجربة', '100'],
      en: 'Every new Sayal account starts free with <strong>100,000 QAR in virtual Practice Mode funds</strong>. You can simulate US stocks and ETFs against live market prices with zero financial risk.<br><br>Note: Virtual practice balances and simulated gains have <strong>no cash value</strong> and cannot be withdrawn or transferred.',
      ar: 'يحصل كل حساب جديد في سيال مجاناً على <strong>100,000 ريال قطري افتراضية في وضع التدريب</strong> لتجربة الأسهم وصناديق المؤشرات الأمريكية بأسعار السوق الحية بدون أي مخاطرة.<br><br>ملاحظة: الأرصدة والأرباح الافتراضية <strong>ليست لها قيمة نقدية</strong> ولا يمكن سحبها أو تحويلها.'
    },
    {
      id: 'cancel_pro',
      keys: ['cancel', 'subscription', 'pro', 'billing', 'refund', 'trial', 'price', 'cost', 'apple', 'google play', 'renew', 'إلغاء', 'اشتراك', 'برو', 'فاتورة', 'تجديد', 'دفع', 'استرداد', 'تجربة مجانية'],
      en: '<strong>Sayal Pro</strong> subscriptions are billed exclusively through the <strong>Apple App Store</strong> or <strong>Google Play</strong> (Sayal never sees or stores card numbers).<br><br>• <strong>iPhone:</strong> Settings → Apple ID → Subscriptions → Sayal → Cancel Subscription.<br>• <strong>Android:</strong> Google Play → Profile icon → Payments &amp; subscriptions → Subscriptions → Sayal.<br><br>Important: Cancel at least 24 hours before renewal. Deleting your Sayal account does <em>not</em> automatically cancel an App Store or Google Play subscription.',
      ar: 'تتم فواتير اشتراك <strong>سيال برو</strong> حصراً عبر <strong>Apple App Store</strong> أو <strong>Google Play</strong> (لا يطّلع سيال على بطاقتك البنكية أبداً).<br><br>• <strong>الآيفون:</strong> الإعدادات ← حساب Apple ID ← الاشتراكات ← سيال ← إلغاء الاشتراك.<br>• <strong>الأندرويد:</strong> متجر Google Play ← صورة الحساب ← الدفعات والاشتراكات ← الاشتراكات ← سيال.<br><br>مهم: ألغِ قبل 24 ساعة على الأقل من التجديد. حذف حسابك داخل سيال <em>لا يلغي</em> اشتراك المتجر تلقائياً.'
    },
    {
      id: 'free_vs_pro',
      keys: ['free', 'limit', 'checks', 'brief', 'ai', 'quota', 'month', 'daily', 'مجاني', 'مجانا', 'ملخص', 'ملخصات', 'ذكاء', 'حد', 'شهريا', 'يومي'],
      en: '<strong>Free on Sayal:</strong> 100,000 QAR Practice Mode, native QAR/GCC pricing, watchlists, wealth goals, plus <strong>3 free Sayal AI Stock Briefs</strong> and <strong>3 free AAOIFI Halal checks every month</strong>.<br><br><strong>Sayal Pro:</strong> Unlocks daily AI briefs, daily Halal checks, and deeper portfolio insights via optional monthly or annual App Store / Google Play plans.',
      ar: '<strong>المجاني في سيال:</strong> وضع التدريب 100,000 ر.ق، عرض الأسعار بالريال وعملات الخليج، قوائم المتابعة وأهداف الثروة، بالإضافة إلى <strong>3 ملخصات ذكية مجانية</strong> و<strong>3 فحوصات حلال مجانية كل شهر</strong>.<br><br><strong>سيال برو:</strong> يفتح ملخصات ذكية يومية وفحوصات حلال ورؤى أعمق للمحفظة عبر اشتراك شهري أو سنوي اختياري.'
    },
    {
      id: 'halal',
      keys: ['halal', 'shariah', 'sharia', 'aaoifi', 'islamic', 'purification', 'fatwa', 'debt', 'interest', 'spus', 'hlal', 'حلال', 'شرعي', 'أيوفي', 'شريعة', 'تطهير', 'فتوى', 'ديون', 'ربا'],
      en: 'Sayal’s Halal screening tool models <strong>AAOIFI Shariah Standard No. 21</strong>:<br>• Qualitative exclusion of non-permissible industries (conventional banks, alcohol, gambling, tobacco, etc.)<br>• Interest-bearing debt <strong>&lt; 30%</strong> of market cap<br>• Interest-bearing deposits/securities <strong>&lt; 30%</strong> of market cap<br>• Non-permissible revenue <strong>&lt; 5%</strong> of total revenue<br><br>This is an automated educational screening aid—not a personal fatwa. <a href="/blog/aaoifi-halal-stocks/">Read our full AAOIFI Standard 21 guide →</a>',
      ar: 'تعتمد أداة الفحص الشرعي في سيال على <strong>المعيار الشرعي رقم 21 الصادر عن أيوفي (AAOIFI)</strong>:<br>• استبعاد الأنشطة غير المباحة (البنوك التقليدية، الكحول، المقامرة، التبغ وغيرها)<br>• الديون الربوية <strong>أقل من 30%</strong> من القيمة السوقية<br>• الودائع والأدوات الربوية <strong>أقل من 30%</strong> من القيمة السوقية<br>• الإيرادات غير المتوافقة <strong>أقل من 5%</strong> من إجمالي الإيرادات<br><br>هذه مؤشرات تعليمية آلية وليست فتوى شرعية شخصية. <a href="/ar/blog/aaoifi-halal-stocks/">اقرأ دليل معيار أيوفي 21 كاملاً ←</a>'
    },
    {
      id: 'delete_account',
      keys: ['delete', 'remove', 'close', 'erase', 'gdpr', 'data', 'حذف', 'إغلاق', 'مسح', 'بياناتي', 'حسابي'],
      en: 'You can permanently delete your Sayal account in under a minute:<br>1. Open Sayal → <strong>Settings → Account → Delete Account</strong><br>2. Enter your password and tap <strong>Delete permanently</strong>.<br><br>Your profile, sessions, practice portfolio, and goals are wiped from live servers immediately (encrypted backups purge within 30 days). Remember to cancel any active Sayal Pro subscription separately in Apple/Google settings. <a href="/delete-account/">Full deletion page →</a>',
      ar: 'يمكنك حذف حسابك نهائياً من داخل التطبيق في أقل من دقيقة:<br>1. افتح سيال ← <strong>الإعدادات ← الحساب ← حذف الحساب</strong><br>2. أدخل كلمة المرور واضغط <strong>حذف نهائياً</strong>.<br><br>تُحذف بياناتك من الخوادم الحية فوراً (وتُزال النسخ الاحتياطية المشفّرة خلال 30 يوماً). تذكّر إلغاء اشتراك سيال برو بشكل منفصل من إعدادات Apple أو Google Play. <a href="/delete-account/">صفحة حذف الحساب (EN) ←</a>'
    },
    {
      id: 'referral',
      keys: ['invite', 'referral', 'friend', 'code', 'reward', '7 days', '7-day', 'دعوة', 'صديق', 'كود', 'رمز', 'مكافأة', '7 أيام', 'ايام'],
      en: '<strong>Referral Reward (7 Days of Sayal Pro Free):</strong><br>Both you and your friend unlock 7 free days of Sayal Pro once the invited friend:<br>1. Signs up using your invite link (or pastes your invite code under <strong>Settings → Invite Friends</strong> within 24 hours of signup),<br>2. Verifies their email address, and<br>3. Places their first practice trade in Practice Mode.<br><br>If all three steps are complete and the reward still has not appeared after a few minutes, email our team below with both account emails.',
      ar: '<strong>مكافأة دعوة صديق (7 أيام مجانية من سيال برو):</strong><br>يحصل كلاكما على 7 أيام مجانية من سيال برو فور إتمام صديقك 3 خطوات:<br>1. التسجيل عبر رابط الدعوة (أو لصق رمز الدعوة في <strong>الإعدادات ← دعوة الأصدقاء</strong> خلال 24 ساعة من التسجيل)،<br>2. تأكيد البريد الإلكتروني،<br>3. تنفيذ أول صفقة تدريبية في وضع التدريب.<br><br>إذا أتممت الخطوات الثلاث ولم تظهر المكافأة، راسل فريقنا بالبريد أدناه.'
    },
    {
      id: 'broker',
      keys: ['broker', 'brokerage', 'oauth', 'link', 'real money', 'deposit', 'bank', 'fund', 'kyc', 'custody', 'وسيط', 'ربط', 'إيداع', 'بنك', 'حقيقي', 'أموال حقيقية', 'حفظ'],
      en: '<strong>Sayal is financial software—not a broker-dealer, bank, or custodian.</strong> Sayal never holds your cash, bank credentials, or brokerage password.<br><br>Eligible users may optionally authorize a secure OAuth link to a separate external self-directed brokerage inside the app. All real-money funding, KYC, custody, and trade execution occur exclusively on that external broker’s platform under its own terms.',
      ar: '<strong>سيال هو تطبيق برمجي مالي وليس وسيطاً مالياً أو بنكاً أو أمين حفظ.</strong> لا يحتفظ سيال أبداً بأموالك أو بياناتك البنكية أو كلمة مرور الوسيط.<br><br>يمكن للمستخدمين المؤهلين اختيارياً تفويض ربط آمن عبر OAuth بحساب وساطة خارجي مستقل، حيث تتم عمليات التمويل والتحقق وحفظ الأموال والتنفيذ حصراً لدى ذلك الوسيط وفق شروطه.'
    },
    {
      id: 'currencies',
      keys: ['qar', 'currency', 'currencies', 'kwd', 'jod', 'omr', 'bhd', 'usd', 'peg', '3.64', 'exchange', 'ريال', 'عملة', 'عملات', 'دينار', 'كويتي', 'أردني', 'عماني', 'بحريني', 'صرف'],
      en: 'Sayal prices US stocks natively in <strong>Qatari Riyals (QAR)</strong> using the official Qatar Central Bank peg of <strong>3.64 QAR = 1 USD</strong>, and also supports USD, KWD, JOD (0.709), OMR (0.3845), and BHD (0.376). <a href="/tools/qar-stock-calculator/">Try the QAR &amp; GCC Calculator →</a>',
      ar: 'يعرض سيال أسعار الأسهم الأمريكية بالريال القطري وفق سعر الربط الرسمي لمصرف قطر المركزي (<strong>3.64 ر.ق = 1 دولار</strong>)، كما يدعم الدولار والدينار الكويتي والأردني (0.709) والريال العماني (0.3845) والدينار البحريني (0.376). <a href="/ar/tools/qar-stock-calculator/">جرّب حاسبة الريال وعملات الخليج ←</a>'
    },
    {
      id: 'hours',
      keys: ['hours', 'open', 'close', 'time', 'doha', 'qatar', 'nyse', 'nasdaq', 'when', 'أوقات', 'يفتح', 'يغلق', 'وقت', 'دوحة', 'جلسة', 'ساعة'],
      en: '<strong>US Market Hours in Doha (AST):</strong><br>• US Summer (Mar–Nov, EDT): <strong>4:30 PM – 11:00 PM</strong> Doha time<br>• US Winter (Nov–Mar, EST): <strong>5:30 PM – 12:00 AM midnight</strong> Doha time<br><br><a href="/tools/us-market-hours-qatar/">See the live countdown &amp; 2027 US holidays →</a>',
      ar: '<strong>أوقات السوق الأمريكي بتوقيت الدوحة:</strong><br>• الصيف الأمريكي (مارس–نوفمبر): <strong>4:30 مساءً – 11:00 مساءً</strong><br>• الشتاء الأمريكي (نوفمبر–مارس): <strong>5:30 مساءً – 12:00 منتصف الليل</strong><br><br><a href="/ar/tools/us-market-hours-qatar/">شاهد العدّاد المباشر وعطلات 2027 ←</a>'
    },
    {
      id: 'security_privacy',
      keys: ['safe', 'secure', 'security', 'privacy', 'password', 'login', 'verification', 'otp', 'email code', 'age', '18', 'أمان', 'خصوصية', 'كلمة المرور', 'تسجيل', 'رمز التحقق', 'عمر'],
      en: '<strong>Security &amp; Account Access:</strong><br>• All traffic uses TLS encryption and passwords are stored only as salted Argon2 hashes.<br>• You must be <strong>18+</strong> to create an account.<br>• Not receiving your 6-digit verification email? Check Spam/Promotions and make sure the email has no typo, then request a new code.<br>• You can revoke AI data sharing anytime in <strong>Settings → Privacy &amp; AI</strong>. <a href="/privacy/">Read Privacy Policy →</a>',
      ar: '<strong>الأمان والدخول للحساب:</strong><br>• جميع الاتصالات مشفّرة بـ TLS وكلمات المرور محمية بتشفير Argon2.<br>• يجب أن يكون عمر المستخدم <strong>18 عاماً فأكثر</strong>.<br>• لم يصلك رمز التحقق المكوّن من 6 أرقام؟ تفحّص مجلد الرسائل غير المرغوب فيها (Spam) وتأكد من صحة البريد ثم أعد الطلب.<br>• يمكنك إيقاف مشاركة بيانات الذكاء الاصطناعي في أي وقت من <strong>الإعدادات ← الخصوصية والذكاء الاصطناعي</strong>.'
    },
    {
      id: 'download',
      keys: ['download', 'install', 'ios', 'iphone', 'android', 'app store', 'play store', 'تحميل', 'تثبيت', 'آيفون', 'أندرويد', 'تطبيق'],
      en: 'Sayal is free on both iPhone and Android:<br>• <a href="https://apps.apple.com/us/app/sayal/id6817152924" target="_blank" rel="noopener noreferrer">Download on the Apple App Store →</a><br>• <a href="https://play.google.com/store/apps/details?id=com.sayal.app" target="_blank" rel="noopener noreferrer">Get it on Google Play →</a>',
      ar: 'تطبيق سيال مجاني على الآيفون والأندرويد:<br>• <a href="https://apps.apple.com/us/app/sayal/id6817152924" target="_blank" rel="noopener noreferrer">التحميل من Apple App Store ←</a><br>• <a href="https://play.google.com/store/apps/details?id=com.sayal.app" target="_blank" rel="noopener noreferrer">التحميل من Google Play ←</a>'
    }
  ];

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function appendMsg(role, html) {
    var el = document.createElement('div');
    el.className = 'chat-msg ' + role;
    el.innerHTML = html;
    msgBox.appendChild(el);
    msgBox.scrollTop = msgBox.scrollHeight;
    return el;
  }

  function matchAnswer(query) {
    var q = query.toLowerCase();
    var best = null;
    var bestScore = 0;

    KB.forEach(function (entry) {
      var score = 0;
      entry.keys.forEach(function (k) {
        if (q.indexOf(k) !== -1) {
          score += k.length >= 5 ? 3 : 2;
        }
      });
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });

    var mailto = 'mailto:support@sayal.qa?subject=' + encodeURIComponent('Sayal Support Question') + '&body=' + encodeURIComponent(query);

    if (best && bestScore >= 2) {
      var body = IS_AR ? best.ar : best.en;
      var follow = IS_AR
        ? '<div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);font-size:0.8rem;color:var(--muted-dark);">هل ما زلت بحاجة لمساعدة إضافية؟ <a href="' + mailto + '">راسل فريق الدعم بالبريد ←</a></div>'
        : '<div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);font-size:0.8rem;color:var(--muted-dark);">Still need help with this? <a href="' + mailto + '">Email our Doha team →</a></div>';
      return body + follow;
    }

    return IS_AR
      ? 'شكراً لسؤالك! لم أجد إجابة دقيقة كافية لهذا الاستفسار في قاعدة المعرفة الفورية، لكن فريقنا في الدوحة يسعده مساعدتك مباشرة.<br><br><a href="' + mailto + '" class="btn btn-emerald-soft" style="padding:8px 16px;font-size:0.82rem;text-decoration:none;display:inline-flex;margin-top:4px;">إرسال سؤالك إلى support@sayal.qa ←</a>'
      : "I want to make sure you get an accurate answer for that. I couldn't match it cleanly to an instant help topic—tap below to send your exact question straight to our Doha support team.<br><br><a href=\"" + mailto + '" class="btn btn-emerald-soft" style="padding:8px 16px;font-size:0.82rem;text-decoration:none;display:inline-flex;margin-top:4px;">Email this question to support@sayal.qa →</a>';
  }

  function handleUserQuestion(text) {
    var clean = text.trim();
    if (!clean) return;
    appendMsg('user', escHtml(clean));
    if (input) input.value = '';

    var typing = appendMsg('bot', '<span class="chat-typing" aria-label="Thinking"><span></span><span></span><span></span></span>');
    setTimeout(function () {
      typing.innerHTML = matchAnswer(clean);
      msgBox.scrollTop = msgBox.scrollHeight;
    }, 420);
  }

  if (form && input) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleUserQuestion(input.value);
    });
  }

  root.querySelectorAll('[data-chat-chip]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      handleUserQuestion(chip.getAttribute('data-chat-chip') || chip.textContent);
    });
  });
})();
