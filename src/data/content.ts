import { CONFIG } from "../config";

const T = `$${CONFIG.ticker}`;

export const HERO_STATS = [
  { label: "Staked", value: 4_200_000, format: "usd" as const },
  { label: "Backers", value: 18_400, format: "num" as const },
  { label: "Debates settled", value: 1_240, format: "num" as const },
];

export const FAQ = [
  {
    q: `What is ${CONFIG.brandName}?`,
    a: `${CONFIG.brandName} is a market for opinions. Instead of betting on facts that a referee can check, you stake on debates: "Messi or Ronaldo", "pineapple on pizza", "Solana or Ethereum". The crowd's capital decides the outcome.`,
  },
  {
    q: "How are debates settled?",
    a: "Every debate has a countdown. When it hits zero, the side holding the larger share of staked value wins. Winners split the pool pro rata to their stake, minus a small protocol fee. No oracle or committee is involved, only conviction backed by capital.",
  },
  {
    q: "What's an Opinion Stock?",
    a: "When a debate settles, the winning take is minted as a token, for example $JOLLOF or $HARDG, and seeded into an AMM pool with part of the prize. Anyone can trade it. Early backers of the winning side receive the stock plus a share of its trading fees forever.",
  },
  {
    q: `What does ${T} do?`,
    a: `${T} is the protocol token. Stake it on debates, earn a share of every settled pool, and unlock premium debates. A cut of all protocol fees buys back and burns ${T}, so platform activity flows straight to holders.`,
  },
  {
    q: "Is it on Solana?",
    a: `Yes. ${CONFIG.brandName} runs on Solana for sub-second settlement and fees measured in fractions of a cent, so staking $5 on a debate makes sense.`,
  },
  {
    q: "When is launch?",
    a: `${T} launches fairly on pump.fun with no presale and no team allocation. Follow us on X for the exact time. The contract address appears on this site the moment it is live.`,
  },
];

export const UTILITY = [
  { title: "Stake to back debates", body: `Use ${T} as stake on any debate and get boosted payout weight versus stablecoin stakes.`, icon: "coins" },
  { title: "Earn from every settled pool", body: `Holders who stake ${T} receive a share of the protocol fee from every debate that settles.`, icon: "pie" },
  { title: `Fees buy back & burn ${T}`, body: `Half of all protocol fees market-buy ${T} and send it to the burn address. Supply only goes down.`, icon: "flame" },
  { title: "Create premium debates", body: `Holding ${T} unlocks premium debates: featured placement, custom durations and creator fee share.`, icon: "crown" },
];

export const WHY = [
  {
    title: "Facts got markets. Opinions didn't.",
    body: "Prediction markets price what a referee can confirm. But most of what people argue about has no referee. We built the arena for everything else.",
  },
  {
    title: "Conviction should pay",
    body: "Hot takes are free and worthless. Here every take has a price, a pool and a payout, so the loudest voice isn't the winner. The best-backed one is.",
  },
  {
    title: "Winning takes keep earning",
    body: "A settled debate doesn't disappear. It becomes an Opinion Stock with its own chart, liquidity and holders, and early backers earn fees on every trade.",
  },
];

export const HOW_STEPS = [
  {
    title: "Debate opens",
    lead: "Anyone can ask the question.",
    body: "A creator posts a debate with two sides and a countdown. Seed stake goes in and the split starts at the creator's line.",
  },
  {
    title: "Consensus builds",
    lead: "Every stake moves the line.",
    body: "Backers pick a side. The split, the pool and the payout odds update live, and late money pays a premium for joining the crowd.",
  },
  {
    title: "Winners mint Opinion Stocks",
    lead: "The settled take goes public.",
    body: "At zero, the majority-stake side wins the pool. The winning take is minted as a tradable token, and its first backers earn its fees.",
  },
];

export const DOCS = [
  {
    id: "overview",
    title: "Overview",
    body: [
      `${CONFIG.brandName} is an opinion market on ${CONFIG.chain}. Users stake on two-sided debates. At close, the side with the larger share of staked value wins the pool.`,
      "Unlike fact-based prediction markets, there is no oracle and no resolution committee. Consensus is the outcome, and it is measured in capital, not votes.",
    ],
  },
  {
    id: "debates",
    title: "Debates",
    body: [
      "A debate has a question, two sides (A and B), a category, a duration between 6 hours and 90 days, and an initial creator stake.",
      "The live split shows each side's share of total stake. Payout odds are derived from the split: the smaller side pays more per dollar if it wins.",
    ],
  },
  {
    id: "settlement",
    title: "Settlement",
    body: [
      "When the countdown ends, staking freezes and the side holding more value wins. Ties (exactly 50/50) refund every backer.",
      `Winners receive their stake plus a pro-rata share of the losing side, minus a ${CONFIG.protocolFeePct}% protocol fee.`,
      "A late-stake curve applies in the final hour so last-second swings cost more and front-running the close is unprofitable.",
    ],
  },
  {
    id: "stocks",
    title: "Opinion Stocks",
    body: [
      "Every settled debate mints an Opinion Stock named after the winning take. 10% of the pool seeds its liquidity on the AMM.",
      "Winning backers receive stock in proportion to stake and time-weighting, so earlier conviction earns more. Holders earn the pool's swap fees.",
    ],
  },
  {
    id: "fees",
    title: "Fees",
    body: [
      `A ${CONFIG.protocolFeePct}% fee is taken from settled pools and Opinion Stock swaps. It is split as: ${CONFIG.feeSplit.map((f) => `${f.pct}% ${f.label.toLowerCase()}`).join(", ")}.`,
      "Fee parameters shown here are design placeholders and will be published on-chain at launch.",
    ],
  },
  {
    id: "token",
    title: `${T} token`,
    body: [
      `${T} has a fixed supply of ${CONFIG.totalSupply.toLocaleString("en-US")} and launches via ${CONFIG.launchType.toLowerCase()}. Team allocation: ${CONFIG.teamAllocation}.`,
      `Use it to stake on debates, earn fee share, unlock premium debates, and vote on featured categories.`,
    ],
  },
];
