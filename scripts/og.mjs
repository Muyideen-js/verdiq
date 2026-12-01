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
  <g transform="translate(80 80)">
    <svg width="64" height="64" viewBox="0 0 40 40">
      <defs><linearGradient id="lm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B82FF"/><stop offset="1" stop-color="#1C3FE0"/></linearGradient></defs>
      <rect width="40" height="40" rx="11" fill="url(#lm)"/>
      <path d="M10.5 12.5 17.6 28" stroke="#fff" stroke-opacity=".5" stroke-width="5.2" stroke-linecap="round"/>
      <path d="M17.6 28 29.5 9.5" stroke="#fff" stroke-width="5.2" stroke-linecap="round"/>
    </svg>
    <text x="82" y="47" font-family="Arial Black, Segoe UI, Arial, sans-serif" font-weight="900" font-size="44" letter-spacing="-2" fill="#F7F7F7">${brand.toLowerCase()}</text>
  </g>
  <text x="80" y="300" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="86" fill="#F7F7F7">Opinion markets</text>
  <text x="80" y="398" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="86" fill="#F7F7F7">for every <tspan fill="url(#t)">argument.</tspan></text>
  <text x="80" y="460" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#A1A1A1">Back your view. Win the pool. Earn with $${ticker}.</text>
  <g transform="translate(80 512)">
    <rect width="660" height="22" rx="11" fill="#ffffff" fill-opacity="0.06"/>
    <rect width="420" height="22" rx="11" fill="${primary}"/>
    <rect x="426" width="234" height="22" rx="11" fill="${accent}"/>
  </g>
  <g transform="translate(860 492)">
    <rect width="260" height="62" rx="31" fill="${primary}" fill-opacity="0.18" stroke="${primary}" stroke-opacity="0.5"/>
    <circle cx="34" cy="31" r="7" fill="${primary}"/>
    <text x="54" y="40" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="24" fill="#F2F2F7">$${ticker} on Solana</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL("../public/og.png", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
console.log("public/og.png written");
