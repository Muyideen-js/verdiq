import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MARKETS, type Market } from "../data/markets";
import { STOCKS, type OpinionStock } from "../data/stocks";
import { randomActivity, type Activity } from "../data/feed";
import { clamp } from "./random";

interface LiveState {
  markets: Market[];
  stocks: OpinionStock[];
  activity: Activity[];
  stats: { staked: number; backers: number; settled: number };
}

const LiveCtx = createContext<LiveState | null>(null);

/** Keeps all demo numbers drifting so the site feels live. */
export function LiveProvider({ children }: { children: ReactNode }) {
  const [markets, setMarkets] = useState(MARKETS);
  const [stocks, setStocks] = useState(STOCKS);
  const [activity, setActivity] = useState<Activity[]>(() =>
    Array.from({ length: 10 }, (_, i) => randomActivity(MARKETS, STOCKS, Date.now() - (i + 1) * 47_000)),
  );
  const [stats, setStats] = useState({ staked: 4_200_000, backers: 18_400, settled: 1_240 });

  // Markets: split drifts, pools grow.
  useEffect(() => {
    const id = setInterval(() => {
      setMarkets((ms) =>
        ms.map((m) => {
          if (Math.random() < 0.45) return m;
          const delta = (Math.random() - 0.5) * 2 * (0.3 + Math.random() * 1.2);
          const added = Math.round(20 + Math.random() * 900);
          return {
            ...m,
            pctA: +clamp(m.pctA + delta, 4, 96).toFixed(2),
            pool: m.pool + added,
            traders: m.traders + (Math.random() < 0.35 ? 1 : 0),
            vol24h: m.vol24h + added,
          };
        }),
      );
      setStats((s) => ({
        staked: s.staked + Math.round(200 + Math.random() * 2400),
        backers: s.backers + (Math.random() < 0.5 ? 1 : 0),
        settled: s.settled + (Math.random() < 0.03 ? 1 : 0),
      }));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Opinion Stocks: prices move ±1–3%.
  useEffect(() => {
    const id = setInterval(() => {
      setStocks((ss) =>
        ss.map((s) => {
          if (Math.random() < 0.4) return s;
          const move = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random() * 2) / 100;
          const anchor = STOCKS.find((x) => x.id === s.id)!.price;
          const revert = (anchor - s.price) / anchor * 0.15; // keeps it from wandering off
          const price = Math.max(0.0005, s.price * (1 + move + revert));
          const open = s.price / (1 + s.change24h / 100);
          return {
            ...s,
            price,
            change24h: (price / open - 1) * 100,
            volume24h: s.volume24h + Math.round(Math.random() * 1500),
            history: [...s.history.slice(1), price],
          };
        }),
      );
    }, 3500);
    return () => clearInterval(id);
  }, []);

  // Activity: new item every 3–6s.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      setActivity((a) => [randomActivity(MARKETS, STOCKS), ...a].slice(0, 30));
      t = setTimeout(tick, 3000 + Math.random() * 3000);
    };
    t = setTimeout(tick, 2500);
    return () => clearTimeout(t);
  }, []);

  const value = useMemo(() => ({ markets, stocks, activity, stats }), [markets, stocks, activity, stats]);
  return <LiveCtx.Provider value={value}>{children}</LiveCtx.Provider>;
}

export function useLive() {
  const v = useContext(LiveCtx);
  if (!v) throw new Error("useLive outside LiveProvider");
  return v;
}
