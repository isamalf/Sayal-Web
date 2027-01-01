import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
fs.mkdirSync(ASSETS, { recursive: true });

const SAYAL_MARK = `M48.5 182.5C63.5 154.5 92.5 142.5 123.5 159.5C143.5 170.5 161.5 169.5 164.5 153.5C167.5 138.5 138.0 133.0 138.0 106.5C138.0 87.5 156.5 76.5 176.5 67.0C189.0 61.0 201.0 51.5 208.5 44.0C210.2 42.3 212.5 43.8 212.0 46.2L199.5 114.5C198.8 118.2 195.5 119.8 191.5 118.8C177.5 115.2 160.5 117.5 160.5 128.5C160.5 139.5 189.0 144.0 189.0 169.5C189.0 196.5 161.5 214.0 131.0 198.5C102.5 184.0 78.5 164.5 52.0 184.5C49.5 186.3 47.2 184.8 48.5 182.5Z`;

const ogEnSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="15%" cy="15%" r="65%">
      <stop offset="0%" stop-color="#1E9E5A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#0D110E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="92%" cy="85%" r="55%">
      <stop offset="0%" stop-color="#156D3F" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0D110E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="curve" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#156D3F"/>
      <stop offset="100%" stop-color="#26B84C"/>
    </linearGradient>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#26B84C" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#26B84C" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0D110E"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <rect x="28" y="28" width="1144" height="574" rx="34" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="2"/>

  <!-- Brand Lockup -->
  <g transform="translate(80, 76)">
    <rect width="68" height="68" rx="18" fill="#156D3F"/>
    <g transform="translate(8,8) scale(0.203)">
      <path d="${SAYAL_MARK}" fill="#FFFFFF"/>
    </g>
    <text x="88" y="45" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.8">Sayal</text>
    <rect x="200" y="14" width="182" height="38" rx="19" fill="rgba(38,184,76,0.14)" stroke="rgba(38,184,76,0.35)"/>
    <circle cx="222" cy="33" r="5" fill="#26B84C"/>
    <text x="238" y="39" fill="#26B84C" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="700">sayal.qa · Doha</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="268" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="72" font-weight="800" letter-spacing="-2.4">US stocks in QAR.</text>
  <text x="80" y="352" fill="#26B84C" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="72" font-weight="800" letter-spacing="-2.4">Zero guesswork.</text>

  <!-- Subtitle -->
  <text x="80" y="420" fill="#9CA3AF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="500">100,000 QAR Practice Mode · Sayal AI · AAOIFI Halal</text>

  <!-- Pills -->
  <g transform="translate(80, 476)">
    <rect width="232" height="52" rx="26" fill="#141916" stroke="rgba(255,255,255,0.14)"/>
    <text x="116" y="33" text-anchor="middle" fill="#FAF8F5" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="19" font-weight="700">3.64 QAR / USD Peg</text>

    <rect x="248" width="238" height="52" rx="26" fill="#141916" stroke="rgba(255,255,255,0.14)"/>
    <text x="367" y="33" text-anchor="middle" fill="#FAF8F5" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="19" font-weight="700">iOS &amp; Android Free</text>
  </g>

  <!-- Right Side Minimal Emerald Curve Card -->
  <g transform="translate(770, 148)">
    <rect width="350" height="334" rx="28" fill="#141916" stroke="rgba(255,255,255,0.11)" stroke-width="1.5"/>
    <text x="28" y="46" fill="#9CA3AF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="600">Practice Portfolio</text>
    <text x="28" y="92" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="38" font-weight="800">103,680 QAR</text>
    <rect x="28" y="108" width="142" height="30" rx="15" fill="rgba(38,184,76,0.16)"/>
    <text x="99" y="128" text-anchor="middle" fill="#26B84C" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="15" font-weight="700">+3.68% · 1M</text>
    <path d="M28 265 L75 250 L118 258 L165 224 L212 232 L262 190 L322 162 L322 292 L28 292 Z" fill="url(#area)"/>
    <path d="M28 265 L75 250 L118 258 L165 224 L212 232 L262 190 L322 162" fill="none" stroke="url(#curve)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="322" cy="162" r="7" fill="#26B84C"/>
  </g>
</svg>`;

const ogArSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="ga1" cx="85%" cy="15%" r="65%">
      <stop offset="0%" stop-color="#1E9E5A" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#0D110E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ga2" cx="12%" cy="85%" r="55%">
      <stop offset="0%" stop-color="#156D3F" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0D110E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="curveA" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#156D3F"/>
      <stop offset="100%" stop-color="#26B84C"/>
    </linearGradient>
    <linearGradient id="areaA" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#26B84C" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#26B84C" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0D110E"/>
  <rect width="1200" height="630" fill="url(#ga1)"/>
  <rect width="1200" height="630" fill="url(#ga2)"/>
  <rect x="28" y="28" width="1144" height="574" rx="34" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="2"/>

  <!-- Brand Lockup Right -->
  <g transform="translate(1052, 76)">
    <rect width="68" height="68" rx="18" fill="#156D3F"/>
    <g transform="translate(8,8) scale(0.203)">
      <path d="${SAYAL_MARK}" fill="#FFFFFF"/>
    </g>
  </g>
  <text x="1032" y="122" text-anchor="end" fill="#FFFFFF" font-family="Geeza Pro, Arial, sans-serif" font-size="38" font-weight="700">سيال</text>
  <rect x="748" y="90" width="176" height="38" rx="19" fill="rgba(38,184,76,0.14)" stroke="rgba(38,184,76,0.35)"/>
  <text x="836" y="115" text-anchor="middle" fill="#26B84C" font-family="-apple-system, Arial, sans-serif" font-size="16" font-weight="700">sayal.qa/ar</text>

  <!-- Arabic Headline -->
  <text x="1120" y="268" text-anchor="end" fill="#FFFFFF" font-family="Geeza Pro, Arial, sans-serif" font-size="62" font-weight="700">الأسهم الأمريكية بالريال.</text>
  <text x="1120" y="352" text-anchor="end" fill="#26B84C" font-family="Geeza Pro, Arial, sans-serif" font-size="62" font-weight="700">بكل وضوح.</text>

  <!-- Subtitle -->
  <text x="1120" y="420" text-anchor="end" fill="#9CA3AF" font-family="Geeza Pro, Arial, sans-serif" font-size="22" font-weight="500">محفظة تدريب 100,000 ر.ق · ملخصات ذكية · أيوفي 21</text>

  <!-- Pills -->
  <g transform="translate(612, 476)">
    <rect width="244" height="52" rx="26" fill="#141916" stroke="rgba(255,255,255,0.14)"/>
    <text x="122" y="33" text-anchor="middle" fill="#FAF8F5" font-family="Geeza Pro, Arial, sans-serif" font-size="19" font-weight="700">مجاني للآيفون والأندرويد</text>

    <rect x="260" width="248" height="52" rx="26" fill="#141916" stroke="rgba(255,255,255,0.14)"/>
    <text x="384" y="33" text-anchor="middle" fill="#FAF8F5" font-family="Geeza Pro, Arial, sans-serif" font-size="19" font-weight="700">ربط رسمي 3.64 ر.ق</text>
  </g>

  <!-- Left Side Minimal Emerald Curve Card -->
  <g transform="translate(80, 148)">
    <rect width="350" height="334" rx="28" fill="#141916" stroke="rgba(255,255,255,0.11)" stroke-width="1.5"/>
    <text x="322" y="46" text-anchor="end" fill="#9CA3AF" font-family="Geeza Pro, Arial, sans-serif" font-size="17" font-weight="600">محفظة التدريب</text>
    <text x="322" y="92" text-anchor="end" fill="#FFFFFF" font-family="-apple-system, Geeza Pro, Arial, sans-serif" font-size="36" font-weight="800">103,680 ر.ق</text>
    <rect x="180" y="108" width="142" height="30" rx="15" fill="rgba(38,184,76,0.16)"/>
    <text x="251" y="128" text-anchor="middle" fill="#26B84C" font-family="-apple-system, Arial, sans-serif" font-size="15" font-weight="700">+3.68% · 1M</text>
    <path d="M28 265 L75 250 L118 258 L165 224 L212 232 L262 190 L322 162 L322 292 L28 292 Z" fill="url(#areaA)"/>
    <path d="M28 265 L75 250 L118 258 L165 224 L212 232 L262 190 L322 162" fill="none" stroke="url(#curveA)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="322" cy="162" r="7" fill="#26B84C"/>
  </g>
</svg>`;

fs.writeFileSync(path.join(ASSETS, 'og-en.svg'), ogEnSvg, 'utf8');
fs.writeFileSync(path.join(ASSETS, 'og-ar.svg'), ogArSvg, 'utf8');

// Rasterize SVG -> exact 1200x630 PNG via macOS sips (CoreText native shaping)
for (const name of ['og-en', 'og-ar']) {
  const svgPath = path.join(ASSETS, `${name}.svg`);
  const pngPath = path.join(ASSETS, `${name}.png`);
  execSync(`sips -s format png "${svgPath}" --out "${pngPath}" >/dev/null 2>&1`);
  console.log(`Generated ${name}.png`);
}
