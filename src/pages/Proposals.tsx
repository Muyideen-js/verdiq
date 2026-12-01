import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Flame, HelpCircle, Meh, Plus, Rocket, SlidersHorizontal, Smile, Sprout, X } from "lucide-react";
import { CATEGORIES, type Category } from "../data/markets";
import { PROPOSALS, type Proposal } from "../data/proposals";
import { displayName } from "../data/people";
import { useLive } from "../lib/live";
import { hashStr } from "../lib/random";
import { APP_WRAP, useCategory } from "../components/app/AppLayout";
import { Art } from "../components/app/Art";
import { XIcon } from "../components/CABlock";
import { Avatar } from "../components/ui";
import { useToast } from "../components/Toast";
import { useWallet } from "../components/WalletModal";

type Tab = "Trending" | "Newest" | "Graduated";

/** A row is a link to the market once graduated, otherwise a button that backs the proposal. */
function Row({ to, onClick, className, children }: { to?: string; onClick?: () => void; className: string; children: ReactNode }) {
  return to ? (
    <Link to={to} className={className}>
      {children}
    </Link>
  ) : (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
}

const age = (h: number) => (h < 1 ? (h < 0.05 ? "Just now" : `${Math.round(h * 60)} minutes ago`) : h < 24 ? `${Math.round(h)} hours ago` : `${Math.round(h / 24)} days ago`);

export function CoinStack({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <linearGradient id="cs" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset=".55" stopColor="#F2A52C" />
          <stop offset="1" stopColor="#9A5A08" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 11})`}>
          <ellipse cx="60" cy="96" rx="30" ry="9" fill="#8A4F06" />
          <rect x="30" y="86" width="60" height="10" fill="url(#cs)" />
          <ellipse cx="60" cy="86" rx="30" ry="9" fill="url(#cs)" />
        </g>
      ))}
      <g transform="rotate(-18 72 34)">
        <ellipse cx="72" cy="34" rx="24" ry="26" fill="url(#cs)" stroke="#9A5A08" strokeWidth="2" />
        <ellipse cx="72" cy="34" rx="16" ry="18" fill="none" stroke="#FFF2C2" strokeOpacity=".7" strokeWidth="2" />
        <path d="M66 28l6-6 6 6-6 18z" fill="#FFF2C2" opacity=".85" />
      </g>
    </svg>
  );
}

function CreateModal({ onClose, onCreate }: { onClose: () => void; onCreate: (p: Proposal) => void }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category>("Culture");
  const [outs, setOuts] = useState(["", ""]);
  const [ctx, setCtx] = useState("");
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const valid = q.trim().length >= 8 && outs.filter((o) => o.trim()).length >= 2;
  return (
    <motion.div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.form
        role="dialog"
        aria-label="Start a debate"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          onCreate({ id: `p-${Date.now()}`, question: q.trim(), category: cat, outcomes: outs.filter((o) => o.trim()).length, funded: 0, target: 1000, backers: 0, score: "Good", by: "you", hoursAgo: 0 });
        }}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/10 bg-[#141414] p-6 sm:rounded-3xl"
        initial={{ y: 30 }}
        animate={{ y: 0 }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Start a debate</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-muted hover:bg-white/5 hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-1 text-sm text-muted">Pitch a question with no referee. Once backers fund it to $1,000 it goes live as a market.</p>
        <label className="mt-5 block text-sm font-medium" htmlFor="q">
          Question
        </label>
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} maxLength={90} placeholder="e.g. Is cereal a soup?" className="input mt-1.5" />
        <p className="mt-4 text-sm font-medium">Category</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button type="button" key={c} onClick={() => setCat(c)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${cat === c ? "bg-white text-black" : "bg-white/[0.06] text-ink/80 hover:bg-white/[0.1]"}`}>
              {c}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm font-medium">Outcomes</p>
        <div className="mt-1.5 space-y-2">
          {outs.map((o, i) => (
            <div key={i} className="flex gap-2">
              <input value={o} onChange={(e) => setOuts(outs.map((x, k) => (k === i ? e.target.value : x)))} maxLength={32} placeholder={`Outcome ${i + 1}`} className="input" aria-label={`Outcome ${i + 1}`} />
              {outs.length > 2 && (
                <button type="button" onClick={() => setOuts(outs.filter((_, k) => k !== i))} aria-label={`Remove outcome ${i + 1}`} className="rounded-xl px-3 text-muted hover:bg-white/5">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
          {outs.length < 5 && (
            <button type="button" onClick={() => setOuts([...outs, ""])} className="text-sm font-medium text-accent hover:underline">
              + Add outcome
            </button>
          )}
        </div>
        <label className="mt-4 block text-sm font-medium" htmlFor="ctx">
          Context <span className="text-muted">(optional)</span>
        </label>
        <textarea id="ctx" value={ctx} onChange={(e) => setCtx(e.target.value)} rows={3} maxLength={280} placeholder="What makes this worth arguing about?" className="input mt-1.5 resize-none" />
        <button type="submit" disabled={!valid} className="mt-5 w-full rounded-[14px] bg-primary py-3 text-[15px] font-semibold text-white transition hover:brightness-110 disabled:opacity-40">
          Draft debate
        </button>
      </motion.form>
    </motion.div>
  );
}

export default function Proposals() {
  const { markets } = useLive();
  const toast = useToast();
  const openWallet = useWallet();
  const [params, setParams] = useSearchParams();
  const [cat] = useCategory();
  const [tab, setTab] = useState<Tab>("Trending");
  const [banner, setBanner] = useState(true);
  const [mine, setMine] = useState<Proposal[]>([]);
  const creating = params.get("create") === "1";
  const closeCreate = () => {
    params.delete("create");
    setParams(params, { replace: true });
  };

  const rows: Proposal[] = useMemo(() => {
    if (tab === "Graduated")
      return markets.map((m) => ({ id: m.id, question: m.question, category: m.category, outcomes: 2, funded: 1000, target: 1000, backers: 12 + (hashStr(m.id) % 40), score: "Good" as const, by: m.createdBy, hoursAgo: 24 * (3 + (hashStr(m.id) % 20)) }));
    const all = [...mine, ...PROPOSALS];
    return tab === "Newest" ? [...all].sort((a, b) => a.hoursAgo - b.hoursAgo) : [...mine, ...[...PROPOSALS].sort((a, b) => b.funded - a.funded)];
  }, [tab, mine, markets]);
  const shown = rows.filter((p) => cat === "All" || p.category === cat);

  return (
    <div className={`${APP_WRAP} pt-6`}>
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-semibold tracking-tight">Proposals</h1>
        <div className="flex items-center gap-4 text-ink/80">
          <SlidersHorizontal className="hidden h-4 w-4 sm:block" />
          <Bookmark className="hidden h-4 w-4 sm:block" />
          <Link to="/docs#proposals" aria-label="How proposals work" className="hidden hover:text-ink sm:block">
            <HelpCircle className="h-4 w-4" />
          </Link>
          <button onClick={() => setParams({ create: "1" })} className="flex items-center gap-1.5 rounded-[10px] bg-primary px-3.5 py-2 text-sm font-semibold text-white hover:brightness-110">
            <Plus className="h-4 w-4" /> Start a debate
          </button>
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
                <h2 className="text-[28px] font-bold leading-tight tracking-[-0.03em] sm:text-[40px]">Back a proposal early, earn from it later</h2>
                <Link to="/docs#proposals" className="mt-4 inline-block rounded-[10px] bg-white px-4 py-2 text-sm font-semibold text-black">
                  Learn more
                </Link>
              </div>
              <CoinStack className="hidden h-28 w-28 shrink-0 sm:block" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex gap-2" role="tablist">
        {([
          ["Trending", Flame],
          ["Newest", Sprout],
          ["Graduated", Rocket],
        ] as const).map(([t, I]) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`flex items-center gap-1.5 rounded-[12px] px-3 py-1.5 text-sm font-medium ${tab === t ? "bg-white/[0.08] text-ink" : "text-ink/75 hover:text-ink"}`}>
            <I className="h-3.5 w-3.5" /> {t}
          </button>
        ))}
      </div>

      <div className="mt-5 hidden grid-cols-[2.3fr_1.4fr_1fr_0.8fr_1.1fr_1.3fr] gap-4 px-4 text-xs text-ink/70 lg:grid">
        <span>Proposal</span>
        <span>Funding status</span>
        <span>Category</span>
        <span>Backers</span>
        <span>Proposal score</span>
        <span>Proposed by</span>
      </div>
      <motion.ul layout className="mt-2 space-y-2">
        {shown.map((p) => {
          const pct = Math.round((p.funded / p.target) * 100);
          const Face = p.score === "Good" ? Smile : Meh;
          return (
            <motion.li layout key={p.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <Row
                to={tab === "Graduated" ? `/market/${p.id}` : undefined}
                onClick={tab === "Graduated" ? undefined : openWallet}
                className="grid w-full grid-cols-[1fr_auto] items-center gap-4 rounded-[16px] border border-white/[0.05] bg-[#141414] px-4 py-3 text-left transition hover:border-white/[0.12] hover:bg-[#181818] lg:grid-cols-[2.3fr_1.4fr_1fr_0.8fr_1.1fr_1.3fr]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Art seed={p.id} category={p.category} className="h-11 w-11 shrink-0" rounded="rounded-[10px]" />
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm font-medium">{p.question}</span>
                    <span className="text-xs text-muted lg:hidden">
                      {p.category} · {p.backers} backers
                    </span>
                  </span>
                </span>
                <span className="w-28 lg:w-auto">
                  <span className="flex items-baseline justify-between text-sm font-semibold">
                    <span>
                      ${p.funded} <span className="text-muted">/</span> ${p.target.toLocaleString("en-US")}
                    </span>
                    <span className="hidden text-xs font-normal text-muted sm:inline">{pct}%</span>
                  </span>
                  <span className="mt-1.5 block h-1 rounded-full bg-white/[0.08]">
                    <span className="block h-full rounded-full bg-[#4ADE80]" style={{ width: `${Math.max(pct, p.funded ? 3 : 0)}%` }} />
                  </span>
                </span>
                <span className="hidden text-sm lg:block">
                  <span className="block font-medium">{p.category}</span>
                  <span className="text-xs text-muted">{p.outcomes} outcomes</span>
                </span>
                <span className="hidden items-center gap-2 text-sm font-semibold lg:flex">
                  {p.backers > 0 && (
                    <span className="inline-flex -space-x-2">
                      {Array.from({ length: Math.min(2, p.backers) }, (_, k) => (
                        <span key={k} className="rounded-full ring-2 ring-[#141414]">
                          <Avatar handle={`${p.id}${k}`} size={20} />
                        </span>
                      ))}
                    </span>
                  )}
                  {p.backers}
                </span>
                <span className="hidden text-sm lg:block">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Face className={`h-4 w-4 ${p.score === "Good" ? "text-[#4ADE80]" : "text-[#F2A52C]"}`} /> {p.score}
                  </span>
                  <span className="text-xs text-muted">{age(p.hoursAgo)}</span>
                </span>
                <span className="hidden min-w-0 items-center gap-2 text-sm lg:flex">
                  <Avatar handle={p.by} size={26} />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 font-semibold">
                      <span className="truncate">{p.by === "you" ? "You" : displayName(p.by)}</span>
                      {hashStr(p.by) % 3 === 0 && <XIcon className="h-3 w-3 shrink-0" />}
                    </span>
                    <span className="block truncate text-xs text-muted">@{p.by}</span>
                  </span>
                </span>
              </Row>
            </motion.li>
          );
        })}
      </motion.ul>
      {shown.length === 0 && <p className="py-16 text-center text-sm text-muted">No {cat} proposals yet. Start the first one.</p>}

      <AnimatePresence>
        {creating && (
          <CreateModal
            onClose={closeCreate}
            onCreate={(p) => {
              setMine((m) => [p, ...m]);
              setTab("Trending");
              closeCreate();
              toast("Debate drafted (goes live at launch)");
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
