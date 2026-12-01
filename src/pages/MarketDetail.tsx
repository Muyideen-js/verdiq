import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Bookmark, ChevronDown, Info, MessageSquare, Plus, Rocket, Settings, Share2, SlidersHorizontal, Triangle, Wallet, HelpCircle, Sprout } from "lucide-react";
import { CONFIG } from "../config";
import { getMarket, marketHistory } from "../data/markets";
import { randomBacker, seedBackers, type Backer } from "../data/feed";
import { HANDLES, displayName } from "../data/people";
import { useLive } from "../lib/live";
import { ago, usd } from "../lib/format";
import { hashStr, rng } from "../lib/random";
import { useNow } from "../lib/useNow";
import { APP_WRAP } from "../components/app/AppLayout";
import { Art } from "../components/app/Art";
import { multiplier, optColor } from "../components/app/Cards";
import { TAKES } from "../components/app/Featured";
import { Avatar, Countdown, LogoMark } from "../components/ui";
import { useToast } from "../components/Toast";
import { useWallet } from "../components/WalletModal";

const SETTLE_LINE = 60;
type Range = "Live" | "1H" | "All";
type Tab = "Activity" | "Traders" | "About" | "Outcomes";

function Trophy3D() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 drop-shadow-[0_8px_20px_rgba(242,165,44,.45)]" aria-hidden>
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset=".5" stopColor="#F2A52C" />
          <stop offset="1" stopColor="#A8620A" />
        </linearGradient>
      </defs>
      <path d="M18 8h28v12c0 9-6 16-14 16S18 29 18 20z" fill="url(#tg)" />
      <path d="M18 12H9c0 9 5 14 11 15M46 12h9c0 9-5 14-11 15" fill="none" stroke="url(#tg)" strokeWidth="4" strokeLinecap="round" />
      <rect x="28" y="35" width="8" height="10" fill="url(#tg)" />
      <rect x="19" y="45" width="26" height="8" rx="3" fill="url(#tg)" />
      <circle cx="32" cy="20" r="6" fill="#fff" opacity=".35" />
    </svg>
  );
}

function Ring({ pct }: { pct: number }) {
  const c = 2 * Math.PI * 18;
  return (
    <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90" aria-hidden>
      <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="4" />
      <circle cx="22" cy="22" r="18" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${(pct / 100) * c} ${c}`} />
    </svg>
  );
}

export default function MarketDetail() {
  const { id = "" } = useParams();
  const { markets } = useLive();
  const m = markets.find((x) => x.id === id) ?? getMarket(id);
  const toast = useToast();
  const openWallet = useWallet();
  const now = useNow(1000);
  const [range, setRange] = useState<Range>("All");
  const [tab, setTab] = useState<Tab>("Activity");
  const [mode, setMode] = useState<"Buy" | "Withdraw">("Buy");
  const [side, setSide] = useState<0 | 1>(0);
  const [amount, setAmount] = useState(0);
  const [feesOpen, setFeesOpen] = useState(false);
  const [backers, setBackers] = useState<Backer[]>(() => (m ? seedBackers(m, 8) : []));

  useEffect(() => {
    if (!m) return;
    setBackers(seedBackers(m, 8));
    const t = setInterval(() => setBackers((b) => [randomBacker(m), ...b].slice(0, 20)), 5200);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m?.id]);

  const history = useMemo(() => (m ? marketHistory(m) : []), [m?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) {
    return (
      <div className={`${APP_WRAP} py-24 text-center`}>
        <p className="text-2xl font-semibold">This debate doesn't exist.</p>
        <Link to="/markets" className="btn-glow mt-6">
          Browse markets
        </Link>
      </div>
    );
  }

  const live = [...history.slice(0, -1), { t: now, a: m.pctA, b: +(100 - m.pctA).toFixed(2) }];
  const data = range === "Live" ? live.slice(-12) : range === "1H" ? live.slice(-30) : live;
  const cA = optColor(m, 0);
  const cB = optColor(m, 1);
  const sides = [
    { label: m.a, v: m.pctA, c: cA },
    { label: m.b, v: 100 - m.pctA, c: cB },
  ];
  const leadIdx = m.pctA >= 50 ? 0 : 1;
  const lead = sides[leadIdx];
  const gap = SETTLE_LINE - lead.v;
  const r = rng(hashStr(m.id));
  const goal = Math.round(m.pool * 4.2);
  const goalPct = Math.min(99, Math.round((m.vol24h * 3) / goal * 100));
  const fee = (amount * CONFIG.protocolFeePct) / 100;
  const payout = amount > 0 ? (amount - fee) * (100 / Math.max(sides[side].v, 1)) : 0;
  const traders = HANDLES.slice(0, 40)
    .map((h) => ({ h, side: r() < m.pctA / 100 ? 0 : 1, pos: Math.round(200 + r() * 9000) }))
    .sort((a, b) => b.pos - a.pos)
    .slice(0, 10);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* clipboard blocked */
    }
    toast("Link copied");
  };

  return (
    <div className={`${APP_WRAP} pt-6`}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Left */}
        <div className="min-w-0">
          <div className="flex items-start gap-4">
            <Art seed={m.id} category={m.category} className="h-[84px] w-[84px] shrink-0" rounded="rounded-[14px]" />
            <div className="min-w-0 flex-1">
              <h1 className="text-[22px] font-semibold leading-tight tracking-tight sm:text-[28px]">{m.question}</h1>
              <p className="mt-1 text-sm text-ink/70">
                {m.category} · ends in <Countdown to={m.endsAt} className="text-ink/70" /> · {usd(m.vol24h * 4)} traded
              </p>
            </div>
            <div className="mt-1 flex shrink-0 gap-3 text-ink/80">
              <Link to="/#how" aria-label="How it works" className="hover:text-ink">
                <HelpCircle className="h-5 w-5" />
              </Link>
              <button onClick={() => toast("Saved to your watchlist")} aria-label="Save" className="hover:text-ink">
                <Bookmark className="h-5 w-5" />
              </button>
              <button onClick={share} aria-label="Share" className="hover:text-ink">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-4 text-xs">
            {sides.map((s) => (
              <span key={s.label} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: s.c }} /> {s.label} <span className="font-semibold">{s.v.toFixed(2)}%</span>
              </span>
            ))}
          </div>

          <div className="relative mt-3 h-[340px] sm:h-[420px]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:7px_7px]" />
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 0, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="t" hide />
                <YAxis orientation="right" domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(v: number) => `${v}%`} tick={{ fill: CONFIG.colors.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#151515", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }}
                  labelFormatter={(t: number) => new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                  formatter={(v: number, k: string) => [`${v.toFixed(2)}%`, k === "a" ? m.a : m.b]}
                />
                <Line type="monotone" dataKey="a" stroke={cA} strokeWidth={2.2} dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="b" stroke={cB} strokeWidth={2.2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-lg font-extrabold lowercase tracking-[-0.05em] text-ink/40">
              <LogoMark className="h-5 w-5 opacity-50" /> {CONFIG.brandName}
            </span>
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-ink/70" />
              <div className="flex rounded-full bg-white/[0.05] p-0.5 text-xs font-semibold" role="group" aria-label="Chart range">
                {(["Live", "1H", "All"] as Range[]).map((x) => (
                  <button key={x} onClick={() => setRange(x)} aria-pressed={range === x} className={`rounded-full px-3 py-1 transition ${range === x ? "bg-black text-ink" : "text-ink/70 hover:text-ink"}`}>
                    {x}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Projected winner */}
          <div className="mt-5 overflow-hidden rounded-[18px] border border-white/[0.06] bg-[#121212]">
            <p className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3 text-xs font-medium uppercase">
              Projected winner <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            </p>
            <div className="flex items-center justify-between gap-4 px-4 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="relative">
                  <Art seed={`${m.id}-${leadIdx}`} category={m.category} className="h-11 w-11" rounded="rounded-lg" glyph={false} />
                  <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#121212]" style={{ background: lead.c }} />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium">{lead.label}</p>
                  <p className="text-sm text-ink/70">{gap > 0 ? `${gap.toFixed(2)}% from resolution` : `Above the ${SETTLE_LINE}% line, holding`}</p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm text-ink/70">Resolves in</p>
                <Countdown to={m.endsAt} className="text-[22px] font-bold tabular-nums" />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-4 rounded-[18px] border border-white/[0.06] bg-[#121212] p-4">
            <div className="flex items-center gap-2">
              <div className="grid flex-1 grid-cols-4 rounded-xl bg-white/[0.04] p-1" role="tablist">
                {(["Activity", "Traders", "About", "Outcomes"] as Tab[]).map((t) => (
                  <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`rounded-lg py-2 text-sm font-medium transition ${tab === t ? "bg-black text-ink" : "text-ink/70 hover:text-ink"}`}>
                    {t}
                  </button>
                ))}
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04]">
                <Sprout className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 min-h-[320px]">
              {tab === "Activity" && (
                <ul className="space-y-6">
                  <AnimatePresence initial={false}>
                    {backers.map((b, i) => {
                      const s = b.side === "A" ? sides[0] : sides[1];
                      const said = hashStr(b.id) % 3 === 0;
                      return (
                        <motion.li key={b.id} layout initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
                          <span className="relative h-10 w-10 shrink-0">
                            <Avatar handle={b.handle} size={40} />
                            <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#4ADE80] ring-2 ring-[#121212]">
                              <Plus className="h-2.5 w-2.5 text-black" strokeWidth={3} />
                            </span>
                          </span>
                          <div className="min-w-0 text-sm">
                            <p>
                              <span className="font-semibold">{displayName(b.handle)}</span> <span className="text-muted">· @{b.handle}</span>
                            </p>
                            <p className="text-[13px] text-ink/80">
                              backed <span className="inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: s.c }} /> <span className="font-medium text-ink">{s.label}</span> with ${b.amount.toLocaleString("en-US")} · {ago(b.ts, now)}
                            </p>
                            {said && i < 12 && (
                              <>
                                <p className="mt-2">{TAKES[hashStr(b.id) % TAKES.length]}</p>
                                <p className="mt-2 flex items-center gap-4 text-xs text-muted">
                                  <span className="flex items-center gap-1.5">
                                    <Triangle className="h-2.5 w-2.5 fill-current" /> {(hashStr(b.handle) % 30) - 3}
                                    <Triangle className="h-2.5 w-2.5 rotate-180 fill-current" />
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MessageSquare className="h-3.5 w-3.5" /> {hashStr(b.id) % 6}
                                  </span>
                                </p>
                              </>
                            )}
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
              {tab === "Traders" && (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-muted">
                      <th scope="col" className="pb-2 font-medium">Trader</th>
                      <th scope="col" className="pb-2 font-medium">Side</th>
                      <th scope="col" className="pb-2 text-right font-medium">Position</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.05]">
                    {traders.map((t, i) => (
                      <tr key={t.h}>
                        <td className="py-2.5">
                          <span className="flex items-center gap-2">
                            <span className="w-5 text-xs text-muted">{i + 1}</span>
                            <Avatar handle={t.h} size={24} /> {displayName(t.h)}
                          </span>
                        </td>
                        <td className="py-2.5">
                          <span className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full" style={{ background: sides[t.side].c }} /> {sides[t.side].label}
                          </span>
                        </td>
                        <td className="py-2.5 text-right tabular-nums">${t.pos.toLocaleString("en-US")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {tab === "About" && (
                <div className="space-y-4 text-sm leading-relaxed text-ink/85">
                  <p>{m.context}</p>
                  <ul className="space-y-2 text-ink/75">
                    <li>• Each side's price is its share of the total stake, so the percentages always add to 100.</li>
                    <li>• The debate settles once one side holds at least {SETTLE_LINE}% through the closing window, or at the deadline on whichever side leads.</li>
                    <li>• A {CONFIG.protocolFeePct}% fee on each trade fills the prize pool and rewards early backers.</li>
                    <li>• The winning side mints an Opinion Stock that keeps trading after settlement.</li>
                  </ul>
                  <p className="text-xs text-muted">
                    Proposed by @{m.createdBy} · {m.traders.toLocaleString("en-US")} traders · demo data shown before launch
                  </p>
                </div>
              )}
              {tab === "Outcomes" && (
                <div className="space-y-3">
                  {sides.map((s, k) => (
                    <div key={s.label} className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
                      <Art seed={`${m.id}-${k}`} category={m.category} className="h-10 w-10 shrink-0" rounded="rounded-lg" glyph={false} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{s.label}</p>
                        <p className="text-xs text-muted">
                          {multiplier(s.v)}x payout · {usd(m.pool * (s.v / 100) * 3.4)} Mcap
                        </p>
                      </div>
                      <span className="text-lg font-semibold tabular-nums" style={{ color: s.c }}>
                        {s.v.toFixed(2)}%
                      </span>
                      <button
                        onClick={() => {
                          setSide(k as 0 | 1);
                          setMode("Buy");
                          document.getElementById("trade")?.scrollIntoView({ behavior: "smooth", block: "center" });
                        }}
                        className="rounded-lg bg-white/[0.07] px-3 py-1.5 text-sm font-semibold hover:bg-white/[0.12]"
                      >
                        Back
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right */}
        <aside className="space-y-3">
          <div id="trade" className="rounded-[20px] border border-white/[0.06] bg-[#121212] p-4">
            <div className="flex items-center gap-2">
              <div className="grid flex-1 grid-cols-2 rounded-xl bg-white/[0.04] p-1" role="tablist" aria-label="Trade mode">
                {(["Buy", "Withdraw"] as const).map((x) => (
                  <button key={x} role="tab" aria-selected={mode === x} onClick={() => setMode(x)} className={`rounded-lg py-2 text-sm font-medium ${mode === x ? "bg-black text-ink" : "text-ink/70"}`}>
                    {x}
                  </button>
                ))}
              </div>
              <SlidersHorizontal className="h-5 w-5 text-ink/80" />
            </div>
            <label className="mt-3 flex items-center gap-2 rounded-xl border border-white/[0.06] px-3 py-2.5">
              <span className="h-2 w-2 rounded-full" style={{ background: sides[side].c }} />
              <select value={side} onChange={(e) => setSide(+e.target.value as 0 | 1)} className="flex-1 appearance-none bg-transparent text-[15px] font-medium outline-none" aria-label="Outcome">
                {sides.map((s, k) => (
                  <option key={s.label} value={k} className="bg-[#151515]">
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 text-muted" />
            </label>
            <p className="mt-3 flex items-center justify-between px-1 text-sm">
              <span className="flex items-center gap-2 text-ink/80">
                <Wallet className="h-4 w-4" /> Balance
              </span>
              <span className="font-semibold">$0.00</span>
            </p>
            <div className="py-6 text-center">
              <label className="inline-flex items-baseline text-5xl font-semibold tabular-nums">
                <span className={amount ? "text-ink" : "text-ink/30"}>$</span>
                <input
                  inputMode="decimal"
                  value={amount || ""}
                  placeholder="0"
                  onChange={(e) => setAmount(Math.max(0, Math.min(1_000_000, +e.target.value.replace(/[^\d.]/g, "") || 0)))}
                  style={{ width: `${Math.max(1, String(amount || "0").length) + 0.4}ch` }}
                  className="bg-transparent text-left outline-none placeholder:text-ink/30"
                  aria-label="Amount"
                />
              </label>
              <div className="mt-4 flex justify-center gap-2">
                {[5, 20].map((v) => (
                  <button key={v} onClick={() => setAmount((a) => a + v)} className="rounded-full bg-white/[0.06] px-3 py-1.5 text-sm font-semibold hover:bg-white/[0.1]">
                    +${v}
                  </button>
                ))}
                <button onClick={() => setAmount(100)} className="rounded-full bg-white/[0.06] px-3 py-1.5 text-sm font-semibold hover:bg-white/[0.1]">
                  Max
                </button>
              </div>
            </div>
            <button onClick={() => setFeesOpen((v) => !v)} className="flex w-full items-center justify-between px-1 text-xs text-muted" aria-expanded={feesOpen}>
              Estimated fees <ChevronDown className={`h-3.5 w-3.5 transition ${feesOpen ? "rotate-180" : ""}`} />
            </button>
            {feesOpen && (
              <div className="mt-2 space-y-1 rounded-lg bg-white/[0.03] px-3 py-2 text-xs">
                <p className="flex justify-between">
                  <span className="text-muted">Protocol fee ({CONFIG.protocolFeePct}%)</span> <span>${fee.toFixed(2)}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted">Payout if {sides[side].label} wins</span> <span className="font-semibold text-[#4ADE80]">${payout.toFixed(2)}</span>
                </p>
              </div>
            )}
            <button onClick={openWallet} className="mt-3 w-full rounded-[14px] bg-primary py-3 text-[15px] font-semibold text-white transition hover:brightness-110">
              Connect wallet
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#121212] p-4">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:7px_7px] [mask-image:linear-gradient(90deg,transparent,black)]" />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-medium uppercase">
                  Prize pool <span className="h-1.5 w-1.5 rounded-full bg-[#F2A52C]" />
                </p>
                <p className="mt-2 text-[34px] font-bold tracking-tight">{usd(m.pool, 0)}</p>
              </div>
              <Trophy3D />
            </div>
            <div className="relative mt-3 flex items-end justify-between">
              <button onClick={openWallet} aria-label="Boost the pool" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] hover:bg-white/[0.14]">
                <Rocket className="h-4 w-4" />
              </button>
              <div className="text-right">
                <span className="inline-flex -space-x-2">
                  {HANDLES.slice(3, 6).map((h) => (
                    <span key={h} className="rounded-full ring-2 ring-[#121212]">
                      <Avatar handle={h} size={22} />
                    </span>
                  ))}
                </span>
                <p className="text-xs font-medium">{3 + (hashStr(m.id) % 9)} people boosted</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#121212] p-4">
            <div className="flex items-center gap-3">
              <Art seed={`${m.id}-stock`} category={m.category} className="h-12 w-12 shrink-0" rounded="rounded-full" />
              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold">Stock goal</p>
                <p className="text-sm text-ink/75">
                  {usd(m.vol24h * 3, 0)}/{usd(goal, 0)}
                </p>
              </div>
              <span className="relative grid place-items-center">
                <Ring pct={goalPct} />
                <span className="absolute text-[10px] font-bold">{goalPct}%</span>
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <Link to="/stocks" aria-label="About Opinion Stocks" className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.08] hover:bg-white/[0.14]">
                <Info className="h-4 w-4" />
              </Link>
              <p className="text-xs font-medium">The winning side mints an Opinion Stock at the goal</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#121212] p-4">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:7px_7px]" />
            <div className="relative flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium">{CONFIG.brandName} on mobile</p>
                <p className="mt-1 text-xl font-semibold">Trade your take.</p>
                <button onClick={() => toast("Open this page on your phone, then choose “Add to Home Screen”")} className="mt-3 rounded-[10px] bg-white px-4 py-2 text-sm font-semibold text-black">
                  Add to home screen
                </button>
              </div>
              <div className="h-[100px] w-[90px] shrink-0 translate-y-5 rounded-t-[18px] border-2 border-white/80 bg-[#0c0c0c] p-1.5">
                <div className="h-1 w-8 rounded-full bg-white/20" />
                {[0, 1, 2].map((k) => (
                  <div key={k} className="mt-1.5 flex items-center gap-1">
                    <span className="h-3 w-3 rounded" style={{ background: [cA, cB, "#8C86FF"][k] }} />
                    <span className="h-1 flex-1 rounded-full bg-white/20" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
