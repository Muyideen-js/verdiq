import { useEffect, useId, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Bitcoin, Briefcase, Clapperboard, Coffee, Cpu, Gamepad2, Laugh, Trophy, type LucideIcon } from "lucide-react";
import { hashStr } from "../lib/random";
import { countdown } from "../lib/format";
import { useNow } from "../lib/useNow";
import type { Category } from "../data/markets";
import { CONFIG } from "../config";

/* ── Logo ─────────────────────────────────────────────────── */
/** The square mark: the wordmark's own v, white on the brand blue. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5B82FF" />
          <stop offset="1" stopColor="#1C3FE0" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${id})`} />
      <rect x="1" y="1" width="38" height="19" rx="10" fill="#fff" opacity=".07" />
      <path d="M8.5 11 H15.4 L19.9 24.6 L24.4 11 H31.5 L23.6 31 H16.4 Z" fill="#fff" />
    </svg>
  );
}

/**
 * The wordmark: custom heavy lowercase letters, no icon, with the i's dot
 * set as a blue block (the verdict). Drawn, not typeset, so it renders the
 * same everywhere.
 */
export function Logo({ size = "md" }: { size?: "md" | "lg" | "sm" }) {
  const id = useId();
  const h = size === "lg" ? 32 : size === "sm" ? 20 : 26;
  return (
    <svg viewBox="0 -1 80 28" height={h} width={(h * 80) / 28} role="img" aria-label={CONFIG.brandName} className="block">
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="-1" width="80" height="28">
          <rect x="0" y="-1" width="80" height="28" fill="#fff" />
          <path d="M22.1 14.3 H30.5 V16.4 L25.6 21.6 Z" fill="#000" />
        </mask>
      </defs>
      <g fill="currentColor" fillRule="evenodd">
        <path d="M0 6 H4.5 L6.9 13.6 L9.3 6 H13.8 L9.1 20 H4.7 Z" />
        <g mask={`url(#${id})`}>
          <path d="M22.1 5.8 a7.2 7.2 0 1 1 0 14.4 a7.2 7.2 0 1 1 0 -14.4 Z M22.1 9.6 a3.4 3.4 0 1 0 0 6.8 a3.4 3.4 0 1 0 0 -6.8 Z" />
          <rect x="15.4" y="11.5" width="13.4" height="2.8" />
        </g>
        <path d="M31 6 H35.2 V9.4 C36.4 6.9 38.2 5.8 41.2 5.8 V9.6 C37.6 9.7 35.2 11 35.2 14.6 V20 H31 Z" />
        <path d="M49.4 5.8 a7.2 7.2 0 1 1 0 14.4 a7.2 7.2 0 1 1 0 -14.4 Z M49.4 9.6 a3.4 3.4 0 1 0 0 6.8 a3.4 3.4 0 1 0 0 -6.8 Z" />
        <path d="M52.6 0 H56.8 V20 H52.6 Z" />
        <path d="M59.2 6 H63.4 V20 H59.2 Z" />
        <path d="M72.4 5.8 a7.2 7.2 0 1 1 0 14.4 a7.2 7.2 0 1 1 0 -14.4 Z M72.4 9.6 a3.4 3.4 0 1 0 0 6.8 a3.4 3.4 0 1 0 0 -6.8 Z" />
        <path d="M75.6 6 H79.8 V25 L75.6 27 Z" />
      </g>
      <rect x="59.2" y="0" width="4.2" height="4.2" rx="0.6" fill="#3D63FF" />
    </svg>
  );
}

/** Blue glow CTA with drifting sparks. */
export function GlowButton({ children, className = "", ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className={`btn-glow ${className}`}>
      {children}
      {[18, 38, 62, 82].map((l, i) => (
        <span key={l} className="spark" style={{ left: `${l}%`, animationDelay: `${i * 0.55}s` }} aria-hidden />
      ))}
    </button>
  );
}

/**
 * Dot-matrix field: a grid of tiny rings whose brightness follows a mask
 * painted on an offscreen canvas (halo, globe, glyphs...). Static draw,
 * redrawn on resize, so it costs nothing per frame.
 */
export function DotField({
  paint,
  gap = 9,
  r = 2.6,
  color = "255,255,255",
  max = 0.5,
  className = "",
}: {
  paint: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  gap?: number;
  r?: number;
  color?: string;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const draw = () => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = w * dpr;
      c.height = h * dpr;
      const m = document.createElement("canvas");
      m.width = w;
      m.height = h;
      const mc = m.getContext("2d", { willReadFrequently: true })!;
      paint(mc, w, h);
      const data = mc.getImageData(0, 0, w, h).data;
      const ctx = c.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.9;
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap) {
          const a = data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] / 255;
          if (a < 0.04) continue;
          ctx.strokeStyle = `rgba(${color},${(a * max).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.stroke();
        }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(c);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <canvas ref={ref} className={`pointer-events-none h-full w-full ${className}`} aria-hidden />;
}

/** Mask painters for DotField (our own shapes). */
export const MASKS = {
  /** Soft halo with organic lobes: the hero backdrop. */
  halo: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const blobs = [
      [0.5, 0.42, 0.34, 1],
      [0.36, 0.3, 0.16, 0.8],
      [0.64, 0.32, 0.18, 0.85],
      [0.55, 0.62, 0.16, 0.6],
      [0.12, 0.55, 0.2, 0.35],
      [0.9, 0.5, 0.2, 0.35],
    ];
    for (const [x, y, rr, o] of blobs) {
      const g = ctx.createRadialGradient(x * w, y * h, 0, x * w, y * h, rr * w);
      g.addColorStop(0, `rgba(0,0,0,${o})`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  },
  /** Dotted globe with meridians. */
  globe: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w * 0.42, h * 0.95);
    const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R);
    g.addColorStop(0, "rgba(0,0,0,0.55)");
    g.addColorStop(1, "rgba(0,0,0,0.12)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, R, R * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,1)";
    ctx.lineWidth = 7;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.abs(i) * (R / 3.2) + 4, R * 0.62, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let j = -2; j <= 2; j++) {
      ctx.beginPath();
      const yy = cy + j * R * 0.22;
      const half = R * Math.sqrt(Math.max(0, 1 - Math.pow((j * 0.22) / 0.62, 2)));
      ctx.moveTo(cx - half, yy);
      ctx.lineTo(cx + half, yy);
      ctx.stroke();
    }
  },
  /** Even field with a soft vignette (cards, CTA). */
  field: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.7);
    g.addColorStop(0, "rgba(0,0,0,0.15)");
    g.addColorStop(1, "rgba(0,0,0,0.7)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  },
  /** A big glyph (e.g. "X" or the paper plane) drawn on the right. */
  glyph: (path: string, scale = 1) => (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const s = (Math.min(w * 0.5, h * 0.9) / 24) * scale;
    ctx.save();
    ctx.translate(w - 24 * s - h * 0.05, (h - 24 * s) / 2);
    ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.fill(new Path2D(path));
    ctx.restore();
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "rgba(0,0,0,0.0)");
    g.addColorStop(1, "rgba(0,0,0,0.25)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  },
  /** A centred icon with a soft shading falloff, like a halftone print. */
  icon: (path: string) => (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const s = (Math.min(w, h) * 0.86) / 24;
    ctx.save();
    ctx.translate((w - 24 * s) / 2, (h - 24 * s) / 2);
    ctx.scale(s, s);
    const g = ctx.createLinearGradient(0, 0, 24, 24);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = g;
    ctx.fill(new Path2D(path));
    ctx.restore();
  },
  /** Head-and-shoulders silhouette with soft shading, like a halftone portrait. Variant changes the hair. */
  person: (variant: number) => (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const cx = w / 2;
    const s = Math.min(w / 220, h / 190);
    ctx.save();
    ctx.translate(cx, 0);
    ctx.scale(s, s);
    const g = ctx.createLinearGradient(-60, 0, 60, 190);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = g;
    // shoulders
    ctx.beginPath();
    ctx.moveTo(-100, 190);
    ctx.bezierCurveTo(-95, 150, -60, 132, -22, 126);
    ctx.lineTo(22, 126);
    ctx.bezierCurveTo(60, 132, 95, 150, 100, 190);
    ctx.closePath();
    ctx.fill();
    // neck + head
    ctx.fillRect(-15, 100, 30, 32);
    ctx.beginPath();
    ctx.ellipse(0, 70, 38, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    // hair
    ctx.beginPath();
    if (variant % 3 === 0) ctx.ellipse(0, 40, 44, 26, 0, Math.PI, Math.PI * 2);
    else if (variant % 3 === 1) {
      ctx.ellipse(0, 48, 46, 40, 0, Math.PI * 0.95, Math.PI * 2.05);
      ctx.ellipse(-34, 80, 16, 34, 0.2, 0, Math.PI * 2);
      ctx.ellipse(34, 80, 16, 34, -0.2, 0, Math.PI * 2);
    } else ctx.ellipse(0, 36, 40, 14, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    // face light: cut a soft highlight so features read
    ctx.globalCompositeOperation = "destination-out";
    const l = ctx.createRadialGradient(-10, 70, 2, -10, 70, 34);
    l.addColorStop(0, "rgba(0,0,0,0.55)");
    l.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = l;
    ctx.fillRect(-60, 20, 120, 110);
    ctx.restore();
  },
  /** A check mark: the "settled" card. */
  check: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.strokeStyle = "rgba(0,0,0,0.9)";
    ctx.lineWidth = Math.min(w, h) * 0.13;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(w * 0.3, h * 0.52);
    ctx.lineTo(w * 0.45, h * 0.68);
    ctx.lineTo(w * 0.72, h * 0.34);
    ctx.stroke();
    MASKS.field(ctx, w, h);
  },
};

/* ── Avatar: gradient circle from handle ─────────────────── */
export function Avatar({ handle, size = 32 }: { handle: string; size?: number }) {
  const h = hashStr(handle);
  const a = h % 360;
  const b = (a + 60 + (h % 90)) % 360;
  return (
    <span
      className="inline-block shrink-0 rounded-full ring-1 ring-white/10"
      style={{ width: size, height: size, background: `radial-gradient(circle at 30% 25%, hsl(${a} 90% 70%), hsl(${b} 80% 45%))` }}
      aria-hidden
    />
  );
}

/* ── Countdown ───────────────────────────────────────────── */
export function Countdown({ to, className = "" }: { to: number; className?: string }) {
  const now = useNow(1000);
  return <span className={`tabular-nums ${className}`}>{countdown(to - now)}</span>;
}

/* ── Category icon ───────────────────────────────────────── */
export const CATEGORY_ICON: Record<Category, LucideIcon> = {
  Culture: Clapperboard,
  Sports: Trophy,
  Gaming: Gamepad2,
  Crypto: Bitcoin,
  Tech: Cpu,
  Business: Briefcase,
  Lifestyle: Coffee,
  Memes: Laugh,
};

/* ── Section heading ─────────────────────────────────────── */
export function SectionHead({ eyebrow, title, sub, center, action }: { eyebrow?: string; title: ReactNode; sub?: string; center?: boolean; action?: ReactNode }) {
  return (
    <div className={`mb-10 flex flex-col gap-4 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
        <h2 className="h-section">{title}</h2>
        {sub && <p className="mt-3 text-base text-muted sm:text-lg">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/* ── Scroll reveal ───────────────────────────────────────── */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
