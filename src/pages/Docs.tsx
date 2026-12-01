import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import { DOCS } from "../data/content";
import { CONFIG } from "../config";

export default function Docs() {
  const [active, setActive] = useState(DOCS[0].id);

  useEffect(() => {
    const els = DOCS.map((d) => document.getElementById(`doc-${d.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id.replace("doc-", ""));
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <div className="container-x pt-12">
      <span className="eyebrow">
        <BookOpen className="h-3.5 w-3.5" /> Documentation
      </span>
      <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{CONFIG.brandName} docs</h1>
      <p className="mt-2 max-w-2xl text-muted">How debates work, how they settle, and where the fees go.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:self-start lg:px-0">
          {DOCS.map((d) => (
            <a
              key={d.id}
              href={`#doc-${d.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(`doc-${d.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                active === d.id ? "bg-primary/15 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {active === d.id && <ChevronRight className="hidden h-3.5 w-3.5 text-primary lg:block" />}
              {d.title}
            </a>
          ))}
        </nav>
        <div className="max-w-3xl space-y-14">
          {DOCS.map((d) => (
            <section key={d.id} id={`doc-${d.id}`} className="scroll-mt-28">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{d.title}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/80">
                {d.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-lg font-bold">Ready to see it live?</p>
            <Link to="/markets" className="btn-primary">Explore markets</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
