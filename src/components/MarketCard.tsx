import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Flame, Users } from "lucide-react";
import type { Market } from "../data/markets";
import { num, usd } from "../lib/format";
import { CategoryChip, Countdown } from "./ui";

function OptionRow({ label, pct, side }: { label: string; pct: number; side: "A" | "B" }) {
  const color = side === "A" ? "bg-primary/20" : "bg-accent/20";
  const text = side === "A" ? "text-primary" : "text-accent";
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
      <motion.div className={`absolute inset-y-0 left-0 ${color}`} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
      <div className="relative flex items-center justify-between text-sm">
        <span className="font-semibold">{label}</span>
        <span className={`font-display font-bold tabular-nums ${text}`}>{pct.toFixed(2)}%</span>
      </div>
    </div>
  );
}

export function MarketCard({ m }: { m: Market }) {
  return (
    <Link
      to={`/market/${m.id}`}
      className="card group flex flex-col p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_50px_-24px_rgb(var(--c-primary)/0.6)]"
    >
      <div className="flex items-center justify-between gap-2">
        <CategoryChip category={m.category} />
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" />
          <Countdown to={m.endsAt} />
        </span>
      </div>
      <h3 className="mt-4 min-h-[3.5rem] font-display text-lg font-bold leading-snug">
        {m.hot && <Flame className="-mt-1 mr-1 inline h-4 w-4 text-accent" />}
        {m.question}
      </h3>
      <div className="mt-2 flex items-center gap-3 text-xs text-muted">
        <span className="font-semibold text-ink">{usd(m.pool)} prize pool</span>
        <span className="flex items-center gap-1">
          <Users className="h-3.5 w-3.5" /> {num(m.traders)} traders
        </span>
      </div>
      <div className="mt-4 space-y-2">
        <OptionRow label={m.a} pct={m.pctA} side="A" />
        <OptionRow label={m.b} pct={100 - m.pctA} side="B" />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-muted">
        <span>
          {m.a} or {m.b}?
        </span>
        <span className="flex items-center gap-1 font-semibold text-ink transition group-hover:text-primary">
          Trade <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
