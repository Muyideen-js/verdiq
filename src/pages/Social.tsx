import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, CircleDot, ExternalLink, Info, List, TrendingUp, Trophy } from "lucide-react";
import { leaderboard, displayName, type Timeframe } from "../data/people";
import { countdown, usd } from "../lib/format";
import { hashStr, rng } from "../lib/random";
import { useNow } from "../lib/useNow";
import { APP_WRAP } from "../components/app/AppLayout";
import { XIcon } from "../components/CABlock";
import { Avatar, LogoMark } from "../components/ui";

type Board = "Traders" | "Backers" | "Creators" | "Boosters";
type Range = "1D" | "1W" | "1M" | "1Y" | "All-time";
const TF: Record<Range, Timeframe> = { "1D": "7D", "1W": "7D", "1M": "30D", "1Y": "All", "All-time": "All" };
const SCALE: Record<Range, number> = { "1D": 0.2, "1W": 1, "1M": 1, "1Y": 0.92, "All-time": 1 };
const BOARD_SEED: Record<Board, number> = { Traders: 1, Backers: 2, Creators: 3, Boosters: 4 };
const MEDAL = ["#F2C14E", "#C7CED9", "#E08A4F"];
const SEASON_END = Date.now() + (3 * 24 + 9) * 3_600_000;

function Medal({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 40 48" className="h-11 w-9 drop-shadow-[0_4px_10px_rgba(0,0,0,.4)]" aria-hidden>
      <path d="M10 0h8l4 14h-8zM30 0h-8l-4 14h8z" fill={n === 1 ? "#2F5BFF" : "#8EA6FF"} />
      <circle cx="20" cy="30" r="15" fill={MEDAL[n - 1]} stroke="#00000033" strokeWidth="2" />
      <circle cx="20" cy="30" r="10.5" fill="none" stroke="#ffffff88" strokeWidth="1.5" />
      <text x="20" y="35" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1b1b1b">
        {n}
      </text>
    </svg>
  );
}

export default function Social() {
  const now = useNow(1000);
  const [board, setBoard] = useState<Board>("Traders");
  const [range, setRange] = useState<Range>("All-time");
  const rows = useMemo(() => {
    const r = rng(BOARD_SEED[board] * 97 + range.length);
    return leaderboard(TF[range]).map((p) => ({
      ...p,
      pnl: p.pnl * SCALE[range] * (0.7 + r() * 0.6),
      trades: Math.round(p.debates * (2.2 + r() * 2.4)),
      verified: hashStr(p.handle) % 2 === 0,
    })).sort((a, b) => b.pnl - a.pnl);
  }, [board, range]);
  const top = rows.slice(0, 3);
  const podium = [top[1], top[0], top[2]];
  const metric = board === "Traders" ? "PnL" : board === "Backers" ? "Backer rewards" : board === "Creators" ? "Creator fees" : "Boosted";

  return (
    <div className={`${APP_WRAP} pt-6`}>
      {/* Competition banner */}
      <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#0f1430]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(47,91,255,.55),transparent_65%)]" />
        <div className="pointer-events-none absolute -right-10 -top-16 opacity-30">
          <LogoMark className="h-72 w-72" />
        </div>
        <div className="relative flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex flex-wrap items-center gap-3 text-xs font-medium">
              <span className="flex items-center gap-1">
                <Trophy className="h-3.5 w-3.5" /> Trading competition
              </span>
              <span className="flex items-center gap-1 text-[#F2C14E]">
                <Trophy className="h-3.5 w-3.5" /> $5,000 demo pool
              </span>
              <span className="flex items-center gap-1 text-[#4ADE80]">
                <CircleDot className="h-3.5 w-3.5" /> Live
              </span>
            </p>
            <h1 className="mt-2 text-[22px] font-bold tracking-tight">Season 1: Opening Week</h1>
            <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink/75">
              <span className="flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" /> Runs for 7 days from launch
              </span>
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" /> Ranked by PnL
              </span>
            </p>
          </div>
          <div className="flex items-end gap-4">
            <div className="hidden items-center gap-3 text-ink/80 sm:flex">
              <Info className="h-4 w-4" />
              <ExternalLink className="h-4 w-4" />
              <List className="h-4 w-4" />
              <ChevronLeft className="h-4 w-4" />
              <ChevronRight className="h-4 w-4" />
            </div>
            <div className="text-right">
              <p className="text-xs text-ink/75">Ends in</p>
              <p className="text-[22px] font-bold tabular-nums">{countdown(SEASON_END - now)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Podium */}
      <div className="mx-auto mt-6 grid max-w-[760px] grid-cols-3 items-end gap-3 sm:gap-5">
        {podium.map((p, i) => {
          const place = i === 1 ? 1 : i === 0 ? 2 : 3;
          return (
            <motion.div key={p.handle + board + range} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: place * 0.08 }} className={`overflow-hidden rounded-[18px] border border-white/[0.07] bg-[#141414] ${place === 1 ? "sm:-translate-y-6" : ""}`}>
              <div className="relative h-16 bg-primary sm:h-20">
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:5px_5px]" />
                <span className="absolute right-2 top-1">
                  <Medal n={place} />
                </span>
              </div>
              <div className="relative z-10 -mt-8 flex flex-col items-center px-2 pb-4 text-center">
                <span className="rounded-full ring-4 ring-[#141414]">
                  <Avatar handle={p.handle} size={56} />
                </span>
                <p className="mt-2 flex items-center gap-1 text-sm font-semibold">
                  <span className="max-w-[90px] truncate sm:max-w-none">{displayName(p.handle)}</span> {p.verified && <XIcon className="h-3 w-3" />}
                </p>
                <p className="hidden text-sm text-muted sm:block">@{p.handle}</p>
                <div className="mt-3 grid w-full grid-cols-1 gap-1 sm:grid-cols-3">
                  <span>
                    <span className="block text-sm font-bold text-[#4ADE80] sm:text-base">{usd(p.pnl, 0)}</span>
                    <span className="text-[11px] text-muted">{board === "Traders" ? "Profit" : metric}</span>
                  </span>
                  <span className="hidden sm:block">
                    <span className="block text-base font-bold">{usd(p.volume, 0)}</span>
                    <span className="text-[11px] text-muted">Volume</span>
                  </span>
                  <span className="hidden sm:block">
                    <span className="block text-base font-bold">{p.trades.toLocaleString("en-US")}</span>
                    <span className="text-[11px] text-muted">Trades</span>
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <div className="flex rounded-[16px] bg-white/[0.05] p-1" role="tablist">
          {(["Traders", "Backers", "Creators", "Boosters"] as Board[]).map((b) => (
            <button key={b} role="tab" aria-selected={board === b} onClick={() => setBoard(b)} className={`rounded-xl px-3 py-1.5 text-sm font-medium sm:px-4 ${board === b ? "bg-black text-ink" : "text-ink/70 hover:text-ink"}`}>
              {b}
            </button>
          ))}
        </div>
        <div className="flex rounded-[16px] bg-white/[0.05] p-1">
          {(["1D", "1W", "1M", "1Y", "All-time"] as Range[]).map((x) => (
            <button key={x} onClick={() => setRange(x)} aria-pressed={range === x} className={`rounded-xl px-3 py-1.5 text-sm font-medium ${range === x ? "bg-black text-ink" : "text-ink/70 hover:text-ink"}`}>
              {x}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-[1190px]">
        <div className="hidden grid-cols-[3rem_2fr_1fr_1fr_0.8fr_0.8fr] gap-4 px-4 pb-2 text-xs text-ink/70 md:grid">
          <span />
          <span>{board === "Traders" ? "Trader" : board.slice(0, -1)}</span>
          <span className="text-right">▾ {metric}</span>
          <span className="text-right">Volume</span>
          <span className="text-right">Trades</span>
          <span className="text-right">Markets</span>
        </div>
        <ul className="space-y-2">
          {rows.map((p, i) => (
            <li key={p.handle} className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-[16px] border border-white/[0.05] bg-[#141414] px-4 py-3 md:grid-cols-[3rem_2fr_1fr_1fr_0.8fr_0.8fr] md:gap-4">
              <span className="text-sm text-ink/80">{i < 3 ? <Trophy className="h-4 w-4" style={{ color: MEDAL[i] }} /> : i + 1}</span>
              <span className="flex min-w-0 items-center gap-3">
                <Avatar handle={p.handle} size={34} />
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-sm font-semibold">
                    <span className="truncate">{displayName(p.handle)}</span> {p.verified && <XIcon className="h-3 w-3 shrink-0" />}
                  </span>
                  <span className="block truncate text-xs text-muted">@{p.handle}</span>
                </span>
              </span>
              <span className="flex items-center justify-end gap-1.5 text-sm font-semibold text-[#4ADE80]">
                <span className="h-2 w-2 rounded-full bg-[#4ADE80]" /> {usd(p.pnl, 1)}
              </span>
              <span className="hidden text-right text-sm tabular-nums md:block">{usd(p.volume, 1)}</span>
              <span className="hidden text-right text-sm tabular-nums md:block">{p.trades.toLocaleString("en-US")}</span>
              <span className="hidden text-right text-sm tabular-nums md:block">{p.debates}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-muted">Demo rankings shown before launch. The real board starts with the first live debate.</p>
      </div>
    </div>
  );
}
