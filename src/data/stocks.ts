import { hashStr, walk } from "../lib/random";
import type { Category } from "./markets";

export interface OpinionStock {
  id: string;
  ticker: string;
  debate: string;
  winner: string;
  category: Category;
  price: number;
  change24h: number;
  volume24h: number;
  holders: number;
  supply: number;
  settledDaysAgo: number;
  history: number[];
  change1h: number;
  totalVolume: number;
  mcap: number;
}

type Seed = Omit<OpinionStock, "history" | "id" | "change1h" | "totalVolume" | "mcap"> & { id?: string };

const seeds: Seed[] = [
  { ticker: "JOLLOF", debate: "Whose jollof is the best?", winner: "Nigeria", category: "Culture", price: 0.0842, change24h: 18.4, volume24h: 412_300, holders: 6_210, supply: 10_000_000, settledDaysAgo: 41 },
  { ticker: "HARDG", debate: "GIF is pronounced with a hard G?", winner: "Hard G", category: "Memes", price: 0.0317, change24h: 6.2, volume24h: 188_900, holders: 4_102, supply: 10_000_000, settledDaysAgo: 63 },
  { ticker: "SOLSZN", debate: "SOL outperforms ETH in 2026?", winner: "Yes", category: "Crypto", price: 0.1268, change24h: -3.7, volume24h: 621_400, holders: 8_934, supply: 10_000_000, settledDaysAgo: 12 },
  { ticker: "TABS", debate: "Tabs or spaces?", winner: "Tabs", category: "Tech", price: 0.0129, change24h: 2.1, volume24h: 74_100, holders: 1_876, supply: 10_000_000, settledDaysAgo: 88 },
  { ticker: "HOTDOG", debate: "Is a hot dog a sandwich?", winner: "No", category: "Memes", price: 0.0093, change24h: -8.9, volume24h: 51_600, holders: 2_440, supply: 10_000_000, settledDaysAgo: 102 },
  { ticker: "OPENW", debate: "Open weights catch closed models in 2026?", winner: "Yes", category: "Tech", price: 0.0576, change24h: 11.3, volume24h: 233_800, holders: 3_905, supply: 10_000_000, settledDaysAgo: 27 },
  { ticker: "DAWN", debate: "Morning people are more successful?", winner: "No", category: "Culture", price: 0.0071, change24h: 0.8, volume24h: 22_900, holders: 1_102, supply: 10_000_000, settledDaysAgo: 74 },
  { ticker: "PRESS", debate: "High press beats possession football?", winner: "High press", category: "Sports", price: 0.0418, change24h: -1.6, volume24h: 129_500, holders: 2_987, supply: 10_000_000, settledDaysAgo: 33 },
  { ticker: "VINYL", debate: "Vinyl outsells CDs again?", winner: "Yes", category: "Culture", price: 0.0207, change24h: 4.4, volume24h: 61_300, holders: 1_654, supply: 10_000_000, settledDaysAgo: 55 },
  { ticker: "CEREAL", debate: "Is cereal a soup?", winner: "No", category: "Memes", price: 0.0158, change24h: 23.7, volume24h: 97_200, holders: 3_311, supply: 10_000_000, settledDaysAgo: 19 },
  { ticker: "L2SZN", debate: "L2s matter more than L1s by 2026?", winner: "No", category: "Crypto", price: 0.0334, change24h: -5.2, volume24h: 145_700, holders: 2_560, supply: 10_000_000, settledDaysAgo: 47 },
  { ticker: "STORY", debate: "Single-player stories beat online games?", winner: "Single-player", category: "Gaming", price: 0.0264, change24h: 7.9, volume24h: 88_400, holders: 2_214, supply: 10_000_000, settledDaysAgo: 21 },
  { ticker: "COOP", debate: "Co-op beats competitive multiplayer?", winner: "Co-op", category: "Gaming", price: 0.0143, change24h: -4.1, volume24h: 39_700, holders: 1_266, supply: 10_000_000, settledDaysAgo: 58 },
  { ticker: "4DAY", debate: "Four-day week beats five?", winner: "Four days", category: "Business", price: 0.0391, change24h: 12.6, volume24h: 156_200, holders: 3_480, supply: 10_000_000, settledDaysAgo: 16 },
  { ticker: "BOOT", debate: "Bootstrapped beats VC-backed?", winner: "Bootstrapped", category: "Business", price: 0.0226, change24h: -2.4, volume24h: 67_900, holders: 1_903, supply: 10_000_000, settledDaysAgo: 39 },
  { ticker: "BREW", debate: "Coffee beats tea as a daily habit?", winner: "Coffee", category: "Lifestyle", price: 0.0187, change24h: 5.5, volume24h: 71_300, holders: 2_655, supply: 10_000_000, settledDaysAgo: 24 },
  { ticker: "CITY", debate: "City life beats country life?", winner: "City", category: "Lifestyle", price: 0.0112, change24h: -6.8, volume24h: 33_100, holders: 1_087, supply: 10_000_000, settledDaysAgo: 71 },
  { ticker: "DERBY", debate: "Derby matches beat finals for drama?", winner: "Yes", category: "Sports", price: 0.0189, change24h: 3.3, volume24h: 43_800, holders: 1_398, supply: 10_000_000, settledDaysAgo: 66 },
];

export const STOCKS: OpinionStock[] = seeds.map((s) => {
  const seed = hashStr(s.ticker);
  const start = s.price / (1 + s.change24h / 100) * (0.55 + (seed % 40) / 100);
  return {
    ...s,
    id: s.ticker.toLowerCase(),
    history: walk(seed, 48, start, s.price, s.price * 0.06, s.price * 0.15).map((v) => +v.toFixed(6)),
    change1h: +((((seed % 200) - 90) / 20)).toFixed(1),
    totalVolume: s.volume24h * (4 + (seed % 9)),
    mcap: s.price * s.supply,
  };
});
