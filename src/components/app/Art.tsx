import type { CSSProperties } from "react";
import type { Category } from "../../data/markets";
import { hashStr, rng } from "../../lib/random";
import { CATEGORY_ICON } from "../ui";

/** Palette per category: [sky, ground, accent] hues. */
const HUES: Record<Category, [number, number, number]> = {
  Culture: [282, 330, 40],
  Sports: [140, 105, 48],
  Gaming: [255, 200, 300],
  Crypto: [38, 20, 260],
  Tech: [205, 230, 170],
  Business: [215, 30, 195],
  Lifestyle: [25, 95, 15],
  Memes: [320, 52, 190],
};

/**
 * Original generated artwork for a debate, stock or event: a lit scene
 * (sky gradient, horizon, glow, scattered shapes) with the category glyph.
 * Stands in for the photos the reference design uses.
 */
export function Art({ seed, category, className = "", rounded = "rounded-xl", glyph = true, style }: { seed: string; category: Category; className?: string; rounded?: string; glyph?: boolean; style?: CSSProperties }) {
  const r = rng(hashStr(seed));
  const [h1, h2, h3] = HUES[category];
  const j = (r() - 0.5) * 40;
  const Icon = CATEGORY_ICON[category];
  const id = `a${hashStr(seed).toString(36)}`;
  const blobs = Array.from({ length: 5 }, () => ({ x: r() * 100, y: 35 + r() * 50, s: 8 + r() * 22, o: 0.25 + r() * 0.45 }));
  const hill = `M0 ${62 + r() * 10} Q ${25 + r() * 20} ${48 + r() * 14} 50 ${60 + r() * 8} T 100 ${54 + r() * 12} V100 H0Z`;
  return (
    <div className={`${className.includes("absolute") ? "" : "relative "}overflow-hidden ${rounded} ${className}`} style={style} aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={`hsl(${h1 + j} 55% 22%)`} />
            <stop offset="1" stopColor={`hsl(${h1 + j + 20} 60% 46%)`} />
          </linearGradient>
          <radialGradient id={`${id}g`} cx={0.3 + r() * 0.4} cy="0.42" r="0.45">
            <stop offset="0" stopColor={`hsl(${h3} 95% 72%)`} stopOpacity="0.9" />
            <stop offset="1" stopColor={`hsl(${h3} 95% 72%)`} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${id}s)`} />
        <rect width="100" height="100" fill={`url(#${id}g)`} />
        {blobs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.s / 3} fill={`hsl(${h3 + i * 12} 80% 75%)`} opacity={b.o * 0.5} />
        ))}
        <path d={hill} fill={`hsl(${h2} 45% 14%)`} />
        <path d={hill} fill="none" stroke={`hsl(${h2} 70% 60%)`} strokeOpacity=".35" strokeWidth=".6" />
      </svg>
      {glyph && (
        <span className="absolute inset-0 grid place-items-center">
          <Icon className="h-[42%] w-[42%] text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,.45)]" strokeWidth={1.6} />
        </span>
      )}
    </div>
  );
}
