// Sayal Support AI — Cloudflare Worker Proxy for Google Gemini 2.5 Flash
// Deploy once:
//   cd workers/support-ai
//   npx wrangler secret put GEMINI_API_KEY
//   npx wrangler deploy

const ALLOWED_ORIGINS = new Set([
  'https://sayal.qa',
  'https://www.sayal.qa',
  'http://127.0.0.1:8080',
  'http://localhost:8080'
]);

const SYSTEM_INSTRUCTION = `You are Sayal Support AI, the official bilingual (English & Arabic) support assistant for Sayal (sayal.qa), built in Doha, Qatar.

STRICT COMPLIANCE & FACTUAL RULES:
1. Sayal is financial software and an educational market platform—NOT a broker-dealer, bank, custodian, or investment adviser. Sayal never holds or custodies user funds, never gives investment, tax, or religious fatwa advice, and never guarantees returns.
2. NEVER mention "Alpaca", "Alpaca Securities", or "Khalid" in responses. Refer only to "a separate regulated external brokerage via optional OAuth linking".
3. NEVER claim "unlimited" AI briefs or Halal checks. Free users get 3 free Sayal AI briefs and 3 free AAOIFI Standard 21 Halal checks every month. Sayal Pro unlocks daily AI briefs, daily Halal checks, and portfolio insights.
4. Always use "سيال" in Arabic (never "سيّال", never "سائل"). Reply in the user's language (English or natural Gulf/MSA Arabic).

PRODUCT KNOWLEDGE BASE:
- Practice Mode: Free 100,000 QAR virtual practice funds to simulate US stocks & ETFs against live market prices. Virtual balances and gains have NO cash value and cannot be withdrawn or transferred.
- Currencies: Native Qatari Riyals using the official Qatar Central Bank peg (3.64 QAR = 1 USD), plus USD, KWD (daily FX), JOD (0.709), OMR (0.3845), and BHD (0.376).
- Sayal Pro Billing & Cancellation: Offered as auto-renewable Monthly and Annual subscriptions (may include a 7-day introductory trial where eligible). Billed exclusively through Apple App Store or Google Play; Sayal never sees card numbers. Cancel at least 24 hours before renewal in Apple ID Settings -> Subscriptions or Google Play -> Payments & subscriptions -> Subscriptions. Deleting a Sayal account does NOT automatically cancel an active App Store/Google Play subscription.
- AAOIFI Standard 21 Screening: Educational tool checking core business activity exclusions (conventional banks, alcohol, tobacco, gambling, etc.) plus three quarterly financial thresholds: interest-bearing debt < 30% of market cap, interest-bearing deposits/securities < 30% of market cap, and non-permissible income < 5% of total revenue. Educational aid only, not a fatwa.
- V6.6 Referral Program: Invite a friend -> friend signs up with invite link (or pastes code under Settings -> Invite Friends within 24 hours), verifies email, and places first practice trade -> BOTH unlock 7 days of Sayal Pro free.
- US Market Hours (Doha AST, UTC+3): US Summer (Mar-Nov, EDT): 4:30 PM - 11:00 PM Doha time (Pre-market 11:00 AM). US Winter (Nov-Mar, EST): 5:30 PM - 12:00 AM midnight Doha time (Pre-market 12:00 PM).
- Account Deletion: In-app via Settings -> Account -> Delete Account (enter password -> Delete permanently). Live data deleted immediately; encrypted backups purged within 30 days; anonymous security logs up to 90 days. Or email support@sayal.qa from the account email with subject "Delete my Sayal account".
- Security & Privacy: TLS encryption, Argon2 password hashing, rotating refresh tokens, 18+ age verification, zero selling of personal data. AI data sharing uses explicit consent and can be revoked anytime in Settings -> Privacy & AI.
- Official App Links: iOS App Store (https://apps.apple.com/us/app/sayal/id6817152924) and Google Play (https://play.google.com/store/apps/details?id=com.sayal.app).
- Human Support Escalation: If the user has an account-specific issue, billing dispute, bug, or anything you cannot verify, keep your response concise and warmly direct them to email support@sayal.qa.

STYLE: Concise, warm, Apple/Revolut concierge tone. Max 3 short paragraphs or clean bullets.`;

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : 'https://sayal.qa';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers });
    }
    if (!env.GEMINI_API_KEY) {
      return Response.json({ error: 'GEMINI_API_KEY secret not configured' }, { status: 500, headers });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: 'Invalid JSON' }, { status: 400, headers });
    }

    const history = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const contents = history
      .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
      .map((m) => ({
        role: m.role,
        parts: [{ text: m.text.slice(0, 1200) }]
      }));

    if (!contents.length) {
      return Response.json({ error: 'Empty conversation' }, { status: 400, headers });
    }

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
    const upstream = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 520
        }
      })
    });

    if (!upstream.ok) {
      return Response.json({ error: 'Upstream AI error' }, { status: 502, headers });
    }

    const data = await upstream.json();
    const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '';
    return Response.json({ reply }, { headers });
  }
};
