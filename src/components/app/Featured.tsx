import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Flame, Trophy, Triangle } from "lucide-react";
import { marketHistory, type Market } from "../../data/markets";
import { HANDLES, displayName } from "../../data/people";
import { hashStr } from "../../lib/random";
import { usd } from "../../lib/format";
import { Avatar } from "../ui";

/** Short takes shown in the featured card and the Hot takes ticker. */
export const TAKES = [
  "the loud side always peaks early, the pool settles late",
  "nobody changes their mind in replies, they change it with a stake",
  "consensus is just conviction that refused to move for a week",
  "if you won't back it with ten bucks it was never your take",
  "the comments lean one way, the money leans the other",
  "every hot take cools off the moment it gets a price",
  "this one was decided in week one, the rest is noise",
  "the crowd is slow, but it is rarely wrong for long",
];

const SIDE_COLORS = ["#FF6A4D", "#2BD4B4"];

function SideChart({ m, side, color }: { m: Market; side: "a" | "b"; color: string }) {
  const pts = useMemo(() => marketHistory(m).slice(-48).map((p) => p[side]), [m, side]);
  const lo = Math.min(...pts) - 3;
  const hi = Math.max(...pts) + 3;
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * 100, 40 - ((v - lo) / (hi - lo)) * 36] as const);
  const d = xy.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
  const last = xy[xy.length - 1];
  return (
    <svg viewBox="0 0 100 42" preserveAspectRatio="none" className="h-full w-full overflow-visible" aria-hidden>
      <polyline points={d} fill="none" stroke={color} strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
      <circle cx={last[0]} cy={last[1]} r="1.6" fill={color} />
    </svg>
  );
}

/** The big carousel debate at the top of the markets page. */
export function FeaturedMarket({ markets, compact = false }: { markets: Market[]; compact?: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => x + 1), 8000);
    return () => clearInterval(id);
  }, []);
  const m = markets[((i % markets.length) + markets.length) % markets.length];
  const r = hashStr(m.id);
  const sides = [
    { label: m.a, v: m.pctA, key: "a" as const, take: TAKES[r % TAKES.length], who: HANDLES[r % HANDLES.length] },
    { label: m.b, v: 100 - m.pctA, key: "b" as const, take: TAKES[(r + 3) % TAKES.length], who: HANDLES[(r + 9) % HANDLES.length] },
  ];
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-white/[0.06] bg-[#111111]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:7px_7px] [mask-image:linear-gradient(180deg,transparent_25%,black)]" />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={m.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }} className="relative p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link to={`/market/${m.id}`} className={`block truncate font-medium hover:underline ${compact ? "text-lg" : "text-[22px]"}`}>
                {m.question}
              </Link>
              <p className="mt-0.5 text-xs text-ink/70">
                {m.traders.toLocaleString("en-US")} traders · {usd(m.vol24h, 2)} volume · {usd(m.pool, 2)} prize pool
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-ink/70">
              <Link to={`/market/${m.id}`} aria-label="Open debate" className="hover:text-ink">
                <ExternalLink className="h-4 w-4" />
              </Link>
              <button onClick={() => setI((x) => x - 1)} aria-label="Previous debate" className="hover:text-ink">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={() => setI((x) => x + 1)} aria-label="Next debate" className="hover:text-ink">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {sides.map((s, k) => {
              const [a, b] = s.v.toFixed(2).split(".");
              return (
                <Link key={s.key} to={`/market/${m.id}`} className="flex flex-col rounded-2xl border border-white/[0.06] p-3 transition hover:border-white/15" style={{ background: `linear-gradient(180deg, ${SIDE_COLORS[k]}14, rgba(0,0,0,.2) 70%)` }}>
                  <p className="truncate text-sm font-medium" style={{ color: SIDE_COLORS[k] }}>
                    {s.label}
                  </p>
                  <p className="mt-1 font-semibold tabular-nums">
                    <span className="text-[30px] leading-none">{a}</span>
                    <span className="text-xs">.{b}%</span>
                  </p>
                  <div className={compact ? "mt-3 h-7" : "mt-4 h-16"}>
                    <SideChart m={m} side={s.key} color={SIDE_COLORS[k]} />
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs text-ink/85">{s.take}</p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="flex min-w-0 items-center gap-1.5">
                      <Avatar handle={s.who} size={18} /> <span className="truncate">{displayName(s.who)}</span>
                    </span>
                    <span className="flex items-center gap-1 text-muted">
                      <Triangle className="h-2.5 w-2.5 fill-current" /> {(r % 20) + 4 + k}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Rotating hot take with a pager. */
export function HotTakes({ markets }: { markets: Market[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => x + 1), 4200);
    return () => clearInterval(id);
  }, []);
  const m = markets[i % markets.length];
  const who = HANDLES[(i * 5 + 3) % HANDLES.length];
  return (
    <div className="overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#141414] p-4">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase text-ink/70">
          <Flame className="h-3.5 w-3.5 text-[#FF6A4D]" /> Hot takes
        </p>
        <span className="flex gap-1" aria-hidden>
          {[0, 1, 2, 3, 4].map((d) => (
            <span key={d} className={`h-1 rounded-full transition-all ${d === i % 5 ? "w-4 bg-white/70" : "w-1 bg-white/25"}`} />
          ))}
        </span>
      </div>
      <div className="grid">
        <AnimatePresence initial={false}>
          <motion.div key={i} className="[grid-area:1/1]" initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.45 }}>
            <p className="mt-2 text-sm">{TAKES[(i + 2) % TAKES.length]}</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="flex items-center gap-2">
                <Avatar handle={who} size={22} />
                <span>
                  <span className="block font-medium text-ink">{displayName(who)}</span>
                  <span className="text-muted">
                    Backed ${(8 + ((i * 13) % 60)).toFixed(2)} of {m.a}
                  </span>
                </span>
              </span>
              <span className="flex items-center gap-1 text-muted">
                <Triangle className="h-2.5 w-2.5 fill-current" /> {12 + (i % 9)}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Top prize pools, ranked. */
export function PrizePools({ markets, n = 5 }: { markets: Market[]; n?: number }) {
  const top = [...markets].sort((a, b) => b.pool - a.pool).slice(0, n);
  return (
    <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#141414] p-4">
      <p className="flex items-center gap-1.5 text-xs font-medium uppercase text-ink/70">
        <Trophy className="h-3.5 w-3.5 text-[#F2A52C]" /> Biggest prize pools
      </p>
      <p className="pointer-events-none mt-1 truncate text-[30px] font-semibold leading-none tracking-tight text-white/[0.08]" aria-hidden>
        {usd(top[0].pool, 2)}
      </p>
      <ol className="-mt-3 space-y-1">
        {top.map((m, i) => (
          <li key={m.id}>
            <Link to={`/market/${m.id}`} className="flex items-center justify-between gap-3 rounded-lg py-1 text-sm transition hover:text-ink">
              <span className="flex min-w-0 items-center gap-2 text-ink/85">
                <span className="w-3 text-muted">{i + 1}</span>
                <span className="truncate">{m.question}</span>
              </span>
              <span className="shrink-0 font-medium tabular-nums">{usd(m.pool, 2)}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
