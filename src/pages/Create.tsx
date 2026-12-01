import { useState, type FormEvent } from "react";
import { Crown, Lightbulb, PenLine, Rocket } from "lucide-react";
import { CATEGORIES, type Category } from "../data/markets";
import { CONFIG } from "../config";
import { CategoryChip, SplitBar } from "../components/ui";
import { useToast } from "../components/Toast";

const DURATIONS = [
  { id: "6h", label: "6 hours" },
  { id: "24h", label: "24 hours" },
  { id: "3d", label: "3 days" },
  { id: "7d", label: "7 days" },
  { id: "30d", label: "30 days" },
];

const IDEAS = [
  { q: "Is a hot take worth more than a good take?", a: "Hot", b: "Good", c: "Memes" as Category },
  { q: "Will onchain social overtake legacy apps by 2029?", a: "Yes", b: "No", c: "Tech" as Category },
  { q: "Amapiano or Afrobeats: bigger 2027 summer?", a: "Amapiano", b: "Afrobeats", c: "Culture" as Category },
];

export default function Create() {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [a, setA] = useState("Yes");
  const [b, setB] = useState("No");
  const [cat, setCat] = useState<Category>("Crypto");
  const [dur, setDur] = useState("7d");
  const [stake, setStake] = useState("100");
  const [creatorSide, setCreatorSide] = useState<"A" | "B">("A");
  const [premium, setPremium] = useState(false);
  const [err, setErr] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (q.trim().length < 10) return setErr("Write a question of at least 10 characters.");
    if (!a.trim() || !b.trim()) return setErr("Both sides need a label.");
    if (!(Number(stake) >= 10)) return setErr("Initial stake must be at least $10.");
    setErr("");
    toast("Debate drafted (goes live at launch)");
  };

  const seed = Math.max(0, Number(stake) || 0);
  const pctA = creatorSide === "A" ? 50 + Math.min(10, seed / 200) : 50 - Math.min(10, seed / 200);

  return (
    <div className="container-x pt-12">
      <span className="eyebrow">
        <PenLine className="h-3.5 w-3.5" /> Creator studio
      </span>
      <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Create a debate</h1>
      <p className="mt-2 max-w-2xl text-muted">Ask the question everyone argues about. Creators earn 1% of the final pool, and premium debates earn more.</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={submit} className="card space-y-6 p-5 sm:p-7" noValidate>
          <div>
            <label className="text-sm font-semibold" htmlFor="q">Question</label>
            <input id="q" value={q} onChange={(e) => setQ(e.target.value)} maxLength={90} placeholder="e.g. Is cereal a soup?" className="input mt-2 !py-3 text-base" />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 text-xs text-muted">
                <Lightbulb className="h-3.5 w-3.5" /> Try:
              </span>
              {IDEAS.map((i) => (
                <button
                  type="button"
                  key={i.q}
                  onClick={() => {
                    setQ(i.q);
                    setA(i.a);
                    setB(i.b);
                    setCat(i.c);
                  }}
                  className="rounded-full bg-white/[0.04] px-2.5 py-1 text-xs text-muted transition hover:bg-white/[0.08] hover:text-ink"
                >
                  {i.q}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-primary" htmlFor="a">Side A</label>
              <input id="a" value={a} onChange={(e) => setA(e.target.value)} maxLength={20} className="input mt-2 focus:!border-primary" />
            </div>
            <div>
              <label className="text-sm font-semibold text-accent" htmlFor="b">Side B</label>
              <input id="b" value={b} onChange={(e) => setB(e.target.value)} maxLength={20} className="input mt-2 focus:!border-accent" />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold">Category</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button type="button" key={c} onClick={() => setCat(c)} className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${cat === c ? "border-primary bg-primary/15 text-ink" : "border-white/10 text-muted hover:text-ink"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold">Duration</p>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {DURATIONS.map((d) => (
                <button type="button" key={d.id} onClick={() => setDur(d.id)} className={`rounded-xl border px-2 py-2 text-sm font-semibold transition ${dur === d.id ? "border-primary bg-primary/15 text-ink" : "border-white/10 text-muted hover:text-ink"}`}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold" htmlFor="stake">Initial stake (USDC)</label>
              <input id="stake" type="number" min={10} value={stake} onChange={(e) => setStake(e.target.value)} className="input mt-2" />
            </div>
            <div>
              <p className="text-sm font-semibold">Your side</p>
              <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-white/[0.03] p-1">
                {(["A", "B"] as const).map((s) => (
                  <button type="button" key={s} onClick={() => setCreatorSide(s)} className={`truncate rounded-lg px-2 py-2 text-sm font-semibold transition ${creatorSide === s ? (s === "A" ? "bg-primary text-white" : "bg-accent text-white") : "text-muted"}`}>
                    {(s === "A" ? a : b) || `Side ${s}`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${premium ? "border-primary/50 bg-primary/10" : "border-white/10"}`}>
            <input type="checkbox" checked={premium} onChange={(e) => setPremium(e.target.checked)} className="mt-1 h-4 w-4 accent-[rgb(var(--c-primary))]" />
            <span>
              <span className="flex items-center gap-1.5 font-semibold">
                <Crown className="h-4 w-4 text-primary" /> Premium debate
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                Featured on the homepage, 3% creator share and custom duration. Requires holding 250,000 ${CONFIG.ticker}.
              </span>
            </span>
          </label>

          {err && <p className="rounded-xl bg-down/10 px-4 py-2.5 text-sm text-down">{err}</p>}

          <button type="submit" className="btn-primary w-full !py-3.5 text-base">
            <Rocket className="h-4 w-4" /> Draft debate
          </button>
        </form>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Live preview</p>
          <div className={`card p-5 ${premium ? "glow-primary" : ""}`}>
            <div className="flex items-center justify-between">
              <CategoryChip category={cat} />
              {premium && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">
                  <Crown className="h-3 w-3" /> Premium
                </span>
              )}
            </div>
            <h3 className="mt-4 min-h-[3.5rem] font-display text-xl font-bold leading-snug">{q || "Your question appears here"}</h3>
            <p className="mt-1 text-xs text-muted">
              ${seed.toLocaleString()} seed · closes in {DURATIONS.find((d) => d.id === dur)?.label}
            </p>
            <div className="mt-5 flex justify-between text-sm font-semibold">
              <span className="text-primary">{a || "Side A"} {pctA.toFixed(2)}%</span>
              <span className="text-accent">{(100 - pctA).toFixed(2)}% {b || "Side B"}</span>
            </div>
            <div className="mt-2">
              <SplitBar pctA={pctA} height="h-3" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-primary/30 bg-primary/10 py-2.5 text-center text-sm font-semibold">Back {a || "A"}</div>
              <div className="rounded-xl border border-accent/30 bg-accent/10 py-2.5 text-center text-sm font-semibold">Back {b || "B"}</div>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-muted">
            <li>• Clear, two-sided questions draw the most stake.</li>
            <li>• Avoid questions with a factual answer. That's what other markets are for.</li>
            <li>• Drafts go live automatically when staking opens at launch.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
