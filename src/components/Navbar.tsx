import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Wallet, X } from "lucide-react";
import { CONFIG } from "../config";
import { CABlock } from "./CABlock";
import { GlowButton, Logo } from "./ui";
import { useWallet } from "./WalletModal";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#how", label: "How it works" },
  { href: "#team", label: "Team" },
  { href: "#tokenomics", label: "Tokenomics" },
];
const APP = [
  { to: "/markets", label: "Markets" },
  { to: "/live", label: "Live" },
  { to: "/proposals", label: "Proposals" },
  { to: "/stocks", label: "Opinion Stocks" },
  { to: "/social", label: "Social" },
];

/** Landing bar: wordmark, centred section links, CTA that appears once you scroll. */
export function Navbar() {
  const openWallet = useWallet();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-bg/75 backdrop-blur-xl" : "bg-transparent"}`}>
      <nav className="mx-auto grid h-16 w-full max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-8 lg:px-[112px]" aria-label="Main">
        <Link to="/" aria-label={`${CONFIG.brandName} home`} className="shrink-0">
          <Logo />
        </Link>
        <div className="hidden items-center justify-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink/90 transition hover:text-ink">
              {l.label}
            </a>
          ))}
        </div>
        <div className="col-start-3 flex items-center justify-end gap-2.5">
          <div className="hidden md:block">
            <CABlock variant="pill" />
          </div>
          <GlowButton onClick={openWallet} className="!px-3.5 !py-2 sm:!px-4">
            <Wallet className="h-4 w-4" /> <span className="hidden sm:inline">Connect Wallet</span>
            <span className="sm:hidden">Connect</span>
          </GlowButton>
          <button onClick={() => setOpen((o) => !o)} className="rounded-lg p-2 text-ink hover:bg-white/5 lg:hidden" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
            <div className="flex flex-col gap-1 px-4 pb-5 pt-2">
              {LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-base font-medium text-ink/85 hover:bg-white/5">
                  {l.label}
                </a>
              ))}
              <p className="mt-3 px-3 text-xs uppercase text-muted">App</p>
              {APP.map((l) => (
                <Link key={l.to} to={l.to} className="rounded-xl px-3 py-2.5 text-base font-medium text-ink/85 hover:bg-white/5">
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-3 border-t border-white/[0.06] pt-4">
                <CABlock variant="pill" />
                <GlowButton onClick={openWallet} className="w-full !py-3">
                  Connect Wallet
                </GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
