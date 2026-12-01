import { hashStr, walk } from "../lib/random";

export type Category = "Crypto" | "Culture" | "Sports" | "Tech" | "Memes";
export const CATEGORIES: Category[] = ["Crypto", "Culture", "Sports", "Tech", "Memes"];

export interface Market {
  id: string;
  question: string;
  category: Category;
  a: string;
  b: string;
  pctA: number; // % on side A
  pool: number; // USD prize pool (demo)
  traders: number;
  vol24h: number;
  endsAt: number; // timestamp
  createdBy: string;
  context: string;
  hot?: boolean;
}

const H = 3_600_000;
const t0 = Date.now();

/** Demo debates. Edit freely — numbers are placeholders. */
export const MARKETS: Market[] = [
  {
    id: "btc-80k-feb-2027",
    question: "Will BTC reclaim $80K before Feb 2027?",
    category: "Crypto",
    a: "Yes",
    b: "No",
    pctA: 41,
    pool: 482_300,
    traders: 3_412,
    vol24h: 61_200,
    endsAt: t0 + 61 * 24 * H + 5.2 * H,
    createdBy: "satsfolio",
    context: "Closes at the deadline. The side holding the larger share of stake when the clock hits zero takes the pool.",
    hot: true,
  },
  {
    id: "kendrick-or-drake",
    question: "Best living rapper: Kendrick or Drake?",
    category: "Culture",
    a: "Kendrick",
    b: "Drake",
    pctA: 56,
    pool: 391_800,
    traders: 4_906,
    vol24h: 88_400,
    endsAt: t0 + 3 * 24 * H + 7.4 * H,
    createdBy: "barsonly",
    context: "Pure opinion, no referee. The crowd decides with capital, and the majority stake at close settles it.",
    hot: true,
  },
  {
    id: "remote-work-2030",
    question: "Remote work dominant by 2030?",
    category: "Tech",
    a: "Yes",
    b: "No",
    pctA: 38,
    pool: 127_450,
    traders: 1_288,
    vol24h: 14_900,
    endsAt: t0 + 12 * 24 * H + 2 * H,
    createdBy: "deskless",
    context: "Bet on where the work happens. Settles on stake-weighted consensus at close.",
  },
  {
    id: "messi-or-ronaldo",
    question: "Messi or Ronaldo: GOAT?",
    category: "Sports",
    a: "Messi",
    b: "Ronaldo",
    pctA: 61,
    pool: 655_100,
    traders: 7_031,
    vol24h: 102_700,
    endsAt: t0 + 1 * 24 * H + 3.1 * H,
    createdBy: "pitchside",
    context: "The oldest argument in football, now with a price. Winning side mints an Opinion Stock at settlement.",
    hot: true,
  },
  {
    id: "ai-number-one-hit-2028",
    question: "Will AI write a #1 hit song by 2028?",
    category: "Tech",
    a: "Yes",
    b: "No",
    pctA: 47,
    pool: 98_640,
    traders: 1_054,
    vol24h: 12_300,
    endsAt: t0 + 19 * 24 * H + 11 * H,
    createdBy: "synthwave_",
    context: "Backers price whether machines top the charts. Majority stake at close wins.",
  },
  {
    id: "sol-vs-eth-users-2027",
    question: "Solana or Ethereum: more users in 2027?",
    category: "Crypto",
    a: "Solana",
    b: "Ethereum",
    pctA: 64,
    pool: 540_900,
    traders: 5_877,
    vol24h: 94_100,
    endsAt: t0 + 6 * 24 * H + 9.6 * H,
    createdBy: "blockspace",
    context: "Chain tribalism, finally productive. The side with more stake at close takes the pot.",
    hot: true,
  },
  {
    id: "pineapple-on-pizza",
    question: "Pineapple belongs on pizza?",
    category: "Memes",
    a: "Yes",
    b: "No",
    pctA: 33,
    pool: 74_220,
    traders: 2_315,
    vol24h: 9_800,
    endsAt: t0 + 0 * 24 * H + 14.2 * H,
    createdBy: "crustcourt",
    context: "Settle the dinner-table war on-chain. Winners mint the Opinion Stock.",
  },
  {
    id: "afrobeats-vs-kpop-2028",
    question: "Afrobeats bigger than K-pop by 2028?",
    category: "Culture",
    a: "Yes",
    b: "No",
    pctA: 52,
    pool: 211_380,
    traders: 2_942,
    vol24h: 37_600,
    endsAt: t0 + 9 * 24 * H + 1.5 * H,
    createdBy: "lagoslistens",
    context: "Two global sounds, one market. Stake-weighted consensus at close decides.",
    hot: true,
  },
  {
    id: "memecoin-100b",
    question: "Will a memecoin hit a $100B market cap?",
    category: "Crypto",
    a: "Yes",
    b: "No",
    pctA: 29,
    pool: 318_760,
    traders: 3_960,
    vol24h: 55_300,
    endsAt: t0 + 27 * 24 * H + 4 * H,
    createdBy: "degenclerk",
    context: "The ultimate degen thesis. Majority stake at close takes the pool.",
  },
  {
    id: "closed-ai-best-2027",
    question: "Is the best AI model a closed one in 2027?",
    category: "Tech",
    a: "Yes",
    b: "No",
    pctA: 58,
    pool: 143_900,
    traders: 1_617,
    vol24h: 21_400,
    endsAt: t0 + 15 * 24 * H + 6.3 * H,
    createdBy: "weightsopen",
    context: "Closed labs or open weights? The crowd prices it. Settles at close.",
  },
  {
    id: "real-madrid-next-ucl",
    question: "Real Madrid wins the next UCL?",
    category: "Sports",
    a: "Yes",
    b: "No",
    pctA: 35,
    pool: 186_250,
    traders: 2_104,
    vol24h: 28_700,
    endsAt: t0 + 4 * 24 * H + 20 * H,
    createdBy: "ninetieth_min",
    context: "Back the kings of Europe or fade them. Majority stake at close wins.",
  },
  {
    id: "cats-or-dogs",
    question: "Cats or dogs: better pet?",
    category: "Memes",
    a: "Cats",
    b: "Dogs",
    pctA: 49,
    pool: 89_510,
    traders: 3_288,
    vol24h: 16_200,
    endsAt: t0 + 2 * 24 * H + 0.8 * H,
    createdBy: "petpolitics",
    context: "The closest race on VERDIQ. Every stake moves the line.",
  },
];

export const getMarket = (id: string) => MARKETS.find((m) => m.id === id);

/** 7 days of side-A % history, one point every 2h, ending at the current split. */
export function marketHistory(m: Market) {
  const n = 84;
  const seed = hashStr(m.id);
  const start = Math.min(80, Math.max(20, 50 + ((seed % 21) - 10)));
  const series = walk(seed, n, start, m.pctA, 2.2, 3, 97);
  const end = Date.now();
  return series.map((a, i) => ({ t: end - (n - 1 - i) * 2 * H, a: +a.toFixed(2), b: +(100 - a).toFixed(2) }));
}
