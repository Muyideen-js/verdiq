import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowLeft, Clock, Heart, MessageCircle, Share2, Trophy, Users, Wallet } from "lucide-react";
import { getMarket, marketHistory } from "../data/markets";
import { makeComments, randomBacker, seedBackers, type Backer } from "../data/feed";
import { useLive } from "../lib/live";
import { ago, num, usd } from "../lib/format";
import { useNow } from "../lib/useNow";
import { Avatar, CategoryChip, Countdown, LiveDot, SplitBar } from "../components/ui";
import { MarketCard } from "../components/MarketCard";
import { useWallet } from "../components/WalletModal";
import { useToast } from "../components/Toast";
import { CONFIG } from "../config";
import NotFound from "./NotFound";

const RANGES = [
  { id: "24H", pts: 12 },
  { id: "3D", pts: 36 },
  { id: "7D", pts: 84 },
] as const;

export default function MarketDetail() {
  const { id = "" } = useParams();
  const { markets } = useLive();
  const base = getMarket(id);
  const m = markets.find((x) => x.id === id);
  const openWallet = useWallet();
  const toast = useToast();
  const now = useNow(5000);

  const [side, setSide] = useState<"A" | "B">("A");
  const [amount, setAmount] = useState("100");
  const [range, setRange] = useState<(typeof RANGES)[number]["id"]>("7D");
  const [backers, setBackers] = useState<Backer[]>([]);
  const [liked, setLiked] = useState<Record<number, boolean>>({});

  const history = useMemo(() => (base ? marketHistory(base) : []), [base]);
  const chartData = useMemo(() => {
    const pts = RANGES.find((r) => r.id === range)!.pts;
    const slice = history.slice(-pts);
    if (m && slice.length) slice[slice.length - 1] = { ...slice[slice.length - 1], a: m.pctA, b: 100 - m.pctA };
    return slice;
  }, [history, range, m]);

  useEffect(() => {
    if (!base) return;
    setBackers(seedBackers(base, 8));
    window.scrollTo(0, 0);
    const id = setInterval(() => setBackers((b) => [randomBacker(base), ...b].slice(0, 12)), 3000 + Math.random() * 2000);
    return () => clearInterval(id);
  }, [base]);

  if (!m || !base) return <NotFound />;

  const pctB = 100 - m.pctA;
  const sidePct = side === "A" ? m.pctA : pctB;
  const amt = Math.max(0, Number(amount) || 0);
  const fee = CONFIG.protocolFeePct / 100;
  const sidePool = (m.pool * sidePct) / 100;
  const otherPool = m.pool - sidePool;
  const payout = amt > 0 ? amt + (amt / (sidePool + amt)) * otherPool * (1 - fee) : 0;
  const multiple = amt > 0 ? payout / amt : 0;
  const comments = makeComments(m);
  const related = markets.filter((x) => x.id !== m.id && x.category === m.category).concat(markets.filter((x) => x.category !== m.category)).slice(0, 3);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* ignore */
    }
    toast("Link copied");
  };

  return (
    <div className="container-x pt-8">
      <Link to="/markets" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> All markets
      </Link>

      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryChip category={m.category} />
            <span className="chip">
              <LiveDot /> Live
            </span>
            <span className="chip">by @{m.createdBy}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{m.question}</h1>
          <p className="mt-2 text-muted">{m.context}</p>
        </div>
        <button onClick={share} className="btn-ghost self-start">
          <Share2 className="h-4 w-4" /> Share
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { icon: Trophy, label: "Prize pool", value: usd(m.pool, 2) },
          { icon: Users, label: "Backers", value: num(m.traders) },
          { icon: Clock, label: "Closes in", value: <Countdown to={m.endsAt} /> },
          { icon: MessageCircle, label: "24h volume", value: usd(m.vol24h) },
        ].map((s) => (
          <div key={s.label} className="card px-4 py-3.5">
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <s.icon className="h-3.5 w-3.5" /> {s.label}
            </p>
            <p className="mt-1 font-display text-lg font-bold tabular-nums sm:text-xl">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          {/* split + chart */}
          <div className="card p-5 sm:p-6">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{m.a}</p>
                <p className="font-display text-3xl font-bold tabular-nums text-primary sm:text-4xl">{m.pctA.toFixed(2)}%</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{m.b}</p>
                <p className="font-display text-3xl font-bold tabular-nums text-accent sm:text-4xl">{pctB.toFixed(2)}%</p>
              </div>
            </div>
            <div className="mt-3">
              <SplitBar pctA={m.pctA} height="h-4" />
            </div>

            <div className="mt-8 flex items-center justify-between">
              <p className="text-sm font-semibold">
                <span className="text-primary">{m.a}</span> share over time
              </p>
              <div className="flex gap-1 rounded-lg bg-white/[0.04] p-1">
                {RANGES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRange(r.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${range === r.id ? "bg-primary text-white" : "text-muted hover:text-ink"}`}
                  >
                    {r.id}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={CONFIG.colors.primary} stopOpacity={0.45} />
                      <stop offset="100%" stopColor={CONFIG.colors.primary} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis
                    dataKey="t"
                    tickFormatter={(t: number) => new Date(t).toLocaleDateString("en-US", range === "24H" ? { hour: "numeric" } : { month: "short", day: "numeric" })}
                    tick={{ fill: CONFIG.colors.muted, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    minTickGap={40}
                  />
                  <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(v: number) => `${v}%`} tick={{ fill: CONFIG.colors.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: CONFIG.colors.surface, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }}
                    labelStyle={{ color: CONFIG.colors.muted }}
                    labelFormatter={(t: number) => new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric" })}
                    formatter={(v: number) => [`${v.toFixed(2)}%`, m.a]}
                  />
                  <Area type="monotone" dataKey="a" stroke={CONFIG.colors.primary} strokeWidth={2.2} fill="url(#gA)" isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* discussion */}
          <div className="card p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold">
              <MessageCircle className="h-5 w-5 text-primary" /> Discussion <span className="text-sm font-medium text-muted">({comments.length})</span>
            </h3>
            <button onClick={openWallet} className="input mt-4 text-left text-muted">
              Connect a wallet to join the debate…
            </button>
            <ul className="mt-5 space-y-4">
              {comments.map((c, i) => (
                <li key={i} className="flex gap-3">
                  <Avatar handle={c.handle} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-semibold">@{c.handle}</span>
                      <span className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${c.side === "A" ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"}`}>
                        Holds {c.side === "A" ? m.a : m.b}
                      </span>
                      <span className="text-xs text-muted">{c.minsAgo}m ago</span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink/90">{c.text}</p>
                    <button
                      onClick={() => setLiked((l) => ({ ...l, [i]: !l[i] }))}
                      className={`mt-1.5 inline-flex items-center gap-1 text-xs transition ${liked[i] ? "text-accent" : "text-muted hover:text-ink"}`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${liked[i] ? "fill-accent" : ""}`} /> {c.likes + (liked[i] ? 1 : 0)}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* right column */}
        <div className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <div className="card p-5">
            <p className="font-display text-lg font-bold">Take a side</p>
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-white/[0.03] p-1">
              {(["A", "B"] as const).map((s) => {
                const active = side === s;
                const label = s === "A" ? m.a : m.b;
                const p = s === "A" ? m.pctA : pctB;
                return (
                  <button
                    key={s}
                    onClick={() => setSide(s)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                      active ? (s === "A" ? "bg-primary text-white" : "bg-accent text-white") : "text-muted hover:text-ink"
                    }`}
                  >
                    {label} · {p.toFixed(0)}%
                  </button>
                );
              })}
            </div>
            <label className="mt-4 block text-xs font-semibold text-muted">Amount (USDC)</label>
            <div className="relative mt-1.5">
              <input
                type="number"
                inputMode="decimal"
                min={0}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="input !py-3 !pr-16 font-display text-lg font-bold"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-muted">USDC</span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {[25, 100, 500, 1000].map((v) => (
                <button key={v} onClick={() => setAmount(String(v))} className="rounded-lg bg-white/[0.04] py-1.5 text-xs font-semibold text-muted transition hover:bg-white/[0.08] hover:text-ink">
                  ${v}
                </button>
              ))}
            </div>
            <dl className="mt-4 space-y-2 rounded-xl bg-white/[0.03] p-3.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Potential payout</dt>
                <dd className="font-semibold tabular-nums text-up">${payout.toLocaleString("en-US", { maximumFractionDigits: 2 })}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Multiplier</dt>
                <dd className="font-semibold tabular-nums">{multiple.toFixed(2)}x</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Protocol fee</dt>
                <dd className="tabular-nums">{CONFIG.protocolFeePct}% of winnings</dd>
              </div>
            </dl>
            <button onClick={openWallet} className={`mt-4 w-full !py-3.5 ${side === "A" ? "btn-primary" : "btn-accent"}`}>
              <Wallet className="h-4 w-4" /> Connect wallet to stake
            </button>
            <p className="mt-2 text-center text-[11px] text-muted">Pay with ${CONFIG.ticker} for boosted payout weight at launch.</p>
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
              <p className="flex items-center gap-2 font-display font-bold">
                <LiveDot /> Recent backers
              </p>
              <span className="text-xs text-muted">live</span>
            </div>
            <ul className="max-h-[360px] divide-y divide-white/[0.05] overflow-hidden">
              <AnimatePresence initial={false}>
                {backers.map((b) => (
                  <motion.li
                    key={b.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2.5 px-5 py-2.5 text-sm"
                  >
                    <Avatar handle={b.handle} size={24} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">@{b.handle}</p>
                      <p className="text-[11px] text-muted">{ago(b.ts, now)}</p>
                    </div>
                    <span className={`shrink-0 font-semibold tabular-nums ${b.side === "A" ? "text-primary" : "text-accent"}`}>
                      ${b.amount.toLocaleString()} {b.side === "A" ? m.a : m.b}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-6 font-display text-2xl font-bold">More debates</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <MarketCard key={r.id} m={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
