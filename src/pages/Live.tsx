import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, HelpCircle, Plus } from "lucide-react";
import { EVENTS, EVENT_GROUPS, type LiveEvent } from "../data/events";
import { useNow } from "../lib/useNow";
import { APP_WRAP } from "../components/app/AppLayout";
import { Art } from "../components/app/Art";
import { EventCard, minutesLabel } from "../components/app/Cards";
import { Reveal } from "../components/ui";

function Row({ title, items }: { title: string; items: LiveEvent[] }) {
  if (!items.length) return null;
  return (
    <Reveal>
      <section className="mt-8">
        <p className="mb-3 flex items-center gap-1 text-[20px] font-semibold tracking-tight">
          {title} <ChevronRight className="h-4 w-4 text-ink/60" />
        </p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((e) => (
            <EventCard key={e.id} e={e} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export default function Live() {
  useNow(30_000);
  const [group, setGroup] = useState<string>("All");
  const list = EVENTS.filter((e) => group === "All" || e.group === group);
  const upcoming = list.filter((e) => e.startsIn > 0).sort((a, b) => a.startsIn - b.startsIn);
  const ended = list.filter((e) => e.startsIn <= 0).sort((a, b) => b.startsIn - a.startsIn);
  const featured = upcoming[0];
  const count = (g: string) => EVENTS.filter((e) => e.group === g).length;

  return (
    <div className={`${APP_WRAP} pt-6`}>
      <div className="grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <button onClick={() => setGroup("All")} className={`w-full rounded-lg px-2 py-1.5 text-left text-sm font-medium ${group === "All" ? "text-ink" : "text-ink/70 hover:text-ink"}`}>
            All Events
          </button>
          <div className="my-3 h-px bg-white/[0.07]" />
          {EVENT_GROUPS.map((g) => (
            <div key={g.head} className="mb-4">
              <p className="px-2 text-xs text-muted">{g.head}</p>
              <ul className="mt-1.5">
                {g.items.map((it) => (
                  <li key={g.head + it}>
                    <button onClick={() => setGroup(it)} className={`flex w-full items-center justify-between rounded-lg py-1.5 pl-6 pr-2 text-left text-sm ${group === it ? "bg-white/[0.06] text-ink" : "text-ink/80 hover:text-ink"}`}>
                      {it}
                      <span className="text-xs text-muted">{count(it) || ""}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        <div className="min-w-0">
          <div className="flex items-center justify-between">
            <h1 className="text-[24px] font-semibold tracking-tight">{group === "All" ? "All Events" : group}</h1>
            <div className="flex items-center gap-4 text-ink/80">
              <Link to="/proposals?create=1" aria-label="Start a debate" className="hover:text-ink">
                <Plus className="h-4 w-4" />
              </Link>
              <Link to="/docs#live" aria-label="How live debates work" className="hover:text-ink">
                <HelpCircle className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto lg:hidden">
            {["All", ...EVENT_GROUPS.flatMap((g) => g.items)].filter((v, i, a) => a.indexOf(v) === i).map((g) => (
              <button key={g} onClick={() => setGroup(g)} className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${group === g ? "bg-white text-black" : "bg-white/[0.06] text-ink/80"}`}>
                {g}
              </button>
            ))}
          </div>

          {featured ? (
            <Link to="/proposals" className="group relative mt-4 block overflow-hidden rounded-[22px] border border-white/[0.06]">
              <Art seed={featured.id + "-hero"} category={featured.category} glyph={false} rounded="rounded-none" className="absolute inset-0 transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
              <div className="relative flex min-h-[260px] flex-col justify-between p-6">
                <span className="flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#FF3B3B]" /> Starting next
                </span>
                <div>
                  <p className="text-xs text-ink/75">
                    {featured.group} · {featured.category}
                  </p>
                  <p className="mt-1 text-[26px] font-bold tracking-tight sm:text-[34px]">{featured.title}</p>
                  <p className="mt-1 text-sm text-ink/80">
                    Starts in {minutesLabel(featured.startsIn)} · {featured.proposals} debates open while it runs
                  </p>
                  <span className="mt-4 inline-flex rounded-[10px] bg-white px-4 py-2 text-sm font-semibold text-black">See the debates</span>
                </div>
              </div>
            </Link>
          ) : (
            <p className="mt-6 rounded-2xl border border-white/[0.06] bg-[#141414] p-8 text-center text-sm text-muted">Nothing scheduled in {group} right now.</p>
          )}

          <Row title="Next up" items={upcoming.slice(1, 4)} />
          <Row title="Upcoming" items={upcoming.slice(4)} />
          <Row title="Concluded" items={ended} />
        </div>
      </div>
    </div>
  );
}
