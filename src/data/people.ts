import { rng } from "../lib/random";

/** Invented handles for demo feeds. */
export const HANDLES = [
  "takeseller", "contrarian_ko", "mintedview", "0xconsensus", "loudminority", "hotdesk", "sidebsupremacy",
  "debatebro", "yieldyapper", "opinion_whale", "zeroclout", "basedtake", "ratiolord", "quietconviction",
  "fadethecrowd", "wenstock", "pumpandponder", "chainphilosopher", "spicymargin", "longopinion",
  "majorityrules", "voteinsats", "teamyes", "teamno", "coldtakes", "noderunner", "solanasofa",
  "afrobeatbull", "kpopquant", "pizza_maxi", "goatpicker", "nightowlalpha", "alpha_aunty", "dailydebater",
  "lagosledger", "berlinbacker", "tokyotakes", "saopaulosays", "seoulsignal", "nairobinode",
];

/** Display name for a handle, e.g. "opinion_whale" -> "Opinion Whale". */
export const displayName = (h: string) =>
  h
    .replace(/^0x/, "0x ")
    .split(/[_\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

export interface Predictor {
  handle: string;
  accuracy: number;
  pnl: number;
  streak: number;
  debates: number;
  volume: number;
}

export type Timeframe = "7D" | "30D" | "All";
const TF_SEED: Record<Timeframe, number> = { "7D": 7, "30D": 30, All: 999 };
const TF_SCALE: Record<Timeframe, number> = { "7D": 0.18, "30D": 0.55, All: 1 };

export function leaderboard(tf: Timeframe): Predictor[] {
  const r = rng(TF_SEED[tf]);
  const pool = [...HANDLES].sort(() => r() - 0.5).slice(0, 25);
  return pool
    .map((handle) => {
      const accuracy = 58 + r() * 34;
      const debates = Math.round((40 + r() * 380) * (tf === "7D" ? 0.12 : tf === "30D" ? 0.4 : 1)) + 3;
      const pnl = (accuracy - 50) * (900 + r() * 5200) * TF_SCALE[tf] * (debates / 60 + 1);
      return { handle, accuracy, pnl, streak: Math.round(r() * 17) + 1, debates, volume: pnl * (3 + r() * 6) };
    })
    .sort((x, y) => y.pnl - x.pnl);
}
