import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, CheckCircle2, Trophy, Users } from "lucide-react";
import { CONFIG } from "../../config";
import type { Category, Market } from "../../data/markets";
import type { OpinionStock } from "../../data/stocks";
import type { LiveEvent } from "../../data/events";
import { hashStr } from "../../lib/random";
import { usd } from "../../lib/format";
import { Art } from "./Art";

/** Colours for outcome bars and % pills. */
export const OPTION_COLORS = ["#F2A52C", "#3E8BFF", "#55C83E", "#8C86FF", "#E25CB8", "#2BD4B4"];
export const optColor = (m: Market, side: 0 | 1) => {
  const a = hashStr(m.id) % OPTION_COLORS.length;
  return OPTION_COLORS[side === 0 ? a : (a + 2) % OPTION_COLORS.length];
};

/** What $1 on a side pays if that side wins (after the protocol fee). */
export const multiplier = (pct: number) => ((100 / Math.max(pct, 1)) * (1 - CONFIG.protocolFeePct / 100)).toFixed(2);

export function PctPill({ v, color }: { v: number; color: string }) {
  const [i, d] = v.toFixed(2).split(".");
  return (
    <span className="inline-flex min-w-[62px] items-baseline justify-center rounded-[10px] px-2 py-1 text-[13px] font-medium tabular-nums" style={{ color, background: `${color}38` }}>
      {i}.{d}
      <span className="ml-0.5 text-[10px]">%</span>
    </span>
  );
}

export function Change({ v, className = "" }: { v: number; className?: string }) {
  const up = v >= 0;
  if (Math.abs(v) < 0.05) return <span className={`text-sm text-muted ${className}`}>0%</span>;
  return (
    <span className={`inline-flex items-center gap-1 text-sm font-medium tabular-nums ${up ? "text-[#4ADE80]" : "text-[#FF5C5C]"} ${className}`}>
      <span className={`grid h-3.5 w-3.5 place-items-center rounded-full ${up ? "bg-[#4ADE80]" : "bg-[#FF5C5C]"}`}>
        {up ? <ArrowUp className="h-2.5 w-2.5 text-black" strokeWidth={3} /> : <ArrowDown className="h-2.5 w-2.5 text-black" strokeWidth={3} />}
      </span>
      {Math.abs(v).toFixed(1)}%
    </span>
  );
}

/** Market card: art, title, meta, two outcome rows with bar, multiplier and % pill. */
export function MarketCard({ m, odds = true }: { m: Market; odds?: boolean }) {
  const lead = Math.round(Math.max(m.pctA, 100 - m.pctA));
  const sides: [string, number, string][] = [
    [m.a, m.pctA, optColor(m, 0)],
    [m.b, 100 - m.pctA, optColor(m, 1)],
  ];
  return (
    <Link to={`/market/${m.id}`} className="group block rounded-[20px] border border-white/[0.05] bg-[#151515] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.12] hover:bg-[#191919]">
      <div className="flex items-center gap-3">
        <Art seed={m.id} category={m.category} className="h-11 w-11 shrink-0" rounded="rounded-[12px]" />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-medium">{m.question}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <CheckCircle2 className="h-3 w-3" /> {lead}% · <Trophy className="h-3 w-3" /> {usd(m.pool)} · <Users className="h-3 w-3" /> {m.traders.toLocaleString("en-US")}
          </p>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {sides.map(([label, v, c], i) => (
          <div key={label} className="flex items-center gap-3">
            <Art seed={`${m.id}-${i}`} category={m.category} className="h-7 w-7 shrink-0" rounded="rounded-md" glyph={false} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{label}</p>
              <div className="mt-1 h-[3px] rounded-full bg-white/[0.06]">
                <motion.div className="h-full rounded-full" style={{ background: c }} animate={{ width: `${v}%` }} transition={{ duration: 0.8 }} />
              </div>
            </div>
            {odds && <span className="w-11 shrink-0 text-right text-sm tabular-nums text-ink/85">{multiplier(v)}x</span>}
            <PctPill v={v} color={c} />
          </div>
        ))}
      </div>
    </Link>
  );
}

/** Compact Opinion Stock card used under each category. */
export function StockCard({ s }: { s: OpinionStock }) {
  return (
    <Link to="/stocks" className="flex items-center gap-3 rounded-[18px] border border-white/[0.05] bg-[#151515] p-3 transition hover:border-white/[0.12] hover:bg-[#191919]">
      <Art seed={s.id} category={s.category} className="h-11 w-11 shrink-0" rounded="rounded-[12px]" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-[15px] font-semibold">{s.winner}</p>
          <p className="shrink-0 text-[15px] font-semibold tabular-nums">{usd(s.mcap, 0)} MC</p>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p className="truncate text-xs text-muted">{s.debate}</p>
          <Change v={s.change24h} className="!text-xs" />
        </div>
      </div>
    </Link>
  );
}

/** "1h 26m" from minutes. */
export function minutesLabel(min: number) {
  const m = Math.abs(Math.round(min));
  const d = Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60);
  const mm = m % 60;
  return d ? `${d}d ${h}h` : h ? `${h}h ${mm}m` : `${mm}m`;
}

/** Wide live-event card: artwork, status chip, title, start time and proposal count. */
export function EventCard({ e }: { e: LiveEvent }) {
  const ended = e.startsIn < 0;
  return (
    <Link to="/proposals" className="group relative block h-[132px] overflow-hidden rounded-[18px] border border-white/[0.06]">
      <Art seed={e.id} category={e.category} glyph={false} rounded="rounded-none" className="absolute inset-0 transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
      <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-2 py-0.5 text-[11px] font-semibold backdrop-blur">
        {ended ? <CheckCircle2 className="h-3 w-3 text-[#4ADE80]" /> : <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A3D]" />}
        {ended ? "Concluded" : "Upcoming"}
      </span>
      <div className="absolute inset-x-3 bottom-3 flex items-end gap-3">
        <Art seed={`${e.id}-badge`} category={e.category} className="h-9 w-9 shrink-0 ring-1 ring-white/20" rounded="rounded-lg" />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold">{e.title}</p>
          <p className="text-xs text-ink/75">
            {ended ? `Ended ${minutesLabel(e.startsIn)} ago` : `Starts: ${minutesLabel(e.startsIn)}`} · {e.proposals} proposal{e.proposals === 1 ? "" : "s"}
          </p>
        </div>
      </div>
    </Link>
  );
}

const STOCK_LINES: Record<Category, string> = {
  Culture: "Credits rolled. The take lives on.",
  Sports: "Full time. The opinion keeps playing.",
  Gaming: "Game over. The view stays on the board.",
  Crypto: "Debate closed. Conviction keeps trading.",
  Tech: "Shipped and settled. The take trades on.",
  Business: "Deal done. The opinion keeps its price.",
  Lifestyle: "Settled at home. Still trading out there.",
  Memes: "The joke settled. The stock didn't.",
};

/** Label card that opens each category's Opinion Stocks row. */
export function CategoryStocksCard({ category }: { category: Category }) {
  return (
    <Link to="/stocks" className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[18px] border border-white/[0.05] bg-[#151515] p-3 transition hover:border-white/[0.12]">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:6px_6px] [mask-image:linear-gradient(90deg,transparent,black)]" />
      <div className="relative min-w-0">
        <p className="text-sm font-semibold">{category} Opinion Stocks</p>
        <p className="truncate text-xs text-muted">{STOCK_LINES[category]}</p>
      </div>
      <Art seed={`stocks-${category}`} category={category} className="relative h-11 w-11 shrink-0" rounded="rounded-[12px]" />
    </Link>
  );
}
