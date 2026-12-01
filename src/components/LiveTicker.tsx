import { Link } from "react-router-dom";
import { useLive } from "../lib/live";
import { LiveDot } from "./ui";

export function LiveTicker() {
  const { markets } = useLive();
  const items = [...markets, ...markets];
  return (
    <div className="relative border-y border-white/[0.06] bg-surface/60">
      <div className="absolute left-0 top-0 z-10 hidden h-full items-center gap-2 border-r border-white/[0.06] bg-surface px-4 text-xs font-bold uppercase tracking-wider sm:flex">
        <LiveDot /> Trending
      </div>
      <div className="mask-x overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {items.map((m, i) => (
            <Link key={`${m.id}-${i}`} to={`/market/${m.id}`} className="flex items-center gap-3 whitespace-nowrap px-5 py-3 text-sm transition hover:bg-white/[0.03]">
              <span className="text-ink/90">{m.question}</span>
              <span className="font-display font-bold tabular-nums text-primary">
                {m.a} {m.pctA.toFixed(0)}%
              </span>
              <span className="text-muted">/</span>
              <span className="font-display font-bold tabular-nums text-accent">
                {m.b} {(100 - m.pctA).toFixed(0)}%
              </span>
              <span className="ml-2 h-1 w-1 rounded-full bg-white/20" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
