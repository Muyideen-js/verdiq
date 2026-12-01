import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Info, Search, Sparkles } from "lucide-react";
import { useLive } from "../lib/live";
import { num, price, signed, usd } from "../lib/format";
import { Sparkline, LiveDot, CATEGORY_ICON } from "../components/ui";
import { useWallet } from "../components/WalletModal";
import type { OpinionStock } from "../data/stocks";

type Key = "price" | "change24h" | "volume24h" | "holders" | "mcap";
const COLS: { key: Key; label: string; className?: string }[] = [
  { key: "price", label: "Price" },
  { key: "change24h", label: "24h" },
  { key: "volume24h", label: "Volume", className: "hidden md:table-cell" },
  { key: "mcap", label: "Mkt cap", className: "hidden lg:table-cell" },
  { key: "holders", label: "Holders", className: "hidden sm:table-cell" },
];

const val = (s: OpinionStock, k: Key) => (k === "mcap" ? s.price * s.supply : s[k]);

export default function Stocks() {
  const { stocks } = useLive();
  const openWallet = useWallet();
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: "volume24h", dir: -1 });
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return stocks
      .filter((x) => !s || `${x.ticker} ${x.debate} ${x.winner}`.toLowerCase().includes(s))
      .sort((a, b) => (val(a, sort.key) - val(b, sort.key)) * sort.dir);
  }, [stocks, sort, q]);

  const totalMcap = stocks.reduce((s, x) => s + x.price * x.supply, 0);
  const totalVol = stocks.reduce((s, x) => s + x.volume24h, 0);
  const gainers = [...stocks].sort((a, b) => b.change24h - a.change24h).slice(0, 3);

  const toggle = (key: Key) => setSort((s) => (s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: -1 }));

  return (
    <div className="container-x pt-12">
      <span className="eyebrow">
        <Sparkles className="h-3.5 w-3.5" /> Settled debates, now tradable
      </span>
      <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Opinion Stocks</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Every settled debate mints its winning take as a token. Trade the culture's verdicts. Early backers earn swap fees on every trade.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <p className="text-xs text-muted">Total market cap</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums">{usd(totalMcap, 2)}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-muted">24h volume</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums">{usd(totalVol, 2)}</p>
        </div>
        <div className="card p-5 sm:col-span-2">
          <p className="flex items-center gap-2 text-xs text-muted">
            <LiveDot /> Top gainers · 24h
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {gainers.map((g) => (
              <span key={g.id} className="rounded-lg bg-white/[0.04] px-3 py-1.5 text-sm font-semibold">
                ${g.ticker} <span className={g.change24h >= 0 ? "text-up" : "text-down"}>{signed(g.change24h, 1)}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-6 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-white/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display font-bold">{rows.length} listed stocks</p>
          <label className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search ticker or debate" className="input !pl-9" />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted">
                <th className="hidden px-4 py-3 font-semibold sm:table-cell">#</th>
                <th className="px-3 py-3 sm:px-4 font-semibold">Stock</th>
                {COLS.map((c) => (
                  <th key={c.key} className={`px-3 py-3 sm:px-4 text-right font-semibold ${c.className ?? ""}`}>
                    <button onClick={() => toggle(c.key)} className="inline-flex items-center gap-1 uppercase hover:text-ink">
                      {c.label}
                      {sort.key === c.key && (sort.dir === -1 ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />)}
                    </button>
                  </th>
                ))}
                <th className="hidden px-4 py-3 font-semibold md:table-cell">7d</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {rows.map((s, i) => {
                const Icon = CATEGORY_ICON[s.category];
                return (
                  <tr key={s.id} className="transition hover:bg-white/[0.02]">
                    <td className="hidden px-3 py-3.5 sm:px-4 text-muted sm:table-cell">{i + 1}</td>
                    <td className="px-3 py-3.5 sm:px-4">
                      <div className="flex items-center gap-3">
                        <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 sm:grid">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display font-bold">${s.ticker}</p>
                          <p className="max-w-[120px] truncate text-xs text-muted sm:max-w-[260px]">
                            {s.debate} → <span className="text-ink/80">{s.winner}</span>
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 sm:px-4 text-right font-semibold tabular-nums">{price(s.price)}</td>
                    <td className={`px-3 py-3.5 sm:px-4 text-right font-semibold tabular-nums ${s.change24h >= 0 ? "text-up" : "text-down"}`}>{signed(s.change24h, 1)}</td>
                    <td className="hidden px-3 py-3.5 sm:px-4 text-right tabular-nums md:table-cell">{usd(s.volume24h)}</td>
                    <td className="hidden px-3 py-3.5 sm:px-4 text-right tabular-nums lg:table-cell">{usd(s.price * s.supply)}</td>
                    <td className="hidden px-3 py-3.5 sm:px-4 text-right tabular-nums sm:table-cell">{num(s.holders)}</td>
                    <td className="hidden w-32 px-3 py-3.5 sm:px-4 md:table-cell">
                      <Sparkline data={s.history} height={32} fill={false} />
                    </td>
                    <td className="px-3 py-3.5 sm:px-4 text-right">
                      <button onClick={openWallet} className="rounded-lg bg-primary/15 px-3 py-1.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-white">
                        Trade
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted">
        <Info className="h-3.5 w-3.5" /> Demo listings shown before launch. Each stock has a fixed 10M supply seeded from its debate's prize pool.
      </p>
    </div>
  );
}
