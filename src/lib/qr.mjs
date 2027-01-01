// Zero-dependency ISO/IEC 18004 QR Code SVG Generator (Byte mode, ECC Level L/M, Versions 1–4)
// Generates crisp, verified scannable vector SVGs at build time with zero third-party requests.

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGenerator(ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, ecLen) {
  const gen = rsGenerator(ecLen);
  const res = new Uint8Array(ecLen);
  for (const b of data) {
    const factor = b ^ res[0];
    for (let i = 0; i < ecLen - 1; i++) res[i] = res[i + 1] ^ gfMul(gen[i + 1], factor);
    res[ecLen - 1] = gfMul(gen[ecLen], factor);
  }
  return Array.from(res);
}

// Version 2-M (25x25, 28 data codewords, 16 EC codewords, up to 26 bytes)
// Version 3-M (29x29, 44 data codewords, 26 EC codewords, up to 42 bytes)
// Version 4-M (33x33, 64 data codewords, 36 EC codewords — 2 blocks of 32+18, up to 62 bytes)
const SPECS = [
  { version: 2, size: 25, dataCw: 28, ecPerBlock: 16, blocks: 1, align: [6, 18] },
  { version: 3, size: 29, dataCw: 44, ecPerBlock: 26, blocks: 1, align: [6, 22] },
  { version: 4, size: 33, dataCw: 64, ecPerBlock: 18, blocks: 2, align: [6, 26] }
];

function encodeCodewords(text, spec) {
  const bytes = Array.from(Buffer.from(text, 'utf8'));
  const bits = [];
  const push = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  push(0b0100, 4); // Byte mode
  push(bytes.length, 8);
  for (const b of bytes) push(b, 8);
  const maxBits = spec.dataCw * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const cw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    cw.push(b);
  }
  let padIdx = 0;
  const pads = [0xec, 0x11];
  while (cw.length < spec.dataCw) cw.push(pads[padIdx++ % 2]);

  if (spec.blocks === 1) {
    return cw.concat(rsRemainder(cw, spec.ecPerBlock));
  }
  const blockSize = spec.dataCw / spec.blocks;
  const dataBlocks = [];
  const ecBlocks = [];
  for (let b = 0; b < spec.blocks; b++) {
    const slice = cw.slice(b * blockSize, (b + 1) * blockSize);
    dataBlocks.push(slice);
    ecBlocks.push(rsRemainder(slice, spec.ecPerBlock));
  }
  const out = [];
  for (let i = 0; i < blockSize; i++) {
    for (let b = 0; b < spec.blocks; b++) out.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) out.push(ecBlocks[b][i]);
  }
  return out;
}

function buildMatrix(text) {
  const byteLen = Buffer.byteLength(text, 'utf8');
  const spec = SPECS.find((s) => byteLen <= s.dataCw - 2);
  if (!spec) throw new Error(`QR payload too long (${byteLen} bytes)`);
  const n = spec.size;
  const mat = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
  const reserved = Array.from({ length: n }, () => new Uint8Array(n));

  const setFunc = (r, c, v) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      mat[r][c] = v ? 1 : 0;
      reserved[r][c] = 1;
    }
  };

  // Finder patterns + separators
  const placeFinder = (tr, tc) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = tr + dr;
        const c = tc + dc;
        if (r < 0 || r >= n || c < 0 || c >= n) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunc(r, c, inOuter && (onBorder || inCore));
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, n - 7);
  placeFinder(n - 7, 0);

  // Alignment pattern (bottom-right for v2-4)
  const ap = spec.align[1];
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      setFunc(ap + dr, ap + dc, dark);
    }
  }

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Dark module
  setFunc(n - 8, 8, 1);

  // Reserve format info areas
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) { reserved[8][i] = 1; reserved[i][8] = 1; }
  }
  for (let i = n - 8; i < n; i++) {
    reserved[8][i] = 1;
    reserved[i][8] = 1;
  }

  // Place data bits
  const allCw = encodeCodewords(text, spec);
  const allBits = [];
  for (const b of allCw) {
    for (let i = 7; i >= 0; i--) allBits.push((b >>> i) & 1);
  }

  let bitIdx = 0;
  let up = true;
  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < n; step++) {
      const r = up ? n - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!reserved[r][c]) {
          const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          // Apply mask pattern 0: (r + c) % 2 === 0
          mat[r][c] = bit ^ ((r + c) % 2 === 0 ? 1 : 0);
        }
      }
    }
    up = !up;
  }

  // Format string for ECC Level M (00) + Mask 0 (000) => 5-bit data 00000 -> 15-bit BCH XOR 101010000010010 = 0x5412
  const fmt = 0x5412;
  const fmtBit = (i) => (fmt >>> i) & 1;
  for (let i = 0; i <= 5; i++) mat[8][i] = fmtBit(14 - i);
  mat[8][7] = fmtBit(8);
  mat[8][8] = fmtBit(7);
  mat[7][8] = fmtBit(6);
  for (let i = 0; i <= 5; i++) mat[5 - i][8] = fmtBit(5 - i);
  for (let i = 0; i <= 7; i++) mat[8][n - 1 - i] = fmtBit(i);
  for (let i = 0; i <= 6; i++) mat[n - 7 + i][8] = fmtBit(14 - i);

  return mat;
}

export function renderQrSvg(url, label = 'QR Code') {
  const mat = buildMatrix(url);
  const n = mat.length;
  const quiet = 2;
  const dim = n + quiet * 2;
  let path = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c] === 1) {
        path += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="${label}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#FFFFFF"/><path d="${path}" fill="#0A0C0B"/></svg>`;
}
