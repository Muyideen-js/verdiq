import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Bookmark, ChevronLeft, ChevronRight, HelpCircle, Plus, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, type Category } from "../data/markets";
import { EVENTS } from "../data/events";
import { useLive } from "../lib/live";
import { APP_WRAP, useCategory } from "../components/app/AppLayout";
import { CategoryStocksCard, EventCard, MarketCard, StockCard } from "../components/app/Cards";
import { FeaturedMarket, HotTakes, PrizePools } from "../components/app/Featured";
import { Reveal } from "../components/ui";

function SectionTitle({ title, to, onPrev, onNext, extra }: { title: string; to: string; onPrev?: () => void; onNext?: () => void; extra?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <Link to={to} className="group flex items-center gap-1 text-[20px] font-semibold tracking-tight">
        {title} <ChevronRight className="h-4 w-4 text-ink/60 transition group-hover:translate-x-0.5" />
      </Link>
      <div className="flex items-center gap-3 text-ink/70">
        {extra}
        {onPrev && (
          <button onClick={onPrev} aria-label={`Previous ${title}`} className="hover:text-ink">
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {onNext && (
          <button onClick={onNext} aria-label={`Next ${title}`} className="hover:text-ink">
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}

/** One category: three market cards that page with the arrows, then its Opinion Stocks. */
function CategorySection({ category }: { category: Category }) {
  const { markets, stocks } = useLive();
  const list = markets.filter((m) => m.category === category);
  const ss = stocks.filter((s) => s.category === category).slice(0, 2);
  const [page, setPage] = useState(0);
  const pages = Math.max(1, list.length - 2);
  const shown = list.length <= 3 ? list : Array.from({ length: 3 }, (_, k) => list[(page + k) % list.length]);
  return (
    <Reveal>
      <section className="mt-12">
        <SectionTitle title={category} to={`/markets?category=${category}`} onPrev={() => setPage((p) => (p - 1 + pages) % pages)} onNext={() => setPage((p) => (p + 1) % pages)} />
        <div className="grid gap-4 md:grid-cols-3">
          {shown.map((m) => (
            <MarketCard key={m.id} m={m} />
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <CategoryStocksCard category={category} />
          {ss.map((s) => (
            <StockCard key={s.id} s={s} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export default function Markets() {
  const { markets } = useLive();
  const [cat] = useCategory();
  const [livePage, setLivePage] = useState(0);
  const hot = markets.filter((m) => m.hot);
  const upcoming = EVENTS.filter((e) => e.startsIn > 0);
  const liveShown = Array.from({ length: 3 }, (_, k) => upcoming[(livePage + k) % upcoming.length]);

  if (cat !== "All") {
    const list = markets.filter((m) => m.category === cat);
    return (
      <div className={`${APP_WRAP} pt-6`}>
        <h1 className="text-[28px] font-semibold tracking-tight">{cat}</h1>
        <p className="mt-1 text-sm text-muted">{list.length} live debates</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {list.map((m) => (
            <MarketCard key={m.id} m={m} />
          ))}
        </div>
        <CategorySection category={cat} />
      </div>
    );
  }

  return (
    <div className={`${APP_WRAP} pt-6`}>
      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <FeaturedMarket markets={hot.length ? hot : markets} />
        <div className="flex flex-col gap-4">
          <HotTakes markets={hot.length ? hot : markets} />
          <PrizePools markets={markets} />
        </div>
      </div>

      <section className="mt-10">
        <SectionTitle
          title="Live"
          to="/live"
          onPrev={() => setLivePage((p) => (p - 1 + upcoming.length) % upcoming.length)}
          onNext={() => setLivePage((p) => (p + 1) % upcoming.length)}
          extra={
            <span className="hidden items-center gap-3 border-r border-white/10 pr-3 sm:flex">
              <SlidersHorizontal className="h-4 w-4" />
              <Bookmark className="h-4 w-4" />
              <HelpCircle className="h-4 w-4" />
              <Link to="/proposals?create=1" aria-label="Start a debate" className="hover:text-ink">
                <Plus className="h-4 w-4" />
              </Link>
            </span>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {liveShown.map((e) => (
            <EventCard key={e.id} e={e} />
          ))}
        </div>
      </section>

      {CATEGORIES.map((c) => (
        <CategorySection key={c} category={c} />
      ))}
    </div>
  );
}
