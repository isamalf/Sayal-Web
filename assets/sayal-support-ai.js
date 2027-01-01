/* Sayal Support AI Concierge — Real Gemini 2.5 Flash Worker Client + Intelligent Streaming Fallback */
(function () {
  'use strict';

  var root = document.getElementById('support-chat');
  if (!root) return;

  var IS_AR = document.documentElement.lang === 'ar';
  var msgBox = document.getElementById('chat-messages');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var endpoint = root.getAttribute('data-ai-endpoint') || '';
  var history = [];

  var KB = [
    {
      keys: ['practice', '100,000', '100000', 'virtual', 'paper', 'demo', 'withdraw', 'fake', 'تدريب', 'افتراضي', 'سحب', 'تجربة'],
      en: 'Every new Sayal account starts free with **100,000 QAR in virtual Practice Mode funds**. You can simulate US stocks and ETFs against live market prices with zero risk.\n\n• Virtual balances and gains have **no cash value** and cannot be withdrawn or transferred.\n• Great for testing position sizing, earnings swings, and diversification before ever linking an external brokerage.',
      ar: 'يحصل كل حساب جديد في سيال مجاناً على **100,000 ريال قطري افتراضية في وضع التدريب** لمحاكاة الأسهم وصناديق المؤشرات الأمريكية بأسعار السوق الحية بدون مخاطرة.\n\n• الأرصدة والأرباح الافتراضية **ليست لها قيمة نقدية** ولا يمكن سحبها أو تحويلها.\n• مثالي لتجربة حجم الصفقات وفهم تقلبات السوق قبل ربط أي وسيط خارجي.'
    },
    {
      keys: ['cancel', 'subscription', 'pro', 'billing', 'refund', 'trial', 'price', 'cost', 'renew', 'apple', 'google play', 'إلغاء', 'اشتراك', 'برو', 'فاتورة', 'تجديد', 'دفع', 'استرداد'],
      en: '**Sayal Pro** is billed exclusively through **Apple App Store** or **Google Play** (Sayal never sees card details).\n\n• **iPhone:** Settings → Apple ID → Subscriptions → Sayal → Cancel Subscription.\n• **Android:** Google Play → Profile → Payments & subscriptions → Subscriptions → Sayal.\n\nCancel at least 24 hours before renewal. Deleting your Sayal account does *not* automatically cancel an App Store or Google Play subscription.',
      ar: 'تتم فواتير **سيال برو** حصراً عبر **Apple App Store** أو **Google Play** (لا يطّلع سيال على بطاقتك البنكية).\n\n• **الآيفون:** الإعدادات ← حساب Apple ID ← الاشتراكات ← سيال ← إلغاء الاشتراك.\n• **الأندرويد:** متجر Google Play ← صورة الحساب ← الدفعات والاشتراكات ← الاشتراكات ← سيال.\n\nألغِ قبل 24 ساعة من التجديد، وتذكّر أن حذف حساب سيال *لا يلغي* اشتراك المتجر تلقائياً.'
    },
    {
      keys: ['free', 'limit', 'checks', 'brief', 'ai', 'quota', 'month', 'daily', 'مجاني', 'مجانا', 'ملخص', 'ملخصات', 'ذكاء', 'حد', 'شهريا', 'يومي'],
      en: '**Free on Sayal:** 100,000 QAR Practice Mode, native QAR/GCC pricing, wealth goals, plus **3 free Sayal AI Stock Briefs** and **3 free AAOIFI Halal checks every month**.\n\n**Sayal Pro:** Unlocks daily AI briefs, daily Halal checks, and deeper portfolio insights via optional monthly or annual plans.',
      ar: '**المجاني في سيال:** وضع التدريب 100,000 ر.ق، الأسعار بالريال وعملات الخليج، أهداف الثروة، مع **3 ملخصات ذكية مجانية** و**3 فحوصات حلال مجانية كل شهر**.\n\n**سيال برو:** يفتح ملخصات ذكية يومية وفحوصات حلال ورؤى أعمق للمحفظة عبر اشتراك شهري أو سنوي اختياري.'
    },
    {
      keys: ['halal', 'shariah', 'sharia', 'aaoifi', 'islamic', 'purification', 'fatwa', 'debt', 'interest', 'spus', 'hlal', 'nvda', 'aapl', 'tsla', 'msft', 'حلال', 'شرعي', 'أيوفي', 'شريعة', 'تطهير', 'فتوى', 'ديون'],
      en: 'Sayal models **AAOIFI Shariah Standard No. 21**:\n\n• **Business screen:** Excludes conventional banks, alcohol, tobacco, gambling, and non-permissible industries.\n• **Debt ratio:** Interest-bearing debt **< 30%** of market cap.\n• **Deposits ratio:** Interest-bearing deposits/securities **< 30%** of market cap.\n• **Income ratio:** Non-permissible revenue **< 5%** of total revenue.\n\nBecause ratios update every quarter, open the Sayal app for live screening indicators (3 free checks/month). Educational aid only—not a personal fatwa.',
      ar: 'يعتمد الفحص الشرعي في سيال على **معيار أيوفي 21 (AAOIFI)**:\n\n• **فحص النشاط:** استبعاد البنوك التقليدية والكحول والتبغ والمقامرة والقطاعات غير المباحة.\n• **الديون الربوية:** أقل من **30%** من القيمة السوقية.\n• **الودائع الربوية:** أقل من **30%** من القيمة السوقية.\n• **الإيرادات غير المتوافقة:** أقل من **5%** من إجمالي الإيرادات.\n\nللاطلاع على المؤشرات المحدّثة لكل سهم افتح تطبيق سيال (3 فحوصات مجانية شهرياً). أداة تعليمية وليست فتوى شخصية.'
    },
    {
      keys: ['delete', 'remove', 'close', 'erase', 'gdpr', 'حذف', 'إغلاق', 'مسح', 'حسابي'],
      en: 'You can permanently delete your account inside Sayal in under a minute:\n\n1. Open Sayal → **Settings → Account → Delete Account**\n2. Enter your password and tap **Delete permanently**.\n\nYour profile, sessions, practice portfolio, and goals are wiped from live servers immediately (encrypted backups purge within 30 days). Cancel any active Sayal Pro subscription separately in Apple/Google settings.',
      ar: 'يمكنك حذف حسابك نهائياً من داخل التطبيق في أقل من دقيقة:\n\n1. افتح سيال ← **الإعدادات ← الحساب ← حذف الحساب**\n2. أدخل كلمة المرور واضغط **حذف نهائياً**.\n\nتُحذف بياناتك من الخوادم الحية فوراً (والنسخ الاحتياطية المشفّرة خلال 30 يوماً). وتذكّر إلغاء اشتراك سيال برو بشكل منفصل من إعدادات المتجر.'
    },
    {
      keys: ['invite', 'referral', 'friend', 'code', 'reward', '7 days', '7-day', 'دعوة', 'صديق', 'كود', 'رمز', 'مكافأة', '7 أيام', 'ايام'],
      en: '**7-Day Sayal Pro Referral Reward:**\nBoth you and your friend receive 7 free days of Sayal Pro once the invited friend:\n\n1. Signs up via your invite link (or pastes your code under **Settings → Invite Friends** within 24 hours),\n2. Verifies their email address, and\n3. Places their first simulated trade in Practice Mode.',
      ar: '**مكافأة دعوة صديق (7 أيام سيال برو مجاناً):**\nيحصل كلاكما على 7 أيام مجانية فور إتمام صديقك 3 خطوات:\n\n1. التسجيل عبر رابط الدعوة (أو لصق الرمز في **الإعدادات ← دعوة الأصدقاء** خلال 24 ساعة)،\n2. تأكيد البريد الإلكتروني،\n3. تنفيذ أول صفقة افتراضية في وضع التدريب.'
    },
    {
      keys: ['broker', 'brokerage', 'oauth', 'link', 'real money', 'deposit', 'bank', 'fund', 'kyc', 'custody', 'وسيط', 'ربط', 'إيداع', 'بنك', 'حقيقي', 'حفظ'],
      en: '**Sayal is financial software—not a broker-dealer, bank, or custodian.** Sayal never holds client funds, bank credentials, or brokerage passwords.\n\nEligible users may optionally authorize a secure OAuth link to a separate regulated self-directed brokerage inside the app under that broker’s own terms.',
      ar: '**سيال هو تطبيق برمجي مالي وليس وسيطاً مالياً أو بنكاً أو أمين حفظ.** لا يحتفظ سيال بأموالك أو بياناتك البنكية أو كلمة مرور الوسيط.\n\nيمكن للمستخدمين المؤهلين اختيارياً تفويض ربط آمن عبر OAuth مع وسيط خارجي مرخّص ومستقل وفق شروطه الخاصة.'
    },
    {
      keys: ['qar', 'currency', 'currencies', 'kwd', 'jod', 'omr', 'bhd', 'usd', 'peg', '3.64', 'riyal', 'ريال', 'عملة', 'عملات', 'دينار', 'كويتي', 'أردني', 'عماني', 'بحريني'],
      en: 'Sayal converts US equities natively into **Qatari Riyals (QAR)** at the official Qatar Central Bank peg (**3.64 QAR = 1 USD**), and also supports USD, KWD (daily FX), JOD (0.709), OMR (0.3845), and BHD (0.376).',
      ar: 'يحوّل سيال الأسهم الأمريكية مباشرة إلى **الريال القطري (QAR)** وفق الربط الرسمي لمصرف قطر المركزي (**3.64 ر.ق = 1 دولار**)، كما يدعم الدولار والدينار الكويتي والأردني (0.709) والريال العماني (0.3845) والدينار البحريني (0.376).'
    },
    {
      keys: ['hours', 'open', 'close', 'time', 'doha', 'qatar', 'nyse', 'nasdaq', 'when', 'أوقات', 'يفتح', 'يغلق', 'وقت', 'دوحة', 'جلسة'],
      en: '**US Market Hours in Doha (AST):**\n• **US Summer (Mar–Nov, EDT):** 4:30 PM – 11:00 PM Doha time\n• **US Winter (Nov–Mar, EST):** 5:30 PM – 12:00 AM midnight Doha time',
      ar: '**أوقات السوق الأمريكي بتوقيت الدوحة:**\n• **الصيف الأمريكي (مارس–نوفمبر):** 4:30 مساءً – 11:00 مساءً\n• **الشتاء الأمريكي (نوفمبر–مارس):** 5:30 مساءً – 12:00 منتصف الليل'
    },
    {
      keys: ['safe', 'secure', 'security', 'privacy', 'password', 'login', 'verification', 'otp', 'age', '18', 'reset', 'أمان', 'خصوصية', 'كلمة المرور', 'تسجيل', 'رمز التحقق', 'عمر'],
      en: '**Security & Access:**\n• All traffic uses TLS encryption and passwords are hashed with salted Argon2.\n• Minimum age is **18+**.\n• Missing your 6-digit verification email? Check Spam/Promotions and verify there’s no email typo, then request a new code.\n• Revoke AI data sharing anytime in **Settings → Privacy & AI**.',
      ar: '**الأمان والدخول:**\n• جميع الاتصالات مشفّرة بـ TLS وكلمات المرور محمية بتشفير Argon2.\n• الحد الأدنى للعمر **18 عاماً**.\n• لم يصلك رمز التحقق؟ راجع مجلد الرسائل غير المرغوب فيها (Spam) ثم أعد الطلب.\n• يمكنك إيقاف مشاركة بيانات الذكاء الاصطناعي من **الإعدادات ← الخصوصية والذكاء الاصطناعي**.'
    }
  ];

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderMarkdown(md) {
    var safe = escHtml(md);
    // Bold & italic
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // Auto-link support@sayal.qa
    safe = safe.replace(/support@sayal\.qa/g, '<a href="mailto:support@sayal.qa">support@sayal.qa</a>');
    // Paragraphs & line breaks
    return safe.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
  }

  function appendMsg(role, html) {
    var el = document.createElement('div');
    el.className = 'chat-msg ' + role;
    el.innerHTML = html;
    msgBox.appendChild(el);
    msgBox.scrollTop = msgBox.scrollHeight;
    return el;
  }

  function streamInto(el, fullMarkdown, footerHtml) {
    var words = fullMarkdown.split(/(\s+)/);
    var idx = 0;
    var acc = '';
    return new Promise(function (resolve) {
      function step() {
        var chunk = words.slice(idx, idx + 4).join('');
        idx += 4;
        acc += chunk;
        el.innerHTML = renderMarkdown(acc) + (idx < words.length ? '<span class="chat-cursor"></span>' : (footerHtml || ''));
        msgBox.scrollTop = msgBox.scrollHeight;
        if (idx < words.length) setTimeout(step, 22);
        else resolve();
      }
      step();
    });
  }

  function localCompose(query) {
    var q = query.toLowerCase();
    var scored = KB.map(function (entry) {
      var s = 0;
      entry.keys.forEach(function (k) {
        if (q.indexOf(k) !== -1) s += k.length >= 5 ? 3 : 2;
      });
      return { entry: entry, score: s };
    }).filter(function (x) { return x.score >= 2; }).sort(function (a, b) { return b.score - a.score; });

    if (scored.length >= 2 && scored[1].score >= 3) {
      return (IS_AR ? scored[0].entry.ar : scored[0].entry.en) + '\n\n' + (IS_AR ? scored[1].entry.ar : scored[1].entry.en);
    }
    if (scored.length >= 1) {
      return IS_AR ? scored[0].entry.ar : scored[0].entry.en;
    }
    return IS_AR
      ? 'لم أجد إجابة دقيقة كافية لهذا الاستفسار في قاعدة المعرفة الفورية، لكن فريقنا في الدوحة يسعده مساعدتك مباشرة عبر البريد الإلكتروني.'
      : "I want to make sure you get an exact answer on that—I couldn't match it cleanly to an instant help topic, so please tap below to send your question directly to our Doha support team.";
  }

  async function askLiveGemini() {
    if (!endpoint) return null;
    try {
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, 9000);
      var res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (!res.ok) return null;
      var data = await res.json();
      return data && data.reply ? String(data.reply) : null;
    } catch (e) {
      return null;
    }
  }

  var busy = false;
  async function handleUserQuestion(text) {
    var clean = text.trim();
    if (!clean || busy) return;
    busy = true;
    appendMsg('user', escHtml(clean));
    if (input) input.value = '';
    history.push({ role: 'user', text: clean });

    var botEl = appendMsg('bot', '<span class="chat-cursor"></span>');
    var reply = await askLiveGemini();
    if (!reply) {
      await new Promise(function (r) { setTimeout(r, 260); });
      reply = localCompose(clean);
    }
    history.push({ role: 'model', text: reply });

    var mailto = 'mailto:support@sayal.qa?subject=' + encodeURIComponent('Sayal Support') + '&body=' + encodeURIComponent(clean);
    var footer = IS_AR
      ? '<div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);font-size:0.78rem;color:var(--muted-dark);">تحتاج مساعدة بشرية؟ <a href="' + mailto + '">راسل support@sayal.qa ←</a></div>'
      : '<div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);font-size:0.78rem;color:var(--muted-dark);">Still need help? <a href="' + mailto + '">Email support@sayal.qa →</a></div>';

    await streamInto(botEl, reply, footer);
    busy = false;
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
