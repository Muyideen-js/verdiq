import { Link } from "react-router-dom";
import { Send } from "lucide-react";
import { CONFIG } from "../config";
import { CABlock, XIcon } from "./CABlock";
import { Logo } from "./ui";

const COLS = [
  {
    title: "Product",
    links: [
      { to: "/markets", label: "Markets" },
      { to: "/stocks", label: "Opinion Stocks" },
      { to: "/leaderboard", label: "Leaderboard" },
      { to: "/create", label: "Create a debate" },
    ],
  },
  {
    title: "Learn",
    links: [
      { to: "/docs", label: "Docs" },
      { to: "/#how", label: "How it works" },
      { to: "/#tokenomics", label: `$${CONFIG.ticker} tokenomics` },
      { to: "/#faq", label: "FAQ" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/[0.06] bg-surface/40">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Logo size="lg" />
          <p className="max-w-sm text-sm text-muted">{CONFIG.tagline} The market for everything without a referee, built on {CONFIG.chain}.</p>
          <CABlock variant="inline" />
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">{c.title}</p>
            <ul className="space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-ink/80 transition hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">Community</p>
          <div className="flex gap-2">
            <a href={CONFIG.socials.x} target="_blank" rel="noreferrer" aria-label="X" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-primary/50 hover:text-primary">
              <XIcon />
            </a>
            <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-primary/50 hover:text-primary">
              <Send className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {CONFIG.brandName}. Demo data shown before launch.</p>
          <p>Nothing here is financial advice. Opinion markets carry risk; only stake what you can lose.</p>
        </div>
      </div>
    </footer>
  );
}
