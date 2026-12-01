import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Bitcoin, Clapperboard, Cpu, Laugh, Trophy, type LucideIcon } from "lucide-react";
import { hashStr } from "../lib/random";
import { countdown } from "../lib/format";
import { useNow } from "../lib/useNow";
import type { Category } from "../data/markets";
import { CONFIG } from "../config";

/* ── Logo: split-circle mark + wordmark ───────────────────── */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="15" fill="none" stroke="rgb(var(--c-accent))" strokeWidth="3.5" />
      <path d="M20 5a15 15 0 0 0 0 30z" fill="rgb(var(--c-primary))" />
      <path d="M20 2.5v35" stroke="rgb(var(--c-text))" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark className={size === "lg" ? "h-9 w-9" : "h-7 w-7"} />
      <span className={`font-display font-bold tracking-tight ${size === "lg" ? "text-2xl" : "text-xl"}`}>{CONFIG.brandName}</span>
    </span>
  );
}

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

/* ── Sparkline ────────────────────────────────────────────── */
export function Sparkline({ data, color, width = 120, height = 36, fill = true }: { data: number[]; color?: string; width?: number; height?: number; fill?: boolean }) {
  const id = useId().replace(/:/g, "");
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * width, height - 2 - ((v - min) / range) * (height - 4)]);
  const line = pts.map((p) => p.join(",")).join(" ");
  const up = data[data.length - 1] >= data[0];
  const c = color ?? (up ? "#3DDC97" : "#FF5C6C");
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" className="block overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity="0.35" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <polygon points={`0,${height} ${line} ${width},${height}`} fill={`url(#${id})`} />}
      <polyline points={line} fill="none" stroke={c} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* ── Split bar (A violet / B pink) ───────────────────────── */
export function SplitBar({ pctA, height = "h-2" }: { pctA: number; height?: string }) {
  return (
    <div className={`flex w-full overflow-hidden rounded-full bg-white/5 ${height}`}>
      <motion.div className="h-full bg-primary" animate={{ width: `${pctA}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
      <div className="w-[3px] bg-bg" />
      <motion.div className="h-full flex-1 bg-accent" />
    </div>
  );
}

/* ── Countdown ───────────────────────────────────────────── */
export function Countdown({ to, className = "" }: { to: number; className?: string }) {
  const now = useNow(1000);
  return <span className={`tabular-nums ${className}`}>{countdown(to - now)}</span>;
}

/* ── Category icon ───────────────────────────────────────── */
export const CATEGORY_ICON: Record<Category, LucideIcon> = {
  Crypto: Bitcoin,
  Culture: Clapperboard,
  Sports: Trophy,
  Tech: Cpu,
  Memes: Laugh,
};

export function CategoryChip({ category }: { category: Category }) {
  const Icon = CATEGORY_ICON[category];
  return (
    <span className="chip">
      <Icon className="h-3.5 w-3.5" />
      {category}
    </span>
  );
}

/* ── Live dot ────────────────────────────────────────────── */
export function LiveDot({ color = "bg-up" }: { color?: string }) {
  return <span className={`pulse-dot inline-block h-2 w-2 rounded-full ${color}`} />;
}

/* ── Section heading ─────────────────────────────────────── */
export function SectionHead({ eyebrow, title, sub, center, action }: { eyebrow?: string; title: ReactNode; sub?: string; center?: boolean; action?: ReactNode }) {
  return (
    <div className={`mb-10 flex flex-col gap-4 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Animated number ─────────────────────────────────────── */
export function useCountUp(target: number, ms = 1400) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const startVal = from.current;
    const dur = startVal === 0 ? ms : 600; // first run counts up, later updates glide
    let start = -1;
    let raf = 0;
    const step = (t: number) => {
      if (start < 0) start = t;
      const p = Math.min(1, Math.max(0, (t - start) / dur));
      const cur = startVal + (target - startVal) * (1 - Math.pow(1 - p, 3));
      from.current = cur;
      setV(cur);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}
