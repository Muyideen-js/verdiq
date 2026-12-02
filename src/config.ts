import type { ChainKey } from "./lib/chains";

/**
 * ─────────────────────────────────────────────────────────────
 *  VERDIQ — SITE CONFIG (edit this file per launch)
 * ─────────────────────────────────────────────────────────────
 *  • Paste the contract address into TOKEN_CA after launch.
 *    Empty string  => every CA block shows "CA: Coming soon".
 *  • chain picks the network: "elysium" | "bnb" | "solana". Names,
 *    gas token, wallets and every CA link follow it (src/lib/chains.ts).
 *  • links.* are optional overrides; empty => built from TOKEN_CA.
 *  • All numbers here are design placeholders, not on-chain data.
 */
export const CONFIG = {
  brandName: "VERDIQ",
  ticker: "VRDQ", // shown as $VRDQ
  tagline: "Put your money where your mouth is.",
  description:
    "VERDIQ turns debates into markets. Back a side, move the consensus, and when it settles the winning take mints an Opinion Stock that keeps trading.",
  chain: "elysium" as ChainKey,

  TOKEN_CA: "", // empty => "CA: Coming soon"
  links: { launchpad: "", explorer: "", chart: "" }, // optional overrides

  /** Public URL of the deployed site (for link previews). On Vercel it is detected automatically. */
  siteUrl: "",

  socials: {
    x: "https://x.com/",
    telegram: "https://t.me/",
  },

  totalSupply: 1_000_000_000,
  launchType: "Fair launch",
  teamAllocation: "0%",
  buySellTax: "0% / 0%",
  protocolFeePct: 3, // % fee taken from settled pools & stock trades (placeholder)

  allocation: [{ label: "Fair launch", pct: 100 }],
  feeSplit: [
    { label: "Buyback & burn", pct: 50 },
    { label: "Holder rewards", pct: 30 },
    { label: "Treasury", pct: 20 },
  ],

  /** Optional team cards. Leave empty to hide the Team section. */
  team: [] as { name: string; role: string; x?: string; bio: string; photo?: string }[],

  colors: {
    bg: "#080808",
    surface: "#151515",
    primary: "#2F5BFF",
    accent: "#8EA6FF",
    text: "#F7F7F7",
    muted: "#A1A1A1",
  },
};

export type Config = typeof CONFIG;
