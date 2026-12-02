import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Coins, Grid3x3, HelpCircle, Home as HomeIcon, Info, Lightbulb, Radio, Rocket, Search, Send, Trophy, Users, Wallet } from "lucide-react";
import { CONFIG } from "../../config";
import { CATEGORIES, type Category } from "../../data/markets";
import { useLive } from "../../lib/live";
import { usd } from "../../lib/format";
import { CABlock, XIcon } from "../CABlock";
import { useWallet } from "../WalletModal";
import { Logo, LogoMark } from "../ui";
import { Art } from "./Art";

/** Page gutter used across the app. */
export const APP_WRAP = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[112px]";

const NAV = [
  { to: "/markets", label: "Home" },
  { to: "/proposals", label: "Proposals" },
  { to: "/stocks", label: "Stocks" },
  { to: "/social", label: "Social" },
];

export function useCategory(): [Category | "All", (c: Category | "All") => void] {
  const [params, setParams] = useSearchParams();
  const raw = params.get("category");
  const cat = (CATEGORIES as string[]).includes(raw ?? "") ? (raw as Category) : "All";
  const set = (c: Category | "All") => setParams(c === "All" ? {} : { category: c }, { replace: true });
  return [cat, set];
}

function SearchModal({ onClose }: { onClose: () => void }) {
  const { markets, stocks } = useLive();
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const term = q.trim().toLowerCase();
  const ms = markets.filter((m) => !term || m.question.toLowerCase().includes(term) || m.a.toLowerCase().includes(term) || m.b.toLowerCase().includes(term)).slice(0, 6);
  const ss = stocks.filter((s) => !term || s.ticker.toLowerCase().includes(term) || s.debate.toLowerCase().includes(term)).slice(0, 4);
  const go = (to: string) => {
    onClose();
    nav(to);
  };
  return (
    <motion.div className="fixed inset-0 z-[95] flex items-start justify-center bg-black/70 p-4 pt-[12vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-label="Search" className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#141414] shadow-2xl" initial={{ y: -10, scale: 0.98 }} animate={{ y: 0, scale: 1 }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
          <Search className="h-4 w-4 text-muted" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search debates and Opinion Stocks" className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
          <kbd className="rounded bg-white/10 px-1.5 text-[10px] text-muted">ESC</kbd>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {ms.length > 0 && <p className="px-2 pb-1 pt-2 text-[11px] font-medium uppercase text-muted">Markets</p>}
          {ms.map((m) => (
            <button key={m.id} onClick={() => go(`/market/${m.id}`)} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-white/[0.05]">
              <Art seed={m.id} category={m.category} className="h-8 w-8 shrink-0" rounded="rounded-lg" />
              <span className="min-w-0 flex-1 truncate text-sm">{m.question}</span>
              <span className="shrink-0 text-xs text-muted">{usd(m.pool)}</span>
            </button>
          ))}
          {ss.length > 0 && <p className="px-2 pb-1 pt-3 text-[11px] font-medium uppercase text-muted">Opinion Stocks</p>}
          {ss.map((s) => (
            <button key={s.id} onClick={() => go("/stocks")} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-white/[0.05]">
              <Art seed={s.id} category={s.category} className="h-8 w-8 shrink-0" rounded="rounded-full" />
              <span className="min-w-0 flex-1 truncate text-sm">
                <span className="font-semibold">${s.ticker}</span> <span className="text-muted">{s.debate}</span>
              </span>
            </button>
          ))}
          {ms.length + ss.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted">Nothing matches “{q}”.</p>}
        </div>
      </motion.div>
    </motion.div>
  );
}

function AppsMenu({ onClose }: { onClose: () => void }) {
  const items = [
    { to: "/", label: "About VERDIQ", icon: Info },
    { to: "/#how", label: "How it works", icon: Lightbulb },
    { to: "/#tokenomics", label: `$${CONFIG.ticker} tokenomics`, icon: Coins },
    { to: "/docs", label: "Docs", icon: BookOpen },
    { to: "/#faq", label: "FAQ", icon: HelpCircle },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-white/10 bg-[#141414] p-1.5 shadow-2xl">
      {items.map((i) => (
        <Link key={i.label} to={i.to} onClick={onClose} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm hover:bg-white/[0.06]">
          <i.icon className="h-4 w-4 text-muted" /> {i.label}
        </Link>
      ))}
    </motion.div>
  );
}

function AppNav({ onSearch }: { onSearch: () => void }) {
  const openWallet = useWallet();
  const [apps, setApps] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setApps(false), [pathname]);
  const link = ({ isActive }: { isActive: boolean }) => `text-sm font-medium transition ${isActive ? "text-ink" : "text-ink/70 hover:text-ink"}`;
  return (
    <div className={`${APP_WRAP} flex h-16 items-center gap-6`}>
      <Link to="/" aria-label={`${CONFIG.brandName} home`} className="flex shrink-0 items-center gap-1.5">
        <span className="sm:hidden">
          <LogoMark className="h-7 w-7" />
        </span>
        <span className="hidden sm:block">
          <Logo />
        </span>
      </Link>
      <span className="hidden h-5 w-px bg-white/15 lg:block" />
      <nav className="hidden items-center gap-5 lg:flex" aria-label="App">
        <NavLink to="/live" className={({ isActive }) => `flex items-center gap-1.5 ${link({ isActive })}`}>
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#FF3B3B]" /> Live
        </NavLink>
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} className={link}>
            {n.label}
          </NavLink>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <button onClick={onSearch} className="hidden h-9 w-48 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 text-sm text-muted transition hover:border-white/15 xl:flex" aria-label="Search">
          <Search className="h-4 w-4" /> Search
          <span className="ml-auto flex gap-1 text-[10px]">
            <kbd className="rounded bg-white/10 px-1">K</kbd>
            <kbd className="rounded bg-white/10 px-1">⌘</kbd>
          </span>
        </button>
        <button onClick={onSearch} className="grid h-9 w-9 place-items-center rounded-lg text-ink/80 hover:bg-white/5 xl:hidden" aria-label="Search">
          <Search className="h-4 w-4" />
        </button>
        <div className="hidden md:block">
          <CABlock variant="pill" />
        </div>
        <button onClick={openWallet} className="flex items-center gap-1.5 rounded-[10px] bg-primary px-3.5 py-1.5 text-sm font-semibold text-white transition hover:brightness-110">
          <Wallet className="h-4 w-4" /> <span className="hidden sm:inline">Connect Wallet</span>
          <span className="sm:hidden">Connect</span>
        </button>
        <div className="relative">
          <button onClick={() => setApps((v) => !v)} className="grid h-9 w-9 place-items-center rounded-lg text-ink/80 hover:bg-white/5" aria-label="More" aria-expanded={apps}>
            <Grid3x3 className="h-4 w-4" />
          </button>
          <AnimatePresence>{apps && <AppsMenu onClose={() => setApps(false)} />}</AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function CategoryRow() {
  const [cat, setCat] = useCategory();
  const { pathname } = useLocation();
  const nav = useNavigate();
  const filterable = ["/markets", "/proposals", "/stocks"].includes(pathname);
  const pick = (c: Category | "All") => (filterable ? setCat(c) : nav(c === "All" ? "/markets" : `/markets?category=${c}`));
  return (
    <div className={`${APP_WRAP} no-scrollbar flex gap-5 overflow-x-auto pb-3 pt-1`}>
      {(["All", ...CATEGORIES] as const).map((c) => (
        <button key={c} onClick={() => pick(c)} className={`shrink-0 text-sm font-medium transition ${filterable && cat === c ? "text-ink" : "text-ink/60 hover:text-ink"}`}>
          {c}
        </button>
      ))}
    </div>
  );
}

function AppFooter() {
  const cols = [
    { h: "Product", l: [["Markets", "/markets"], ["Proposals", "/proposals"], ["Opinion Stocks", "/stocks"], ["Social", "/social"], ["Live", "/live"]] },
    { h: "Company", l: [["About", "/#about"], ["How it works", "/#how"], [`$${CONFIG.ticker} tokenomics`, "/#tokenomics"], ["Docs", "/docs"], ["FAQ", "/#faq"]] },
    { h: "Legal", l: [["Risk disclosure", "/docs#risk"], ["Demo notice", "/docs#demo"], ["Fees", "/docs#fees"]] },
  ];
  return (
    <footer className="mt-24 border-t border-white/[0.06]">
      <div className={`${APP_WRAP} grid grid-cols-2 gap-10 py-14 md:grid-cols-4`}>
        {cols.map((c) => (
          <div key={c.h}>
            <p className="text-[15px] font-semibold">{c.h}</p>
            <ul className="mt-5 space-y-3.5">
              {c.l.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-[15px] text-ink/75 transition hover:text-ink">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-[15px] font-semibold">Social</p>
          <ul className="mt-5 space-y-3.5 text-[15px] text-ink/75">
            <li>
              <a href={CONFIG.socials.x} target="_blank" rel="noreferrer" className="hover:text-ink">
                X (Twitter)
              </a>
            </li>
            <li>
              <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" className="hover:text-ink">
                Telegram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1376px] border-t border-white/[0.06] px-4 py-9 text-center">
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href={CONFIG.socials.x} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-[7px] border border-white/40 bg-black px-3 py-1.5 hover:border-white/70">
            <XIcon className="h-5 w-5" />
            <span className="text-left leading-none">
              <span className="block text-[9px]">FOLLOW US ON</span>
              <span className="block text-[17px] font-semibold">X / Twitter</span>
            </span>
          </a>
          <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-[7px] border border-white/40 bg-black px-3 py-1.5 hover:border-white/70">
            <Send className="h-5 w-5" />
            <span className="text-left leading-none">
              <span className="block text-[9px]">JOIN US ON</span>
              <span className="block text-[17px] font-semibold">Telegram</span>
            </span>
          </a>
        </div>
        <div className="mt-6 flex justify-center [&>div]:justify-center">
          <CABlock variant="inline" />
        </div>
        <p className="mt-5 text-[11px] text-muted">
          © {new Date().getFullYear()} {CONFIG.brandName}. Demo data shown before launch. Nothing here is financial advice.
        </p>
      </div>
    </footer>
  );
}

function TabBar() {
  const tabs = [
    { to: "/markets", label: "Home", icon: HomeIcon },
    { to: "/live", label: "Live", icon: Radio },
    { to: "/proposals", label: "Proposals", icon: Rocket },
    { to: "/stocks", label: "Stocks", icon: Trophy },
    { to: "/social", label: "Social", icon: Users },
  ];
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-[24px] border border-white/[0.08] bg-[#151515]/90 p-1.5 backdrop-blur-xl lg:hidden" aria-label="Tabs">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} className={({ isActive }) => `flex flex-1 flex-col items-center gap-0.5 rounded-[18px] py-1.5 text-[10px] font-medium ${isActive ? "bg-white/[0.08] text-ink" : "text-muted"}`}>
          <t.icon className="h-[18px] w-[18px]" /> {t.label}
        </NavLink>
      ))}
    </nav>
  );
}

/** Shell for every app page (everything except the landing page). */
export function AppLayout({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => setSearch(false), [pathname]);
  const noCats = useMemo(() => pathname.startsWith("/docs"), [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-[#2F5BFF] px-4 py-1.5 text-center text-xs font-medium text-white">
        You're viewing demo data before launch.{" "}
        <Link to="/#how" className="underline underline-offset-2">
          See how {CONFIG.brandName} works
        </Link>
        .
      </div>
      <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-xl">
        <AppNav onSearch={() => setSearch(true)} />
        {!noCats && <CategoryRow />}
      </header>
      <main className="flex-1 pb-24 lg:pb-0">{children}</main>
      <AppFooter />
      <TabBar />
      <Link to="/#faq" aria-label="Help" className="fixed bottom-24 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-primary shadow-[0_8px_30px_rgba(47,91,255,.5)] transition hover:scale-105 lg:bottom-6">
        <HelpCircle className="h-6 w-6" />
      </Link>
      <AnimatePresence>{search && <SearchModal onClose={() => setSearch(false)} />}</AnimatePresence>
    </div>
  );
}

