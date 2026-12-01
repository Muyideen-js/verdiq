import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Coins, PlusCircle, Scale, Send, Trophy, TrendingUp, Users } from "lucide-react";
import { CONFIG } from "../config";
import { WHY } from "../data/content";
import { randomBacker, seedBackers, type Backer } from "../data/feed";
import { leaderboard } from "../data/people";
import { useLive } from "../lib/live";
import { num, price, signed, usd } from "../lib/format";
import { CABlock, XIcon } from "../components/CABlock";
import { LiveTicker } from "../components/LiveTicker";
import { MarketCard } from "../components/MarketCard";
import { HowItWorks } from "../components/HowItWorks";
import { TokenomicsSection } from "../components/TokenomicsSection";
import { Faq } from "../components/Faq";
import { ActivityFeed } from "../components/ActivityFeed";
import { Avatar, Countdown, LiveDot, Reveal, SectionHead, Sparkline, SplitBar, useCountUp } from "../components/ui";

function StatPill({ label, value, kind }: { label: string; value: number; kind: "usd" | "num" }) {
  const v = useCountUp(value);
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 backdrop-blur">
      <p className="font-display text-xl font-bold tabular-nums sm:text-2xl">{kind === "usd" ? usd(v) : num(v)}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

function HeroMarket() {
  const { markets } = useLive();
  const m = markets.find((x) => x.id === "sol-vs-eth-users-2027") ?? markets[0];
  const [backers, setBackers] = useState<Backer[]>(() => seedBackers(m, 4));
  useEffect(() => {
    const id = setInterval(() => setBackers((b) => [randomBacker(m), ...b].slice(0, 4)), 3200);
    return () => clearInterval(id);
  }, [m]);

  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/30 via-transparent to-accent/25 blur-2xl" />
      <motion.div initial={{ opacity: 0, y: 30, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="card relative p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between">
          <span className="chip">
            <LiveDot /> Live debate
          </span>
          <span className="text-xs text-muted">
            Ends in <Countdown to={m.endsAt} className="font-semibold text-ink" />
          </span>
        </div>
        <Link to={`/market/${m.id}`} className="mt-4 block font-display text-xl font-bold leading-snug hover:text-primary sm:text-2xl">
          {m.question}
        </Link>
        <div className="mt-2 flex gap-4 text-xs text-muted">
          <span className="font-semibold text-ink">{usd(m.pool)} pool</span>
          <span>{num(m.traders)} backers</span>
        </div>
        <div className="mt-5 flex justify-between text-sm font-semibold">
          <span className="text-primary">{m.a} {m.pctA.toFixed(2)}%</span>
          <span className="text-accent">{(100 - m.pctA).toFixed(2)}% {m.b}</span>
        </div>
        <div className="mt-2">
          <SplitBar pctA={m.pctA} height="h-3" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link to={`/market/${m.id}`} className="rounded-xl border border-primary/30 bg-primary/10 py-2.5 text-center text-sm font-semibold transition hover:bg-primary/20">
            Back {m.a}
          </Link>
          <Link to={`/market/${m.id}`} className="rounded-xl border border-accent/30 bg-accent/10 py-2.5 text-center text-sm font-semibold transition hover:bg-accent/20">
            Back {m.b}
          </Link>
        </div>
        <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-muted">Recent backers</p>
        <ul className="space-y-1.5">
          <AnimatePresence initial={false}>
            {backers.map((b) => (
              <motion.li
                key={b.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-3 py-1.5 text-sm"
              >
                <Avatar handle={b.handle} size={20} />
                <span className="truncate">@{b.handle}</span>
                <span className={`ml-auto shrink-0 font-semibold tabular-nums ${b.side === "A" ? "text-primary" : "text-accent"}`}>
                  +${b.amount.toLocaleString()} {b.side === "A" ? m.a : m.b}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </motion.div>
    </div>
  );
}

function Hero() {
  const { stats } = useLive();
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-accent/20 blur-[100px]" />
      <div className="container-x relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-24">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            <Scale className="h-3.5 w-3.5" /> Opinion markets on {CONFIG.chain}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Every debate
            <br />
            is a <span className="text-gradient">market.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6 max-w-xl text-lg text-muted">
            {CONFIG.tagline} Back a side, move the consensus, and when the clock runs out the winning take becomes an Opinion Stock that keeps paying its backers.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-8 flex flex-wrap gap-3">
            <Link to="/markets" className="btn-primary !px-6 !py-3.5 text-base">
              Explore markets <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/create" className="btn-ghost !px-6 !py-3.5 text-base">
              <PlusCircle className="h-4 w-4" /> Create a debate
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32 }} className="mt-6">
            <CABlock variant="inline" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            <StatPill label="Staked" value={stats.staked} kind="usd" />
            <StatPill label="Backers" value={stats.backers} kind="num" />
            <StatPill label="Debates settled" value={stats.settled} kind="num" />
          </motion.div>
        </div>
        <HeroMarket />
      </div>
    </section>
  );
}

function Why() {
  const icons = [Scale, Coins, TrendingUp];
  return (
    <section className="container-x py-24">
      <SectionHead eyebrow={`Why ${CONFIG.brandName}`} title="Most arguments never get settled. Ours pay out." center />
      <div className="grid gap-5 md:grid-cols-3">
        {WHY.map((w, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={w.title} delay={i * 0.08}>
              <div className="card group relative h-full overflow-hidden p-6 transition hover:border-primary/30">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/25" />
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Featured() {
  const { markets } = useLive();
  const featured = [...markets].sort((a, b) => b.vol24h - a.vol24h).slice(0, 6);
  return (
    <section className="container-x py-24">
      <SectionHead
        eyebrow="Featured markets"
        title="The internet's loudest debates, priced"
        sub="Pick a side on any of these right now. No wallet needed to look around."
        action={
          <Link to="/markets" className="btn-ghost shrink-0">
            View all markets <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((m, i) => (
          <Reveal key={m.id} delay={(i % 3) * 0.06}>
            <MarketCard m={m} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StocksPreview() {
  const { stocks } = useLive();
  const top = [...stocks].sort((a, b) => b.volume24h - a.volume24h).slice(0, 4);
  return (
    <section className="container-x py-24">
      <SectionHead
        eyebrow="Opinion Stocks"
        title="Settled takes keep trading"
        sub="Each winning side is minted as a token with its own liquidity. Early backers hold the stock and collect swap fees."
        action={
          <Link to="/stocks" className="btn-ghost shrink-0">
            All Opinion Stocks <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {top.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <Link to="/stocks" className="card group block p-5 transition hover:-translate-y-1 hover:border-primary/40">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-bold">${s.ticker}</span>
                <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${s.change24h >= 0 ? "bg-up/10 text-up" : "bg-down/10 text-down"}`}>{signed(s.change24h)}</span>
              </div>
              <p className="mt-1 truncate text-xs text-muted">
                "{s.debate}" → <span className="text-ink">{s.winner}</span>
              </p>
              <div className="my-4">
                <Sparkline data={s.history} height={52} />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-muted">Price</p>
                  <p className="font-display text-xl font-bold tabular-nums">{price(s.price)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted">24h vol</p>
                  <p className="text-sm font-semibold tabular-nums">{usd(s.volume24h)}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PulseBoard() {
  const top = leaderboard("7D").slice(0, 5);
  return (
    <section className="container-x py-24">
      <SectionHead eyebrow="Pulse" title="Who's winning right now" sub="Every stake, trade and claim across the protocol, streaming live." />
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <ActivityFeed limit={7} />
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
            <h3 className="flex items-center gap-2 font-display font-bold">
              <Trophy className="h-4 w-4 text-primary" /> Top predictors · 7D
            </h3>
            <Link to="/leaderboard" className="text-xs font-semibold text-primary hover:underline">
              Full board
            </Link>
          </div>
          <ul className="divide-y divide-white/[0.05]">
            {top.map((p, i) => (
              <li key={p.handle} className="flex items-center gap-3 px-5 py-3.5">
                <span className={`w-5 font-display font-bold ${i === 0 ? "text-primary" : "text-muted"}`}>{i + 1}</span>
                <Avatar handle={p.handle} size={30} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">@{p.handle}</p>
                  <p className="text-xs text-muted">{p.accuracy.toFixed(1)}% accuracy</p>
                </div>
                <span className="font-display font-bold tabular-nums text-up">+{usd(p.pnl)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Team() {
  if (CONFIG.team.length === 0) return null;
  return (
    <section className="container-x py-24">
      <SectionHead eyebrow="Team" title="The people behind the markets" center />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CONFIG.team.map((t) => (
          <div key={t.name} className="card p-6">
            <Avatar handle={t.name} size={56} />
            <p className="mt-4 font-display text-lg font-bold">{t.name}</p>
            <p className="text-sm text-primary">{t.role}</p>
            <p className="mt-2 text-sm text-muted">{t.bio}</p>
            {t.x && (
              <a href={t.x} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink">
                <XIcon className="h-3.5 w-3.5" /> Profile
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="container-x py-12">
      <div className="grid gap-5 md:grid-cols-2">
        <a href={CONFIG.socials.x} target="_blank" rel="noreferrer" className="card group flex items-center gap-5 p-6 transition hover:border-primary/40">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-black">
            <XIcon className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <p className="font-display text-xl font-bold">Follow on X</p>
            <p className="text-sm text-muted">Launch time, new debates and the spiciest takes.</p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
        </a>
        <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" className="card group flex items-center gap-5 p-6 transition hover:border-primary/40">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#2AABEE] text-white">
            <Send className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <p className="font-display text-xl font-bold">Join the Telegram</p>
            <p className="text-sm text-muted">Argue with the community before you stake on it.</p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
        </a>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="container-x py-16">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/25 via-surface to-accent/20 p-8 text-center sm:p-14">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative">
          <BadgeCheck className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">Got a take? Prove it.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">Browse every live debate, watch the splits move, and draft your own. Staking opens the moment ${CONFIG.ticker} launches.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/markets" className="btn-primary !px-6 !py-3.5 text-base">
              Explore markets <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/leaderboard" className="btn-ghost !px-6 !py-3.5 text-base">
              <Users className="h-4 w-4" /> See the leaderboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <LiveTicker />
      <Why />
      <Featured />
      <HowItWorks />
      <StocksPreview />
      <PulseBoard />
      <TokenomicsSection />
      <Team />
      <Community />
      <ClosingCta />
      <Faq />
    </>
  );
}
