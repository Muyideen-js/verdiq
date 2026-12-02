// Generates public/og.png (1200x630) for link previews (Telegram / X).
// Run: npm run og   (re-run after changing brand name, ticker or colours)
import sharp from "sharp";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/config.ts", import.meta.url), "utf8");
const get = (k, d) => (src.match(new RegExp(`${k}:\\s*"([^"]*)"`)) || [])[1] ?? d;
const brand = get("brandName", "VERDIQ");
const ticker = get("ticker", "VRDQ");
const bg = get("bg", "#0A0A12");
const primary = get("primary", "#7C5CFF");
const accent = get("accent", "#FF4D8D");
const CHAIN_NAMES = { solana: "Solana", bnb: "BNB Chain", elysium: "Elysium" };
const chain = CHAIN_NAMES[get("chain", "solana")] ?? "Solana";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="20%" cy="0%" r="80%"><stop offset="0" stop-color="${primary}" stop-opacity="0.55"/><stop offset="1" stop-color="${bg}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="100%" cy="100%" r="70%"><stop offset="0" stop-color="${accent}" stop-opacity="0.45"/><stop offset="1" stop-color="${bg}" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="${primary}"/><stop offset="1" stop-color="${accent}"/></linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.04"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="${bg}"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <!-- the wordmark, same paths as Logo in src/components/ui.tsx -->
  <svg x="80" y="70" width="200" height="70" viewBox="0 -1 80 28">
    <defs><mask id="ecut" maskUnits="userSpaceOnUse" x="0" y="-1" width="80" height="28"><rect x="0" y="-1" width="80" height="28" fill="#fff"/><path d="M22.1 14.3 H30.5 V16.4 L25.6 21.6 Z" fill="#000"/></mask></defs>
    <g fill="#F7F7F7" fill-rule="evenodd">
      <path d="M0 6 H4.5 L6.9 13.6 L9.3 6 H13.8 L9.1 20 H4.7 Z"/>
      <g mask="url(#ecut)"><path d="M22.1 5.8 a7.2 7.2 0 1 1 0 14.4 a7.2 7.2 0 1 1 0 -14.4 Z M22.1 9.6 a3.4 3.4 0 1 0 0 6.8 a3.4 3.4 0 1 0 0 -6.8 Z"/><rect x="15.4" y="11.5" width="13.4" height="2.8"/></g>
      <path d="M31 6 H35.2 V9.4 C36.4 6.9 38.2 5.8 41.2 5.8 V9.6 C37.6 9.7 35.2 11 35.2 14.6 V20 H31 Z"/>
      <path d="M49.4 5.8 a7.2 7.2 0 1 1 0 14.4 a7.2 7.2 0 1 1 0 -14.4 Z M49.4 9.6 a3.4 3.4 0 1 0 0 6.8 a3.4 3.4 0 1 0 0 -6.8 Z"/>
      <path d="M52.6 0 H56.8 V20 H52.6 Z"/>
      <path d="M59.2 6 H63.4 V20 H59.2 Z"/>
      <path d="M72.4 5.8 a7.2 7.2 0 1 1 0 14.4 a7.2 7.2 0 1 1 0 -14.4 Z M72.4 9.6 a3.4 3.4 0 1 0 0 6.8 a3.4 3.4 0 1 0 0 -6.8 Z"/>
      <path d="M75.6 6 H79.8 V25 L75.6 27 Z"/>
    </g>
    <rect x="59.2" y="0" width="4.2" height="4.2" rx="0.6" fill="#3D63FF"/>
  </svg>
  <text x="80" y="300" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="86" fill="#F7F7F7">Opinion Markets</text>
  <text x="80" y="398" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="86" fill="#F7F7F7">for every <tspan fill="url(#t)">debate.</tspan></text>
  <text x="80" y="460" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#A1A1A1">Back your view. Win the pool. Earn with $${ticker}.</text>
  <g transform="translate(80 512)">
    <rect width="660" height="22" rx="11" fill="#ffffff" fill-opacity="0.06"/>
    <rect width="420" height="22" rx="11" fill="${primary}"/>
    <rect x="426" width="234" height="22" rx="11" fill="${accent}"/>
  </g>
  <g transform="translate(860 492)">
    <rect width="260" height="62" rx="31" fill="${primary}" fill-opacity="0.18" stroke="${primary}" stroke-opacity="0.5"/>
    <circle cx="34" cy="31" r="7" fill="${primary}"/>
    <text x="54" y="40" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="24" fill="#F2F2F7">$${ticker} on ${chain}</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL("../public/og.png", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
console.log("public/og.png written");
