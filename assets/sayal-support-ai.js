/* Sayal Support AI Concierge v5 · Real Gemini 2.5 Flash Worker + Streaming Fallback + Transcript Email Escalation */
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
      en: 'Every new Sayal account starts free with **100,000 QAR in virtual Practice Mode funds**. You can simulate US stocks and ETFs against live market prices with zero risk.\n\n• Virtual balances and gains have **no cash value** and cannot be withdrawn or transferred.\n• Practice Mode is built to help you learn order sizing, volatility, and diversification before ever linking an external brokerage.',
      ar: 'يحصل كل حساب جديد في سيال مجاناً على **100,000 ريال قطري افتراضية في وضع التدريب** لمحاكاة الأسهم وصناديق المؤشرات الأمريكية بأسعار السوق الحية بدون مخاطرة.\n\n• الأرصدة والأرباح الافتراضية **ليست لها قيمة نقدية** ولا يمكن سحبها أو تحويلها.\n• وضع التدريب مصمّم لمساعدتك على تعلّم إدارة المحفظة وفهم التقلبات قبل ربط أي وسيط خارجي.'
    },
    {
      keys: ['cancel', 'subscription', 'pro', 'billing', 'refund', 'trial', 'price', 'cost', 'renew', 'apple', 'google play', 'إلغاء', 'اشتراك', 'برو', 'فاتورة', 'تجديد', 'دفع', 'استرداد'],
      en: '**Sayal Pro** is billed exclusively through **Apple App Store** or **Google Play**. Sayal never sees or stores payment card numbers.\n\n• **iPhone:** Settings → Apple ID → Subscriptions → Sayal → Cancel Subscription.\n• **Android:** Google Play → Profile → Payments & subscriptions → Subscriptions → Sayal.\n\nCancel at least 24 hours before renewal. Deleting your Sayal account does *not* automatically cancel an active App Store or Google Play subscription.',
      ar: 'تتم فواتير **سيال برو** حصراً عبر **Apple App Store** أو **Google Play** ولا يطّلع سيال على بطاقتك البنكية.\n\n• **الآيفون:** الإعدادات ← حساب Apple ID ← الاشتراكات ← سيال ← إلغاء الاشتراك.\n• **الأندرويد:** متجر Google Play ← صورة الحساب ← الدفعات والاشتراكات ← الاشتراكات ← سيال.\n\nألغِ قبل 24 ساعة من التجديد. حذف حساب سيال *لا يلغي* اشتراك المتجر تلقائياً.'
    },
    {
      keys: ['free', 'limit', 'checks', 'brief', 'ai', 'quota', 'month', 'daily', 'مجاني', 'مجانا', 'ملخص', 'ملخصات', 'ذكاء', 'حد', 'شهريا', 'يومي'],
      en: '**Free on Sayal:** 100,000 QAR Practice Mode, native QAR and GCC pricing, wealth goals, plus **3 free Sayal AI Stock Briefs** and **3 free AAOIFI Halal checks every month**.\n\n**Sayal Pro:** Unlocks daily AI briefs, daily Halal checks, and deeper portfolio insights via optional monthly or annual plans.',
      ar: '**المجاني في سيال:** وضع التدريب 100,000 ر.ق، الأسعار بالريال وعملات الخليج، أهداف الثروة، مع **3 ملخصات ذكية مجانية** و**3 فحوصات حلال مجانية كل شهر**.\n\n**سيال برو:** يفتح ملخصات ذكية يومية وفحوصات حلال ورؤى أعمق للمحفظة عبر اشتراك شهري أو سنوي اختياري.'
    },
    {
      keys: ['halal', 'shariah', 'sharia', 'aaoifi', 'islamic', 'purification', 'fatwa', 'debt', 'interest', 'spus', 'hlal', 'nvda', 'aapl', 'tsla', 'msft', 'حلال', 'شرعي', 'أيوفي', 'شريعة', 'تطهير', 'فتوى', 'ديون'],
      en: 'Sayal models **AAOIFI Shariah Standard No. 21**:\n\n• **Business screen:** Excludes conventional banks, alcohol, tobacco, gambling, and restricted industries.\n• **Debt ratio:** Interest bearing debt **under 30%** of market cap.\n• **Deposits ratio:** Interest bearing deposits **under 30%** of market cap.\n• **Income ratio:** Impure revenue **under 5%** of total revenue.\n\nOpen the Sayal app for refreshed quarterly screening indicators (3 free checks per month). This is an educational aid rather than a personal fatwa.',
      ar: 'يعتمد الفحص الشرعي في سيال على **معيار أيوفي 21 (AAOIFI)**:\n\n• **فحص النشاط:** استبعاد البنوك التقليدية والكحول والتبغ والمقامرة والقطاعات غير المباحة.\n• **الديون الربوية:** أقل من **30%** من القيمة السوقية.\n• **الودائع الربوية:** أقل من **30%** من القيمة السوقية.\n• **الإيرادات غير المتوافقة:** أقل من **5%** من إجمالي الإيرادات.\n\nافتح تطبيق سيال لمراجعة المؤشرات الفصلية المحدّثة (3 فحوصات مجانية شهرياً). أداة تعليمية وليست فتوى شخصية.'
    },
    {
      keys: ['delete', 'remove', 'close', 'erase', 'gdpr', 'حذف', 'إغلاق', 'مسح', 'حسابي'],
      en: 'You can permanently delete your account inside Sayal in under a minute:\n\n1. Open Sayal → **Settings → Account → Delete Account**\n2. Enter your password and tap **Delete permanently**.\n\nYour profile, sessions, practice portfolio, and goals are deleted from live servers immediately (encrypted backups purge within 30 days). Cancel any active Sayal Pro subscription separately in Apple or Google settings.',
      ar: 'يمكنك حذف حسابك نهائياً من داخل التطبيق في أقل من دقيقة:\n\n1. افتح سيال ← **الإعدادات ← الحساب ← حذف الحساب**\n2. أدخل كلمة المرور واضغط **حذف نهائياً**.\n\nتُحذف بياناتك من الخوادم الحية فوراً (والنسخ الاحتياطية المشفّرة خلال 30 يوماً). وتذكّر إلغاء اشتراك سيال برو بشكل منفصل من إعدادات المتجر.'
    },
    {
      keys: ['invite', 'referral', 'friend', 'code', 'reward', '7 day', '7 days', 'دعوة', 'صديق', 'كود', 'رمز', 'مكافأة', '7 أيام', 'ايام'],
      en: '**7 Day Sayal Pro Referral Reward:**\nBoth you and your friend receive 7 free days of Sayal Pro once the invited friend:\n\n1. Signs up via your invite link (or pastes your code under **Settings → Invite Friends** within 24 hours),\n2. Verifies their email address, and\n3. Places their first simulated trade in Practice Mode.',
      ar: '**مكافأة دعوة صديق (7 أيام سيال برو مجاناً):**\nيحصل كلاكما على 7 أيام مجانية فور إتمام صديقك 3 خطوات:\n\n1. التسجيل عبر رابط الدعوة (أو لصق الرمز في **الإعدادات ← دعوة الأصدقاء** خلال 24 ساعة)،\n2. تأكيد البريد الإلكتروني،\n3. تنفيذ أول صفقة افتراضية في وضع التدريب.'
    },
    {
      keys: ['broker', 'brokerage', 'oauth', 'link', 'real money', 'deposit', 'bank', 'fund', 'kyc', 'custody', 'وسيط', 'ربط', 'إيداع', 'بنك', 'حقيقي', 'حفظ'],
      en: '**Sayal is financial software, not a broker, bank, or custodian.** Sayal never holds client funds, bank credentials, or brokerage passwords.\n\nEligible users may optionally authorize a secure OAuth link to a separate regulated external brokerage inside the app under that broker’s own terms.',
      ar: '**سيال هو تطبيق برمجي مالي وليس وسيطاً مالياً أو بنكاً أو أمين حفظ.** لا يحتفظ سيال بأموالك أو بياناتك البنكية أو كلمة مرور الوسيط.\n\nيمكن للمستخدمين المؤهلين اختيارياً تفويض ربط آمن عبر OAuth مع وسيط خارجي مرخّص ومستقل وفق شروطه الخاصة.'
    },
    {
      keys: ['qar', 'currency', 'currencies', 'kwd', 'jod', 'omr', 'bhd', 'usd', 'peg', '3.64', 'riyal', 'ريال', 'عملة', 'عملات', 'دينار', 'كويتي', 'أردني', 'عماني', 'بحريني'],
      en: 'Sayal displays US equities natively in **Qatari Riyals (QAR)** at the official Qatar Central Bank peg (**3.64 QAR = 1 USD**), alongside USD, KWD, JOD (0.709), OMR (0.3845), and BHD (0.376).',
      ar: 'يعرض سيال الأسهم الأمريكية مباشرة بالريال القطري وفق الربط الرسمي لمصرف قطر المركزي (**3.64 ر.ق = 1 دولار**)، إلى جانب الدولار والدينار الكويتي والأردني (0.709) والريال العماني (0.3845) والدينار البحريني (0.376).'
    },
    {
      keys: ['hours', 'open', 'close', 'time', 'doha', 'qatar', 'nyse', 'nasdaq', 'when', 'أوقات', 'يفتح', 'يغلق', 'وقت', 'دوحة', 'جلسة'],
      en: '**US Market Hours in Doha (AST):**\n• **US Summer (March to November, EDT):** 4:30 PM to 11:00 PM Doha time\n• **US Winter (November to March, EST):** 5:30 PM to 12:00 AM midnight Doha time',
      ar: '**أوقات السوق الأمريكي بتوقيت الدوحة:**\n• **الصيف الأمريكي (مارس إلى نوفمبر):** 4:30 مساءً إلى 11:00 مساءً\n• **الشتاء الأمريكي (نوفمبر إلى مارس):** 5:30 مساءً إلى 12:00 منتصف الليل'
    },
    {
      keys: ['safe', 'secure', 'security', 'privacy', 'password', 'login', 'verification', 'otp', 'age', '18', 'reset', 'أمان', 'خصوصية', 'كلمة المرور', 'تسجيل', 'رمز التحقق', 'عمر'],
      en: '**Security & Access:**\n• All traffic uses TLS encryption and passwords are hashed with salted Argon2.\n• Minimum age is **18+**.\n• Missing your 6 digit verification email? Check Spam or Promotions and verify there is no typo, then request a fresh code.\n• Revoke AI data sharing anytime in **Settings → Privacy & AI**.',
      ar: '**الأمان والدخول:**\n• جميع الاتصالات مشفّرة بـ TLS وكلمات المرور محمية بتشفير Argon2.\n• الحد الأدنى للعمر **18 عاماً**.\n• لم يصلك رمز التحقق؟ راجع مجلد الرسائل غير المرغوب فيها (Spam) ثم أعد الطلب.\n• يمكنك إيقاف مشاركة بيانات الذكاء الاصطناعي من **الإعدادات ← الخصوصية والذكاء الاصطناعي**.'
    }
  ];

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderMarkdown(md) {
    var safe = escHtml(md);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    safe = safe.replace(/support@sayal\.qa/g, '<a href="mailto:support@sayal.qa">support@sayal.qa</a>');
    return safe.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
  }

  function buildTranscriptMailto() {
    var lines = history.slice(-6).map(function (m) {
      return (m.role === 'user' ? 'User: ' : 'Sayal AI: ') + m.text.replace(/\*\*/g, '');
    }).join('\n\n');
    return 'mailto:support@sayal.qa?subject=' + encodeURIComponent('Sayal Support Request') + '&body=' + encodeURIComponent(lines || 'Hi Sayal support team,');
  }

  function appendMsg(role, html) {
    var el = document.createElement('div');
    el.className = 'chat-msg ' + role;
    el.innerHTML = html;
    msgBox.appendChild(el);
    msgBox.scrollTop = msgBox.scrollHeight;
    return el;
  }

  function streamInto(el, fullMarkdown, rawText) {
    var words = fullMarkdown.split(/(\s+)/);
    var idx = 0;
    var acc = '';
    return new Promise(function (resolve) {
      function step() {
        var chunk = words.slice(idx, idx + 4).join('');
        idx += 4;
        acc += chunk;
        if (idx < words.length) {
          el.innerHTML = renderMarkdown(acc) + '<span class="chat-cursor"></span>';
          msgBox.scrollTop = msgBox.scrollHeight;
          setTimeout(step, 20);
        } else {
          var mailto = buildTranscriptMailto();
          var actions = '<div class="msg-actions">' +
            '<button type="button" class="msg-act-btn" data-copy-reply>' + (IS_AR ? 'نسخ الإجابة' : 'Copy answer') + '</button>' +
            '<a href="' + mailto + '" class="msg-act-btn" style="text-decoration:none;">' + (IS_AR ? 'مراسلة فريق الدعم ←' : 'Email support team →') + '</a>' +
            '</div>';
          el.innerHTML = renderMarkdown(acc) + actions;
          var copyBtn = el.querySelector('[data-copy-reply]');
          if (copyBtn) {
            copyBtn.addEventListener('click', function () {
              if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(rawText.replace(/\*\*/g, '')).catch(function () {});
              }
              copyBtn.textContent = IS_AR ? 'تم النسخ' : 'Copied';
            });
          }
          msgBox.scrollTop = msgBox.scrollHeight;
          resolve();
        }
      }
      step();
    });
  }

  function localCompose(query) {
    var q = query.toLowerCase();
    var scored = KB.map(function (entry) {
      var s = 0;
      entry.keys.forEach(function (k) { if (q.indexOf(k) !== -1) s += k.length >= 5 ? 3 : 2; });
      return { entry: entry, score: s };
    }).filter(function (x) { return x.score >= 2; }).sort(function (a, b) { return b.score - a.score; });

    if (scored.length >= 2 && scored[1].score >= 3) {
      return (IS_AR ? scored[0].entry.ar : scored[0].entry.en) + '\n\n' + (IS_AR ? scored[1].entry.ar : scored[1].entry.en);
    }
    if (scored.length >= 1) return IS_AR ? scored[0].entry.ar : scored[0].entry.en;

    return IS_AR
      ? 'لم أجد إجابة دقيقة كافية لهذا الاستفسار في قاعدة المعرفة الفورية. اضغط على زر مراسلة فريق الدعم أدناه وسنرسل نص سؤالك مباشرة إلى support@sayal.qa.'
      : 'I want to make sure you get an accurate answer for that. Tap Email support team below to send your exact question directly to support@sayal.qa.';
  }

  async function askLiveGemini() {
    if (!endpoint) return null;
    try {
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, 8000);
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
      await new Promise(function (r) { setTimeout(r, 240); });
      reply = localCompose(clean);
    }
    history.push({ role: 'model', text: reply });
    await streamInto(botEl, reply, reply);
    busy = false;
  }

  if (form && input) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleUserQuestion(input.value);
    });
  }

  document.querySelectorAll('[data-chat-chip]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      handleUserQuestion(chip.getAttribute('data-chat-chip') || chip.textContent);
    });
  });
})();
