import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, CheckCircle2, Clock, Flame, Globe, HelpCircle, LayoutGrid, Radio, Rocket, Search, SlidersHorizontal, Sparkles, Trophy, User, Users } from "lucide-react";
import { CATEGORIES, type Category } from "../../data/markets";
import { useLive } from "../../lib/live";
import { hashStr } from "../../lib/random";
import { LogoMark } from "../ui";
import { CONFIG } from "../../config";
import { MarketCard } from "../app/Cards";
import { FeaturedMarket, HotTakes, PrizePools } from "../app/Featured";

type Sort = "trending" | "newest" | "ending" | "prize" | "settled";
const SORTS: { id: Sort; label: string; icon: typeof Flame }[] = [
  { id: "trending", label: "Trending", icon: Flame },
  { id: "newest", label: "Newest", icon: Sparkles },
  { id: "ending", label: "Ending soon", icon: Clock },
  { id: "prize", label: "Biggest prize", icon: Trophy },
  { id: "settled", label: "Settled", icon: CheckCircle2 },
];

/**
 * The product, framed in a browser window under the hero. Live demo
 * debates, clickable through to the real app pages.
 */
export function AppPreview() {
  const { markets } = useLive();
  const [cat, setCat] = useState<Category | "All">("All");
  const [sort, setSort] = useState<Sort>("trending");
  const hot = markets.filter((m) => m.hot);

  const list = useMemo(() => {
    const l = markets.filter((m) => cat === "All" || m.category === cat);
    if (sort === "trending") l.sort((a, b) => b.vol24h - a.vol24h);
    if (sort === "newest") l.sort((a, b) => hashStr(b.id) - hashStr(a.id));
    if (sort === "ending" || sort === "settled") l.sort((a, b) => a.endsAt - b.endsAt);
    if (sort === "prize") l.sort((a, b) => b.pool - a.pool);
    return l.slice(0, 3);
  }, [markets, cat, sort]);

  return (
    <div className="overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#0e0e0e] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative flex h-9 items-center border-b border-white/[0.05] bg-[#161616] px-4">
        <span className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        </span>
        <span className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-0.5 text-xs text-ink/80">{CONFIG.brandName.toLowerCase()}.app</span>
      </div>

      <div className="p-3 sm:p-4">
        <div className="flex items-center gap-5 px-1">
          <Link to="/markets" className="flex items-center gap-1.5">
            <LogoMark className="h-6 w-6" />
            <span className="text-xl font-extrabold lowercase tracking-[-0.05em]">{CONFIG.brandName}</span>
          </Link>
          <div className="relative hidden items-center gap-5 text-sm md:flex">
            <Link to="/markets" className="font-medium text-ink">
              Markets
            </Link>
            <Link to="/proposals" className="text-muted hover:text-ink">
              Proposals
            </Link>
            <Link to="/stocks" className="text-muted hover:text-ink">
              Stocks
            </Link>
            <Link to="/social" className="text-muted hover:text-ink">
              Social
            </Link>
            <span className="pointer-events-none absolute -bottom-7 left-[92px] flex items-center gap-1 font-serif text-[13px] italic text-ink/60" aria-hidden>
              <svg width="12" height="20" viewBox="0 0 12 20" className="-mt-4">
                <path d="M6 19V2M2 6l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              tap here
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/markets" className="hidden items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 text-sm text-muted lg:flex">
              <Search className="h-4 w-4" /> Search
              <span className="ml-6 flex gap-1 text-[10px]">
                <kbd className="rounded bg-white/10 px-1">K</kbd>
                <kbd className="rounded bg-white/10 px-1">⌘</kbd>
              </span>
            </Link>
            <span className="flex items-center gap-2 rounded-full border border-primary bg-primary/15 px-3 py-1 text-xs font-semibold">
              $1,240 <User className="h-3.5 w-3.5" />
            </span>
            <LayoutGrid className="hidden h-4 w-4 text-muted sm:block" />
          </div>
        </div>

        <div className="no-scrollbar mt-4 flex gap-5 overflow-x-auto px-1 text-sm">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`shrink-0 font-medium transition ${cat === c ? "text-ink" : "text-muted hover:text-ink"}`}>
              {c}
            </button>
          ))}
        </div>

        <Link to="/markets" className="btn-glow mt-3 w-full !py-3 md:hidden">
          Try {CONFIG.brandName}
        </Link>

        <div className="mt-4 hidden gap-3 md:grid md:grid-cols-[1.45fr_1fr]">
          <FeaturedMarket markets={hot.length ? hot : markets} compact />
          <div className="space-y-3">
            <HotTakes markets={hot.length ? hot : markets} />
            <PrizePools markets={markets} n={3} />
          </div>
        </div>

        <div className="mt-5 hidden items-center justify-between px-1 md:flex">
          <p className="text-lg font-medium">All markets</p>
          <div className="flex gap-3 text-muted">
            <Search className="h-4 w-4" />
            <Globe className="h-4 w-4" />
            <SlidersHorizontal className="h-4 w-4" />
            <HelpCircle className="h-4 w-4" />
            <Bookmark className="h-4 w-4" />
          </div>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-1">
          {SORTS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSort(s.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-[12px] px-3 py-1.5 text-sm font-medium transition ${sort === s.id ? "bg-white/[0.08] text-ink" : "text-ink/80 hover:text-ink"}`}
            >
              <s.icon className="h-3.5 w-3.5" /> {s.label}
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {list.map((m, i) => (
            <div key={m.id} className={i === 2 ? "hidden md:block" : ""}>
              <MarketCard m={m} odds={false} />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-4 flex max-w-sm items-center justify-around rounded-[22px] border border-white/[0.06] bg-[#151515] p-1.5 md:hidden">
          {[
            ["Markets", Radio, "/markets"],
            ["Proposals", Rocket, "/proposals"],
            ["Stocks", Trophy, "/stocks"],
            ["Social", Users, "/social"],
          ].map(([l, Icon, to], i) => {
            const I = Icon as typeof Flame;
            return (
              <Link key={l as string} to={to as string} className={`flex flex-col items-center gap-0.5 rounded-2xl px-3 py-1.5 text-[10px] ${i === 0 ? "bg-primary/20 text-ink" : "text-muted"}`}>
                <I className="h-4 w-4" /> {l as string}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
