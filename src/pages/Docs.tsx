import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DOCS } from "../data/content";
import { CONFIG } from "../config";
import { APP_WRAP } from "../components/app/AppLayout";

export default function Docs() {
  const [active, setActive] = useState(DOCS[0].id);

  useEffect(() => {
    const els = DOCS.map((d) => document.getElementById(d.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`${APP_WRAP} pt-8`}>
      <p className="eyebrow">Docs</p>
      <h1 className="mt-2 text-[34px] font-bold tracking-[-0.04em] sm:text-[44px]">How {CONFIG.brandName} works</h1>
      <p className="mt-2 max-w-2xl text-[15px] text-ink/75">Proposals, settlement, Opinion Stocks, fees and the {CONFIG.ticker} token, in one place.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:sticky lg:top-32 lg:mx-0 lg:flex-col lg:self-start lg:px-0" aria-label="Docs sections">
          {DOCS.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(d.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition ${active === d.id ? "bg-white/[0.07] text-ink" : "text-ink/65 hover:text-ink"}`}
            >
              {d.title}
            </a>
          ))}
        </nav>
        <div className="max-w-3xl space-y-12">
          {DOCS.map((d) => (
            <section key={d.id} id={d.id} className="scroll-mt-36">
              <h2 className="text-[24px] font-semibold tracking-tight">{d.title}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/80">
                {d.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <div className="flex flex-col gap-4 rounded-[20px] border border-white/[0.06] bg-[#141414] p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-semibold">Ready to see it in action?</p>
            <Link to="/markets" className="rounded-[12px] bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white hover:brightness-110">
              Explore markets
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
