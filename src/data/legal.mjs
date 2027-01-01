// VERBATIM LOCKED LEGAL CONTENT — ZERO WORDING CHANGES FROM ORIGINAL REPO

export const PRIVACY_TOC = [
  { id: 'who-we-are', label: 'Who we are' },
  { id: 'what-sayal-is-and-is-not', label: 'What Sayal is, and is not' },
  { id: 'information-we-collect', label: 'Information we collect' },
  { id: 'how-we-use-it', label: 'How we use it' },
  { id: 'legal-basis', label: 'Legal basis' },
  { id: 'who-we-share-it-with', label: 'Who we share it with' },
  { id: 'international-transfers', label: 'International transfers' },
  { id: 'how-long-we-keep-it', label: 'How long we keep it' },
  { id: 'your-rights', label: 'Your rights' },
  { id: 'children', label: 'Children' },
  { id: 'security', label: 'Security' },
  { id: 'changes', label: 'Changes' }
];

export const PRIVACY_BODY_HTML = `<div class="notice"><strong>In short:</strong> Sayal is an educational investing platform for simulated practice, savings goals and market information, with optional linked brokerage access. We collect the information needed to provide Sayal, never sell your personal data, and let you delete your account in the app.</div>

<h2 id="who-we-are">Who we are</h2>
<p>Sayal ("we", "us") operates the Sayal mobile application and the website at <a href="https://sayal.qa">sayal.qa</a>. You can reach us at <a href="mailto:support@sayal.qa">support@sayal.qa</a>.</p>

<h2 id="what-sayal-is-and-is-not">What Sayal is, and is not</h2>
<p>Sayal is a software and educational investing platform for simulated paper trading, savings goals, market data visualization and AI-generated educational research. You can use Sayal in Arabic or English and view prices in QAR or USD for convenience. You may optionally authorize an OAuth connection to a third-party brokerage. Sayal is not a broker-dealer, bank or investment adviser, does not custody funds and does not provide investment advice; any live brokerage services and trade execution are provided by your linked broker under its own terms and privacy policy.</p>

<h2 id="information-we-collect">Information we collect</h2>
<ul>
  <li><strong>Account details:</strong> your email address, full name, country and currency preferences, and your Sayal account password (stored only as a salted Argon2 hash; we cannot read it). You may optionally provide a phone number and date of birth; date of birth is used for 18+ age verification.</li>
  <li><strong>In-app information:</strong> your simulated practice portfolios, savings goals, watchlists and related app activity.</li>
  <li><strong>Linked brokerage account (optional):</strong> if you authorize an OAuth connection, Sayal stores encrypted OAuth access and refresh tokens and receives the brokerage information needed to show your linked account. We never collect or see your brokerage password or bank credentials.</li>
  <li><strong>Device and service information:</strong> device push notification tokens for FCM/APNs delivery, crash diagnostics, anonymized product analytics, IP address and basic request logs used for security, abuse prevention and rate limiting.</li>
</ul>
<p>We do not collect government identification numbers, bank credentials, payment card details or precise location.</p>

<h2 id="how-we-use-it">How we use it</h2>
<ul>
  <li>To create and operate your account and keep you signed in.</li>
  <li>To provide AI-generated educational Stock Briefs, Portfolio Health checks and Goal Strategist plans when you choose to use those features and consent to the required data sharing.</li>
  <li>To deliver push notifications, diagnose crashes and understand anonymized product usage.</li>
  <li>To send essential service emails, including 6-digit verification codes, password resets and account security alerts.</li>
  <li>To understand interest in Sayal and, where you have consented, to contact you about Sayal, including future products. You can withdraw marketing consent at any time in Settings or by emailing us.</li>
  <li>To keep the service secure and prevent abuse.</li>
</ul>

<h2 id="legal-basis">Legal basis</h2>
<p>We process your data to perform our agreement with you (running your account), with your consent (marketing), and for our legitimate interests in operating a secure service and understanding demand for it.</p>

<h2 id="who-we-share-it-with">Who we share it with</h2>
<h3>Third-party AI processing</h3>
<p>Sayal Pro and Sayal AI features use Google (Gemini API) to generate educational Stock Briefs, Portfolio Health checks and Goal Strategist plans. Before sending personal portfolio or goal data to Google Gemini, Sayal obtains your explicit in-app consent. The data sent may include ticker symbols, a portfolio allocation or holdings summary, goal targets and timelines, and your language or currency preference. We never send your name, email address, phone number, password or payment card details to Gemini for these features. You can revoke AI data sharing at any time in <strong>Settings → Privacy &amp; AI</strong>. Paid Gemini API requests are governed by Google's commercial API data protection terms and are not used to train public models.</p>
<h3>Third-party service providers</h3>
<ul>
  <li><strong>Google (Gemini API &amp; Firebase):</strong> AI educational summaries, push notification delivery through Firebase Cloud Messaging (FCM), and crash reporting through Firebase Crashlytics.</li>
  <li><strong>RevenueCat, Apple App Store and Google Play:</strong> subscription management and billing verification. Sayal never sees or stores credit card numbers.</li>
  <li><strong>Alpaca Securities LLC:</strong> market data and, if you choose, user-authorized live brokerage OAuth linking. Brokerage KYC, custody and real-money execution take place exclusively on Alpaca's platform under Alpaca's own privacy policy.</li>
  <li><strong>Mailgun:</strong> transactional security emails, including 6-digit verification codes, password resets and account security alerts.</li>
  <li><strong>Fly.io:</strong> cloud hosting and encrypted PostgreSQL database infrastructure.</li>
</ul>
<p>We do not sell your personal data and we do not share it with advertisers or data brokers.</p>

<h2 id="international-transfers">International transfers</h2>
<p>Our servers and service providers are located in the United States. Wherever you use Sayal from, your information is transferred to and stored in the United States.</p>

<h2 id="how-long-we-keep-it">How long we keep it</h2>
<p>We keep your account data for as long as your account exists. When you delete your account, your profile, sessions, simulated orders, positions and history are permanently deleted from our live database immediately; residual copies in encrypted backups are purged within 30 days. Security logs are retained for up to 90 days.</p>

<h2 id="your-rights">Your rights</h2>
<p>You can revoke AI data sharing in <strong>Settings → Privacy &amp; AI</strong> and disable push notifications in your device settings. You can request an export or ask questions about your data by emailing <a href="mailto:support@sayal.qa">support@sayal.qa</a>. You can permanently delete your account in <strong>Settings → Delete Account</strong> or at <a href="https://sayal.qa/delete-account">https://sayal.qa/delete-account</a>. Depending on where you live, you may also have rights to access, correct, port or restrict processing of your data, or to complain to a supervisory authority.</p>

<h2 id="children">Children</h2>
<p>Sayal is for adults. You must be at least 18 years old to create an account, and we verify age from the date of birth you provide. We do not knowingly collect data from anyone under 18; if you believe we have, contact us and we will delete it.</p>

<h2 id="security">Security</h2>
<p>All traffic between the app and our servers is encrypted with TLS. Passwords are hashed with Argon2. Sessions use short-lived access tokens with rotating refresh tokens. No system is perfectly secure, and we cannot guarantee absolute security.</p>

<h2 id="changes">Changes</h2>
<p>If we change this policy in a way that matters, we will update the date above and, where appropriate, notify you in the app or by email.</p>`;

export const TERMS_TOC = [
  { id: '1-agreement', label: '1. Agreement' },
  { id: '2-what-sayal-is', label: '2. What Sayal is' },
  { id: '3-not-investment-advice-not-a-broker', label: '3. Not investment advice, not a broker' },
  { id: '4-eligibility-and-your-account', label: '4. Eligibility and your account' },
  { id: '5-acceptable-use', label: '5. Acceptable use' },
  { id: '6-market-data', label: '6. Market data' },
  { id: '7-changes-to-the-service', label: '7. Changes to the service' },
  { id: '8-ending-your-account', label: '8. Ending your account' },
  { id: '9-disclaimers-and-limitation-of-liability', label: '9. Disclaimers and limitation of liability' },
  { id: '10-disputes', label: '10. Disputes' },
  { id: '11-contact', label: '11. Contact' }
];

export const TERMS_BODY_HTML = `<div class="notice"><strong>In short:</strong> Sayal is a software and educational investing platform for simulated paper trading, goal tracking, market data visualization and AI-generated educational research briefs. It is not investment advice. Optional real-money brokerage services are provided by your separately linked broker. You must be 18 or older.</div>

<h2 id="1-agreement">1. Agreement</h2>
<p>By creating an account or using the Sayal app you agree to these Terms and to our <a href="../privacy/">Privacy Policy</a>. If you do not agree, do not use Sayal.</p>

<h2 id="2-what-sayal-is">2. What Sayal is</h2>
<p>Sayal is a software and educational investing platform providing simulated paper trading, goal tracking, market data visualization and AI-generated educational research briefs. Sayal does not custody funds or open or maintain brokerage accounts.</p>

<p>You may optionally authorize an OAuth link to a separate US broker-dealer, such as Alpaca Securities LLC, Member FINRA/SIPC. Any real-money brokerage account, custody, funding and trade execution are provided solely by that linked broker when authorized by you, on its platform and under its terms. Sayal never holds, transfers or custodies your funds.</p>

<p>Practice Mode is an optional learning feature. It uses a virtual balance of 100,000 Qatari riyals and simulated orders for United States-listed equities based on market data. Practice Mode does not use real money; simulated results have no cash value and cannot be converted, transferred or redeemed. Sayal Pro and Sayal AI features may provide Stock Briefs, Portfolio Health checks and Goal Strategist projections for educational purposes.</p>

<h2 id="3-not-investment-advice-not-a-broker">3. Not investment advice, not a broker</h2>
<p>Sayal is not a broker-dealer, bank or investment adviser and does not provide financial, investment, tax or legal advice. Nothing in Sayal—including AI Briefs, Portfolio Health checks, Goal Strategist projections or push notifications—constitutes advice or a recommendation to buy, sell or hold any security. Sayal does not custody funds or support copy trading, mirror trading or social trading. Content, market data and projections are for educational and informational purposes only. Practice Mode and illustrative 1Y/5Y figures are not indicative of real results; past performance, including illustrative 1Y/5Y figures, does not guarantee future results. Investing involves fees, taxes, liquidity limits and the risk of losing money.</p>

<h2 id="4-eligibility-and-your-account">4. Eligibility and your account</h2>
<ul>
  <li>You must be at least 18 years old.</li>
  <li>You must provide accurate information, including a working email address, and keep it up to date. Phone number is optional.</li>
  <li>One account per person. You are responsible for keeping your password confidential and for activity under your account.</li>
</ul>
<p>For support, contact <a href="mailto:support@sayal.qa">support@sayal.qa</a>.</p>

<h2 id="5-acceptable-use">5. Acceptable use</h2>
<p>You agree not to reverse engineer, scrape, overload or interfere with the service; not to attempt to access other users' accounts or data; not to use Sayal for anything unlawful; and not to redistribute the market data shown in the app. We may adjust promotional offerings, AI daily or monthly usage limits, and referral rewards, and may revoke rewards in cases of automated abuse, duplicate accounts or fraud.</p>

<h2 id="6-market-data">6. Market data</h2>
<p>Market prices and calendars are provided by third parties and may be displayed in QAR or USD for convenience. Data may be delayed, incomplete or incorrect. We make no warranty about the accuracy or timeliness of any data.</p>

<h2 id="7-changes-to-the-service">7. Changes to the service</h2>
<p>Sayal Pro is offered as auto-renewable Monthly and Annual subscriptions, which may include a 7-day introductory free trial where eligible. Subscriptions are billed exclusively through the Apple App Store or Google Play and automatically renew unless canceled at least 24 hours before the end of the current period using your Apple ID or Google Play subscription settings. Deleting your Sayal account does not automatically cancel an active App Store or Google Play subscription; cancel it separately in the applicable subscription settings. We may change, suspend or discontinue any part of the service, including resetting simulated balances, and will try to give reasonable notice of significant changes.</p>

<h2 id="8-ending-your-account">8. Ending your account</h2>
<p>You can delete your account at any time from <em>Settings → Account → Delete Account</em>. Account deletion does not cancel an active Sayal Pro subscription; cancel it separately through Apple App Store or Google Play subscription settings. We may suspend or close accounts that breach these Terms.</p>

<h2 id="9-disclaimers-and-limitation-of-liability">9. Disclaimers and limitation of liability</h2>
<p>Sayal is provided "as is" without warranties of any kind. To the fullest extent permitted by law, Sayal and the people who build it are not liable for any indirect, incidental, special or consequential loss, or for any decision you make in real markets based on anything you saw in the app. Our total liability to you for any claim is limited to 100 US dollars.</p>

<h2 id="10-disputes">10. Disputes</h2>
<p>If you have a concern or dispute, please contact us first at <a href="mailto:support@sayal.qa">support@sayal.qa</a> so we can try to resolve it informally. Nothing in these Terms limits any rights you have under the mandatory consumer-protection laws of the country where you live.</p>

<h2 id="11-contact">11. Contact</h2>
<p>Questions about these Terms: <a href="mailto:support@sayal.qa">support@sayal.qa</a>.</p>`;

export const DELETE_ACCOUNT_INTRO = {
  heading: 'Your data, your control',
  body: "Your account is permanently deleted from Sayal's live systems immediately. Remaining encrypted backup copies are purged within 30 days."
};

export const DELETE_ACCOUNT_BODY_HTML = `<p>You can permanently delete your Sayal account from inside the app in under a minute. The account profile, paper portfolio, goals and push notification tokens are deleted immediately, and any linked brokerage OAuth token is revoked.</p>

<h2 id="from-the-app">From the app</h2>
<ol class="steps">
  <li>Open Sayal and go to <strong>Settings → Account</strong>.</li>
  <li>Tap <strong>Delete Account</strong>.</li>
  <li>Enter your password to confirm.</li>
  <li>Tap <strong>Delete permanently</strong>. You will be signed out and your account is gone.</li>
</ol>
<p><strong>Sayal Pro subscribers:</strong> Deleting your Sayal account does not cancel your subscription. Cancel your active Apple App Store or Google Play subscription separately in your device's subscription settings so billing stops.</p>

<h2 id="if-you-cannot-access-the-app">If you cannot access the app</h2>
<p>Email <a href="mailto:support@sayal.qa?subject=Delete%20my%20Sayal%20account">support@sayal.qa</a> from the email address on your account with the subject "Delete my Sayal account". We will verify the request, process the deletion within 7 days and confirm by email. Sayal Pro subscribers must also cancel their subscription separately through Apple App Store or Google Play subscription settings to stop billing.</p>

<h2 id="what-gets-deleted">What gets deleted</h2>
<ul>
  <li>Your profile: name, email address, phone number, date of birth, country and preferences.</li>
  <li>All sign-in sessions.</li>
  <li>Your paper portfolio: cash balance, positions, orders, watchlist and portfolio history.</li>
  <li>Your savings goals and device push notification tokens.</li>
  <li>Any linked brokerage OAuth token is revoked.</li>
</ul>
<p>Everything above is removed from our live database immediately. Residual copies in encrypted backups are purged within 30 days. Anonymous security logs that contain no account identifiers may be retained for up to 90 days.</p>

<h2 id="what-is-not-deleted">What is not deleted</h2>
<p>Residual encrypted backup copies are purged within 30 days. Anonymous security logs that contain no account identifiers may be retained for up to 90 days.</p>`;
