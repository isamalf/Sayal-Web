import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const LOGO_PATH = path.join(ROOT, 'LogoSayal_256px_transparent.png');
fs.mkdirSync(ASSETS, { recursive: true });

const logoDataUri = `data:image/png;base64,${fs.readFileSync(LOGO_PATH).toString('base64')}`;

const ogEnSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="15%" cy="15%" r="65%">
      <stop offset="0%" stop-color="#1E9E5A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#090B0A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="92%" cy="85%" r="55%">
      <stop offset="0%" stop-color="#115E38" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#090B0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="curve" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#115E38"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#090B0A"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <rect x="28" y="28" width="1144" height="574" rx="34" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="2"/>

  <!-- Official Brand Lockup -->
  <g transform="translate(80, 76)">
    <rect width="68" height="68" rx="18" fill="#FAF8F5"/>
    <image href="${logoDataUri}" x="8" y="8" width="52" height="52"/>
    <text x="88" y="45" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.8">Sayal</text>
    <rect x="200" y="14" width="212" height="38" rx="19" fill="rgba(34,197,94,0.14)" stroke="rgba(34,197,94,0.35)"/>
    <circle cx="222" cy="33" r="5" fill="#22C55E"/>
    <text x="238" y="39" fill="#22C55E" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="700">sayal.qa · Doha</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="264" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="60" font-weight="800" letter-spacing="-2.0">Invest in global stocks.</text>
  <text x="80" y="344" fill="#22C55E" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="60" font-weight="800" letter-spacing="-2.0">Built for Qatar &amp; the GCC.</text>

  <!-- Subtitle -->
  <text x="80" y="416" fill="#9CA3AF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="500">100,000 QAR Practice · Sayal AI Briefs · AAOIFI Halal</text>

  <!-- Pills -->
  <g transform="translate(80, 474)">
    <rect width="268" height="52" rx="26" fill="#111412" stroke="rgba(255,255,255,0.14)"/>
    <text x="134" y="33" text-anchor="middle" fill="#FAF8F5" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="700">QAR, KWD, JOD, OMR, BHD</text>

    <rect x="284" width="232" height="52" rx="26" fill="#111412" stroke="rgba(255,255,255,0.14)"/>
    <text x="400" y="33" text-anchor="middle" fill="#FAF8F5" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="700">iOS &amp; Android Free</text>
  </g>

  <!-- Right Side Minimal Emerald Curve Card -->
  <g transform="translate(800, 148)">
    <rect width="320" height="334" rx="28" fill="#111412" stroke="rgba(255,255,255,0.11)" stroke-width="1.5"/>
    <text x="28" y="48" fill="#9CA3AF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="600">Practice Mode</text>
    <text x="28" y="94" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="36" font-weight="800">100,000 QAR</text>
    <rect x="28" y="112" width="160" height="30" rx="15" fill="rgba(34,197,94,0.16)"/>
    <text x="108" y="132" text-anchor="middle" fill="#22C55E" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="700">Risk-free virtual</text>
    <path d="M28 265 L72 248 L112 256 L156 222 L200 230 L246 188 L292 162 L292 292 L28 292 Z" fill="url(#area)"/>
    <path d="M28 265 L72 248 L112 256 L156 222 L200 230 L246 188 L292 162" fill="none" stroke="url(#curve)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="292" cy="162" r="7" fill="#22C55E"/>
  </g>
</svg>`;

const ogArSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="ga1" cx="85%" cy="15%" r="65%">
      <stop offset="0%" stop-color="#1E9E5A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#090B0A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ga2" cx="12%" cy="85%" r="55%">
      <stop offset="0%" stop-color="#115E38" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#090B0A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="curveA" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#115E38"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>
    <linearGradient id="areaA" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#22C55E" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#090B0A"/>
  <rect width="1200" height="630" fill="url(#ga1)"/>
  <rect width="1200" height="630" fill="url(#ga2)"/>
  <rect x="28" y="28" width="1144" height="574" rx="34" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="2"/>

  <!-- Official Brand Lockup Right -->
  <g transform="translate(1052, 76)">
    <rect width="68" height="68" rx="18" fill="#FAF8F5"/>
    <image href="${logoDataUri}" x="8" y="8" width="52" height="52"/>
  </g>
  <text x="1032" y="122" text-anchor="end" fill="#FFFFFF" font-family="Geeza Pro, Arial, sans-serif" font-size="38" font-weight="700">سيال</text>
  <rect x="748" y="90" width="176" height="38" rx="19" fill="rgba(34,197,94,0.14)" stroke="rgba(34,197,94,0.35)"/>
  <text x="836" y="115" text-anchor="middle" fill="#22C55E" font-family="-apple-system, Arial, sans-serif" font-size="16" font-weight="700">sayal.qa/ar</text>

  <!-- Arabic Headline -->
  <text x="1120" y="264" text-anchor="end" fill="#FFFFFF" font-family="Geeza Pro, Arial, sans-serif" font-size="58" font-weight="700">استثمر في الأسهم العالمية.</text>
  <text x="1120" y="346" text-anchor="end" fill="#22C55E" font-family="Geeza Pro, Arial, sans-serif" font-size="58" font-weight="700">مصمم لقطر والخليج.</text>

  <!-- Subtitle -->
  <text x="1120" y="416" text-anchor="end" fill="#9CA3AF" font-family="Geeza Pro, Arial, sans-serif" font-size="22" font-weight="500">محفظة تدريب 100,000 ر.ق · ملخصات ذكية · فحص أيوفي 21</text>

  <!-- Pills -->
  <g transform="translate(604, 474)">
    <rect width="248" height="52" rx="26" fill="#111412" stroke="rgba(255,255,255,0.14)"/>
    <text x="124" y="33" text-anchor="middle" fill="#FAF8F5" font-family="Geeza Pro, Arial, sans-serif" font-size="18" font-weight="700">مجاني للآيفون والأندرويد</text>

    <rect x="264" width="252" height="52" rx="26" fill="#111412" stroke="rgba(255,255,255,0.14)"/>
    <text x="390" y="33" text-anchor="middle" fill="#FAF8F5" font-family="Geeza Pro, Arial, sans-serif" font-size="18" font-weight="700">بالريال وعملات الخليج</text>
  </g>

  <!-- Left Side Minimal Emerald Curve Card -->
  <g transform="translate(80, 148)">
    <rect width="320" height="334" rx="28" fill="#111412" stroke="rgba(255,255,255,0.11)" stroke-width="1.5"/>
    <text x="292" y="48" text-anchor="end" fill="#9CA3AF" font-family="Geeza Pro, Arial, sans-serif" font-size="17" font-weight="600">وضع التدريب</text>
    <text x="292" y="94" text-anchor="end" fill="#FFFFFF" font-family="-apple-system, Geeza Pro, Arial, sans-serif" font-size="34" font-weight="800">100,000 ر.ق</text>
    <rect x="132" y="112" width="160" height="30" rx="15" fill="rgba(34,197,94,0.16)"/>
    <text x="212" y="132" text-anchor="middle" fill="#22C55E" font-family="Geeza Pro, Arial, sans-serif" font-size="14" font-weight="700">رصيد افتراضي مجاني</text>
    <path d="M28 265 L72 248 L112 256 L156 222 L200 230 L246 188 L292 162 L292 292 L28 292 Z" fill="url(#areaA)"/>
    <path d="M28 265 L72 248 L112 256 L156 222 L200 230 L246 188 L292 162" fill="none" stroke="url(#curveA)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="292" cy="162" r="7" fill="#22C55E"/>
  </g>
</svg>`;

fs.writeFileSync(path.join(ASSETS, 'og-en.svg'), ogEnSvg, 'utf8');
fs.writeFileSync(path.join(ASSETS, 'og-ar.svg'), ogArSvg, 'utf8');

// Rasterize SVG -> exact 1200x630 PNG via macOS sips, then composite real LogoSayal_256px_transparent.png crisply via Pillow
for (const { name, logoX, logoY } of [
  { name: 'og-en', logoX: 88, logoY: 84 },
  { name: 'og-ar', logoX: 1060, logoY: 84 }
]) {
  const svgPath = path.join(ASSETS, `${name}.svg`);
  const pngPath = path.join(ASSETS, `${name}.png`);
  execSync(`sips -s format png "${svgPath}" --out "${pngPath}" >/dev/null 2>&1`);
  execSync(`/usr/local/bin/python3 -c "
from PIL import Image
bg = Image.open('${pngPath}').convert('RGBA')
logo = Image.open('${LOGO_PATH}').convert('RGBA').resize((52, 52), Image.Resampling.LANCZOS)
bg.alpha_composite(logo, (${logoX}, ${logoY}))
bg.convert('RGB').save('${pngPath}', 'PNG', optimize=True)
"`);
  console.log(`Generated ${name}.png with official Sayal logo`);
}
