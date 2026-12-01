import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, HelpCircle, Plus, SlidersHorizontal, Sprout, Users, X, BarChart3, Layers } from "lucide-react";
import { useLive } from "../lib/live";
import { price, usd } from "../lib/format";
import { APP_WRAP, useCategory } from "../components/app/AppLayout";
import { Art } from "../components/app/Art";
import { Change } from "../components/app/Cards";
import { useWallet } from "../components/WalletModal";

type Sort = "Newest" | "Top volume" | "24h Volume" | "Holders";

function Spark({ data, up }: { data: number[]; up: boolean }) {
  const lo = Math.min(...data);
  const hi = Math.max(...data);
  const d = data.map((v, i) => `${((i / (data.length - 1)) * 100).toFixed(1)},${(26 - ((v - lo) / (hi - lo || 1)) * 22).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="h-7 w-24" aria-hidden>
      <polyline points={d} fill="none" stroke={up ? "#4ADE80" : "#FF5C5C"} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function QuoteArt() {
  return (
    <svg viewBox="0 0 120 100" className="h-28 w-32 drop-shadow-[0_10px_30px_rgba(47,91,255,.55)]" aria-hidden>
      <defs>
        <linearGradient id="qa" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7FA0FF" />
          <stop offset="1" stopColor="#1E3FD8" />
        </linearGradient>
        <linearGradient id="qc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset="1" stopColor="#C77D0A" />
        </linearGradient>
      </defs>
      {[18, 64].map((x) => (
        <g key={x}>
          <path d={`M${x} 18h36v34c0 18-10 30-28 34l-4-10c9-4 13-10 13-18H${x}z`} fill="url(#qa)" />
          <circle cx={x + 18} cy={36} r="11" fill="url(#qc)" stroke="#8A4F06" strokeWidth="1.5" />
          <path d={`M${x + 14} 36h8M${x + 18} 32v8`} stroke="#FFF2C2" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export default function Stocks() {
  const { stocks } = useLive();
  const openWallet = useWallet();
  const [cat] = useCategory();
  const [sort, setSort] = useState<Sort>("Newest");
  const [banner, setBanner] = useState(true);
  const rows = useMemo(() => {
    const l = stocks.filter((s) => cat === "All" || s.category === cat);
    if (sort === "Newest") l.sort((a, b) => a.settledDaysAgo - b.settledDaysAgo);
    if (sort === "Top volume") l.sort((a, b) => b.totalVolume - a.totalVolume);
    if (sort === "24h Volume") l.sort((a, b) => b.volume24h - a.volume24h);
    if (sort === "Holders") l.sort((a, b) => b.holders - a.holders);
    return l;
  }, [stocks, cat, sort]);

  return (
    <div className={`${APP_WRAP} pt-6`}>
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-semibold tracking-tight">Opinion Stocks</h1>
        <div className="flex items-center gap-4 text-ink/80">
          <SlidersHorizontal className="h-4 w-4" />
          <Bookmark className="h-4 w-4" />
          <Link to="/docs#stocks" aria-label="How Opinion Stocks work" className="hover:text-ink">
            <HelpCircle className="h-4 w-4" />
          </Link>
          <Link to="/proposals?create=1" aria-label="Start a debate" className="hover:text-ink">
            <Plus className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {banner && (
          <motion.div exit={{ opacity: 0, height: 0, marginTop: 0 }} className="relative mt-5 overflow-hidden rounded-[22px] border border-white/[0.06] bg-[#121212]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:7px_7px]" />
            <button onClick={() => setBanner(false)} aria-label="Dismiss" className="absolute right-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full bg-white text-black">
              <X className="h-3.5 w-3.5" />
            </button>
            <div className="relative flex items-center justify-between gap-4 px-6 py-8 sm:px-8">
              <div>
                <h2 className="text-[28px] font-bold leading-tight tracking-[-0.03em] sm:text-[40px]">The winning take keeps trading</h2>
                <Link to="/docs#stocks" className="mt-4 inline-block rounded-[10px] bg-white px-4 py-2 text-sm font-semibold text-black">
                  Learn more
                </Link>
              </div>
              <div className="hidden sm:block">
                <QuoteArt />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto" role="tablist">
        {([
          ["Newest", Sprout],
          ["Top volume", Layers],
          ["24h Volume", BarChart3],
          ["Holders", Users],
        ] as const).map(([t, I]) => (
          <button key={t} role="tab" aria-selected={sort === t} onClick={() => setSort(t)} className={`flex shrink-0 items-center gap-1.5 rounded-[12px] px-3 py-1.5 text-sm font-medium ${sort === t ? "bg-white/[0.08] text-ink" : "text-ink/75 hover:text-ink"}`}>
            <I className="h-3.5 w-3.5" /> {t}
          </button>
        ))}
      </div>

      <div className="mt-5 hidden grid-cols-[2.6fr_0.8fr_0.7fr_0.8fr_1fr_0.8fr_1fr_1.1fr] gap-4 px-4 text-xs text-ink/70 lg:grid">
        <span>Opinion Stock</span>
        <span className="text-right">Price</span>
        <span className="text-right">1h</span>
        <span className="text-right">24h</span>
        <span className="text-right">Total volume</span>
        <span className="text-right">Settled</span>
        <span className="text-right">Market cap</span>
        <span className="text-right">Last 7 days</span>
      </div>
      <motion.ul layout className="mt-2 space-y-2">
        {rows.map((s) => (
          <motion.li layout key={s.id}>
            <button
              onClick={openWallet}
              className="grid w-full grid-cols-[1fr_auto] items-center gap-4 rounded-[16px] border border-white/[0.05] bg-[#141414] px-4 py-3 text-left transition hover:border-white/[0.12] hover:bg-[#181818] lg:grid-cols-[2.6fr_0.8fr_0.7fr_0.8fr_1fr_0.8fr_1fr_1.1fr]"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Art seed={s.id} category={s.category} className="h-10 w-10 shrink-0" rounded="rounded-full" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">
                    {s.winner} <span className="font-normal text-muted">${s.ticker}</span>
                  </span>
                  <span className="block truncate text-xs text-muted">{s.debate}</span>
                </span>
              </span>
              <span className="text-right text-sm tabular-nums">
                {price(s.price)}
                <span className="block lg:hidden">
                  <Change v={s.change24h} className="!text-xs" />
                </span>
              </span>
              <span className="hidden text-right lg:block">
                <Change v={s.change1h} />
              </span>
              <span className="hidden text-right lg:block">
                <Change v={s.change24h} />
              </span>
              <span className="hidden text-right text-sm tabular-nums lg:block">{usd(s.totalVolume, 0)}</span>
              <span className="hidden text-right text-sm lg:block">{s.settledDaysAgo}d</span>
              <span className="hidden text-right text-sm tabular-nums lg:block">{usd(s.mcap, 0)}</span>
              <span className="hidden justify-end lg:flex">
                <Spark data={s.history.slice(-28)} up={s.change24h >= 0} />
              </span>
            </button>
          </motion.li>
        ))}
      </motion.ul>
      {rows.length === 0 && <p className="py-16 text-center text-sm text-muted">No {cat} Opinion Stocks yet. They mint when a {cat} debate settles.</p>}
    </div>
  );
}
