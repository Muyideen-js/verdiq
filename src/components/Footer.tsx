import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Send } from "lucide-react";
import { CONFIG } from "../config";
import { CABlock, XIcon } from "./CABlock";

const PAGES = [
  { to: "/markets", label: "Markets" },
  { to: "/stocks", label: "Opinion Stocks" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/create", label: "Create" },
  { to: "/docs", label: "Docs" },
];

/** Badge-style link, shaped like an app-store badge. */
function Badge({ href, icon, top, main }: { href: string; icon: ReactNode; top: string; main: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-[7px] border border-white/40 bg-black px-3 py-1.5 transition hover:border-white/70">
      {icon}
      <span className="text-left leading-none">
        <span className="block text-[9px] font-medium tracking-wide">{top}</span>
        <span className="block text-[17px] font-semibold tracking-tight">{main}</span>
      </span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-[1280px] px-4 sm:px-8 lg:px-[112px]">
      <div className="border-t border-white/[0.08] py-9 text-center">
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Badge href={CONFIG.socials.x} icon={<XIcon className="h-5 w-5" />} top="FOLLOW US ON" main="X / Twitter" />
          <Badge href={CONFIG.socials.telegram} icon={<Send className="h-5 w-5" />} top="JOIN US ON" main="Telegram" />
        </div>
        <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-muted" aria-label="Pages">
          {PAGES.map((p) => (
            <Link key={p.to} to={p.to} className="transition hover:text-ink">
              {p.label}
            </Link>
          ))}
        </nav>
        <div className="mt-5 flex justify-center [&>div]:justify-center">
          <CABlock variant="inline" />
        </div>
        <p className="mt-6 text-[13px] font-medium">{CONFIG.tagline}</p>
        <p className="mt-2 text-[11px] text-muted">
          © {new Date().getFullYear()} {CONFIG.brandName}. Demo data shown before launch. Nothing here is financial advice.
        </p>
      </div>
    </footer>
  );
}
