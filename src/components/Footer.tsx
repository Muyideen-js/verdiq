import type { ReactNode } from "react";
import { Send } from "lucide-react";
import { CONFIG } from "../config";
import { XIcon } from "./CABlock";

/** Badge-style link, shaped like an app-store badge. */
function Badge({ href, icon, top, main }: { href: string; icon: ReactNode; top: string; main: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="flex h-10 items-center gap-2 rounded-[7px] border border-white/45 bg-black px-3 transition hover:border-white/75">
      {icon}
      <span className="text-left leading-none">
        <span className="block text-[8.5px] font-medium">{top}</span>
        <span className="mt-0.5 block text-[17px] font-medium tracking-[-0.02em]">{main}</span>
      </span>
    </a>
  );
}

/** A rule, two badges, the tagline and the small print. */
export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-[1440px] px-4 sm:px-8 lg:px-[112px]">
      <div className="border-t border-white/[0.08] pb-14 pt-9 text-center">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Badge href={CONFIG.socials.x} icon={<XIcon className="h-5 w-5" />} top="Follow us on" main="X / Twitter" />
          <Badge href={CONFIG.socials.telegram} icon={<Send className="h-5 w-5" />} top="Join us on" main="Telegram" />
        </div>
        <p className="mt-6 text-[12px] font-medium leading-4 text-[#c8c8c8]">{CONFIG.tagline}</p>
        <p className="mt-2 text-[10px] leading-[14px] text-muted">
          © {new Date().getFullYear()} {CONFIG.brandName}. All rights reserved. Demo data shown before launch.
        </p>
      </div>
    </footer>
  );
}
