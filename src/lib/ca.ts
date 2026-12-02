import { CONFIG } from "../config";
import { CHAINS } from "./chains";

/** The chain this launch runs on. */
export const CHAIN = CHAINS[CONFIG.chain];

/**
 * Contract address. Comes ONLY from config in production.
 * In `npm run dev` you can preview the launched state with ?previewCA=<address>.
 */
export function getCA(): string {
  if (import.meta.env.DEV && typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search).get("previewCA");
    if (p) return p;
  }
  return CONFIG.TOKEN_CA.trim();
}

/** The CA's outbound links for this chain, overrides first, duplicates dropped. */
export function tokenLinks(ca: string): { name: string; href: string }[] {
  const o = CONFIG.links;
  const all = [
    CHAIN.launchpad && { name: CHAIN.launchpad.name, href: o.launchpad || CHAIN.launchpad.url(ca) },
    { name: CHAIN.chart.name, href: o.chart || CHAIN.chart.url(ca) },
    { name: CHAIN.explorer.name, href: o.explorer || CHAIN.explorer.url(ca) },
  ].filter(Boolean) as { name: string; href: string }[];
  return all.filter((l, i) => all.findIndex((m) => m.href === l.href) === i);
}
