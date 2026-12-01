import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Search, SearchX } from "lucide-react";
import { CATEGORIES, type Category } from "../data/markets";
import { useLive } from "../lib/live";
import { num, usd } from "../lib/format";
import { MarketCard } from "../components/MarketCard";
import { CATEGORY_ICON, LiveDot } from "../components/ui";
import { LiveTicker } from "../components/LiveTicker";

type Sort = "trending" | "ending" | "pool";
const SORTS: { id: Sort; label: string }[] = [
  { id: "trending", label: "Trending" },
  { id: "ending", label: "Ending soon" },
  { id: "pool", label: "Biggest pool" },
];

export default function Markets() {
  const { markets } = useLive();
  const [cat, setCat] = useState<Category | "All">("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("trending");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const filtered = markets.filter(
      (m) => (cat === "All" || m.category === cat) && (!s || `${m.question} ${m.a} ${m.b} ${m.category}`.toLowerCase().includes(s)),
    );
    return filtered.sort((a, b) => (sort === "ending" ? a.endsAt - b.endsAt : sort === "pool" ? b.pool - a.pool : b.vol24h - a.vol24h));
  }, [markets, cat, q, sort]);

  const totalPool = markets.reduce((s, m) => s + m.pool, 0);
  const totalTraders = markets.reduce((s, m) => s + m.traders, 0);

  return (
    <>
      <section className="container-x pb-8 pt-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">
              <LiveDot color="bg-primary" /> {markets.length} live debates
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Markets</h1>
            <p className="mt-2 text-muted">Pick a debate. Back a side. Watch the crowd move.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <div className="card px-4 py-3">
              <p className="text-xs text-muted">Open interest</p>
              <p className="font-display text-xl font-bold tabular-nums">{usd(totalPool, 2)}</p>
            </div>
            <div className="card px-4 py-3">
              <p className="text-xs text-muted">Active traders</p>
              <p className="font-display text-xl font-bold tabular-nums">{num(totalTraders)}</p>
            </div>
          </div>
        </div>
      </section>
      <LiveTicker />
      <section className="container-x pt-8">
        <div className="sticky top-16 z-30 -mx-4 mb-8 border-b border-white/[0.06] bg-bg/85 px-4 py-4 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
              {(["All", ...CATEGORIES] as const).map((c) => {
                const Icon = c === "All" ? LayoutGrid : CATEGORY_ICON[c];
                const active = cat === c;
                return (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${active ? "text-white" : "text-muted hover:text-ink"}`}
                  >
                    {active && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-xl bg-primary" transition={{ type: "spring", damping: 26, stiffness: 300 }} />}
                    <Icon className="relative h-4 w-4" />
                    <span className="relative">{c}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex flex-1 gap-2 lg:justify-end">
              <label className="relative flex-1 lg:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search debates" className="input !pl-9" />
              </label>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input !w-auto cursor-pointer" aria-label="Sort">
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id} className="bg-surface">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="card flex flex-col items-center py-20 text-center">
            <SearchX className="h-10 w-10 text-muted" />
            <p className="mt-4 font-display text-lg font-bold">No debates match that</p>
            <p className="text-sm text-muted">Try a different search, or draft the debate yourself.</p>
          </div>
        ) : (
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((m) => (
                <motion.div key={m.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
                  <MarketCard m={m} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </>
  );
}
