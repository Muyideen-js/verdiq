import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Gift, PlusCircle, Sparkles, Target } from "lucide-react";
import { useLive } from "../lib/live";
import { ago, usd } from "../lib/format";
import { useNow } from "../lib/useNow";
import type { Activity } from "../data/feed";
import { Avatar, LiveDot } from "./ui";

const META: Record<Activity["kind"], { icon: typeof Target; verb: string; color: string }> = {
  backed: { icon: Target, verb: "backed", color: "text-primary" },
  bought: { icon: ArrowUpRight, verb: "bought", color: "text-up" },
  sold: { icon: ArrowDownRight, verb: "sold", color: "text-down" },
  created: { icon: PlusCircle, verb: "created", color: "text-accent" },
  claimed: { icon: Gift, verb: "claimed", color: "text-up" },
  minted: { icon: Sparkles, verb: "minted", color: "text-primary" },
};

export function ActivityFeed({ limit = 8, compact = false }: { limit?: number; compact?: boolean }) {
  const { activity } = useLive();
  const now = useNow(5000);
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
        <h3 className="flex items-center gap-2 font-display font-bold">
          <LiveDot /> Live activity
        </h3>
        <span className="text-xs text-muted">Updates every few seconds</span>
      </div>
      <ul className="divide-y divide-white/[0.05]">
        <AnimatePresence initial={false}>
          {activity.slice(0, limit).map((a) => {
            const M = META[a.kind];
            return (
              <motion.li
                key={a.id}
                layout
                initial={{ opacity: 0, height: 0, backgroundColor: "rgba(124,92,255,0.12)" }}
                animate={{ opacity: 1, height: "auto", backgroundColor: "rgba(124,92,255,0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Link to={a.href} className={`flex items-center gap-3 px-5 ${compact ? "py-2.5" : "py-3"} transition hover:bg-white/[0.02]`}>
                  <Avatar handle={a.handle} size={28} />
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="truncate">
                      <span className="font-semibold">@{a.handle}</span> <span className={M.color}>{M.verb}</span>{" "}
                      {a.side && <span className="font-semibold">{a.side}</span>} {a.side && <span className="text-muted">on</span>}{" "}
                      <span className="text-muted">{a.target}</span>
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className={`flex items-center justify-end gap-1 text-sm font-semibold tabular-nums ${M.color}`}>
                      <M.icon className="h-3.5 w-3.5" />
                      {usd(a.amount, 1)}
                    </p>
                    <p className="text-[11px] text-muted">{ago(a.ts, now)}</p>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
