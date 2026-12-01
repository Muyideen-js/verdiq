import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Crown, Flame, Medal, Trophy } from "lucide-react";
import { leaderboard, type Timeframe } from "../data/people";
import { num, usd } from "../lib/format";
import { Avatar } from "../components/ui";

const TFS: Timeframe[] = ["7D", "30D", "All"];
const PODIUM = [
  { place: 1, h: "h-40", ring: "ring-[#FFD66B]", icon: Crown, color: "text-[#FFD66B]" },
  { place: 0, h: "h-32", ring: "ring-[#C9CCD6]", icon: Medal, color: "text-[#C9CCD6]" },
  { place: 2, h: "h-24", ring: "ring-[#E39A6B]", icon: Medal, color: "text-[#E39A6B]" },
];

export default function Leaderboard() {
  const [tf, setTf] = useState<Timeframe>("30D");
  const rows = useMemo(() => leaderboard(tf), [tf]);
  // podium order: 2nd, 1st, 3rd
  const podium = [rows[1], rows[0], rows[2]];

  return (
    <div className="container-x pt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            <Trophy className="h-3.5 w-3.5" /> Top predictors
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Leaderboard</h1>
          <p className="mt-2 text-muted">The people who read the crowd before the crowd did.</p>
        </div>
        <div className="flex gap-1 self-start rounded-xl bg-white/[0.04] p-1 sm:self-auto">
          {TFS.map((t) => (
            <button key={t} onClick={() => setTf(t)} className={`relative rounded-lg px-4 py-2 text-sm font-semibold ${tf === t ? "text-white" : "text-muted hover:text-ink"}`}>
              {tf === t && <motion.span layoutId="tf" className="absolute inset-0 rounded-lg bg-primary" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
      </div>

      {/* podium */}
      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 items-end gap-3 sm:gap-6">
        {podium.map((p, i) => {
          const cfg = PODIUM[i];
          const rank = i === 1 ? 1 : i === 0 ? 2 : 3;
          return (
            <motion.div key={`${tf}-${p.handle}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center text-center">
              <cfg.icon className={`mb-2 h-6 w-6 ${cfg.color}`} />
              <div className={`rounded-full ring-2 ring-offset-4 ring-offset-bg ${cfg.ring}`}>
                <Avatar handle={p.handle} size={rank === 1 ? 72 : 56} />
              </div>
              <p className="mt-3 max-w-full truncate text-sm font-semibold">@{p.handle}</p>
              <p className="font-display font-bold tabular-nums text-up">+{usd(p.pnl)}</p>
              <div className={`mt-3 w-full rounded-t-2xl border border-b-0 border-white/[0.07] bg-gradient-to-b from-primary/25 to-surface ${cfg.h} grid place-items-center`}>
                <span className="font-display text-4xl font-bold text-white/80">{rank}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted">
                <th className="px-4 py-3 font-semibold">Rank</th>
                <th className="px-4 py-3 font-semibold">Predictor</th>
                <th className="px-4 py-3 text-right font-semibold">Accuracy</th>
                <th className="px-4 py-3 text-right font-semibold">PnL</th>
                <th className="hidden px-4 py-3 text-right font-semibold sm:table-cell">Streak</th>
                <th className="hidden px-4 py-3 text-right font-semibold md:table-cell">Debates</th>
                <th className="hidden px-4 py-3 text-right font-semibold lg:table-cell">Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {rows.map((p, i) => (
                <motion.tr key={`${tf}-${p.handle}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.015 }} className="transition hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <span className={`grid h-7 w-7 place-items-center rounded-lg font-display text-xs font-bold ${i < 3 ? "bg-primary text-white" : "bg-white/5 text-muted"}`}>{i + 1}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar handle={p.handle} size={32} />
                      <span className="max-w-[120px] truncate font-semibold sm:max-w-none">@{p.handle}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="ml-auto flex w-24 flex-col items-end gap-1 sm:w-28">
                      <span className="font-semibold tabular-nums">{p.accuracy.toFixed(1)}%</span>
                      <span className="h-1 w-full overflow-hidden rounded-full bg-white/5">
                        <span className="block h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${p.accuracy}%` }} />
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-display font-bold tabular-nums text-up">+{usd(p.pnl)}</td>
                  <td className="hidden px-4 py-3 text-right sm:table-cell">
                    <span className="inline-flex items-center gap-1 font-semibold tabular-nums">
                      <Flame className={`h-3.5 w-3.5 ${p.streak >= 8 ? "text-accent" : "text-muted"}`} /> {p.streak}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-right tabular-nums md:table-cell">{num(p.debates)}</td>
                  <td className="hidden px-4 py-3 text-right tabular-nums text-muted lg:table-cell">{usd(p.volume)}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">Demo rankings shown before launch. Accuracy = share of settled debates where the predictor backed the winning side.</p>
    </div>
  );
}
